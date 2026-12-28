import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["ai-automation"];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "n8n Workflow Automation Services & AI Engineering",
    description: spec.description,
    canonicalPath: "/services/ai-automation",
    keywords: [
      "n8n Workflow Automation Services",
      "AI Automation Agency",
      "Webhook AI Agent CRM Integration",
      "Business Process Automation India",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function AiAutomationNewPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
