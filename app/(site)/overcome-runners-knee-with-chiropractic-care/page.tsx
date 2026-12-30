import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /overcome-runners-knee-with-chiropractic-care/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Overcome Runner’s Knee with Chiropractic Care"

export async function generateMetadata() {
  return metadataWithCMS("/overcome-runners-knee-with-chiropractic-care/");
}

function PageContent() {
  const post = getBlogPost("overcome-runners-knee-with-chiropractic-care")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/overcome-runners-knee-with-chiropractic-care/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/overcome-runners-knee-with-chiropractic-care/">
      <PageContent />
    </CMSRoute>
  );
}
