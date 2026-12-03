import { NextResponse, type NextRequest } from "next/server";
import { SERVICE_SLUGS } from "./lib/services/slugs";
import { BRANCHES } from "./lib/site";

/**
 * Real 404s for unknown service and branch slugs. With Cache Components the
 * page's `notFound()` runs after the 200 status has been sent, so unknown
 * slugs are rewritten to an unmatched route before rendering starts.
 */
const SLUGS: Record<string, Set<string>> = {
  services: new Set<string>(SERVICE_SLUGS),
  locations: new Set(BRANCHES.map((b) => b.id)),
};

export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split("/").filter(Boolean);
  if (parts[0] === "ar") parts.shift();
  const [section, slug] = parts;
  if (SLUGS[section]?.has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_unknown-page", request.url));
}

export const config = {
  matcher: [
    "/services/:slug",
    "/locations/:slug",
    "/ar/services/:slug",
    "/ar/locations/:slug",
  ],
};
