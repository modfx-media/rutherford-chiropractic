import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { BlogPostTemplate } from "../../_ui/blog/BlogPostTemplate";
import { getBlogPost } from "../../_lib/blog";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";


export const revalidate = 3600;
// Route: /sciatica-while-driving-seat-setup-posture-treatment/
// Category: blog-post (Blog post)
// Source sitemap: post-sitemap.xml
// Live title: "Sciatica While Driving in Murfreesboro: Seat Setup, Posture, Treatment"

export async function generateMetadata() {
  return metadataWithCMS("/sciatica-while-driving-seat-setup-posture-treatment/");
}

function PageContent() {
  const post = getBlogPost("sciatica-while-driving-seat-setup-posture-treatment")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/sciatica-while-driving-seat-setup-posture-treatment/")} />
      <BlogPostTemplate post={post} />
    </>
  );
}

export default function Page() {
  return (
    <CMSRoute path="/sciatica-while-driving-seat-setup-posture-treatment/">
      <PageContent />
    </CMSRoute>
  );
}
