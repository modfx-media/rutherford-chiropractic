import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { ServicePageTemplate } from "../../_ui/services/ServicePageTemplate";
import { getServicePage } from "../../_lib/services";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /auto-injuries/
// Category: core-service (Core service page)
// Source sitemap: page-sitemap.xml
// Live title: "Auto Injuries - Chiropractic Murfreesboro TN"

const service = getServicePage("auto-injuries");

export async function generateMetadata() {
  return metadataWithCMS("/auto-injuries/");
}

function PageContent() {
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/auto-injuries/")} />
      <ServicePageTemplate data={service} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/auto-injuries/">
      <PageContent />
    </CMSRoute>
  );
}
