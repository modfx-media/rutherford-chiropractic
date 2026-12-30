import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chronic-pain-care-tips-for-murfreesboro-patients/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Chronic Pain Care Tips for Murfreesboro Patients"

export async function generateMetadata() {
  return metadataWithCMS("/chronic-pain-care-tips-for-murfreesboro-patients/");
}

function PageContent() {
  const post = getBlogPost("chronic-pain-care-tips-for-murfreesboro-patients")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chronic-pain-care-tips-for-murfreesboro-patients/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chronic-pain-care-tips-for-murfreesboro-patients/">
      <PageContent />
    </CMSRoute>
  );
}
