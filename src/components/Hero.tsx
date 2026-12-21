"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Layers, Workflow, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-[#050816] dark:via-[#070d1f] dark:to-[#050816]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/3 w-[640px] h-[640px] rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-700 dark:text-blue-300 text-xs font-bold tracking-wide">
            <Globe size={14} className="shrink-0" />
            <span>We Build. We Automate. We Grow. • Serving India & Global Markets</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.08]">
            We Build Digital Experiences That{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
              Grow Businesses.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            From high-performance websites and intelligent AI automation to digital marketing and business technology, we help ambitious brands turn ideas into measurable growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all"
            >
              Book a Free Consultation <ArrowRight size={17} />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white font-bold text-sm hover:border-blue-500 transition-all"
            >
              Explore Our Work
            </Link>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Target Markets: India</span>
            <span>• USA</span>
            <span>• UK</span>
            <span>• UAE</span>
            <span>• Australia</span>
            <span>• Canada</span>
          </div>
        </motion.div>

        {/* Architecture & Automation Preview Column (no fabricated analytics) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 shadow-2xl p-6 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                <span className="text-[11px] font-mono text-slate-400 ml-2">
                  ataur-system-architecture
                </span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                Interface Preview
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-blue-600 text-white shrink-0">
                  <Layers size={18} />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    Next.js & Custom Web Systems
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Server-rendered storefronts, booking portals, CRM & RBAC dashboards.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-600 text-white shrink-0">
                  <Workflow size={18} />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    n8n & WhatsApp Lead Automation
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Instant enquiry capture, CRM sync, and structured client follow-ups.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-600 text-white shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    SEO, Performance Ads & Security
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Technical SEO, Google/Meta acquisition, and authorized web hardening.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                <CheckCircle2 size={14} /> Direct Engineering & Strategy
              </span>
              <Link href="/services" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
                View Capabilities →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
