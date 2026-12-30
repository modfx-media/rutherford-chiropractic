import { getPayload } from "payload";
import config from "@payload-config";
import { ORIGIN } from "@/app/_lib/content-map";
import { cachedCmsRead, CMS_TAG } from "./cache";
import { cmsPath, publicPath } from "./path";

export type SitemapOverride = {
  exclude: boolean;
  lastModified?: Date;
};

type SitemapRow = {
  path?: string | null;
  noIndex?: boolean | null;
  excludeFromSitemap?: boolean | null;
  updatedAt?: string | null;
  sourceUpdatedAt?: string | null;
};

/** Cached published rows for the sitemap. Throws on DB errors so the cache never stores a failure. */
const readSitemapRows = cachedCmsRead(
  "sitemap-rows",
  async (): Promise<SitemapRow[]> => {
    const payload = await getPayload({ config });
    const rows: SitemapRow[] = [];
    for (const collection of ["pages", "posts"] as const) {
      const result = await payload.find({
        collection,
        where: { _status: { equals: "published" } },
        depth: 0,
        limit: 10000,
        pagination: false,
        overrideAccess: false,
      });
      rows.push(...(result.docs as SitemapRow[]));
    }
    return rows;
  },
  [CMS_TAG, `${CMS_TAG}:pages`, `${CMS_TAG}:posts`],
);

/**
 * CMS noindex and sitemap-exclusion rules. Strict: throws when the database read
 * fails so the sitemap never caches a version that drops these rules.
 */
export async function getSitemapOverrides(): Promise<Map<string, SitemapOverride>> {
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) {
    throw new Error("CMS database is not configured");
  }
  const map = new Map<string, SitemapOverride>();
  for (const doc of await readSitemapRows()) {
    const path = publicPath(cmsPath(doc.path));
    if (!path) continue;
    const url = path === "/" ? `${ORIGIN}/` : `${ORIGIN}${path}`;
    const stamp = doc.updatedAt || doc.sourceUpdatedAt;
    map.set(url, {
      exclude: Boolean(doc.noIndex || doc.excludeFromSitemap),
      lastModified: stamp ? new Date(stamp) : undefined,
    });
  }
  return map;
}
