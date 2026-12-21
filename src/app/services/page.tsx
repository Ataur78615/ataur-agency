import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import SEOKeywords from "@/components/SEOKeywords";
import FAQSection from "@/components/FAQSection";
import ServiceSchema from "@/components/ServiceSchema";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Metadata } from "next";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const servicesFaqs = [
  {
    question: "What IT and digital marketing services does Ataur Agency offer?",
    answer:
      "Ataur Agency delivers Next.js website development, custom web and mobile applications, SEO and Google Business Profile optimization, Meta and Google Ads performance marketing, n8n AI workflow automation, cybersecurity audits, and ready-to-use SaaS micro-apps.",
  },
  {
    question: "Do you build custom websites for businesses in Ranchi, Bokaro, and across India?",
    answer:
      "Yes. While headquartered in Jharkhand (Ranchi, Bokaro, and Jamshedpur), we architect and deploy fast, SEO-ready websites and enterprise web applications for businesses across India and internationally.",
  },
  {
    question: "Can I combine custom agency services with your Micro-Apps Marketplace?",
    answer:
      "Yes. You can start immediately with our ₹99–₹199 PWA utility apps in the /apps marketplace or hire our engineering team for custom CRM, e-commerce, and AI automation integrations.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "IT Solutions, Web Development, SEO & AI Automation Services",
  description:
    "Explore Ataur Agency services: custom Next.js website & app development, SEO, Google Business Profile, Meta/Google Ads, n8n AI automation, and cybersecurity audits.",
  canonicalPath: "/services",
  keywords: [
    "Ataur Agency Services",
    "Next.js Web Development India",
    "AI Automation n8n Agency",
    "Performance Marketing Ranchi Bokaro",
    "Google Business Profile Optimization",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#030303] text-gray-900 dark:text-white">
      <Navbar />
      <main className="pt-28">
        <header className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-8">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Ataur Agency • Ranchi & Bokaro, Jharkhand
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3 mb-4">
            Full-Stack Web Development, Digital Marketing & AI Automation Services
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-6">
            From high-converting Next.js websites and local SEO to 24/7 n8n WhatsApp automation and our{" "}
            <Link href="/apps" className="text-blue-600 dark:text-blue-400 font-bold underline">
              10-App SaaS Marketplace
            </Link>
            , we engineer measurable digital growth.
          </p>
        </header>

        <Services />
        <SEOKeywords />
        <FAQSection
          faqs={servicesFaqs}
          title="Services Frequently Asked Questions"
          subtitle="Clear answers on timelines, custom engineering, and digital marketing deliverables"
        />
      </main>
      <Footer />
      <ServiceSchema
        serviceType="Full-Stack Web Development, Digital Marketing & AI Automation"
        description="Custom Next.js web applications, SEO, performance marketing, n8n AI automation, and SaaS micro-apps by Ataur Agency."
        url={`${SITE_URL}/services`}
        faqs={servicesFaqs}
      />
    </div>
  );
}
