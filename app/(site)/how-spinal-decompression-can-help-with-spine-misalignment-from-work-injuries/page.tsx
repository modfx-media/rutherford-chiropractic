import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /how-spinal-decompression-can-help-with-spine-misalignment-from-work-injuries/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "How Spinal Decompression Can Help with Spine Misalignment from Work Injuries"

export async function generateMetadata() {
  return metadataWithCMS("/how-spinal-decompression-can-help-with-spine-misalignment-from-work-injuries/");
}

function PageContent() {
  const post = getBlogPost("how-spinal-decompression-can-help-with-spine-misalignment-from-work-injuries")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/how-spinal-decompression-can-help-with-spine-misalignment-from-work-injuries/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/how-spinal-decompression-can-help-with-spine-misalignment-from-work-injuries/">
      <PageContent />
    </CMSRoute>
  );
}
