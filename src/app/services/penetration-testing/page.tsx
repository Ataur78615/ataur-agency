import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["penetration-testing"];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Authorized Penetration Testing — Scoped OWASP Security Testing",
    description: spec.description,
    canonicalPath: "/services/penetration-testing",
    keywords: [
      "Authorized Penetration Testing India",
      "OWASP Top 10 Security Testing",
      "Web Application VAPT Service",
      "Scoped API Security Audit",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function PenetrationTestingPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
