import type { Metadata } from "next";
import {
  servicesIndexMetadata,
  ServicesIndexView,
} from "@/components/service/service-view";

export const metadata: Metadata = servicesIndexMetadata("ar");

export default function Page() {
  return <ServicesIndexView locale="ar" />;
}
