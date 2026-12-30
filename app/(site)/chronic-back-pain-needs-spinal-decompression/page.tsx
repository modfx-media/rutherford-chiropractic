import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chronic-back-pain-needs-spinal-decompression/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Why Your Chronic Back Pain May Need Spinal Decompression"

export async function generateMetadata() {
  return metadataWithCMS("/chronic-back-pain-needs-spinal-decompression/");
}

function PageContent() {
  const post = getBlogPost("chronic-back-pain-needs-spinal-decompression")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chronic-back-pain-needs-spinal-decompression/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chronic-back-pain-needs-spinal-decompression/">
      <PageContent />
    </CMSRoute>
  );
}
