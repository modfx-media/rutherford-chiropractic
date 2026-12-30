import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /neuropathy-pain-during-the-busy-season/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Holiday Relief: Managing Neuropathy Pain During the Busy Season"

export async function generateMetadata() {
  return metadataWithCMS("/neuropathy-pain-during-the-busy-season/");
}

function PageContent() {
  const post = getBlogPost("neuropathy-pain-during-the-busy-season")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/neuropathy-pain-during-the-busy-season/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/neuropathy-pain-during-the-busy-season/">
      <PageContent />
    </CMSRoute>
  );
}
