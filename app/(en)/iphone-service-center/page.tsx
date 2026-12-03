import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { buildMetadata } from "@/lib/seo";
import { HOME_SEO } from "@/lib/site";

// Same content as the homepage (as on the original site). Canonical points at
// "/" so search engines consolidate signals on a single URL.
export const metadata: Metadata = buildMetadata({
  title: HOME_SEO.en.title,
  description: HOME_SEO.en.description,
  path: "/iphone-service-center",
  canonical: "/",
});

export default function Page() {
  return <HomePage locale="en" />;
}
