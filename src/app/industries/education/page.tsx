import type { Metadata } from "next";
import IndustryDetailTemplate from "@/components/templates/IndustryDetailTemplate";
import { INDUSTRIES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const industry = INDUSTRIES_DATA.find((i) => i.slug === "education")!;

export const metadata: Metadata = buildPageMetadata({
  title: "Education & Institute Websites and Admission Lead Automation",
  description: industry.tagline,
  canonicalPath: "/industries/education",
  keywords: ["Education Website Development", "Institute Lead Generation", "WhatsApp Admission Flows"],
  ogImage: `${SITE_URL}/og`,
});

export default function EducationIndustryPage() {
  return <IndustryDetailTemplate industry={industry} />;
}
