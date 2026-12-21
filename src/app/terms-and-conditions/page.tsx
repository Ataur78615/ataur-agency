import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Service delivery terms, milestone billing, intellectual property ownership, and acceptable use policies for Ataur Agency.",
  canonicalPath: "/terms-and-conditions",
  ogImage: `${SITE_URL}/og`,
});

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <Navbar />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <header className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Terms of Engagement
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-sm text-slate-500">
            Ataur Agency (https://atauragency.in/) • Contact: atauragency@gmail.com
          </p>
        </header>

        <section className="space-y-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              1. Project Scope & Milestones
            </h2>
            <p>
              All custom web development, software engineering, and marketing engagements are governed by a written scope defining deliverables, timelines, inclusions, exclusions, and milestone payment schedules. Features requested outside the agreed scope are quoted as separate change requests.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              2. Third-Party Services & Ad Spend
            </h2>
            <p>
              Domain names, cloud hosting, database plans, official WhatsApp Business API conversation fees, external LLM APIs, and Google/Meta ad spend are billed directly by the respective third-party providers unless explicitly stated otherwise in writing.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              3. Authorized Cybersecurity Assessments
            </h2>
            <p>
              Website security audits and penetration testing are performed strictly after receiving signed authorization from the verified asset owner or legal administrator.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              4. Software Licenses (Apps Marketplace)
            </h2>
            <p>
              Apps Marketplace purchases grant a single-account software license for the purchased app module. One-time software license fees cover the app module only and exclude optional external hosting, storage, or third-party API usage charges.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
