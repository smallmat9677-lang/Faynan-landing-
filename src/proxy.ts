import { NextResponse, type NextRequest } from "next/server";

/** Sends addresses without a language to /ar or /en, following the browser's first preference. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (/^\/(en|ar)(\/|$)/.test(pathname)) return;

  const preferred = request.headers.get("accept-language")?.trim().toLowerCase() ?? "";
  const url = request.nextUrl.clone();
  url.pathname = `/${preferred.startsWith("ar") ? "ar" : "en"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next.js internals and files with an extension.
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
