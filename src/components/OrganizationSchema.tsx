import React from "react";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CORE_SERVICES_LIST,
  FOUNDER_NAME,
  ORG_ID,
  PRIMARY_LOCATIONS,
  SITE_URL,
  SOCIAL_PROFILES,
  WEBSITE_ID,
  safeJsonLd,
} from "@/lib/seo-config";

export default function OrganizationSchema() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: BRAND_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/img/brand-logo.jpg`,
        image: `${SITE_URL}/og`,
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ranchi & Bokaro",
          addressRegion: "Jharkhand",
          addressCountry: "IN",
        },
        areaServed: PRIMARY_LOCATIONS,
        founder: {
          "@type": "Person",
          name: FOUNDER_NAME,
        },
        sameAs: SOCIAL_PROFILES,
        knowsAbout: [
          "Website Development",
          "Web Application Development",
          "Mobile App Development",
          "Digital Marketing",
          "SEO and Performance Marketing",
          "AI Automation and n8n Workflows",
          "SaaS Products and Micro-Apps Marketplace",
        ],
        makesOffer: CORE_SERVICES_LIST.map((svc) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: svc.name,
            description: svc.summary,
            url: `${SITE_URL}${svc.path}`,
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: BRAND_NAME,
        publisher: {
          "@id": ORG_ID,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/apps?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schemaData) }}
    />
  );
}
