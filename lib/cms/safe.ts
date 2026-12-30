import { connection } from "next/server";

/** True while `next build` is prerendering. There is no request to defer to, so fallbacks are allowed. */
export function isProductionBuild(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build";
}

/**
 * Run a CMS read and fall back when it fails.
 *
 * At runtime the fallback render calls `connection()` first, which makes that
 * render dynamic so the fallback is never written to the ISR cache. During ISR
 * background regeneration `connection()` throws, the regeneration fails, and
 * Next keeps serving the last good page. During `next build` there is no
 * request, so the fallback is returned directly and the build still succeeds;
 * the route's `revalidate` window regenerates it once the database is reachable.
 */
export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    console.error("[cms]", error);
    if (!isProductionBuild()) await connection();
    return fallback;
  }
}
