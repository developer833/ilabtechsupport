import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { buildMetadata } from "@/lib/seo";
import { HOME_SEO } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: HOME_SEO.ar.title,
  description: HOME_SEO.ar.description,
  path: "/",
  locale: "ar",
});

export default function Page() {
  return <HomePage locale="ar" />;
}
