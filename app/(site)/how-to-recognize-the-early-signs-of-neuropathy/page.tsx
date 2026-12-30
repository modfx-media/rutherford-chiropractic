import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /how-to-recognize-the-early-signs-of-neuropathy/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "How to Recognize the Early Signs of Neuropathy"

export async function generateMetadata() {
  return metadataWithCMS("/how-to-recognize-the-early-signs-of-neuropathy/");
}

function PageContent() {
  const post = getBlogPost("how-to-recognize-the-early-signs-of-neuropathy")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/how-to-recognize-the-early-signs-of-neuropathy/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/how-to-recognize-the-early-signs-of-neuropathy/">
      <PageContent />
    </CMSRoute>
  );
}
