import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import Contact from "@/components/Contact";
import JsonLd from "@/components/seo/JsonLd";
import { Globe, ArrowRight, Clock, CheckCircle2 } from "lucide-react";
import {
  PRICING_TIERS,
  SERVICE_PAGES_DATA,
  type CountryLandingConfig,
} from "@/lib/agencyData";
import { ORG_ID, SITE_URL } from "@/lib/seo-config";

export default function CountryLandingTemplate({
  country,
}: {
  country: CountryLandingConfig;
}) {
  const isIndia = country.slug === "india";
  const services = country.featuredServices
    .map((slug) => SERVICE_PAGES_DATA[slug])
    .filter(Boolean);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: `Ataur Agency — ${country.countryName}`,
        description: country.subheadline,
        url: `${SITE_URL}/${country.slug}`,
        about: { "@id": ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: country.countryName,
            item: `${SITE_URL}/${country.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <JsonLd data={schema} />
      <Navbar />
      <main className="pt-28">
        <header className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Globe size={13} /> Serving {country.countryName} • {country.currencyLabel}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight max-w-4xl leading-tight">
            {country.headline}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {country.subheadline}
          </p>
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 max-w-3xl space-y-2 text-sm">
            <p className="text-slate-700 dark:text-slate-200">{country.localContext}</p>
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
              <Clock size={13} /> {country.timezoneNote}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#enquiry-form"
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-2"
            >
              Book a Free Consultation <ArrowRight size={14} />
            </a>
            <Link
              href="/pricing"
              className="px-6 py-3.5 rounded-xl border border-slate-300 dark:border-white/15 text-xs font-bold"
            >
              View {country.currencyLabel} Starting Pricing
            </Link>
          </div>
        </header>

        {/* Localized Services & Pricing Context */}
        <section className="py-16 bg-slate-50 dark:bg-[#070b18] border-y border-slate-200 dark:border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <h2 className="text-2xl sm:text-3xl font-black">
              Key Services & Starting Scope for {country.countryName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 hover:border-blue-500/40 space-y-2"
                >
                  <h3 className="text-lg font-black">{svc.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {svc.description}
                  </p>
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="p-5 rounded-2xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 space-y-2"
                >
                  <h3 className="font-bold text-sm">{tier.name}</h3>
                  <p className="text-2xl font-black text-blue-600 dark:text-blue-400">
                    {isIndia
                      ? `₹${tier.startingInr.toLocaleString("en-IN")}`
                      : `$${tier.startingUsd.toLocaleString("en-US")}`}
                  </p>
                  <p className="text-[11px] text-slate-500">{tier.billingNote}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5 pt-1">
                    <CheckCircle2 size={13} className="text-emerald-500" /> Timeline: {tier.timeline}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQSection
          faqs={country.faqs}
          title={`${country.countryName} Engagement FAQs`}
          subtitle="Clear details on communication, pricing, and delivery"
        />
        <Contact defaultCountry={country.countryName} />
      </main>
      <Footer />
    </div>
  );
}
