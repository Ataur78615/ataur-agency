import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["business-process-automation"];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Business Process Automation — Invoices, CRM & Database Syncing",
    description: spec.description,
    canonicalPath: "/services/business-process-automation",
    keywords: [
      "Business Process Automation India",
      "Automated GST Invoice Generation",
      "Google Sheets Database Sync n8n",
      "Workflow Automation Agency India",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function BusinessProcessAutomationPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
