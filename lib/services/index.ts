import { REVIEWS, type Review } from "../reviews";
import { BRAND_ORDER } from "./brands";
import { ANDROID_BRAND_PAGES } from "./pages/android-brands";
import { DEVICE_PAGES } from "./pages/devices";
import { IPHONE_CORE_PAGES } from "./pages/iphone-core";
import { IPHONE_MORE_PAGES } from "./pages/iphone-more";
import { PIXEL_ANDROID_PAGES } from "./pages/pixel-android";
import { SAMSUNG_PAGES } from "./pages/samsung";
import { SERVICE_SLUGS } from "./slugs";
import type { BrandId, ServicePage } from "./types";

export type { ServicePage } from "./types";

export const SERVICE_PAGES: ServicePage[] = [
  ...IPHONE_CORE_PAGES,
  ...IPHONE_MORE_PAGES,
  ...SAMSUNG_PAGES,
  ...PIXEL_ANDROID_PAGES,
  ...ANDROID_BRAND_PAGES,
  ...DEVICE_PAGES,
];

const BY_SLUG = new Map(SERVICE_PAGES.map((p) => [p.slug, p]));

// Fail the build if the slug list (used by the proxy) and the pages drift,
// or if a page points at a page that does not exist.
{
  const listed = new Set<string>(SERVICE_SLUGS);
  const problems = [
    ...SERVICE_PAGES.filter((p) => !listed.has(p.slug)).map((p) => `not in slugs.ts: ${p.slug}`),
    ...SERVICE_SLUGS.filter((s) => !BY_SLUG.has(s)).map((s) => `no page for: ${s}`),
    ...SERVICE_PAGES.flatMap((p) =>
      [...p.related, ...(p.parent ? [p.parent] : [])]
        .filter((r) => !BY_SLUG.has(r))
        .map((r) => `${p.slug} links to missing ${r}`),
    ),
  ];
  if (BY_SLUG.size !== SERVICE_PAGES.length) problems.push("duplicate slug");
  if (problems.length) throw new Error(`Service pages: ${problems.join("; ")}`);
}

export function getServicePage(slug: string) {
  return BY_SLUG.get(slug);
}

/** Hub pages in display order. */
export const HUB_PAGES = SERVICE_PAGES.filter((p) => p.kind === "hub").sort(
  (a, b) => BRAND_ORDER.indexOf(a.brand) - BRAND_ORDER.indexOf(b.brand),
);

export function childPages(slug: string) {
  return SERVICE_PAGES.filter((p) => p.parent === slug);
}

const ANDROID_FAMILY = new Set<BrandId>(["samsung", "pixel", "android", "huawei", "xiaomi", "oneplus"]);

/**
 * All Google reviews, most relevant to this page first: same repair type and
 * same device count most, then the same phone family. Nothing is filtered
 * out or changed.
 */
export function reviewsFor(page: Pick<ServicePage, "brand" | "topic">): Review[] {
  const score = (r: Review) => {
    let s = 0;
    if (page.topic !== "general" && r.topics?.includes(page.topic)) s += 3;
    if (r.brands?.includes(page.brand)) s += 3;
    else if (ANDROID_FAMILY.has(page.brand) && r.brands?.some((b) => ANDROID_FAMILY.has(b))) s += 1;
    return s;
  };
  return REVIEWS.map((r, i) => ({ r, i, s: score(r) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.r);
}
