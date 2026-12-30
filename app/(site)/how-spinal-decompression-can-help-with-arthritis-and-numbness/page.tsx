import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /how-spinal-decompression-can-help-with-arthritis-and-numbness/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "How Spinal Decompression Can Help with Arthritis and Numbness"

export async function generateMetadata() {
  return metadataWithCMS("/how-spinal-decompression-can-help-with-arthritis-and-numbness/");
}

function PageContent() {
  const post = getBlogPost("how-spinal-decompression-can-help-with-arthritis-and-numbness")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/how-spinal-decompression-can-help-with-arthritis-and-numbness/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/how-spinal-decompression-can-help-with-arthritis-and-numbness/">
      <PageContent />
    </CMSRoute>
  );
}
