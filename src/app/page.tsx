import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Services from "@/components/Services";
import IndustryAutomationShowcase from "@/components/IndustryAutomationShowcase";
import IndustrySolutions from "@/components/IndustrySolutions";
import Projects from "@/components/Projects";
import ProcessSection from "@/components/ProcessSection";
import ClientWhispers from "@/components/ClientWhispers";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Metadata } from "next";
import { buildPageMetadata, SITE_URL } from "@/lib/seo-config";
import { INITIAL_APPS_CATALOG } from "@/lib/appsCatalog";

const homepageFaqs = [
  {
    question: "How much does website development cost in India?",
    answer:
      "A custom Next.js business website typically starts at ₹25,000 INR ($499 USD) depending on page count, custom UI, and integrations. Full-stack web applications, e-commerce stores, and booking systems start at ₹65,000 INR ($1,200 USD) based on scoped modules.",
  },
  {
    question: "How long does it take to build a business website?",
    answer:
      "Most custom business websites take 2 to 4 weeks from discovery and architecture alignment through design, development, QA testing, and production launch.",
  },
  {
    question: "Does Ataur Agency provide international services?",
    answer:
      "Yes. Based in Jharkhand, India, Ataur Agency serves clients across India, the United States, the United Kingdom, the United Arab Emirates, Australia, and Canada with scheduled time-zone overlap and transparent USD or INR milestone billing.",
  },
  {
    question: "What is WhatsApp business automation and how can AI automation help?",
    answer:
      "WhatsApp and n8n workflow automation connect your website forms and ad campaigns directly to instant enquiry acknowledgements, lead qualification, CRM syncing, and team notifications—eliminating manual follow-up delays.",
  },
  {
    question: "Can Ataur Agency build custom CRM software and hotel booking websites?",
    answer:
      "Yes. We build custom RBAC CRM/ERP dashboards, multi-tenant SaaS products, and direct hotel booking platforms designed to reduce third-party booking commissions.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title:
    "Ataur Agency — We Build. We Automate. We Grow. | Web Development, AI Automation & Marketing",
  description:
    "Premium digital growth & technology partner helping ambitious businesses across India, USA, UK, UAE, Australia & Canada build high-performance websites, AI automation, and digital marketing systems.",
  canonicalPath: "/",
  keywords: [
    "Web Development Company India",
    "Next.js Development Agency",
    "AI Automation Agency",
    "Website Development Company Ranchi",
    "Digital Marketing Agency Jharkhand",
    "Hotel Website Development",
    "WhatsApp Automation Services",
    "Custom CRM Development",
    "SEO Services India",
    "Web Development Agency Dubai",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main>
        {/* B. Hero Section */}
        <Hero />

        {/* C. Trust & Expertise */}
        <TrustBar />

        {/* D. About Ataur Agency */}
        <About />

        {/* E. Main Services (3 Divisions) */}
        <Services />

        {/* Industry AI Automation 3D Showcases */}
        <IndustryAutomationShowcase />

        {/* F. Industry Solutions */}
        <IndustrySolutions />

        {/* G. Portfolio & Case Studies */}
        <Projects />

        {/* H. Process Section */}
        <ProcessSection />

        {/* I. Client Delivery & Standards */}
        <ClientWhispers />

        {/* J. Pricing (INR & USD) */}
        <Pricing />

        {/* Preserved Micro-Apps Marketplace Spotlight */}
        <section className="py-20 bg-white dark:bg-[#050816] border-b border-slate-200/80 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl p-8 md:p-10 bg-slate-50 dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                    Internal Products • SaaS Micro-Apps
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black mt-1">
                    Explore the Ataur Agency Apps Marketplace
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    10 installable PWA business and productivity utilities with interactive live demos and lifetime software licenses starting at ₹99.
                  </p>
                </div>
                <Link
                  href="/apps"
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shrink-0 w-fit"
                >
                  Open Apps Marketplace →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {INITIAL_APPS_CATALOG.map((app) => (
                  <Link
                    key={app.slug}
                    href={`/apps/${app.slug}`}
                    className="p-3 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-blue-500/40 transition-colors"
                  >
                    <p className="font-bold text-xs truncate">{app.name}</p>
                    <p className="text-[11px] text-blue-600 dark:text-blue-400 font-bold mt-0.5">
                      ₹{app.price} • Live Demo
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* K. Final Conversion + Lead Generation Form */}
        <Contact />

        {/* Answer-First AEO FAQs */}
        <FAQSection
          faqs={homepageFaqs}
          title="Frequently Asked Questions"
          subtitle="Clear, factual answers on website cost, timelines, international delivery, and automation"
        />
      </main>
      {/* L. Professional Footer */}
      <Footer />
    </div>
  );
}
