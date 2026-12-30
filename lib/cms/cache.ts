import { unstable_cache } from "next/cache";

/** Every public CMS read carries this tag. Any content save, delete or global change expires all of them. */
export const CMS_TAG = "cms";

/** Hourly ceiling for public CMS reads and the pages and sitemaps that render them. */
export const CMS_REVALIDATE_SECONDS = 3600;

/**
 * Cache a public CMS read. Throwing errors are never cached, so callers wrap the
 * result in `withCMS` outside the cache to keep the designed fallback on DB failures.
 */
export function cachedCmsRead<Args extends unknown[], Result>(
  key: string,
  read: (...args: Args) => Promise<Result>,
  tags: string[] = [CMS_TAG],
): (...args: Args) => Promise<Result> {
  return unstable_cache(read, [key], {
    revalidate: CMS_REVALIDATE_SECONDS,
    tags,
  });
}
