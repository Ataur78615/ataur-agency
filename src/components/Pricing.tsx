"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, ArrowRight, Clock } from "lucide-react";
import { PRICING_TIERS } from "@/lib/agencyData";

export default function Pricing() {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");

  return (
    <section
      id="pricing"
      className="py-24 bg-white dark:bg-[#050816] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
              Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Clear Starting Packages for India & Global Clients
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              Starting estimates based on typical scope. Final quotations are tailored after reviewing your exact functional requirements.
            </p>
          </div>

          <div
            role="group"
            aria-label="Select Pricing Currency"
            className="inline-flex p-1 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 shrink-0 w-fit"
          >
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currency === "INR"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              India (INR ₹)
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currency === "USD"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              International (USD $)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_TIERS.map((tier) => {
            const amount =
              currency === "INR"
                ? `₹${tier.startingInr.toLocaleString("en-IN")}`
                : `$${tier.startingUsd.toLocaleString("en-US")}`;
            return (
              <article
                key={tier.id}
                className="rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {tier.category}
                    </span>
                    <h3 className="text-2xl font-black mt-1">{tier.name}</h3>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black">{amount}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {tier.billingNote}
                      </span>
                    </div>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <Clock size={13} className="text-blue-500" /> Typical Timeline: {tier.timeline}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {tier.scopeSummary}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-white/10">
                    <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      What&apos;s Included
                    </p>
                    <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
                      {tier.included.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-white/10">
                    <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                      Excluded / Billed Separately
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                      {tier.excluded.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <XCircle size={13} className="text-slate-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <Link
                    href={`/contact?service=${encodeURIComponent(tier.name)}`}
                    className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    Request a Custom Quote <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Need a custom enterprise build, multi-region portal, or dedicated monthly engineering?
          </p>
          <Link
            href="/pricing"
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
          >
            View Full Pricing & Scope Guide →
          </Link>
        </div>
      </div>
    </section>
  );
}
