import type { Metadata } from "next";
import CountryLandingTemplate from "@/components/templates/CountryLandingTemplate";
import { COUNTRY_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const country = COUNTRY_PAGES_DATA["australia"];

export const metadata: Metadata = buildPageMetadata({
  title: "Full-Stack Web Apps, Local SEO & AI Automation for Australia",
  description: country.subheadline,
  canonicalPath: "/australia",
  keywords: [
    "Next.js Development Agency Australia",
    "E-commerce & CRM Engineering",
    "AI Automation Partner",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function AustraliaPage() {
  return <CountryLandingTemplate country={country} />;
}
