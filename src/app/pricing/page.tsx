import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import FAQSection from "@/components/FAQSection";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const pricingFaqs = [
  {
    question: "How much does website development cost in India?",
    answer:
      "Custom Next.js business websites at Ataur Agency start at ₹25,000 INR ($499 USD), while full-stack web apps, booking portals, and e-commerce platforms start at ₹65,000 INR ($1,200 USD) depending on features and integrations.",
  },
  {
    question: "How are payments structured for custom projects?",
    answer:
      "Projects follow transparent milestone billing aligned to written deliverables—starting after scope agreement and progressing through design, staging review, and production launch.",
  },
  {
    question: "Are third-party hosting, domain, and ad spend included?",
    answer:
      "No. Domain registration, cloud hosting/database usage, official WhatsApp API conversation charges, and Google/Meta ad spend are billed directly by the respective providers so you retain full account ownership.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing & Scope — India (INR) & International (USD)",
  description:
    "Transparent starting software, website, e-commerce, and AI automation packages for India (INR) and international clients (USD) with clear inclusions and deliverables.",
  canonicalPath: "/pricing",
  keywords: [
    "Website Development Cost India",
    "Next.js Development Pricing",
    "AI Automation Retainer Pricing",
    "Ataur Agency Pricing",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function PricingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Pricing",
        item: `${SITE_URL}/pricing`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <JsonLd data={schema} />
      <Navbar />
      <main className="pt-28">
        <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Pricing & Scope
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3 mb-4">
            Clear Starting Packages & Custom Quotations
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Compare India (INR) and International (USD) starting estimates, included deliverables, and timelines.
          </p>
        </header>
        <Pricing />
        <FAQSection
          faqs={pricingFaqs}
          title="Pricing & Billing FAQs"
          subtitle="Straightforward answers on project estimates, milestones, and third-party costs"
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
