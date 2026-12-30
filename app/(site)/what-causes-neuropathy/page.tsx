import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /what-causes-neuropathy/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "What Causes Neuropathy?"

export async function generateMetadata() {
  return metadataWithCMS("/what-causes-neuropathy/");
}

function PageContent() {
  const post = getBlogPost("what-causes-neuropathy")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/what-causes-neuropathy/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/what-causes-neuropathy/">
      <PageContent />
    </CMSRoute>
  );
}
