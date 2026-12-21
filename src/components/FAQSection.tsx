"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { HelpCircle } from "lucide-react";
import { SITE_URL, safeJsonLd } from "@/lib/seo-config";

export interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
  subtitle?: string;
}

export default function FAQSection({
  faqs,
  title = "Frequently Asked Questions",
  subtitle = "Direct answers to common questions about our services and micro-apps",
}: FAQSectionProps) {
  const pathname = usePathname() || "/";

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}${pathname}#faqpage`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "WebPage",
        url: `${SITE_URL}${pathname}`,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".faq-answer"],
        },
      },
    ],
  };

  return (
    <section className="py-20 relative z-10 bg-transparent text-gray-900 dark:text-white border-t border-black/5 dark:border-white/5 transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schemaData) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-black tracking-[0.2em] uppercase text-xs mb-3">
            <HelpCircle size={14} /> FAQs
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-3 tracking-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 font-medium">
            {subtitle}
          </p>
        </div>

        {/* Answer-First visible cards so search engines & AI crawlers index every Q&A in SSR HTML */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <article
              key={index}
              className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                {faq.question}
              </h3>
              <p className="faq-answer text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
