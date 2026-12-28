"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Star,
  Info,
  KeyRound,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import type { MarketplaceAppWithStats } from "@/lib/marketplaceService";
import { INITIAL_APPS_CATALOG, LICENSE_PRICING_DISCLOSURE } from "@/lib/appsCatalog";
import AppIcon from "./AppIcon";
import AppScreenshotPreview from "./AppScreenshotPreview";
import AppWorkspace from "./AppWorkspace";
import PWAInstallButton from "./PWAInstallButton";
import CustomerAuthModal, { AuthenticatedCustomer } from "./CustomerAuthModal";
import BuyAppButton, { type BuyAppSuccessPayload } from "@/components/BuyAppButton";

interface ReviewItem {
  _id: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  isVerifiedPurchase: boolean;
  createdAt: string;
}

interface AppDetailViewProps {
  initialApp: MarketplaceAppWithStats;
  initialReviews: ReviewItem[];
  initialIsLicensed: boolean;
  initialLicenseKey: string | null;
  razorpayMode: "test" | "live" | "unconfigured";
}

export default function AppDetailView({
  initialApp,
  initialReviews,
  initialIsLicensed,
  initialLicenseKey,
  razorpayMode,
}: AppDetailViewProps) {
  const [app] = useState(initialApp);
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [isLicensed, setIsLicensed] = useState(initialIsLicensed);
  const [licenseKey, setLicenseKey] = useState<string | null>(initialLicenseKey);
  const [customer, setCustomer] = useState<AuthenticatedCustomer | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState<BuyAppSuccessPayload | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const buyContainerRef = useRef<HTMLDivElement>(null);

  // Verified review form state
  const [rating, setRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMessage, setReviewMessage] = useState("");

  const refreshAccess = useCallback(async () => {
    try {
      const [meRes, detailRes] = await Promise.all([
        fetch("/api/auth/me"),
        fetch(`/api/apps/${app.slug}`),
      ]);
      if (meRes.ok) {
        const me = await meRes.json();
        setCustomer(me.user);
      }
      if (detailRes.ok) {
        const d = await detailRes.json();
        setIsLicensed(Boolean(d.isLicensed));
        setLicenseKey(d.license?.licenseKey || null);
        if (d.reviews) setReviews(d.reviews);
      }
    } catch {
      // ignore
    }
  }, [app.slug]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [meRes, detailRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetch(`/api/apps/${app.slug}`),
        ]);
        if (!active) return;
        if (meRes.ok) {
          const me = await meRes.json();
          if (active) setCustomer(me.user);
        }
        if (detailRes.ok) {
          const d = await detailRes.json();
          if (active) {
            setIsLicensed(Boolean(d.isLicensed));
            setLicenseKey(d.license?.licenseKey || null);
            if (d.reviews) setReviews(d.reviews);
          }
        }
      } catch {
        // ignore
      }
    })();
    return () => {
      active = false;
    };
  }, [app.slug]);

  const handleBuy = () => {
    setCheckoutError(null);
    buyContainerRef.current?.querySelector("button")?.click();
  };

  const handleAuthComplete = (user: AuthenticatedCustomer) => {
    setCustomer(user);
    refreshAccess();
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitting(true);
    setReviewMessage("");
    try {
      const res = await fetch(`/api/apps/${app.slug}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating,
          title: reviewTitle,
          comment: reviewComment,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit review");
      setReviewTitle("");
      setReviewComment("");
      setReviewMessage("Thank you! Your verified customer review is published.");
      refreshAccess();
    } catch (err: unknown) {
      setReviewMessage(
        err instanceof Error ? err.message : "Failed to submit review"
      );
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/apps"
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-gray-300 hover:text-blue-600"
        >
          <ArrowLeft size={15} /> Back to Apps Marketplace
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/apps/my-apps"
            className="px-3.5 py-2 rounded-xl bg-gray-100 dark:bg-white/10 text-xs font-bold"
          >
            My Apps
          </Link>
          <PWAInstallButton appName={app.shortName} compact />
        </div>
      </div>

      {/* App Header Card */}
      <section className="rounded-3xl p-6 md:p-8 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4 max-w-2xl">
          <AppIcon iconName={app.iconName} gradient={app.accentGradient} size="lg" />
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {app.category}
              </span>
              {isLicensed ? (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase flex items-center gap-1">
                  <CheckCircle2 size={12} /> Active License
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase">
                  Free Demo Available
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white">
              {app.name}
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {app.description}
            </p>
          </div>
        </div>

        <div className="lg:w-80 shrink-0 p-5 rounded-2xl bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 space-y-3">
          {isLicensed ? (
            <>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-black text-sm">
                <KeyRound size={16} /> Licensed Full Access
              </div>
              {licenseKey && (
                <p className="text-xs font-mono bg-white dark:bg-white/10 px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 break-all">
                  {licenseKey}
                </p>
              )}
              <PWAInstallButton appName={app.shortName} />
            </>
          ) : (
            <>
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-3xl font-black text-gray-900 dark:text-white">
                    ₹{app.price}
                  </span>
                  {app.originalPrice > app.price && (
                    <span className="ml-2 text-xs line-through text-gray-400">
                      ₹{app.originalPrice}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  {razorpayMode === "live" ? "Razorpay Live" : "Razorpay Test Mode"}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Suggested one-time lifetime software license price.
              </p>
              <div ref={buyContainerRef}>
                <BuyAppButton
                  slug={app.slug}
                  appName={app.name}
                  price={app.price}
                  label={`Purchase License — ₹${app.price}`}
                  prefill={
                    customer
                      ? { name: customer.name, email: customer.email }
                      : undefined
                  }
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 cursor-pointer disabled:opacity-60"
                  onSuccess={(res) => {
                    setCheckoutError(null);
                    setPurchaseSuccess(res);
                    setIsLicensed(true);
                    setLicenseKey(res.licenseKey || res.purchaseId);
                  }}
                  onError={(msg) => setCheckoutError(msg)}
                />
              </div>
              <p className="text-[10px] text-gray-400 leading-relaxed">
                {app.thirdPartyDisclosure}
              </p>
            </>
          )}
        </div>
      </section>

      {app.slug === "ai-health-tracker" && (
        <aside className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-gray-800 dark:text-gray-200 leading-relaxed">
          <strong>Medical & Wellness Disclaimer:</strong> Ataur AI Health Tracker is a general personal wellness and lifestyle tracking utility only. It does <strong>not</strong> provide medical diagnosis, clinical advice, or treatment, and is not a substitute for a qualified healthcare professional.
        </aside>
      )}

      {checkoutError && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-sm font-semibold text-red-600">
          {checkoutError}
        </div>
      )}

      {purchaseSuccess && (
        <div className="p-5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-sm font-bold text-emerald-700 dark:text-emerald-300">
          Payment Verified!{" "}
          {purchaseSuccess.licenseKey ? (
            <>
              License Key: <code className="font-mono">{purchaseSuccess.licenseKey}</code>.{" "}
            </>
          ) : (
            <>
              Purchase ID: <code className="font-mono">{purchaseSuccess.purchaseId}</code>.{" "}
            </>
          )}
          Full mode is now unlocked below.
        </div>
      )}

      {/* Interactive App Workspace / Live Demo */}
      <section className="rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 overflow-hidden shadow-lg">
        <div
          className={`px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 dark:border-white/10 ${isLicensed ? "bg-emerald-500/10" : "bg-blue-500/10"
            }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles size={16} className={isLicensed ? "text-emerald-600" : "text-blue-600"} />
            <span className="text-xs font-black uppercase tracking-wider">
              {isLicensed
                ? `${app.name} — Full Licensed Workspace`
                : `${app.name} — Interactive Live Demo Mode`}
            </span>
          </div>
          {!isLicensed && (
            <span className="text-[11px] font-semibold text-gray-600 dark:text-gray-300">
              Sample data is isolated from real customer accounts. No payment required for demo.
            </span>
          )}
        </div>

        <div className="p-5 md:p-8">
          <AppWorkspace
            slug={app.slug}
            isLicensed={isLicensed}
            onRequestPurchase={handleBuy}
          />
        </div>
      </section>

      {/* Features & Permissions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
          <h2 className="text-xl font-black">Included Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {app.features.map((feat) => (
              <div
                key={feat}
                className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 flex items-start gap-2.5 text-xs font-medium"
              >
                <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
          <h2 className="text-xl font-black flex items-center gap-2">
            <ShieldCheck size={20} className="text-blue-600" /> Permissions & Licensing
          </h2>
          {app.requiresPermissions.length > 0 ? (
            <div className="space-y-2.5">
              {app.requiresPermissions.map((p) => (
                <div
                  key={p.name}
                  className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs"
                >
                  <p className="font-bold text-amber-800 dark:text-amber-300">{p.name}</p>
                  <p className="text-gray-600 dark:text-gray-300 mt-0.5">{p.reason}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500">
              No special device permissions (Camera/GPS/Notifications) required.
            </p>
          )}
          <div className="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/15 text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed flex items-start gap-2">
            <Info size={14} className="text-blue-600 shrink-0 mt-0.5" />
            <span>{LICENSE_PRICING_DISCLOSURE}</span>
          </div>
        </div>
      </section>

      {/* Product Previews / Screenshots */}
      <section className="space-y-4">
        <h2 className="text-xl font-black">Product Preview & Workflow</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {app.screenshots.map((shot) => (
            <AppScreenshotPreview
              key={shot.title}
              appName={app.name}
              iconName={app.iconName}
              gradient={app.accentGradient}
              title={shot.title}
              caption={shot.caption}
              previewType={shot.previewType}
              imageUrl={shot.imageUrl}
            />
          ))}
        </div>
      </section>

      {/* Genuine Verified Customer Reviews */}
      <section className="p-6 rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-black">Verified Customer Reviews</h2>
            <p className="text-xs text-gray-500">
              Only customers with a verified purchase & active license can post reviews.
            </p>
          </div>
          {reviews.length > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 text-xs font-black">
              <Star size={14} fill="currentColor" /> {app.averageRating} / 5 ({reviews.length})
            </span>
          )}
        </div>

        {isLicensed ? (
          <form
            onSubmit={handleReviewSubmit}
            className="p-4 rounded-2xl bg-gray-50 dark:bg-black/25 border border-gray-200 dark:border-white/10 space-y-3"
          >
            <p className="text-xs font-bold">Leave your verified review</p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    size={18}
                    className={n <= rating ? "text-amber-500" : "text-gray-300"}
                    fill={n <= rating ? "currentColor" : "none"}
                  />
                </button>
              ))}
            </div>
            <input
              type="text"
              required
              minLength={3}
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              placeholder="Review headline"
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
            <textarea
              required
              minLength={10}
              rows={2}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Share your experience using this app..."
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
            <button
              type="submit"
              disabled={reviewSubmitting}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
            >
              {reviewSubmitting ? "Submitting..." : "Post Verified Review"}
            </button>
            {reviewMessage && <p className="text-xs font-semibold text-emerald-600">{reviewMessage}</p>}
          </form>
        ) : (
          <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs text-gray-500 flex items-center gap-2">
            <Lock size={14} /> Purchase this app to unlock verified review submission.
          </div>
        )}

        {reviews.length === 0 ? (
          <p className="text-xs text-gray-500 py-4">
            No verified customer reviews yet. Genuine reviews from verified buyers will appear here.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((rev) => (
              <div
                key={rev._id}
                className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black">{rev.userName}</span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    Verified Buyer
                  </span>
                </div>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} size={12} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xs font-bold">{rev.title}</p>
                <p className="text-xs text-gray-600 dark:text-gray-300">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* FAQs (Answer-First) */}
      {app.faqs.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-black flex items-center gap-2">
            <HelpCircle size={18} className="text-blue-600" /> {app.name} FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {app.faqs.map((f) => (
              <article
                key={f.question}
                className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10"
              >
                <h3 className="text-sm font-bold">{f.question}</h3>
                <p className="faq-answer text-xs text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                  {f.answer}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Related Micro-Apps & Agency Services Internal Links */}
      <section className="p-6 rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
        <h2 className="text-lg font-black">More Ataur Agency Micro-Apps & Custom Development</h2>
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          {INITIAL_APPS_CATALOG.filter((other) => other.slug !== app.slug)
            .slice(0, 5)
            .map((other) => (
              <Link
                key={other.slug}
                href={`/apps/${other.slug}`}
                className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-blue-500/15 hover:text-blue-600"
              >
                {other.name} (₹{other.price})
              </Link>
            ))}
          <Link
            href="/services/nextjs-web-development"
            className="px-3 py-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400"
          >
            Custom Web & App Development
          </Link>
          <Link
            href="/services/ai-n8n-lead-automation"
            className="px-3 py-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400"
          >
            AI & n8n Automation
          </Link>
        </div>
      </section>

      <CustomerAuthModal
        isOpen={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
        }}
        onAuthenticated={handleAuthComplete}
        contextNote={`Sign in or create an account to purchase ${app.name}.`}
      />
    </div>
  );
}
