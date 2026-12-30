import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { getLocationPage } from "../../_lib/locations";
import { LocationPageTemplate } from "../../_ui/locations/LocationPageTemplate";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /auto-injuries-woodbury-tn/
// Category: location-landing (Location landing page)
// Source sitemap: page-sitemap.xml
// Live title: "Woodbury Auto Injuries - Chiropractic Murfreesboro TN"
export async function generateMetadata() {
  return metadataWithCMS("/auto-injuries-woodbury-tn/");
}

function PageContent() {
  const data = getLocationPage("auto-injuries-woodbury-tn")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/auto-injuries-woodbury-tn/")} />
      <LocationPageTemplate data={data} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/auto-injuries-woodbury-tn/">
      <PageContent />
    </CMSRoute>
  );
}
