import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["website-security-hardening"];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Website Security Hardening — Input Validation, Rate Limiting & CSP",
    description: spec.description,
    canonicalPath: "/services/website-security-hardening",
    keywords: [
      "Website Security Hardening India",
      "Next.js Security Headers CSP",
      "API Rate Limiting & RBAC Fixes",
      "OWASP Web App Hardening",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function WebsiteSecurityHardeningPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
