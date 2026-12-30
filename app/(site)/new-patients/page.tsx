import { jsonLdFor } from "../../_lib/content-map";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { NewPatientsPage } from "../../_ui/utility/NewPatientsPage";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /new-patients/
// Category: utility (Utility page)
// Source sitemap: page-sitemap.xml
// Live title: "New Patients Portal | Rutherford Spine & Wellness"

export async function generateMetadata() {
  return metadataWithCMS("/new-patients/");
}

function PageContent() {
  return (
    <>
      <JsonLdBlocks blocks={jsonLdFor("/new-patients/")} />
      <NewPatientsPage />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/new-patients/">
      <PageContent />
    </CMSRoute>
  );
}
