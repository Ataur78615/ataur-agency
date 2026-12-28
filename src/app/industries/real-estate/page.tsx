import type { Metadata } from "next";
import IndustryDetailTemplate from "@/components/templates/IndustryDetailTemplate";
import { INDUSTRIES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const industry = INDUSTRIES_DATA.find((i) => i.slug === "real-estate")!;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Real Estate AI Automation — Instant WhatsApp Brochures & Site-Visit Booking",
    description:
      "Instant Meta and Google lead replies, WhatsApp project brochure delivery, site-visit calendar booking, and broker CRM routing for real estate builders and brokers.",
    canonicalPath: "/industries/real-estate",
    keywords: [
      "Real Estate AI Automation",
      "Real Estate WhatsApp Automation India",
      "Builder & Broker Site Visit Booking",
      "Meta Ads Real Estate CRM Integration",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function RealEstateIndustryPage() {
  return <IndustryDetailTemplate industry={industry} />;
}
