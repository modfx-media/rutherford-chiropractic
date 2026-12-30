import { ConditionPageTemplate } from "../../_ui/conditions/ConditionPageTemplate";
import { JsonLdBlocks } from "../../_lib/JsonLdBlocks";
import { conditionMetadata, conditionJsonLd } from "../../_lib/conditions-seo";
import { getCondition } from "../../_lib/conditions";
import { metadataWithCMS } from "@/lib/cms/metadata";
import { CMSRoute } from "@/lib/cms/CMSRoute";

// Route: /degenerative-disc-disease/
// Category: condition (new taxonomy, not on the live WordPress origin)

const condition = getCondition("degenerative-disc-disease")!;

export async function generateMetadata() {
  return metadataWithCMS(`/${condition.slug}/`, conditionMetadata(condition));
}

function PageContent() {
  return (
    <>
      <JsonLdBlocks blocks={conditionJsonLd(condition)} />
      <ConditionPageTemplate condition={condition} />
    </>
  );
}

export const revalidate = 3600;

export default function Page() {
  return (
    <CMSRoute path="/degenerative-disc-disease/">
      <PageContent />
    </CMSRoute>
  );
}
