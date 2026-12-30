import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chronic-spine-pain-relief-with-rehab-care-in-murfreesboro/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Chronic Spine Pain Relief With Rehab Care in Murfreesboro"

export async function generateMetadata() {
  return metadataWithCMS("/chronic-spine-pain-relief-with-rehab-care-in-murfreesboro/");
}

function PageContent() {
  const post = getBlogPost("chronic-spine-pain-relief-with-rehab-care-in-murfreesboro")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chronic-spine-pain-relief-with-rehab-care-in-murfreesboro/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chronic-spine-pain-relief-with-rehab-care-in-murfreesboro/">
      <PageContent />
    </CMSRoute>
  );
}
