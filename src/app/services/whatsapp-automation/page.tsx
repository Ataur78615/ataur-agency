import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["whatsapp-automation"];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "AI WhatsApp Business Automation Agency in India",
    description: spec.description,
    canonicalPath: "/services/whatsapp-automation",
    keywords: [
      "AI WhatsApp Business Automation Agency in India",
      "WhatsApp Automation Services",
      "WhatsApp Business API n8n",
      "Automated Lead Follow-ups India",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function WhatsappAutomationPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
