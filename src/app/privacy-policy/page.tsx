import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Ataur Agency collects, protects, and handles enquiry, customer account, and payment verification information.",
  canonicalPath: "/privacy-policy",
  ogImage: `${SITE_URL}/og`,
});

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <Navbar />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <header className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Legal & Data Protection
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500">
            Ataur Agency (https://atauragency.in/) • Contact: atauragency@gmail.com
          </p>
        </header>

        <section className="space-y-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project enquiry, create an account in the Ataur Apps Marketplace, or request a consultation, we collect only the details you explicitly provide—such as your name, email address, WhatsApp/phone number, country, and project description.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              2. How We Use Information
            </h2>
            <p>
              Enquiry details are used solely to prepare project quotations, schedule consultations, deliver requested services, and provide customer support. Customer app accounts and license keys are isolated per user ID. We do not sell or rent personal information to third-party data brokers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              3. Payment & Security Practices
            </h2>
            <p>
              Online payments processed via Razorpay are verified server-side using cryptographic signature checks. Passwords are stored using salted scrypt hashing, and session tokens use HttpOnly signed cookies.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              4. Data Requests & Contact
            </h2>
            <p>
              To request updates or deletion of your enquiry or customer account data, email{" "}
              <a href="mailto:atauragency@gmail.com" className="text-blue-600 dark:text-blue-400 underline">
                atauragency@gmail.com
              </a>{" "}
              or reach us on WhatsApp at +91 7250570798.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
