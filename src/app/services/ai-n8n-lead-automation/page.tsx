import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["ai-n8n-lead-automation"];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "AI Customer Support & Lead Follow-up Automation (24/7 AI Triage)",
    description: spec.description,
    canonicalPath: "/services/ai-n8n-lead-automation",
    keywords: [
      "AI Customer Support Automation",
      "Automated Lead Follow-ups India",
      "24/7 AI Enquiry Triage n8n",
      "WhatsApp & CRM Lead Qualification",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function AiLeadFollowupAutomationPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
