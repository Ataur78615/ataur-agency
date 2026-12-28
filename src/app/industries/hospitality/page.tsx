import type { Metadata } from "next";
import IndustryDetailTemplate from "@/components/templates/IndustryDetailTemplate";
import { INDUSTRIES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const industry = INDUSTRIES_DATA.find((i) => i.slug === "hospitality")!;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Hotel Management Automation (HMS) & Direct Booking Systems",
    description:
      "24/7 room booking WhatsApp replies, guest pre-arrival check-in automation, direct hotel booking portals, and housekeeping staff task routing.",
    canonicalPath: "/industries/hospitality",
    keywords: [
      "Hotel Management Automation",
      "HMS Automation India",
      "Hotel Website Development",
      "Hotel Check-in WhatsApp Automation",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function HospitalityIndustryPage() {
  return <IndustryDetailTemplate industry={industry} />;
}
