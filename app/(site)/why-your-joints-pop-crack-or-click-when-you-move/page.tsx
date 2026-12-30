import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /why-your-joints-pop-crack-or-click-when-you-move/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Why Your Joints Pop, Crack, or Click When You Move"

export async function generateMetadata() {
  return metadataWithCMS("/why-your-joints-pop-crack-or-click-when-you-move/");
}

function PageContent() {
  const post = getBlogPost("why-your-joints-pop-crack-or-click-when-you-move")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/why-your-joints-pop-crack-or-click-when-you-move/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/why-your-joints-pop-crack-or-click-when-you-move/">
      <PageContent />
    </CMSRoute>
  );
}
