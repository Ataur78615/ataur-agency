"use client";

import Link from "next/link";
import { Code2, Workflow, TrendingUp, Handshake, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Custom Software & Web Engineering",
    desc: "We build maintainable Next.js websites, e-commerce storefronts, booking systems, and custom CRM/ERP portals tailored around your exact business rules.",
  },
  {
    icon: TrendingUp,
    title: "Performance Marketing & Technical SEO",
    desc: "We align search architecture, Google Business Profile visibility, and Google/Meta paid acquisition around qualified business enquiries—not vanity clicks.",
  },
  {
    icon: Workflow,
    title: "AI & n8n Process Automation",
    desc: "We connect your web forms, ads, WhatsApp, and CRM workflows so leads receive fast acknowledgements and your team spends less time on manual entry.",
  },
  {
    icon: Handshake,
    title: "Long-Term Technology Partnerships",
    desc: "From initial discovery through launch, security hardening, and iterative improvements, we operate as an accountable engineering partner.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-[#050816] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
              About Ataur Agency
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Practical Technology & Growth Engineering for Modern Businesses
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Founded by MD Ataur Ansari in Jharkhand, India, Ataur Agency partners with ambitious companies across India and international markets—delivering reliable web applications, automated lead pipelines, and search-focused digital growth.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Rather than splitting design, engineering, automation, and marketing across disconnected vendors, we unify them under one structured delivery workflow.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold"
              >
                More About Us <ArrowRight size={14} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-white/15 text-xs font-bold hover:border-blue-500"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-bold">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
