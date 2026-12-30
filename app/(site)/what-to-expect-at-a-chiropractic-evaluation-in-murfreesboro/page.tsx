import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /what-to-expect-at-a-chiropractic-evaluation-in-murfreesboro/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "What to Expect at a Chiropractic Evaluation in Murfreesboro"

export async function generateMetadata() {
  return metadataWithCMS("/what-to-expect-at-a-chiropractic-evaluation-in-murfreesboro/");
}

function PageContent() {
  const post = getBlogPost("what-to-expect-at-a-chiropractic-evaluation-in-murfreesboro")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/what-to-expect-at-a-chiropractic-evaluation-in-murfreesboro/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/what-to-expect-at-a-chiropractic-evaluation-in-murfreesboro/">
      <PageContent />
    </CMSRoute>
  );
}
