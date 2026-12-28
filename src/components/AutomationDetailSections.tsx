import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { AutomationShowcaseSpec } from "@/lib/automation3dData";
import Client3DShowcase from "@/components/three/Client3DShowcase";

export function AutomationHeroVisual({ spec }: { spec: AutomationShowcaseSpec }) {
  const waUrl = `https://wa.me/917250570798?text=${encodeURIComponent(
    spec.whatsappPrefill
  )}`;

  return (
    <div className="space-y-4">
      <Client3DShowcase
        sceneId={spec.id}
        badgeText={spec.badge}
        heightClass="h-[300px] sm:h-[360px]"
      />
      <div className="flex flex-wrap gap-1.5">
        {spec.platforms.map((platform) => (
          <span
            key={platform}
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 text-[11px] font-bold"
          >
            {platform}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link
          href={`/contact?service=${encodeURIComponent(spec.title)}`}
          className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-2 shadow-lg shadow-blue-600/20"
        >
          Book This Automation <ArrowRight size={14} />
        </Link>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-3 rounded-xl bg-[#25D366] hover:opacity-95 text-white text-xs font-bold inline-flex items-center gap-2"
        >
          <MessageCircle size={14} /> {spec.whatsappButtonLabel}
        </a>
      </div>
    </div>
  );
}

export function AutomationDetailBody({ spec }: { spec: AutomationShowcaseSpec }) {
  return (
    <>
      {/* AEO Direct-Answer 40–60 Word Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="p-6 sm:p-7 rounded-3xl bg-blue-50/90 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-500/20">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-blue-700 dark:text-blue-300 mb-2">
            <Sparkles size={13} /> What Does This Automation Do & Who Is It For?
          </span>
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
            {spec.directAnswerSummary}
          </p>
        </div>
      </section>

      {/* Before (Manual) vs After (AI Automated) Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Operational Comparison
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
            Before (Manual) vs After (AI Automated)
          </h2>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0b1224] shadow-sm">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03]">
                <th className="py-4 px-5 text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Workflow Area
                </th>
                <th className="py-4 px-5 text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Before (Manual Process)
                </th>
                <th className="py-4 px-5 text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  After (AI Automated Flow)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10 text-sm">
              {spec.beforeAfter.map((row) => (
                <tr key={row.area} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                  <td className="py-4 px-5 font-bold text-slate-900 dark:text-white">
                    {row.area}
                  </td>
                  <td className="py-4 px-5 text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-start gap-2">
                      <Clock3 size={15} className="shrink-0 mt-0.5 text-amber-500" />
                      <span>{row.beforeManual}</span>
                    </span>
                  </td>
                  <td className="py-4 px-5 font-semibold text-emerald-700 dark:text-emerald-300">
                    <span className="inline-flex items-start gap-2">
                      <CheckCircle2 size={15} className="shrink-0 mt-0.5 text-emerald-500" />
                      <span>{row.afterAutomated}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Step-by-Step HowTo Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Architecture Flow
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
            How {spec.shortTitle} Works Step-by-Step
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {spec.howToSteps.map((step, idx) => (
            <div
              key={step.name}
              className="p-6 rounded-3xl bg-slate-50 dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 space-y-2.5"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-blue-600 text-white text-xs font-black">
                0{idx + 1}
              </span>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {step.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
