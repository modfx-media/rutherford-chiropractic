import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /auto-injury-headaches-and-dizziness/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Auto Injury Headaches and Dizziness: Signs You Need a Chiropractor"

export async function generateMetadata() {
  return metadataWithCMS("/auto-injury-headaches-and-dizziness/");
}

function PageContent() {
  const post = getBlogPost("auto-injury-headaches-and-dizziness")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/auto-injury-headaches-and-dizziness/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/auto-injury-headaches-and-dizziness/">
      <PageContent />
    </CMSRoute>
  );
}
