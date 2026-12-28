"use client";

import Link from "next/link";
import {
  ArrowRight,
  Code2,
  TrendingUp,
  Cpu,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { SERVICE_DIVISIONS } from "@/lib/agencyData";
import { DIVISION_03_AUTOMATION_SPECS } from "@/lib/automation3dData";
import Client3DShowcase from "@/components/three/Client3DShowcase";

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
            const isDivision3 = div.id === "automation-security";

            return (
              <div
                key={div.id}
                id={isDivision3 ? "division-03" : undefined}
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
                    href={
                      isDivision3
                        ? "/contact?service=AI%20%26%20n8n%20Workflow%20Automation"
                        : "/contact"
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white text-xs font-bold shrink-0 transition-colors w-fit"
                  >
                    {isDivision3
                      ? "Enquire About AI"
                      : `Enquire About ${div.title.split(" ")[0]}`}{" "}
                    <ArrowRight size={13} />
                  </Link>
                </div>

                {isDivision3 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {DIVISION_03_AUTOMATION_SPECS.map((spec) => {
                      const waUrl = `https://wa.me/917250570798?text=${encodeURIComponent(
                        spec.whatsappPrefill
                      )}`;
                      return (
                        <article
                          key={spec.id}
                          className="rounded-3xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10 hover:border-blue-500/50 transition-all p-5 flex flex-col justify-between gap-4 shadow-sm"
                        >
                          <div className="space-y-4">
                            <Client3DShowcase
                              sceneId={spec.id}
                              badgeText={spec.badge}
                              heightClass="h-48"
                            />
                            <div>
                              <h4 className="text-base font-black text-slate-900 dark:text-white">
                                {spec.title}
                              </h4>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                                {spec.shortCaption}
                              </p>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {spec.platforms.slice(0, 4).map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded-md bg-blue-600/10 text-blue-700 dark:text-blue-300 text-[10px] font-bold"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                            <Link
                              href={spec.route}
                              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                            >
                              View Details <ArrowRight size={13} />
                            </Link>
                            <div className="flex items-center gap-2">
                              <Link
                                href={`/contact?service=${encodeURIComponent(spec.title)}`}
                                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition-colors"
                              >
                                Book This Automation
                              </Link>
                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Chat on WhatsApp about ${spec.title}`}
                                className="px-2.5 py-1.5 rounded-lg bg-[#25D366] hover:opacity-95 text-white text-[11px] font-bold inline-flex items-center gap-1"
                              >
                                <MessageCircle size={12} /> WhatsApp
                              </a>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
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
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
