import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["seo"];

export const metadata: Metadata = buildPageMetadata({
  title: "SEO, Local SEO, AEO & GEO Optimization Services",
  description: spec.description,
  canonicalPath: "/services/seo",
  keywords: [
    "SEO Services India",
    "Local SEO Ranchi Bokaro Jharkhand",
    "Answer Engine Optimization AEO",
    "Generative Engine Optimization GEO",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function SeoServicePage() {
  return <ServiceDetailTemplate spec={spec} />;
}
