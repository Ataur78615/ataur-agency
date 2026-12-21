"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Globe,
} from "lucide-react";

const AGENCY_WHATSAPP_NUMBER = "917250570798";
const SUBMITTED_FROM_URL = "https://atauragency.in/";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
      className={`${className} fill-current shrink-0`}
      aria-hidden="true"
    >
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.1-27.1-16.3-14.5-27.3-32.4-30.5-37.9-3.2-5.5-.3-8.5 2.4-11.2 2.5-2.6 5.5-6.5 8.3-9.8 2.8-3.2 3.7-5.5 5.5-9.2 1.9-3.7 1-6.9-.5-9.8-1.5-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.5 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, "").replace(/\s+/g, " ").trim();
}

function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export interface WhatsAppEnquiryData {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  companyName?: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
}

export function buildWhatsAppEnquiryMessage(data: WhatsAppEnquiryData): string {
  const cleanCompany = data.companyName ? sanitizeSingleLine(data.companyName) : "";
  return [
    "Hello Ataur Agency Team!",
    "",
    "I would like to discuss a new project.",
    "",
    "NEW PROJECT ENQUIRY",
    "",
    `Name: ${sanitizeSingleLine(data.fullName)}`,
    `Business Email: ${sanitizeSingleLine(data.email)}`,
    `WhatsApp Number: ${sanitizeSingleLine(data.phone)}`,
    `Country: ${sanitizeSingleLine(data.country)}`,
    `Company: ${cleanCompany || "Not Provided"}`,
    "",
    `Required Service: ${sanitizeSingleLine(data.service)}`,
    `Project Budget: ${sanitizeSingleLine(data.budget)}`,
    `Project Timeline: ${sanitizeSingleLine(data.timeline)}`,
    "",
    "Project Description:",
    sanitizeMultiline(data.description),
    "",
    `Submitted From: ${SUBMITTED_FROM_URL}`,
    "",
    "I look forward to discussing my project with your team.",
    "",
    "Thank you!",
  ].join("\n");
}

export function buildWhatsAppEnquiryUrl(data: WhatsAppEnquiryData): string {
  const text = buildWhatsAppEnquiryMessage(data);
  return `https://wa.me/${AGENCY_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

interface ContactProps {
  defaultService?: string;
  defaultCountry?: string;
}

const SERVICE_OPTIONS = [
  "Business Website Development",
  "Next.js & React Web Application",
  "E-commerce Development",
  "Custom CRM / ERP / SaaS Development",
  "Hotel Booking System",
  "SEO & Local SEO",
  "Google Ads & Meta Performance Marketing",
  "AI & n8n Workflow Automation",
  "AI WhatsApp Business Automation",
  "Authorized Website Security Audit",
  "Multiple Services / Custom Consultation",
];

const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Australia",
  "Canada",
  "Other",
];

const INR_BUDGETS = [
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000+",
  "Need Scope-Based Quote",
];

const USD_BUDGETS = [
  "$500 – $1,200",
  "$1,200 – $3,000",
  "$3,000 – $7,500",
  "$7,500+",
  "Need Scope-Based Quote",
];

export default function Contact({
  defaultService = "Business Website Development",
  defaultCountry = "India",
}: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [country, setCountry] = useState(defaultCountry);
  const [company, setCompany] = useState("");
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState(
    defaultCountry === "India" ? INR_BUDGETS[0] : USD_BUDGETS[0]
  );
  const [timeline, setTimeline] = useState("2–4 Weeks");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [whatsappConfirmUrl, setWhatsappConfirmUrl] = useState("");
  const submitLockRef = useRef(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const countryOptions = COUNTRIES.includes(country)
    ? COUNTRIES
    : [country, ...COUNTRIES];
  const serviceOptions = SERVICE_OPTIONS.includes(service)
    ? SERVICE_OPTIONS
    : [service, ...SERVICE_OPTIONS];
  const budgetOptions = country === "India" ? INR_BUDGETS : USD_BUDGETS;

  const handleCountryChange = (nextCountry: string) => {
    setCountry(nextCountry);
    setBudget(nextCountry === "India" ? INR_BUDGETS[0] : USD_BUDGETS[0]);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitLockRef.current || submitting) return;

    setError("");
    setSuccessMsg("");
    setPopupBlocked(false);

    if (honeypot.trim().length > 0) {
      return;
    }

    const cleanName = sanitizeSingleLine(name);
    const cleanEmail = sanitizeSingleLine(email);
    const cleanWhatsapp = sanitizeSingleLine(whatsapp);
    const cleanCountry = sanitizeSingleLine(country);
    const cleanCompany = sanitizeSingleLine(company);
    const cleanService = sanitizeSingleLine(service);
    const cleanBudget = sanitizeSingleLine(budget);
    const cleanTimeline = sanitizeSingleLine(timeline);
    const cleanDescription = sanitizeMultiline(message);

    if (cleanName.length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(cleanEmail)) {
      setError("Please enter a valid business email address.");
      return;
    }

    const phoneDigits = cleanWhatsapp.replace(/\D/g, "");
    if (!/^[+\d\s()-]+$/.test(cleanWhatsapp) || phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError("Please enter a valid WhatsApp number with country or area code.");
      return;
    }

    if (!cleanCountry || !cleanService || !cleanBudget || !cleanTimeline) {
      setError("Please select your country, required service, project budget, and timeline.");
      return;
    }

    if (cleanDescription.length < 10) {
      setError("Please enter a project description (at least 10 characters).");
      return;
    }

    if (!consent) {
      setError("Please confirm consent to our Privacy Policy before continuing to WhatsApp.");
      return;
    }

    submitLockRef.current = true;
    setSubmitting(true);

    const whatsappUrl = buildWhatsAppEnquiryUrl({
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanWhatsapp,
      country: cleanCountry,
      companyName: cleanCompany,
      service: cleanService,
      budget: cleanBudget,
      timeline: cleanTimeline,
      description: cleanDescription,
    });

    if (!whatsappUrl.startsWith(`https://wa.me/${AGENCY_WHATSAPP_NUMBER}?text=`)) {
      setError("Could not build a valid WhatsApp link. Please check your inputs and try again.");
      setSubmitting(false);
      submitLockRef.current = false;
      return;
    }

    setWhatsappConfirmUrl(whatsappUrl);

    let wasBlocked = false;
    try {
      const openedWindow = window.open(whatsappUrl, "_blank");
      if (openedWindow) {
        openedWindow.opener = null;
      } else {
        wasBlocked = true;
      }
    } catch {
      wasBlocked = true;
    }

    setPopupBlocked(wasBlocked);
    setSuccessMsg(
      "Your enquiry is ready! WhatsApp is opening with your project details. Please press Send to submit your enquiry."
    );

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      submitLockRef.current = false;
      setSubmitting(false);
    }, 600);
  };

  const directWaUrl = `https://wa.me/${AGENCY_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Ataur Agency Team! I would like to discuss ${service}.`
  )}`;

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50 dark:bg-[#070b18] text-slate-900 dark:text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Final Conversion Banner */}
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-slate-900 via-[#0d1b3e] to-blue-950 text-white border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-2xl">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
              Start Your Project
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Ready to Grow Your Business?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Let&apos;s discuss your next digital project and build a solution that moves your business forward.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="#enquiry-form"
              className="px-5 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
            >
              Book a Free Consultation
            </a>
            <a
              href="#enquiry-form"
              className="px-5 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold"
            >
              Request a Project Quote
            </a>
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-[#25D366] hover:opacity-95 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <MessageCircle size={15} /> WhatsApp Us
            </a>
          </div>
        </div>

        {/* Contact Info + Quotation Form */}
        <div
          id="enquiry-form"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black">
              Request a Custom Project Quotation
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Share your requirements, country, budget range, and preferred timeline. Our engineering and growth team reviews every brief directly—no automated spam promises.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:atauragency@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 hover:border-blue-500/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Mail size={19} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <p className="text-sm font-bold">atauragency@gmail.com</p>
                </div>
              </a>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone size={19} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    WhatsApp & Direct Call
                  </p>
                  <p className="text-sm font-bold">+91 7250570798</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10">
                <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <MapPin size={19} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Base & Service Coverage
                  </p>
                  <p className="text-sm font-bold">
                    Ranchi & Bokaro, Jharkhand, India
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Serving India, USA, UK, UAE, Australia & Canada
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 p-6 sm:p-8 shadow-xl">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot field */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    Country *
                  </label>
                  <div className="relative">
                    <Globe
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <select
                      value={country}
                      onChange={(e) => handleCountryChange(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {countryOptions.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    Company Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or brand name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    Required Service *
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    Project Budget ({country === "India" ? "INR" : "USD"}) *
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {budgetOptions.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    Project Timeline *
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Immediate (1–2 Weeks)">Immediate (1–2 Weeks)</option>
                    <option value="2–4 Weeks">2–4 Weeks</option>
                    <option value="1–2 Months">1–2 Months</option>
                    <option value="2–3+ Months">2–3+ Months</option>
                    <option value="Flexible / Exploring">Flexible / Exploring</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">
                  Project Description *
                </label>
                <textarea
                  rows={4}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your goals, key features, or marketing objectives..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-blue-600"
                />
                <span>
                  I agree to Ataur Agency&apos;s{" "}
                  <Link href="/privacy-policy" className="text-blue-600 dark:text-blue-400 underline">
                    Privacy Policy
                  </Link>{" "}
                  and consent to being contacted regarding this enquiry.
                </span>
              </label>

              {error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-semibold"
                >
                  {error}
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold space-y-2.5"
                >
                  <p className="flex items-start gap-2 font-bold leading-relaxed">
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                    <span>{successMsg}</span>
                  </p>
                  {popupBlocked && (
                    <p className="flex items-start gap-2 text-amber-700 dark:text-amber-300 leading-relaxed">
                      <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                      <span>
                        Your browser blocked the automatic WhatsApp window. Click Continue to WhatsApp below to open your pre-filled enquiry.
                      </span>
                    </p>
                  )}
                  {whatsappConfirmUrl && (
                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] hover:opacity-95 text-white font-bold transition-opacity"
                    >
                      <WhatsAppIcon className="w-4 h-4" /> Continue to WhatsApp
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 disabled:opacity-60 cursor-pointer transition-colors"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Opening WhatsApp...
                  </>
                ) : (
                  <>
                    <WhatsAppIcon className="w-4 h-4" /> Continue to WhatsApp
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
