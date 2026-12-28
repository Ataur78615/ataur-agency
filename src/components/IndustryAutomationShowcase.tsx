"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import { INDUSTRY_AUTOMATION_SPECS } from "@/lib/automation3dData";
import Client3DShowcase from "@/components/three/Client3DShowcase";

gsap.registerPlugin(ScrollTrigger);

export default function IndustryAutomationShowcase() {
  const [activeId, setActiveId] = useState(INDUSTRY_AUTOMATION_SPECS[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  const activeSpec =
    INDUSTRY_AUTOMATION_SPECS.find((s) => s.id === activeId) ||
    INDUSTRY_AUTOMATION_SPECS[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".industry-demo-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const waUrl = `https://wa.me/917250570798?text=${encodeURIComponent(
    activeSpec.whatsappPrefill
  )}`;

  return (
    <section
      ref={sectionRef}
      id="industry-ai-demos"
      className="py-24 bg-gradient-to-b from-white via-slate-50/70 to-white dark:from-[#050816] dark:via-[#070d1f] dark:to-[#050816] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="industry-demo-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 text-blue-700 dark:text-blue-300 border border-blue-500/20 text-xs font-bold uppercase tracking-wider">
              <Sparkles size={13} /> Industry AI Automation Demos
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              See Manual Work Turn Into Automated Flow
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              Select your industry to inspect an interactive 3D workflow tailored for Real Estate, Clinics, Education Management (EMS), and Hotel Management (HMS).
            </p>
          </div>
          <Link
            href="/contact?service=AI%20%26%20n8n%20Workflow%20Automation"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shrink-0 w-fit shadow-lg shadow-blue-600/20"
          >
            Enquire About AI <ArrowRight size={14} />
          </Link>
        </div>

        {/* Industry Tabs */}
        <div
          role="tablist"
          aria-label="Industry AI Automation Demos"
          className="industry-demo-reveal flex flex-wrap gap-2.5"
        >
          {INDUSTRY_AUTOMATION_SPECS.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20"
                    : "bg-white dark:bg-[#0b1224] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/10 hover:border-blue-500/50"
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Active Industry 3D Card (persistent 3D Canvas left + Framer Motion copy right) */}
        <div className="rounded-3xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 p-6 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3D Canvas Left - stays mounted while switching sceneId at 60 FPS */}
          <div className="lg:col-span-6 space-y-3">
            <Client3DShowcase
              sceneId={activeSpec.id}
              badgeText={activeSpec.badge}
              heightClass="h-[290px] sm:h-[340px]"
            />
            <div className="flex flex-wrap gap-1.5">
              {activeSpec.platforms.map((platform) => (
                <span
                  key={platform}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 text-[11px] font-bold"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          {/* Copy + Direct Answer + Before/After Right */}
          <motion.div
            key={activeSpec.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="lg:col-span-6 space-y-5"
          >
              <div>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                  {activeSpec.title}
                </h3>
                <p className="text-sm sm:text-base font-medium text-blue-600 dark:text-blue-400 mt-1">
                  {activeSpec.shortCaption}
                </p>
              </div>

              {/* 40–60 Word Direct-Answer AEO Box */}
              <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-500/20">
                <p className="text-[11px] font-black uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-1">
                  Quick Overview
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeSpec.directAnswerSummary}
                </p>
              </div>

              {/* Key Manual vs Automated Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeSpec.beforeAfter.slice(0, 2).map((row) => (
                  <div
                    key={row.area}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 space-y-1.5"
                  >
                    <p className="text-xs font-black text-slate-900 dark:text-white">
                      {row.area}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
                      <Clock3 size={12} className="shrink-0 mt-0.5 text-amber-500" />
                      <span>Before: {row.beforeManual}</span>
                    </p>
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold flex items-start gap-1.5">
                      <CheckCircle2 size={12} className="shrink-0 mt-0.5 text-emerald-500" />
                      <span>After: {row.afterAutomated}</span>
                    </p>
                  </div>
                ))}
              </div>

              {/* Conversion CTAs */}
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-[#25D366] hover:opacity-95 text-white text-xs font-bold inline-flex items-center gap-2 shadow-md transition-opacity"
                >
                  <MessageCircle size={15} /> {activeSpec.whatsappButtonLabel}
                </a>
                <Link
                  href={`/contact?service=${encodeURIComponent(activeSpec.title)}`}
                  className="px-5 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
                >
                  Book This Automation <ArrowRight size={14} />
                </Link>
                <Link
                  href={activeSpec.route}
                  className="px-4 py-3.5 rounded-xl border border-slate-300 dark:border-white/15 text-xs font-bold hover:border-blue-500 transition-colors inline-flex items-center gap-1"
                >
                  View Details →
                </Link>
              </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
