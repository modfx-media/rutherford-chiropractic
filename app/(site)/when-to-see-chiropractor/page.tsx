import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /when-to-see-chiropractor/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Chronic Pain? When to See a Chiropractor in Murfreesboro"

export async function generateMetadata() {
  return metadataWithCMS("/when-to-see-chiropractor/");
}

function PageContent() {
  const post = getBlogPost("when-to-see-chiropractor")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/when-to-see-chiropractor/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/when-to-see-chiropractor/">
      <PageContent />
    </CMSRoute>
  );
}
