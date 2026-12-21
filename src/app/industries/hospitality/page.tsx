import type { Metadata } from "next";
import IndustryDetailTemplate from "@/components/templates/IndustryDetailTemplate";
import { INDUSTRIES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const industry = INDUSTRIES_DATA.find((i) => i.slug === "hospitality")!;

export const metadata: Metadata = buildPageMetadata({
  title: "Hotels & Hospitality Websites and Direct Booking Systems",
  description: industry.tagline,
  canonicalPath: "/industries/hospitality",
  keywords: ["Hotel Website Development", "Hospitality Booking Portal", "Hotel Local SEO"],
  ogImage: `${SITE_URL}/og`,
});

export default function HospitalityIndustryPage() {
  return <IndustryDetailTemplate industry={industry} />;
}
