import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["custom-software-development"];

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Software, CRM, ERP & SaaS Development",
  description: spec.description,
  canonicalPath: "/services/custom-software-development",
  keywords: [
    "Custom CRM Development",
    "SaaS Application Development India",
    "Custom ERP & Business Management Systems",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function CustomSoftwarePage() {
  return <ServiceDetailTemplate spec={spec} />;
}
