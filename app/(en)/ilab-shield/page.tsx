import type { Metadata } from "next";
import { ShieldPage, shieldMetadata } from "@/components/pages/shield";

export const metadata: Metadata = shieldMetadata("en");

export default function Page() {
  return <ShieldPage locale="en" />;
}
