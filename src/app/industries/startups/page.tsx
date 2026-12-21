import type { Metadata } from "next";
import IndustryDetailTemplate from "@/components/templates/IndustryDetailTemplate";
import { INDUSTRIES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const industry = INDUSTRIES_DATA.find((i) => i.slug === "startups")!;

export const metadata: Metadata = buildPageMetadata({
  title: "Startups & SaaS MVP Engineering, Auth & Payment Systems",
  description: industry.tagline,
  canonicalPath: "/industries/startups",
  keywords: ["Startup MVP Development India", "SaaS Application Development", "Next.js Engineering Agency"],
  ogImage: `${SITE_URL}/og`,
});

export default function StartupsIndustryPage() {
  return <IndustryDetailTemplate industry={industry} />;
}
