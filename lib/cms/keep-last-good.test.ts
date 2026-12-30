import { test } from "node:test";
import assert from "node:assert/strict";
import { withCMS, isProductionBuild } from "./safe";
import { withRankedFallback } from "../ranked/posts";

/**
 * `connection()` needs a Next.js request scope. Outside one it throws this
 * invariant, which is exactly how a fallback render is kept out of the cache:
 * the call proves the fallback path reached `connection()`.
 */
const CONNECTION_OUTSIDE_REQUEST = /outside a request scope|connection/i;

async function withPhase<T>(phase: string | undefined, fn: () => Promise<T>): Promise<T> {
  const previous = process.env.NEXT_PHASE;
  if (phase === undefined) delete process.env.NEXT_PHASE;
  else process.env.NEXT_PHASE = phase;
  try {
    return await fn();
  } finally {
    if (previous === undefined) delete process.env.NEXT_PHASE;
    else process.env.NEXT_PHASE = previous;
  }
}

const failingRead = async (): Promise<string> => {
  throw new Error("database unreachable");
};

test("a successful read returns its value and never touches the fallback path", async () => {
  await withPhase(undefined, async () => {
    assert.equal(await withCMS(async () => "live", "fallback"), "live");
    assert.equal(await withRankedFallback(async () => "live", "fallback"), "live");
  });
});

test("during next build a failed read returns the fallback so the build succeeds", async () => {
  await withPhase("phase-production-build", async () => {
    assert.equal(isProductionBuild(), true);
    assert.equal(await withCMS(failingRead, "fallback"), "fallback");
    assert.equal(await withRankedFallback(failingRead, "fallback"), "fallback");
  });
});

test("at runtime a failed CMS read calls connection() before the fallback", async () => {
  await withPhase(undefined, async () => {
    await assert.rejects(() => withCMS(failingRead, "fallback"), CONNECTION_OUTSIDE_REQUEST);
  });
});

test("at runtime a failed Ranked read calls connection() before the fallback", async () => {
  await withPhase(undefined, async () => {
    await assert.rejects(
      () => withRankedFallback(failingRead, "fallback"),
      CONNECTION_OUTSIDE_REQUEST,
    );
  });
});

// Payload's config loader does not run under the plain node test runner, so the
// CMS and sitemap readers are checked against the source: each strict reader
// throws when the database is not configured, and none of them wraps its read in
// a fallback. The runtime behavior is covered by the next start checks in the PR.
test("strict CMS and sitemap readers throw instead of returning a fallback", async () => {
  const { readFile } = await import("node:fs/promises");
  const queries = await readFile(new URL("./queries.ts", import.meta.url), "utf8");
  const posts = await readFile(new URL("./posts.ts", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("./sitemap.ts", import.meta.url), "utf8");

  const strictLookup = queries.slice(
    queries.indexOf("export async function queryRoutedContentByPath("),
    queries.indexOf("export async function queryRoutedContentByPathOrFallback"),
  );
  assert.match(strictLookup, /throw new Error\("CMS database is not configured"\)/);
  assert.doesNotMatch(strictLookup, /withCMS/);

  const sitemapPosts = posts.slice(posts.indexOf("export async function publishedCmsSitemapEntries"));
  assert.match(sitemapPosts, /throw new Error\("CMS database is not configured"\)/);
  assert.doesNotMatch(sitemapPosts, /withCMS/);

  const overrides = sitemap.slice(sitemap.indexOf("export async function getSitemapOverrides"));
  assert.match(overrides, /throw new Error\("CMS database is not configured"\)/);
  assert.doesNotMatch(sitemap, /withCMS/);
});

test("Places reads throw on a missing key instead of returning fallback reviews", async () => {
  const previousKey = process.env.GOOGLE_PLACES_API_KEY;
  delete process.env.GOOGLE_PLACES_API_KEY;
  try {
    const { getDisplayedGoogleReviews } = await import("../google-reviews");
    // The exported reader catches the failure; at runtime it must reach connection().
    await withPhase(undefined, async () => {
      await assert.rejects(() => getDisplayedGoogleReviews(), CONNECTION_OUTSIDE_REQUEST);
    });
    // During the build it returns the designed fallback.
    await withPhase("phase-production-build", async () => {
      const result = await getDisplayedGoogleReviews();
      assert.equal(result.meta.reviewCount, null);
    });
  } finally {
    if (previousKey !== undefined) process.env.GOOGLE_PLACES_API_KEY = previousKey;
  }
});
