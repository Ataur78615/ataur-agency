import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import ServiceSchema from "@/components/ServiceSchema";
import { CheckCircle2, ArrowRight, Layers, MessageCircle } from "lucide-react";
import type { ServiceDetailSpec } from "@/lib/agencyData";
import { SITE_URL } from "@/lib/seo-config";

interface ServiceDetailTemplateProps {
  spec: ServiceDetailSpec;
}

export default function ServiceDetailTemplate({ spec }: ServiceDetailTemplateProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <Navbar />
      <main className="pt-28 pb-20">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-b border-slate-200 dark:border-white/10">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
              <Layers size={13} /> {spec.division}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              {spec.title}
            </h1>
            <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">
              {spec.headline}
            </p>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {spec.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent(spec.title)}`}
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-2"
              >
                Book a Free Consultation <ArrowRight size={14} />
              </Link>
              <a
                href={`https://wa.me/917250570798?text=${encodeURIComponent(
                  `Hello Ataur Agency, I would like a quote for ${spec.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#25D366] text-white text-xs font-bold inline-flex items-center gap-2"
              >
                <MessageCircle size={15} /> WhatsApp Our Team
              </a>
            </div>
          </div>
        </section>

        {/* Benefits & Deliverables */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-7 rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-4">
            <h2 className="text-2xl font-black">Business Benefits</h2>
            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
              {spec.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-4">
            <h2 className="text-2xl font-black">Key Deliverables</h2>
            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
              {spec.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="p-7 rounded-3xl bg-slate-50 dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-black">Technologies & Tools Used</h2>
              <div className="flex flex-wrap gap-2 mt-3">
                {spec.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/pricing"
              className="px-5 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold shrink-0 w-fit"
            >
              View Pricing & Scope →
            </Link>
          </div>
        </section>

        <FAQSection
          faqs={spec.faqs}
          title={`${spec.title} FAQs`}
          subtitle="Direct answers to common client questions"
        />
      </main>
      <Footer />
      <ServiceSchema
        serviceType={spec.title}
        description={spec.description}
        url={`${SITE_URL}/services/${spec.slug}`}
        faqs={spec.faqs}
      />
    </div>
  );
}
