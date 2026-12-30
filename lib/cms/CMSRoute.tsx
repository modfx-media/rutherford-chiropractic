import { cmsPath } from "./path";
import { queryRoutedContentByPathOrFallback } from "./queries";
import { RenderRoutedContent } from "./RenderRoutedContent";

/** `/blog/[slug]` renders the CMS article itself so the response stays 200. */
function blogArticleRoute(path: string): boolean {
  const normalized = cmsPath(path);
  return Boolean(normalized && /^\/blog\/[^/]+$/.test(normalized));
}

/**
 * Page-level CMS overlay. Each public page passes its own path, so the response
 * stays static and cacheable. Drafts are served by `/next/draft`, not here.
 */
export async function CMSRoute({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}) {
  const routed = await queryRoutedContentByPathOrFallback(path);

  // Post URLs are rendered by /[slug] and /blog/[slug]. Overlaying them here
  // painted the article twice and skipped the Ranked cover fallback.
  if (!routed || blogArticleRoute(path) || routed.collection === "posts") {
    return <>{children}</>;
  }

  return <RenderRoutedContent routed={routed} fallback={children} />;
}
