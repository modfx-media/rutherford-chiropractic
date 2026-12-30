import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /stop-losing-sleep-the-real-reason-your-shoulder-pain-wont-let-you-rest/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Stop Losing Sleep: The Real Reason Your Shoulder Pain Won’t Let You Rest"

export async function generateMetadata() {
  return metadataWithCMS("/stop-losing-sleep-the-real-reason-your-shoulder-pain-wont-let-you-rest/");
}

function PageContent() {
  const post = getBlogPost("stop-losing-sleep-the-real-reason-your-shoulder-pain-wont-let-you-rest")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/stop-losing-sleep-the-real-reason-your-shoulder-pain-wont-let-you-rest/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/stop-losing-sleep-the-real-reason-your-shoulder-pain-wont-let-you-rest/">
      <PageContent />
    </CMSRoute>
  );
}
