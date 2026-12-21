import type { Metadata } from "next";
import CountryLandingTemplate from "@/components/templates/CountryLandingTemplate";
import { COUNTRY_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const country = COUNTRY_PAGES_DATA["india"];

export const metadata: Metadata = buildPageMetadata({
  title: "Web Development, Digital Marketing & AI Automation in India",
  description: country.subheadline,
  canonicalPath: "/india",
  keywords: [
    "Web Development Company India",
    "Website Development Company Ranchi",
    "Digital Marketing Agency Jharkhand",
    "SEO Services India",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function IndiaPage() {
  return <CountryLandingTemplate country={country} />;
}
