"use client";

import Link from "next/link";
import { ShieldCheck, Clock, Code2, FileCheck2, ArrowRight } from "lucide-react";

const standards = [
  {
    icon: FileCheck2,
    title: "Transparent Scope & Written Milestones",
    desc: "Every project begins with a documented list of deliverables, exclusions, and timelines—no hidden fees or vague retainers.",
  },
  {
    icon: Code2,
    title: "Clean, Maintainable Code Ownership",
    desc: "We build with Next.js, TypeScript, and standard databases rather than locking you into fragile proprietary page builders.",
  },
  {
    icon: Clock,
    title: "Global Time-Zone Overlap & Direct Access",
    desc: "Direct WhatsApp, email, and video review cadence serving clients in India, USA, UK, UAE, Australia, and Canada.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Privacy-Conscious Defaults",
    desc: "Input validation, server-side payment verification, rate limiting, and explicit form consent baked into every build.",
  },
];

export default function ClientWhispers() {
  return (
    <section
      aria-label="Client Delivery Standards"
      className="py-24 bg-slate-50 dark:bg-[#070b18] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
              Client Experience & Standards
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Built on Engineering Discipline & Clear Communication
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              We earn client trust through real shipped platforms, clear scope governance, and responsive post-launch support—not inflated claims.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 text-xs font-bold shrink-0 w-fit"
          >
            Inspect Real Case Studies <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {standards.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-3xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-black">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
