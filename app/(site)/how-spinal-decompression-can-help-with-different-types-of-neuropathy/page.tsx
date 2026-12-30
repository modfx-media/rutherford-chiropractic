import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /how-spinal-decompression-can-help-with-different-types-of-neuropathy/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "How Spinal Decompression Can Help with Different Types of Neuropathy"

export async function generateMetadata() {
  return metadataWithCMS("/how-spinal-decompression-can-help-with-different-types-of-neuropathy/");
}

function PageContent() {
  const post = getBlogPost("how-spinal-decompression-can-help-with-different-types-of-neuropathy")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/how-spinal-decompression-can-help-with-different-types-of-neuropathy/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/how-spinal-decompression-can-help-with-different-types-of-neuropathy/">
      <PageContent />
    </CMSRoute>
  );
}
