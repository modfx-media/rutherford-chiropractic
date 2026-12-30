import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chronic-pain-relief-with-massage-therapy-in-murfreesboro/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Chronic Pain Relief With Massage Therapy in Murfreesboro"

export async function generateMetadata() {
  return metadataWithCMS("/chronic-pain-relief-with-massage-therapy-in-murfreesboro/");
}

function PageContent() {
  const post = getBlogPost("chronic-pain-relief-with-massage-therapy-in-murfreesboro")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chronic-pain-relief-with-massage-therapy-in-murfreesboro/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chronic-pain-relief-with-massage-therapy-in-murfreesboro/">
      <PageContent />
    </CMSRoute>
  );
}
