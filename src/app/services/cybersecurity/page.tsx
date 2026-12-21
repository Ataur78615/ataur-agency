import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["cybersecurity"];

export const metadata: Metadata = buildPageMetadata({
  title: "Authorized Website Security Audits & Penetration Testing",
  description: spec.description,
  canonicalPath: "/services/cybersecurity",
  keywords: [
    "Authorized Website Security Audits",
    "Authorized Penetration Testing India",
    "Web Application Security Hardening",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function CybersecurityNewPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
