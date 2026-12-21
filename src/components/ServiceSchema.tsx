import React from "react";
import { ORG_ID, PRIMARY_LOCATIONS, safeJsonLd } from "@/lib/seo-config";
import type { FAQ } from "@/components/FAQSection";

interface ServiceSchemaProps {
  serviceType: string;
  description: string;
  url: string;
  faqs?: FAQ[];
}

export default function ServiceSchema({
  serviceType,
  description,
  url,
  faqs,
}: ServiceSchemaProps) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: serviceType,
      serviceType,
      provider: {
        "@id": ORG_ID,
      },
      areaServed: PRIMARY_LOCATIONS,
      description,
      url,
    },
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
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

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schemaData) }}
    />
  );
}
