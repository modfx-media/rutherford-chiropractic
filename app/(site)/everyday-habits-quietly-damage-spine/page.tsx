import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /everyday-habits-quietly-damage-spine/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Everyday Habits That Quietly Damage Your Spine in Murfreesboro"

export async function generateMetadata() {
  return metadataWithCMS("/everyday-habits-quietly-damage-spine/");
}

function PageContent() {
  const post = getBlogPost("everyday-habits-quietly-damage-spine")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/everyday-habits-quietly-damage-spine/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/everyday-habits-quietly-damage-spine/">
      <PageContent />
    </CMSRoute>
  );
}
