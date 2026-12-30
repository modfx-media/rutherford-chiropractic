import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /choosing-spine-doctor-after-sports-injury/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Choosing a Spine Doctor in Murfreesboro After a Sports Injury"

export async function generateMetadata() {
  return metadataWithCMS("/choosing-spine-doctor-after-sports-injury/");
}

function PageContent() {
  const post = getBlogPost("choosing-spine-doctor-after-sports-injury")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/choosing-spine-doctor-after-sports-injury/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/choosing-spine-doctor-after-sports-injury/">
      <PageContent />
    </CMSRoute>
  );
}
