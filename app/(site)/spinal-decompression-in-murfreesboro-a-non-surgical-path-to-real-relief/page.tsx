import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /spinal-decompression-in-murfreesboro-a-non-surgical-path-to-real-relief/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Spinal Decompression in Murfreesboro - A Non-Surgical Path to Real Relief"

export async function generateMetadata() {
  return metadataWithCMS("/spinal-decompression-in-murfreesboro-a-non-surgical-path-to-real-relief/");
}

function PageContent() {
  const post = getBlogPost("spinal-decompression-in-murfreesboro-a-non-surgical-path-to-real-relief")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/spinal-decompression-in-murfreesboro-a-non-surgical-path-to-real-relief/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/spinal-decompression-in-murfreesboro-a-non-surgical-path-to-real-relief/">
      <PageContent />
    </CMSRoute>
  );
}
