import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["ai-automation"];

export const metadata: Metadata = buildPageMetadata({
  title: "AI Automation & n8n Workflow Engineering",
  description: spec.description,
  canonicalPath: "/services/ai-automation",
  keywords: [
    "AI Automation Agency",
    "n8n Workflow Automation India",
    "Business Process Automation",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function AiAutomationNewPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
