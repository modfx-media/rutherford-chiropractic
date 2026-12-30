import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chiropractic-care-and-spinal-decompression/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Relieve Pain and Restore Wellness with Chiropractic Care and Spinal Decompression"

export async function generateMetadata() {
  return metadataWithCMS("/chiropractic-care-and-spinal-decompression/");
}

function PageContent() {
  const post = getBlogPost("chiropractic-care-and-spinal-decompression")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chiropractic-care-and-spinal-decompression/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chiropractic-care-and-spinal-decompression/">
      <PageContent />
    </CMSRoute>
  );
}
