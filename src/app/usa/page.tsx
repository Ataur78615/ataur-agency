import type { Metadata } from "next";
import CountryLandingTemplate from "@/components/templates/CountryLandingTemplate";
import { COUNTRY_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const country = COUNTRY_PAGES_DATA["usa"];

export const metadata: Metadata = buildPageMetadata({
  title: "Remote Next.js Development & AI Automation for US Businesses",
  description: country.subheadline,
  canonicalPath: "/usa",
  keywords: [
    "Next.js Development Agency USA",
    "AI Automation Agency Remote",
    "Custom SaaS MVP Engineering",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function UsaPage() {
  return <CountryLandingTemplate country={country} />;
}
