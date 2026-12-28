import type { Metadata } from "next";
import IndustryDetailTemplate from "@/components/templates/IndustryDetailTemplate";
import { INDUSTRIES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const industry = INDUSTRIES_DATA.find((i) => i.slug === "healthcare")!;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Clinic Appointment Automation & Healthcare AI Workflows",
    description:
      "Zero missed appointments—automated doctor slot booking, Google Calendar syncing, WhatsApp patient reminders, and clinic queue workflows.",
    canonicalPath: "/industries/healthcare",
    keywords: [
      "Clinic Appointment Automation",
      "Healthcare WhatsApp Reminder Automation",
      "Clinic Website Development",
      "Healthcare Local SEO India",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function HealthcareIndustryPage() {
  return <IndustryDetailTemplate industry={industry} />;
}
