import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chiropractic-relief-for-headaches-and-pain/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Chiropractic Relief for Headaches and Pain"

export async function generateMetadata() {
  return metadataWithCMS("/chiropractic-relief-for-headaches-and-pain/");
}

function PageContent() {
  const post = getBlogPost("chiropractic-relief-for-headaches-and-pain")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chiropractic-relief-for-headaches-and-pain/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chiropractic-relief-for-headaches-and-pain/">
      <PageContent />
    </CMSRoute>
  );
}
