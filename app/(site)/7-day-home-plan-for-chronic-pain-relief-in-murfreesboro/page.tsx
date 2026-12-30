import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /7-day-home-plan-for-chronic-pain-relief-in-murfreesboro/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "7-Day Home Plan for Chronic Pain Relief in Murfreesboro"

export async function generateMetadata() {
  return metadataWithCMS("/7-day-home-plan-for-chronic-pain-relief-in-murfreesboro/");
}

function PageContent() {
  const post = getBlogPost("7-day-home-plan-for-chronic-pain-relief-in-murfreesboro")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/7-day-home-plan-for-chronic-pain-relief-in-murfreesboro/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/7-day-home-plan-for-chronic-pain-relief-in-murfreesboro/">
      <PageContent />
    </CMSRoute>
  );
}
