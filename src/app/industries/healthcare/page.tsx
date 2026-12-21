import type { Metadata } from "next";
import IndustryDetailTemplate from "@/components/templates/IndustryDetailTemplate";
import { INDUSTRIES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const industry = INDUSTRIES_DATA.find((i) => i.slug === "healthcare")!;

export const metadata: Metadata = buildPageMetadata({
  title: "Healthcare & Clinic Websites, Local SEO & Appointment Automation",
  description: industry.tagline,
  canonicalPath: "/industries/healthcare",
  keywords: ["Clinic Website Development", "Healthcare Local SEO India", "Appointment Automation"],
  ogImage: `${SITE_URL}/og`,
});

export default function HealthcareIndustryPage() {
  return <IndustryDetailTemplate industry={industry} />;
}
