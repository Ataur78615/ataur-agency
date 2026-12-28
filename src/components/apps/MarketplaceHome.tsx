"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Sparkles,
  CheckCircle2,
  Star,
  ArrowRight,
  User,
  PackageCheck,
  ShieldCheck,
  Play,
  Info,
  HelpCircle,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import type { MarketplaceAppWithStats } from "@/lib/marketplaceService";
import { LICENSE_PRICING_DISCLOSURE } from "@/lib/appsCatalog";
import { MARKETPLACE_FAQS } from "@/lib/seo-config";
import AppIcon from "./AppIcon";
import CustomerAuthModal, { AuthenticatedCustomer } from "./CustomerAuthModal";
import BuyAppButton, { type BuyAppSuccessPayload } from "@/components/BuyAppButton";
import PWAInstallButton from "./PWAInstallButton";

interface MarketplaceHomeProps {
  initialApps: MarketplaceAppWithStats[];
  razorpayMode: "test" | "live" | "unconfigured";
  bannerNotice?: string;
  initialSearch?: string;
  dbConnected?: boolean;
  dbNotice?: string;
}

export default function MarketplaceHome({
  initialApps,
  razorpayMode,
  bannerNotice,
  initialSearch = "",
  dbConnected = true,
  dbNotice,
}: MarketplaceHomeProps) {
  const router = useRouter();
  const [apps, setApps] = useState<MarketplaceAppWithStats[]>(initialApps);
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState<string>("All");
  const [customer, setCustomer] = useState<AuthenticatedCustomer | null>(null);
  const [licensedSlugs, setLicensedSlugs] = useState<string[]>([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState<BuyAppSuccessPayload | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const refreshSessionAndApps = useCallback(async () => {
    try {
      const [meRes, appsRes] = await Promise.all([
        fetch("/api/auth/me"),
        fetch("/api/apps"),
      ]);
      if (meRes.ok) {
        const me = await meRes.json();
        setCustomer(me.user);
        setLicensedSlugs(
          ((me.licenses || []) as Array<{ appSlug: string }>).map((l) => l.appSlug)
        );
      }
      if (appsRes.ok) {
        const ad = await appsRes.json();
        if (ad.apps) setApps(ad.apps);
      }
    } catch {
      // keep initial SSR data
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [meRes, appsRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetch("/api/apps"),
        ]);
        if (!active) return;
        if (meRes.ok) {
          const me = await meRes.json();
          if (!active) return;
          setCustomer(me.user);
          setLicensedSlugs(
            ((me.licenses || []) as Array<{ appSlug: string }>).map((l) => l.appSlug)
          );
        }
        if (appsRes.ok) {
          const ad = await appsRes.json();
          if (active && ad.apps) setApps(ad.apps);
        }
      } catch {
        // keep initial SSR data
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const categories = [
    "All",
    "Utilities",
    "Finance & Billing",
    "Productivity",
    "Marketing & Identity",
    "Health & Field",
  ];

  const filteredApps = apps.filter((app) => {
    const matchesCategory = category === "All" || app.category === category;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      app.name.toLowerCase().includes(q) ||
      app.tagline.toLowerCase().includes(q) ||
      app.features.some((f) => f.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  const handleAuthDone = (user: AuthenticatedCustomer) => {
    setCustomer(user);
    refreshSessionAndApps();
  };

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Hero Banner */}
      <section className="relative rounded-[2.5rem] p-8 md:p-12 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white border border-white/10 shadow-2xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wide">
              <Sparkles size={14} className="text-blue-400" />
              Ataur Agency • Digital Marketing | Web & App Development | AI Automation
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Ataur Agency{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Apps Marketplace
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              10 installable PWA utility apps built for Indian founders, freelancers, retail teams, and field operators. Try interactive live demos free, unlock lifetime licenses via Razorpay, and install directly to your device.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/apps/my-apps"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-all"
              >
                <PackageCheck size={16} />
                My Apps & Licenses ({licensedSlugs.length})
              </Link>
              {customer ? (
                <Link
                  href="/apps/my-apps"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold"
                >
                  <User size={15} /> Signed in as {customer.name}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold cursor-pointer"
                >
                  <User size={15} /> Customer Sign In / Register
                </button>
              )}
              <PWAInstallButton appName="Ataur Apps" compact />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-80">
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/10">
              <p className="text-2xl font-black">{apps.length}</p>
              <p className="text-xs text-slate-300">Installable PWA Apps</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/10">
              <p className="text-2xl font-black">₹99+</p>
              <p className="text-xs text-slate-300">One-Time Licenses</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/10">
              <p className="text-2xl font-black">Free</p>
              <p className="text-xs text-slate-300">Interactive Demos</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/10">
              <p className="text-xs font-black uppercase text-emerald-400">
                {razorpayMode === "live"
                  ? "Razorpay Live"
                  : razorpayMode === "test"
                    ? "Razorpay Test Mode"
                    : "Gateway Setup Needed"}
              </p>
              <p className="text-[11px] text-slate-300 mt-1">Server Verified</p>
            </div>
          </div>
        </div>
      </section>

      {!dbConnected && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm font-semibold text-amber-800 dark:text-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <AlertTriangle size={18} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Catalog Fallback Mode Active</p>
              <p className="text-xs opacity-90 mt-0.5">
                {dbNotice ||
                  "Live database connection is temporarily unavailable. Apps & demos remain accessible."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => router.refresh()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold shrink-0 w-fit cursor-pointer hover:bg-amber-700"
          >
            <RefreshCw size={13} /> Retry Connection
          </button>
        </div>
      )}

      {bannerNotice && (
        <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-sm font-semibold text-blue-700 dark:text-blue-300 flex items-center gap-2">
          <Info size={16} />
          {bannerNotice}
        </div>
      )}

      {checkoutError && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-sm font-semibold text-red-600 dark:text-red-400 flex items-center justify-between">
          <span>{checkoutError}</span>
          <button type="button" onClick={() => setCheckoutError(null)} className="underline text-xs cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {purchaseSuccess && (
        <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-black text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
              <CheckCircle2 size={18} /> Payment Verified & Access Unlocked for {purchaseSuccess.appName}!
            </p>
            <p className="text-xs text-gray-700 dark:text-gray-300">
              {purchaseSuccess.licenseKey ? (
                <>
                  License Key:{" "}
                  <code className="px-2 py-0.5 rounded bg-white dark:bg-black/40 font-mono font-bold">
                    {purchaseSuccess.licenseKey}
                  </code>{" "}
                  •{" "}
                </>
              ) : null}
              Purchase Ref:{" "}
              <code className="px-2 py-0.5 rounded bg-white dark:bg-black/40 font-mono font-bold">
                {purchaseSuccess.purchaseId}
              </code>{" "}
              • Payment ID: {purchaseSuccess.paymentId}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/apps/${purchaseSuccess.appSlug}`}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
            >
              Open Full App
            </Link>
            <Link
              href="/apps/my-apps"
              className="px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold"
            >
              View in My Apps
            </Link>
          </div>
        </div>
      )}

      {/* Search & Category Filters */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search QR, Invoice, PDF, GPS Camera..."
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                category === cat
                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                  : "bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:border-blue-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Apps Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredApps.map((app) => {
          const isOwned = licensedSlugs.includes(app.slug);

          return (
            <div
              key={app.slug}
              className="group rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-blue-500/40 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <AppIcon iconName={app.iconName} gradient={app.accentGradient} />
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        {app.category}
                      </span>
                      <h2 className="text-lg font-black text-gray-900 dark:text-white leading-snug">
                        {app.name}
                      </h2>
                    </div>
                  </div>
                  {isOwned ? (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase">
                      Licensed
                    </span>
                  ) : (
                    app.badge && (
                      <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase">
                        {app.badge}
                      </span>
                    )
                  )}
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {app.tagline}
                </p>

                <ul className="space-y-1.5">
                  {app.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="text-xs text-gray-500 dark:text-gray-400 flex items-start gap-2"
                    >
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-5 border-t border-gray-100 dark:border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-gray-900 dark:text-white">
                        ₹{app.price}
                      </span>
                      {app.originalPrice > app.price && (
                        <span className="text-xs line-through text-gray-400">
                          ₹{app.originalPrice}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400 font-medium">
                      One-time lifetime software license
                    </p>
                  </div>

                  <div className="text-right">
                    {app.reviewCount > 0 ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                        <Star size={13} fill="currentColor" />
                        {app.averageRating} ({app.reviewCount})
                      </span>
                    ) : (
                      <span className="text-[10px] text-gray-400">
                        Verified reviews only
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/apps/${app.slug}`}
                    className="py-2.5 px-3 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/15 text-gray-900 dark:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Play size={13} />
                    {isOwned ? "Open App" : "Try Demo"}
                  </Link>

                  {isOwned ? (
                    <Link
                      href={`/apps/${app.slug}`}
                      className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                    >
                      Launch <ArrowRight size={13} />
                    </Link>
                  ) : (
                    <BuyAppButton
                      slug={app.slug}
                      appName={app.name}
                      price={app.price}
                      prefill={
                        customer
                          ? { name: customer.name, email: customer.email }
                          : undefined
                      }
                      onSuccess={(res) => {
                        setCheckoutError(null);
                        setPurchaseSuccess(res);
                        setLicensedSlugs((prev) =>
                          Array.from(new Set([...prev, res.appSlug]))
                        );
                      }}
                      onError={(msg) => setCheckoutError(msg)}
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Licensing & Third-party Fee Disclosure */}
      <section className="p-6 rounded-3xl bg-blue-500/5 border border-blue-500/15 flex items-start gap-4">
        <ShieldCheck size={24} className="text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="text-sm font-black text-gray-900 dark:text-white">
            Transparent One-Time Software Licensing Disclosure
          </h3>
          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
            {LICENSE_PRICING_DISCLOSURE}
          </p>
        </div>
      </section>

      {/* Marketplace FAQs (Answer-First) */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <HelpCircle size={20} className="text-blue-600" />
          <h2 className="text-2xl font-black text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MARKETPLACE_FAQS.map((item) => (
            <article
              key={item.q}
              className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-2"
            >
              <h3 className="font-bold text-sm text-gray-900 dark:text-white">
                {item.q}
              </h3>
              <p className="faq-answer text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                {item.a}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Internal Linking to Agency Services */}
      <section className="p-6 rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
        <h2 className="text-lg font-black text-gray-900 dark:text-white">
          Need Custom Web, App, or AI Automation Solutions?
        </h2>
        <p className="text-xs text-gray-600 dark:text-gray-300">
          Ataur Agency builds custom Next.js applications, enterprise SaaS tools, SEO growth engines, and n8n AI automations from Ranchi & Bokaro, Jharkhand for businesses across India and worldwide.
        </p>
        <div className="flex flex-wrap gap-2.5 text-xs font-bold">
          <Link href="/services/nextjs-web-development" className="px-3.5 py-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20">
            Next.js Web Development
          </Link>
          <Link href="/services/ai-n8n-lead-automation" className="px-3.5 py-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 hover:bg-purple-500/20">
            AI & n8n Lead Automation
          </Link>
          <Link href="/services/performance-marketing" className="px-3.5 py-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20">
            SEO & Performance Marketing
          </Link>
          <Link href="/services/google-business-profile" className="px-3.5 py-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20">
            Google Business Profile Setup
          </Link>
          <Link href="/services" className="px-3.5 py-2 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-800 dark:text-white">
            All Agency Services →
          </Link>
        </div>
      </section>

      <CustomerAuthModal
        isOpen={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
        }}
        onAuthenticated={handleAuthDone}
        contextNote="Create an account or sign in to link your software license & payment receipt."
      />
    </div>
  );
}
