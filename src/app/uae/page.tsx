import type { Metadata } from "next";
import CountryLandingTemplate from "@/components/templates/CountryLandingTemplate";
import { COUNTRY_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const country = COUNTRY_PAGES_DATA["uae"];

export const metadata: Metadata = buildPageMetadata({
  title: "Web Development Agency Dubai & UAE | WhatsApp Automation & Marketing",
  description: country.subheadline,
  canonicalPath: "/uae",
  keywords: [
    "Web Development Agency Dubai",
    "WhatsApp Automation Services UAE",
    "Hospitality & Real Estate Web Development",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function UaePage() {
  return <CountryLandingTemplate country={country} />;
}
