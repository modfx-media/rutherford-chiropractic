import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /how-neuropathy-affects-your-sleep/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "How Neuropathy Affects Your Sleep and Tips for Better Rest"

export async function generateMetadata() {
  return metadataWithCMS("/how-neuropathy-affects-your-sleep/");
}

function PageContent() {
  const post = getBlogPost("how-neuropathy-affects-your-sleep")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/how-neuropathy-affects-your-sleep/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/how-neuropathy-affects-your-sleep/">
      <PageContent />
    </CMSRoute>
  );
}
