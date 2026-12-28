import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryAutomationShowcase from "@/components/IndustryAutomationShowcase";
import IndustrySolutions from "@/components/IndustrySolutions";
import Contact from "@/components/Contact";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Industry Solutions — Hospitality, Healthcare, Education, E-commerce & SaaS",
  description:
    "Explore tailored websites, custom software, SEO, and AI automation systems engineered by Ataur Agency for Hotels, Healthcare Clinics, Education, E-commerce, Real Estate, Startups, and SMBs.",
  canonicalPath: "/industries",
  keywords: [
    "Hotel Website Development",
    "Healthcare Clinic SEO & Website",
    "Education Admission Lead Funnels",
    "E-commerce Development India",
    "Startup SaaS MVP Engineering",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function IndustriesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Industries",
        item: `${SITE_URL}/industries`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <JsonLd data={schema} />
      <Navbar />
      <main className="pt-28">
        <header className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Sector Expertise
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3 mb-4">
            Digital Systems Built Around Real Industry Workflows
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Select an industry below to explore how we solve operational bottlenecks with custom websites, automation, and targeted marketing.
          </p>
        </header>
        <IndustryAutomationShowcase />
        <IndustrySolutions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
