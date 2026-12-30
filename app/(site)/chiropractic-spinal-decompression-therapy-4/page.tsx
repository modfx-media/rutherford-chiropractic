import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chiropractic-spinal-decompression-therapy-4/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Chiropractic Spinal Decompression Therapy"

export async function generateMetadata() {
  return metadataWithCMS("/chiropractic-spinal-decompression-therapy-4/");
}

function PageContent() {
  const post = getBlogPost("chiropractic-spinal-decompression-therapy-4")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chiropractic-spinal-decompression-therapy-4/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chiropractic-spinal-decompression-therapy-4/">
      <PageContent />
    </CMSRoute>
  );
}
