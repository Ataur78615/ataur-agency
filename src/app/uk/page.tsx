import type { Metadata } from "next";
import CountryLandingTemplate from "@/components/templates/CountryLandingTemplate";
import { COUNTRY_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const country = COUNTRY_PAGES_DATA["uk"];

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Web Development, SEO & Automation for UK Businesses",
  description: country.subheadline,
  canonicalPath: "/uk",
  keywords: [
    "Next.js Web Agency UK",
    "Technical SEO Services UK",
    "AI Workflow Automation",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function UkPage() {
  return <CountryLandingTemplate country={country} />;
}
