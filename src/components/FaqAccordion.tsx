"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import type { FAQ } from "@/components/FAQSection";

interface FaqAccordionProps {
  faqs: FAQ[];
  title?: string;
  subtitle?: string;
}

export default function FaqAccordion({
  faqs,
  title = "Frequently Asked Questions",
  subtitle = "Clear answers on pricing, implementation timelines, integrations, and data privacy",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-black tracking-[0.2em] uppercase text-xs mb-2">
          <HelpCircle size={14} /> FAQs
        </span>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
          {subtitle}
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <article
              key={faq.question}
              className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0b1224] shadow-sm overflow-hidden transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-blue-600 dark:text-blue-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`px-6 transition-all duration-200 ${
                  isOpen ? "pb-5 block" : "hidden"
                }`}
              >
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
