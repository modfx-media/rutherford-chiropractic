import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /preventing-summer-sports-injuries/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Preventing Summer Sports Injuries in Murfreesboro: Warm-Ups and Prehab"

export async function generateMetadata() {
  return metadataWithCMS("/preventing-summer-sports-injuries/");
}

function PageContent() {
  const post = getBlogPost("preventing-summer-sports-injuries")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/preventing-summer-sports-injuries/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/preventing-summer-sports-injuries/">
      <PageContent />
    </CMSRoute>
  );
}
