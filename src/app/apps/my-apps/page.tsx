"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppIcon from "@/components/apps/AppIcon";
import PWAInstallButton from "@/components/apps/PWAInstallButton";
import CustomerAuthModal, { AuthenticatedCustomer } from "@/components/apps/CustomerAuthModal";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  KeyRound,
  LogOut,
  MessageCircle,
  Mail,
  CreditCard,
  Package,
  Loader2,
  LifeBuoy,
} from "lucide-react";

interface DashboardResponse {
  user: AuthenticatedCustomer;
  myApps: {
    licenseId: string;
    licenseKey: string;
    appSlug: string;
    status: string;
    activatedAt: string;
    revokedReason?: string;
    app: {
      name: string;
      shortName: string;
      tagline: string;
      iconName: string;
      accentGradient: string;
      category: string;
    } | null;
  }[];
  purchases: {
    id: string;
    appSlug: string;
    appName: string;
    amount: number;
    currency: string;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    status: string;
    failureReason: string;
    webhookVerified: boolean;
    verifiedAt?: string;
    createdAt: string;
  }[];
  support: {
    supportEmail: string;
    supportWhatsapp: string;
  };
}

export default function MyAppsDashboardPage() {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/customer/dashboard");
      if (res.status === 401) {
        setData(null);
      } else if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setData(null);
  };

  const copyLicense = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#030303] text-gray-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/apps"
              className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-blue-600 mb-2"
            >
              <ArrowLeft size={14} /> Back to Apps Marketplace
            </Link>
            <h1 className="text-3xl font-black">Customer Dashboard & My Apps</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Manage your licensed Ataur Agency apps, install PWAs, view payment receipts, and contact support.
            </p>
          </div>
          {data && (
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <LogOut size={14} /> Sign Out
            </button>
          )}
        </div>

        {loading ? (
          <div className="py-24 flex flex-col items-center gap-3 text-gray-500">
            <Loader2 size={28} className="animate-spin text-blue-600" />
            <p className="text-xs font-bold uppercase tracking-wider">Loading your account...</p>
          </div>
        ) : !data ? (
          <div className="rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-10 text-center max-w-xl mx-auto space-y-4 shadow-sm">
            <KeyRound size={36} className="mx-auto text-blue-600" />
            <h2 className="text-2xl font-black">Sign in to access My Apps</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Register or sign in with your customer account to view your purchased apps, license keys, and Razorpay receipts.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
              >
                Sign In / Create Account
              </button>
              <Link
                href="/apps"
                className="px-6 py-3 rounded-xl bg-gray-100 dark:bg-white/10 font-bold text-sm"
              >
                Browse Apps & Free Demos
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Account Summary */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10">
                <p className="text-[11px] font-black uppercase text-gray-400">Account Holder</p>
                <p className="text-lg font-black mt-1">{data.user.name}</p>
                <p className="text-xs text-gray-500">{data.user.email}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10">
                <p className="text-[11px] font-black uppercase text-gray-400">Active Licenses</p>
                <p className="text-3xl font-black text-emerald-600 mt-1">
                  {data.myApps.filter((a) => a.status === "active").length}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10">
                <p className="text-[11px] font-black uppercase text-gray-400">Total Transactions</p>
                <p className="text-3xl font-black text-blue-600 mt-1">
                  {data.purchases.length}
                </p>
              </div>
            </section>

            {/* My Apps */}
            <section className="space-y-4">
              <h2 className="text-xl font-black flex items-center gap-2">
                <Package size={20} className="text-blue-600" /> My Licensed Apps
              </h2>
              {data.myApps.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-center space-y-3">
                  <p className="text-sm text-gray-500">
                    You haven’t purchased any app licenses yet. Try any live demo for free!
                  </p>
                  <Link
                    href="/apps"
                    className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
                  >
                    Explore Marketplace
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.myApps.map((item) => (
                    <div
                      key={item.licenseId}
                      className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <AppIcon
                            iconName={item.app?.iconName || "Sparkles"}
                            gradient={item.app?.accentGradient || "from-blue-600 to-indigo-600"}
                          />
                          <div>
                            <h3 className="font-black text-base">
                              {item.app?.name || item.appSlug}
                            </h3>
                            <p className="text-xs text-gray-500">{item.app?.category}</p>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                            item.status === "active"
                              ? "bg-emerald-500/15 text-emerald-600"
                              : "bg-red-500/15 text-red-600"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-gray-50 dark:bg-black/30 border border-gray-100 dark:border-white/10 flex items-center justify-between gap-2">
                        <code className="text-xs font-mono font-bold truncate">
                          {item.licenseKey}
                        </code>
                        <button
                          type="button"
                          onClick={() => copyLicense(item.licenseKey)}
                          className="text-xs font-bold text-blue-600 flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          {copiedKey === item.licenseKey ? <Check size={13} /> : <Copy size={13} />}
                          {copiedKey === item.licenseKey ? "Copied" : "Copy"}
                        </button>
                      </div>

                      {item.status === "active" ? (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Link
                            href={`/apps/${item.appSlug}`}
                            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5"
                          >
                            Open App <ExternalLink size={13} />
                          </Link>
                          <PWAInstallButton
                            appName={item.app?.shortName || item.appSlug}
                            compact
                          />
                        </div>
                      ) : (
                        <p className="text-xs text-red-500 font-semibold">
                          License inactive: {item.revokedReason || "Contact support"}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Payment & Purchase History */}
            <section className="space-y-4">
              <h2 className="text-xl font-black flex items-center gap-2">
                <CreditCard size={20} className="text-blue-600" /> My Purchases & Payment History
              </h2>
              <div className="rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[640px]">
                  <thead className="bg-gray-50 dark:bg-white/5 text-gray-500 uppercase font-black">
                    <tr>
                      <th className="px-4 py-3">App</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Razorpay Order / Payment ID</th>
                      <th className="px-4 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                    {data.purchases.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                          No purchase records yet.
                        </td>
                      </tr>
                    ) : (
                      data.purchases.map((p) => (
                        <tr key={p.id}>
                          <td className="px-4 py-3 font-bold">{p.appName}</td>
                          <td className="px-4 py-3 font-black">₹{p.amount}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                                p.status === "paid"
                                  ? "bg-emerald-500/15 text-emerald-600"
                                  : p.status === "failed"
                                    ? "bg-red-500/15 text-red-600"
                                    : p.status === "refunded"
                                      ? "bg-purple-500/15 text-purple-600"
                                      : "bg-amber-500/15 text-amber-600"
                              }`}
                            >
                              {p.status}
                            </span>
                            {p.webhookVerified && (
                              <span className="ml-1.5 text-[10px] text-blue-500 font-bold">
                                <CheckCircle2 size={11} className="inline" /> Webhook
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] text-gray-500">
                            <div>{p.razorpayOrderId}</div>
                            {p.razorpayPaymentId && <div>{p.razorpayPaymentId}</div>}
                          </td>
                          <td className="px-4 py-3 text-gray-500">
                            {new Date(p.createdAt).toLocaleDateString("en-IN")}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Customer Support */}
            <section className="p-6 rounded-3xl bg-blue-500/5 border border-blue-500/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <LifeBuoy size={24} className="text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-black text-base">Customer Support</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    Need help with license activation, GST billing, or PWA installation? Reach Ataur Agency directly.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${data.support.supportEmail}`}
                  className="px-4 py-2.5 rounded-xl bg-white dark:bg-white/10 border border-gray-200 dark:border-white/15 text-xs font-bold flex items-center gap-1.5"
                >
                  <Mail size={14} /> {data.support.supportEmail}
                </a>
                <a
                  href={`https://wa.me/91${data.support.supportWhatsapp.replace(/\D/g, "").slice(-10)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <MessageCircle size={14} /> WhatsApp Support
                </a>
              </div>
            </section>
          </div>
        )}
      </main>
      <Footer />

      <CustomerAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={() => loadDashboard()}
        initialMode="login"
      />
    </div>
  );
}
