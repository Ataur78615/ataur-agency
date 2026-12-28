import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import SeoSchema from "@/components/seo/SeoSchema";
import FaqAccordion from "@/components/FaqAccordion";
import {
  AutomationDetailBody,
  AutomationHeroVisual,
} from "@/components/AutomationDetailSections";
import { CheckCircle2, AlertCircle, ArrowRight, MessageCircle } from "lucide-react";
import type { IndustrySpec } from "@/lib/agencyData";
import { getAutomationSpecByRoute } from "@/lib/automation3dData";
import { ORG_ID, SITE_URL } from "@/lib/seo-config";

export default function IndustryDetailTemplate({
  industry,
}: {
  industry: IndustrySpec;
}) {
  const pagePath = `/industries/${industry.slug}`;
  const automationSpec = getAutomationSpecByRoute(pagePath);
  const waPrefill = automationSpec
    ? automationSpec.whatsappPrefill
    : `Hello Ataur Agency Team! I want to discuss digital & automation solutions for ${industry.name}.`;

  const fallbackSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${industry.name} Digital & Technology Solutions`,
        description: industry.tagline,
        provider: { "@id": ORG_ID },
        url: `${SITE_URL}${pagePath}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Industries",
            item: `${SITE_URL}/industries`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: industry.name,
            item: `${SITE_URL}${pagePath}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      {automationSpec ? (
        <SeoSchema
          pageUrl={`${SITE_URL}${pagePath}`}
          title={automationSpec.title}
          description={automationSpec.directAnswerSummary}
          serviceType={`${industry.name} AI Automation & Technology Solutions`}
          platforms={automationSpec.platforms}
          howToSteps={automationSpec.howToSteps}
          faqs={automationSpec.faqs}
          breadcrumbs={[
            { name: "Home", url: SITE_URL },
            { name: "Industries", url: `${SITE_URL}/industries` },
            { name: automationSpec.title, url: `${SITE_URL}${pagePath}` },
          ]}
        />
      ) : (
        <JsonLd data={fallbackSchema} />
      )}
      <Navbar />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <header
          className={
            automationSpec
              ? "grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-8 border-b border-slate-200 dark:border-white/10"
              : "space-y-4 max-w-3xl"
          }
        >
          <div className={automationSpec ? "lg:col-span-6 space-y-4" : "space-y-4"}>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Industry Solution
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              {automationSpec
                ? automationSpec.title
                : `${industry.name} Technology & Growth Solutions`}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {industry.tagline}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent(
                  automationSpec ? automationSpec.title : industry.name
                )}`}
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-2"
              >
                {automationSpec ? "Book This Automation" : "Book a Free Consultation"}{" "}
                <ArrowRight size={14} />
              </Link>
              <a
                href={`https://wa.me/917250570798?text=${encodeURIComponent(waPrefill)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#25D366] text-white text-xs font-bold inline-flex items-center gap-2"
              >
                <MessageCircle size={15} />{" "}
                {automationSpec ? automationSpec.whatsappButtonLabel : "WhatsApp Our Team"}
              </a>
            </div>
          </div>

          {automationSpec && (
            <div className="lg:col-span-6">
              <AutomationHeroVisual spec={automationSpec} />
            </div>
          )}
        </header>

        {automationSpec && (
          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            <AutomationDetailBody spec={automationSpec} />
          </div>
        )}

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-black">Common Industry Bottlenecks</h2>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {industry.problems.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <AlertCircle size={17} className="text-amber-500 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-black">How Ataur Agency Solves Them</h2>
            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
              {industry.solutions.map((s) => (
                <li key={s} className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="p-7 rounded-3xl bg-slate-50 dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 space-y-4">
          <h2 className="text-lg font-black">Recommended Services for {industry.name}</h2>
          <div className="flex flex-wrap gap-3">
            {industry.recommendedServices.map((svc) => (
              <Link
                key={svc.label}
                href={svc.href}
                className="px-4 py-2.5 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 text-xs font-bold hover:bg-blue-600/20"
              >
                {svc.label} →
              </Link>
            ))}
          </div>
        </section>

        {automationSpec && (
          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            <FaqAccordion
              faqs={automationSpec.faqs}
              title={`${automationSpec.title} FAQs`}
              subtitle="Answers on setup cost, timeline, WhatsApp/CRM workflows, and compliance"
            />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
