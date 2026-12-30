import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chiropractic-care-for-disc-injuries/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Chiropractic Care for Disc Injuries"

export async function generateMetadata() {
  return metadataWithCMS("/chiropractic-care-for-disc-injuries/");
}

function PageContent() {
  const post = getBlogPost("chiropractic-care-for-disc-injuries")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chiropractic-care-for-disc-injuries/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chiropractic-care-for-disc-injuries/">
      <PageContent />
    </CMSRoute>
  );
}
