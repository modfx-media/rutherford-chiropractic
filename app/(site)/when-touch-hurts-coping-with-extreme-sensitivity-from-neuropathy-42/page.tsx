import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /when-touch-hurts-coping-with-extreme-sensitivity-from-neuropathy-42/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "When Touch Hurts: Coping with Extreme Sensitivity from Neuropathy"

export async function generateMetadata() {
  return metadataWithCMS("/when-touch-hurts-coping-with-extreme-sensitivity-from-neuropathy-42/");
}

function PageContent() {
  const post = getBlogPost("when-touch-hurts-coping-with-extreme-sensitivity-from-neuropathy-42")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/when-touch-hurts-coping-with-extreme-sensitivity-from-neuropathy-42/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/when-touch-hurts-coping-with-extreme-sensitivity-from-neuropathy-42/">
      <PageContent />
    </CMSRoute>
  );
}
