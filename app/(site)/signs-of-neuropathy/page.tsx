import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /signs-of-neuropathy/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Recognizing the Early Warning Signs of Neuropathy That Often Go Unnoticed"

export async function generateMetadata() {
  return metadataWithCMS("/signs-of-neuropathy/");
}

function PageContent() {
  const post = getBlogPost("signs-of-neuropathy")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/signs-of-neuropathy/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/signs-of-neuropathy/">
      <PageContent />
    </CMSRoute>
  );
}
