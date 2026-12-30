import type { MetadataRoute } from "next";
import { ORIGIN, ROUTES } from "./_lib/content-map";
import { CONDITIONS } from "./_lib/conditions";
import { PSEO_COMBINATIONS } from "./_lib/pseo/combinations";
import { getCustomPseoContent } from "./_lib/pseo/city-content";
import { getPublishedBlogSlugs } from "@/lib/ranked/posts";
import { publishedCmsSitemapEntries } from "@/lib/cms/posts";
import { getSitemapOverrides } from "@/lib/cms/sitemap";
import { isProductionBuild } from "@/lib/cms/safe";

export const revalidate = 3600;

/**
 * Single indexable sitemap at `/sitemap.xml`.
 * Migrated WordPress page and post URLs stay here (they are real pages, not
 * the old Yoast sitemap files). Condition × neighborhood URLs are included
 * only when they have hand-written city copy. Fragment-only neighborhood
 * pages and the audience cartesian product are noindex and omitted.
 * `lastModified` for migrated routes is taken from Yoast's original
 * `<lastmod>` timestamp so we don't reset freshness signals on migration.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const migrated = ROUTES.map((r) => {
    const url = `${ORIGIN}${r.path}`;
    const lastModified = r.lastmod ? new Date(r.lastmod) : undefined;
    const priority =
      r.category === "home"
        ? 1
        : r.category === "core-service"
          ? 0.9
          : r.category === "utility"
            ? 0.6
            : r.category === "blog-index"
              ? 0.7
              : r.category === "location-landing"
                ? 0.7
                : 0.5;
    const changeFrequency =
      r.category === "blog-post"
        ? ("monthly" as const)
        : r.category === "home"
          ? ("weekly" as const)
          : ("monthly" as const);
    return { url, lastModified, changeFrequency, priority };
  });

  const conditions = CONDITIONS.map((c) => ({
    url: `${ORIGIN}/${c.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const pseo = PSEO_COMBINATIONS.filter((combo) =>
    getCustomPseoContent(combo.conditionSlug, combo.neighborhoodSlug),
  ).map((combo) => ({
    url: `${ORIGIN}/${combo.conditionSlug}/${combo.neighborhoodSlug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const areasWeServe = [
    {
      url: `${ORIGIN}/areas-we-serve/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${ORIGIN}/sitemap/`,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    },
  ];

  const designed = [...migrated, ...conditions, ...pseo, ...areasWeServe]

  // Strict reads. At runtime a failed Ranked or CMS read throws, the sitemap
  // regeneration fails, and Next keeps serving the previous complete sitemap.
  // Only `next build` may fall back to the designed URL list, so a build with an
  // unreachable database still succeeds.
  let rankedSlugs: string[]
  let cmsPosts: Awaited<ReturnType<typeof publishedCmsSitemapEntries>>
  let overrides: Awaited<ReturnType<typeof getSitemapOverrides>>
  try {
    rankedSlugs = await getPublishedBlogSlugs()
    cmsPosts = await publishedCmsSitemapEntries()
    overrides = await getSitemapOverrides()
  } catch (error) {
    if (!isProductionBuild()) throw error
    console.error("[sitemap] read failed during build, using the designed URL list", error)
    return designed
  }

  const ranked = rankedSlugs.map((slug) => ({
    url: `${ORIGIN}/${slug}/`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }))

  const entries = [...designed, ...ranked]
  const seen = new Set(entries.map((entry) => entry.url))
  for (const post of cmsPosts) {
    if (seen.has(post.url)) continue
    seen.add(post.url)
    entries.push({
      url: post.url,
      lastModified: post.lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })
  }

  return entries.flatMap((entry) => {
    const override = overrides.get(entry.url)
    if (override?.exclude) return []
    const lastModified =
      override?.lastModified ??
      ("lastModified" in entry ? entry.lastModified : undefined)
    return [
      {
        ...entry,
        lastModified,
      },
    ]
  })
}
