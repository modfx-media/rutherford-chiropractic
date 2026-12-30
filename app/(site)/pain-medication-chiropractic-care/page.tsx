import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /pain-medication-chiropractic-care/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Reducing Reliance on Pain Medication: Chiropractic Care and Safe Tapering"

export async function generateMetadata() {
  return metadataWithCMS("/pain-medication-chiropractic-care/");
}

function PageContent() {
  const post = getBlogPost("pain-medication-chiropractic-care")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/pain-medication-chiropractic-care/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/pain-medication-chiropractic-care/">
      <PageContent />
    </CMSRoute>
  );
}
