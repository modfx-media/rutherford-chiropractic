import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chronic-pain-warning-signs-when-to-seek-imaging/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Chronic Pain Red Flags in Murfreesboro: When Chiropractors Should Refer"

export async function generateMetadata() {
  return metadataWithCMS("/chronic-pain-warning-signs-when-to-seek-imaging/");
}

function PageContent() {
  const post = getBlogPost("chronic-pain-warning-signs-when-to-seek-imaging")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chronic-pain-warning-signs-when-to-seek-imaging/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chronic-pain-warning-signs-when-to-seek-imaging/">
      <PageContent />
    </CMSRoute>
  );
}
