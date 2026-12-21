import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import { SERVICE_PAGES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const spec = SERVICE_PAGES_DATA["ecommerce-development"];

export const metadata: Metadata = buildPageMetadata({
  title: "E-commerce & Online Storefront Development",
  description: spec.description,
  canonicalPath: "/services/ecommerce-development",
  keywords: [
    "E-commerce Development India",
    "Next.js E-commerce Store",
    "Razorpay Checkout Integration",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function EcommerceDevelopmentPage() {
  return <ServiceDetailTemplate spec={spec} />;
}
