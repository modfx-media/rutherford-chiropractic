import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { LivePreviewListener } from "@/lib/cms/LivePreviewListener";
import { cmsPath, publicPath } from "@/lib/cms/path";
import { queryDraftRoutedContentByPath } from "@/lib/cms/queries";
import { RenderRoutedContent } from "@/lib/cms/RenderRoutedContent";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type PageProps = { params: Promise<{ path?: string[] }> };

/**
 * Draft preview. The proxy rewrites public page requests that carry the draft
 * cookie here, so public pages never call draftMode() and stay cacheable.
 */
export default async function DraftPreviewPage({ params }: PageProps) {
  const { path = [] } = await params;
  const publicDest = publicPath(`/${path.join("/")}`) ?? "/";
  const unavailable = `${publicDest}?cms_draft=off`;

  const draft = await draftMode();
  if (!draft.isEnabled) redirect(unavailable);

  const routed = await queryDraftRoutedContentByPath(cmsPath(publicDest) ?? "/");
  if (!routed) redirect(unavailable);

  return (
    <>
      <LivePreviewListener />
      <RenderRoutedContent routed={routed} fallback={null} />
    </>
  );
}
