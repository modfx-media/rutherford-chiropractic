import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { isAdminHostname, isProductionSiteHost, siteApex } from "./lib/cms/url";

/** Set by draftMode().enable() in /next/preview. Presence means a draft preview session. */
const DRAFT_COOKIE = "__prerender_bypass";
/** Written by the draft route when a page has no draft, so the public page is served. */
const DRAFT_OFF_PARAM = "cms_draft";

function hostnameOf(request: NextRequest): string {
  return (request.headers.get("host") ?? "").split(":")[0]?.toLowerCase() ?? "";
}

/** Payload admin, its API, and Next assets. Everything else on this host is off. */
function isAdminAppPath(pathname: string): boolean {
  return (
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/next/")
  );
}

/** Public HTML pages only. Files such as /sitemap.xml and /robots.txt keep their own routes. */
function isPublicPagePath(pathname: string): boolean {
  if (isAdminAppPath(pathname)) return false;
  const last = pathname.split("/").filter(Boolean).pop() ?? "";
  return !last.includes(".");
}

function wantsDraft(request: NextRequest): boolean {
  if (!request.cookies.has(DRAFT_COOKIE)) return false;
  return request.nextUrl.searchParams.get(DRAFT_OFF_PARAM) !== "off";
}

export function proxy(request: NextRequest) {
  const hostname = hostnameOf(request);
  const { pathname, search } = request.nextUrl;

  if (isAdminHostname(hostname)) {
    if (!isAdminAppPath(pathname)) {
      return NextResponse.redirect(new URL(`/admin${search}`, request.url));
    }
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  if (isProductionSiteHost(hostname)) {
    const apexOrigin = `https://${siteApex()}`;
    const proto = (request.headers.get("x-forwarded-proto") ?? "")
      .split(",")[0]
      ?.trim()
      .toLowerCase();
    const isWww = hostname.startsWith("www.");
    const isInsecure = proto === "http";
    const legacyHome = pathname === "/home.html" || pathname === "/home.html/";

    if (legacyHome || isWww || isInsecure) {
      const destPath = legacyHome ? "/" : pathname;
      return NextResponse.redirect(new URL(`${destPath}${search}`, apexOrigin), 301);
    }
  }

  if (isPublicPagePath(pathname) && wantsDraft(request)) {
    return NextResponse.rewrite(new URL(`/next/draft${pathname}${search}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp4|webm)$).*)",
  ],
};
