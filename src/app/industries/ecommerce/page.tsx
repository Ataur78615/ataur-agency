import type { Metadata } from "next";
import IndustryDetailTemplate from "@/components/templates/IndustryDetailTemplate";
import { INDUSTRIES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const industry = INDUSTRIES_DATA.find((i) => i.slug === "ecommerce")!;

export const metadata: Metadata = buildPageMetadata({
  title: "E-commerce & Retail Storefront Engineering & Paid Growth",
  description: industry.tagline,
  canonicalPath: "/industries/ecommerce",
  keywords: ["E-commerce Development India", "Custom Online Store Next.js", "Retail Performance Ads"],
  ogImage: `${SITE_URL}/og`,
});

export default function EcommerceIndustryPage() {
  return <IndustryDetailTemplate industry={industry} />;
}
