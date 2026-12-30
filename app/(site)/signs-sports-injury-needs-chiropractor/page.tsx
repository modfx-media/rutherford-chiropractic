import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /signs-sports-injury-needs-chiropractor/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Signs Your Sports Injury Needs a Chiropractor, Not Just Rest"

export async function generateMetadata() {
  return metadataWithCMS("/signs-sports-injury-needs-chiropractor/");
}

function PageContent() {
  const post = getBlogPost("signs-sports-injury-needs-chiropractor")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/signs-sports-injury-needs-chiropractor/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/signs-sports-injury-needs-chiropractor/">
      <PageContent />
    </CMSRoute>
  );
}
