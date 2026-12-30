import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /how-spinal-decompression-can-alleviate-pain-from-work-related-injuries/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "How Spinal Decompression Can Alleviate Pain from Work-Related Injuries"

export async function generateMetadata() {
  return metadataWithCMS("/how-spinal-decompression-can-alleviate-pain-from-work-related-injuries/");
}

function PageContent() {
  const post = getBlogPost("how-spinal-decompression-can-alleviate-pain-from-work-related-injuries")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/how-spinal-decompression-can-alleviate-pain-from-work-related-injuries/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/how-spinal-decompression-can-alleviate-pain-from-work-related-injuries/">
      <PageContent />
    </CMSRoute>
  );
}
