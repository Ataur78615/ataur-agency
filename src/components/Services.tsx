"use client";

import Link from "next/link";
import { ArrowRight, Code2, TrendingUp, Cpu, type LucideIcon } from "lucide-react";
import { SERVICE_DIVISIONS } from "@/lib/agencyData";

const divisionIcons: Record<string, LucideIcon> = {
  technology: Code2,
  growth: TrendingUp,
  "automation-security": Cpu,
};

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-slate-50 dark:bg-[#070b18] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
              Main Services
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Three Integrated Divisions Built for Business Growth
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              Every service includes clear scope, defined deliverables, and dedicated engineering or marketing support.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shrink-0 w-fit"
          >
            Explore All Service Pages <ArrowRight size={14} />
          </Link>
        </div>

        <div className="space-y-8">
          {SERVICE_DIVISIONS.map((div) => {
            const Icon = divisionIcons[div.id] || Code2;
            return (
              <div
                key={div.id}
                className="rounded-3xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 p-6 sm:p-8 shadow-sm space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-white/10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Icon size={22} />
                    </div>
                    <div>
                      <span className="text-[11px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
                        Division {div.divisionNumber}
                      </span>
                      <h3 className="text-2xl font-black mt-0.5">{div.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                        {div.subtitle}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                  >
                    Enquire About {div.title.split(" ")[0]} →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {div.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.slug}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 hover:border-blue-500/50 transition-all group flex flex-col justify-between"
                    >
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {item.name}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                      <span className="mt-3 text-[11px] font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1">
                        View Details <ArrowRight size={12} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
