import React from "react";
import {
  BRAND_NAME,
  ORG_ID,
  PRIMARY_LOCATIONS,
  SITE_URL,
  safeJsonLd,
} from "@/lib/seo-config";
import type { FAQ } from "@/components/FAQSection";
import type { HowToStepSpec } from "@/lib/automation3dData";

interface BreadcrumbEntry {
  name: string;
  url: string;
}

interface SeoSchemaProps {
  pageUrl: string;
  title: string;
  description: string;
  serviceType: string;
  applicationCategory?: string;
  platforms?: string[];
  howToSteps?: HowToStepSpec[];
  faqs?: FAQ[];
  breadcrumbs?: BreadcrumbEntry[];
}

export default function SeoSchema({
  pageUrl,
  title,
  description,
  serviceType,
  applicationCategory = "BusinessApplication",
  platforms = [],
  howToSteps = [],
  faqs = [],
  breadcrumbs = [],
}: SeoSchemaProps) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: title,
      serviceType,
      description,
      url: pageUrl,
      provider: {
        "@id": ORG_ID,
        "@type": "Organization",
        name: BRAND_NAME,
        url: SITE_URL,
      },
      areaServed: [...PRIMARY_LOCATIONS, "United States", "United Kingdom", "UAE", "Australia", "Canada"],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${pageUrl}#software`,
      name: title,
      applicationCategory,
      operatingSystem: "Web, Cloud, WhatsApp Business API",
      description,
      provider: {
        "@id": ORG_ID,
      },
      featureList: platforms.length > 0 ? platforms.join(", ") : serviceType,
      url: pageUrl,
    },
  ];

  if (howToSteps.length > 0) {
    graph.push({
      "@type": "HowTo",
      "@id": `${pageUrl}#howto`,
      name: `How ${title} Works`,
      description,
      step: howToSteps.map((step, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: step.name,
        text: step.text,
      })),
    });
  }

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  if (breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumbs`,
      itemListElement: breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.name,
        item: b.url,
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: safeJsonLd({
          "@context": "https://schema.org",
          "@graph": graph,
        }),
      }}
    />
  );
}
