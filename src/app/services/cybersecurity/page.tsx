import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["cybersecurity"];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Authorized Website Security Audits & OWASP Verification",
    description: spec.description,
    canonicalPath: "/services/cybersecurity",
    keywords: [
      "Authorized Website Security Audits",
      "OWASP Web Security Audit India",
      "Authorized Penetration Testing India",
      "Web Application Security Hardening",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function CybersecurityNewPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
