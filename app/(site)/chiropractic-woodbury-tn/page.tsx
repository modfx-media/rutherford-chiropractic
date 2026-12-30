import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { getLocationPage } from "../../_lib/locations";
import { LocationPageTemplate } from "../../_ui/locations/LocationPageTemplate";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /chiropractic-woodbury-tn/
// Category: location-landing (Location landing page)
// Source sitemap: page-sitemap.xml
// Live title: "Woodbury Chiropractic - Chiropractic Murfreesboro TN"
export async function generateMetadata() {
  return metadataWithCMS("/chiropractic-woodbury-tn/");
}

function PageContent() {
  const data = getLocationPage("chiropractic-woodbury-tn")!;
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/chiropractic-woodbury-tn/")} />
      <LocationPageTemplate data={data} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/chiropractic-woodbury-tn/">
      <PageContent />
    </CMSRoute>
  );
}
