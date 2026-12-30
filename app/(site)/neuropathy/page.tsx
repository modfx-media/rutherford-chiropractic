import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { ServicePageTemplate } from "../../_ui/services/ServicePageTemplate";
import { getServicePage } from "../../_lib/services";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /neuropathy/
// Category: core-service (Core service page)
// Source sitemap: page-sitemap.xml
// Live title: "Neuropathy in Murfreesboro | Nerve Pain Relief & Therapy"

const service = getServicePage("neuropathy");

export async function generateMetadata() {
  return metadataWithCMS("/neuropathy/");
}

function PageContent() {
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/neuropathy/")} />
      <ServicePageTemplate data={service} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/neuropathy/">
      <PageContent />
    </CMSRoute>
  );
}
