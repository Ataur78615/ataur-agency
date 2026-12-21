import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["digital-marketing"];

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Marketing & Performance Advertising",
  description: spec.description,
  canonicalPath: "/services/digital-marketing",
  keywords: [
    "Digital Marketing Agency Jharkhand",
    "Performance Marketing India",
    "Google Ads & Meta Ads Management",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function DigitalMarketingPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
