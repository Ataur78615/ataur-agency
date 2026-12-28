"use client";

import Link from "next/link";
import { Building2, HeartPulse, GraduationCap, ShoppingBag, Home, Rocket, Store, ArrowRight, type LucideIcon } from "lucide-react";
import { INDUSTRIES_DATA } from "@/lib/agencyData";

const industryIcons: Record<string, LucideIcon> = {
  hospitality: Building2,
  healthcare: HeartPulse,
  education: GraduationCap,
  ecommerce: ShoppingBag,
  "real-estate": Home,
  startups: Rocket,
  smb: Store,
};

export default function IndustrySolutions() {
  return (
    <section
      id="industries"
      className="py-24 bg-white dark:bg-[#050816] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
              Industry Solutions
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Tailored Systems for High-Growth Sectors
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              We solve sector-specific bottlenecks—from hotel OTA dependency and clinic appointment friction to e-commerce speed and SaaS MVP architecture.
            </p>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold shrink-0 w-fit"
          >
            All Industry Solutions <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((ind) => {
            const Icon = industryIcons[ind.slug] || Building2;
            const detailHref = ["real-estate", "hospitality", "healthcare", "education", "ecommerce", "startups"].includes(ind.slug)
              ? `/industries/${ind.slug}`
              : `/industries#${ind.slug}`;
            return (
              <article
                key={ind.slug}
                className="p-6 rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex flex-col justify-between hover:border-blue-500/40 transition-all space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black">{ind.name}</h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {ind.tagline}
                  </p>
                  <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-white/10 text-xs">
                    <p className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                      Problem Solved
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">{ind.problems[0]}</p>
                    <p className="font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider text-[10px] pt-1">
                      Our Solution
                    </p>
                    <p className="text-slate-800 dark:text-slate-100 font-medium">{ind.solutions[0]}</p>
                  </div>
                </div>

                <Link
                  href={detailHref}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1.5 hover:underline"
                >
                  Explore {ind.name} <ArrowRight size={13} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
