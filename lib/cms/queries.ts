import { getPayload } from "payload";
import config from "@payload-config";
import { cachedCmsRead, CMS_TAG } from "./cache";
import { cmsPath } from "./path";
import { withCMS } from "./safe";
import type { RoutedContent, RoutedDoc } from "./types";

type RoutedCollection = "pages" | "posts";

async function findByPath(
  collection: RoutedCollection,
  path: string,
  draft: boolean,
): Promise<RoutedDoc | null> {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection,
    where: draft
      ? { path: { equals: path } }
      : { path: { equals: path }, _status: { equals: "published" } },
    limit: 1,
    draft,
    overrideAccess: draft,
    depth: 1,
  });
  return (result.docs[0] as RoutedDoc | undefined) ?? null;
}

async function findRoutedContent(path: string, draft: boolean): Promise<RoutedContent | null> {
  const page = await findByPath("pages", path, draft);
  if (page) return { collection: "pages", doc: page };
  const post = await findByPath("posts", path, draft);
  if (post) return { collection: "posts", doc: post };
  return null;
}

/** Published-only, no request-time APIs. Throws on database errors so failures are never cached. */
const readPublishedRoutedContent = cachedCmsRead(
  "routed-content-published",
  (path: string) => findRoutedContent(path, false),
  [CMS_TAG, `${CMS_TAG}:pages`, `${CMS_TAG}:posts`],
);

function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.PAYLOAD_SECRET);
}

/**
 * Strict published lookup. Returns null only when the query succeeded and no
 * document exists. Throws when the database is unreachable or unconfigured, so a
 * CMS-only route can tell "not found" apart from "lookup failed".
 */
export async function queryRoutedContentByPath(rawPath: string): Promise<RoutedContent | null> {
  const path = cmsPath(rawPath);
  if (!path) return null;
  if (!hasDatabase()) throw new Error("CMS database is not configured");
  return readPublishedRoutedContent(path);
}

/** Same lookup with the designed fallback (null) for pages that render without the CMS. */
export async function queryRoutedContentByPathOrFallback(
  rawPath: string,
): Promise<RoutedContent | null> {
  return withCMS(() => queryRoutedContentByPath(rawPath), null);
}

/** Draft-preview read. Only the `/next/draft` route calls this, never a public page. */
export async function queryDraftRoutedContentByPath(rawPath: string): Promise<RoutedContent | null> {
  if (!hasDatabase()) return null;
  return withCMS(async () => {
    const path = cmsPath(rawPath);
    if (!path) return null;
    return findRoutedContent(path, true);
  }, null);
}

export async function queryPublishedMetaByPath(rawPath: string): Promise<RoutedDoc | null> {
  const routed = await queryRoutedContentByPath(rawPath);
  return routed?.doc ?? null;
}

/**
 * Published article for a public slug. Throws when a lookup fails.
 * Checks the stored path first (`/blog/:slug` on the blog route, `/:slug` on the root route),
 * then the other prefix so a CMS `path` still resolves.
 */
export async function queryArticleBySlug(
  slug: string,
  preferred: "blog" | "root",
): Promise<RoutedContent | null> {
  const blogPath = `/blog/${slug}`;
  const rootPath = `/${slug}`;
  const first = preferred === "blog" ? blogPath : rootPath;
  const second = preferred === "blog" ? rootPath : blogPath;

  const primary = await queryRoutedContentByPath(first);
  if (primary?.collection === "posts") return primary;
  if (preferred === "blog" && primary) return primary;

  const alternate = await queryRoutedContentByPath(second);
  if (alternate?.collection === "posts") return alternate;
  return null;
}
