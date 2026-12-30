import { revalidatePath, revalidateTag } from "next/cache";
import { CMS_TAG } from "./cache";
import { publicPath } from "./path";

type RevalidateContext = Record<string, unknown> | null | undefined;

type PathDoc = { path?: string | null; slug?: string | null } | null | undefined;

export function docPath(doc: PathDoc): string | null {
  if (!doc) return null;
  if (typeof doc.path === "string" && doc.path) return doc.path;
  if (typeof doc.slug === "string" && doc.slug) return doc.slug === "home" ? "/" : `/${doc.slug}`;
  return null;
}

/** Expires every cached CMS read, the collection's own tag, and each public page it touched. */
export function revalidateCmsCollection(
  collection: "pages" | "posts" | "media",
  docs: PathDoc[],
  context?: RevalidateContext,
): void {
  if (context?.disableRevalidate) return;
  try {
    revalidateTag(CMS_TAG, "max");
    revalidateTag(`${CMS_TAG}:${collection}`, "max");
    const paths = new Set(
      docs.map((doc) => publicPath(docPath(doc))).filter((path): path is string => Boolean(path)),
    );
    for (const path of paths) revalidatePath(path);
  } catch (error) {
    console.error(`[cms] revalidate ${collection} failed`, error);
  }
}

/** Globals render in the shared layout, so every public page is affected. */
export function revalidateCmsGlobal(context?: RevalidateContext): void {
  if (context?.disableRevalidate) return;
  try {
    revalidateTag(CMS_TAG, "max");
    revalidatePath("/", "layout");
  } catch (error) {
    console.error("[cms] revalidate global failed", error);
  }
}
