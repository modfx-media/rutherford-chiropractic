import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /sports-injury-chiropractor-mufreesboro-tn/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Sports Injury Chiropractor Mufreesboro TN"

export async function generateMetadata() {
  return metadataWithCMS("/sports-injury-chiropractor-mufreesboro-tn/");
}

function PageContent() {
  const post = getBlogPost("sports-injury-chiropractor-mufreesboro-tn")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/sports-injury-chiropractor-mufreesboro-tn/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/sports-injury-chiropractor-mufreesboro-tn/">
      <PageContent />
    </CMSRoute>
  );
}
