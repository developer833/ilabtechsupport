import type { Metadata } from "next";
import { ShieldPage, shieldMetadata } from "@/components/pages/shield";

export const metadata: Metadata = shieldMetadata("ar");

export default function Page() {
  return <ShieldPage locale="ar" />;
}
