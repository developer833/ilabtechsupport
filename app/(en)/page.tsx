import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { buildMetadata } from "@/lib/seo";
import { HOME_SEO } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: HOME_SEO.en.title,
  description: HOME_SEO.en.description,
  path: "/",
});

export default function Page() {
  return <HomePage locale="en" />;
}
