import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["web-development"];

export const metadata: Metadata = buildPageMetadata({
  title: "Business Website & Next.js Web Development",
  description: spec.description,
  canonicalPath: "/services/web-development",
  keywords: [
    "Web Development Company India",
    "Website Development Company Ranchi",
    "Next.js Development Agency",
    "Hotel Website Development",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function WebDevelopmentPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
