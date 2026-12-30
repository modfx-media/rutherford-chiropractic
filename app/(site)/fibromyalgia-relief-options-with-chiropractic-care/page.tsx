import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /fibromyalgia-relief-options-with-chiropractic-care/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Fibromyalgia Relief Options With Chiropractic Care"

export async function generateMetadata() {
  return metadataWithCMS("/fibromyalgia-relief-options-with-chiropractic-care/");
}

function PageContent() {
  const post = getBlogPost("fibromyalgia-relief-options-with-chiropractic-care")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/fibromyalgia-relief-options-with-chiropractic-care/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/fibromyalgia-relief-options-with-chiropractic-care/">
      <PageContent />
    </CMSRoute>
  );
}
