"use client";

import { useEffect, useState } from "react";
import {
  Package,
  Users,
  CreditCard,
  KeyRound,
  Settings,
  Save,
  Loader2,
  CheckCircle2,
  Ban,
  RotateCcw,
  IndianRupee,
} from "lucide-react";

interface AdminMarketplacePanelProps {
  authHeader: string;
}

export default function AdminMarketplacePanel({ authHeader }: AdminMarketplacePanelProps) {
  const [subTab, setSubTab] = useState<
    "apps" | "customers" | "purchases" | "licenses" | "settings"
  >("apps");
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState<any>(null);
  const [apps, setApps] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [licenses, setLicenses] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({
    supportEmail: "atauragency@gmail.com",
    supportWhatsapp: "7250570798",
    bannerNotice: "",
    defaultLicenseDisclosure: "",
  });
  const [savingSlug, setSavingSlug] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");

  const headers = {
    "Content-Type": "application/json",
    "x-admin-auth": authHeader,
  };

  const loadAll = async () => {
    setLoading(true);
    try {
      const [ovRes, appsRes, custRes, purRes, setRes] = await Promise.all([
        fetch("/api/admin/marketplace/overview", { headers }),
        fetch("/api/admin/marketplace/apps", { headers }),
        fetch("/api/admin/marketplace/customers", { headers }),
        fetch("/api/admin/marketplace/purchases", { headers }),
        fetch("/api/admin/marketplace/settings", { headers }),
      ]);
      if (ovRes.ok) setOverview(await ovRes.json());
      if (appsRes.ok) setApps((await appsRes.json()).apps || []);
      if (custRes.ok) setCustomers((await custRes.json()).customers || []);
      if (purRes.ok) {
        const pd = await purRes.json();
        setPurchases(pd.purchases || []);
        setLicenses(pd.licenses || []);
      }
      if (setRes.ok) {
        const sd = await setRes.json();
        if (sd.settings) setSettings(sd.settings);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const flash = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(""), 3000);
  };

  const saveApp = async (app: any) => {
    setSavingSlug(app.slug);
    try {
      const res = await fetch("/api/admin/marketplace/apps", {
        method: "PATCH",
        headers,
        body: JSON.stringify({
          slug: app.slug,
          price: Number(app.price),
          originalPrice: Number(app.originalPrice),
          isEnabled: app.isEnabled,
          tagline: app.tagline,
          description: app.description,
          badge: app.badge,
          screenshots: app.screenshots,
        }),
      });
      if (res.ok) {
        flash(`Updated ${app.name}`);
        loadAll();
      } else {
        const err = await res.json();
        flash(err.error || "Update failed");
      }
    } finally {
      setSavingSlug(null);
    }
  };

  const toggleCustomerStatus = async (userId: string, current: boolean) => {
    const res = await fetch("/api/admin/marketplace/customers", {
      method: "PATCH",
      headers,
      body: JSON.stringify({ userId, isActive: !current }),
    });
    if (res.ok) {
      flash("Customer account status updated");
      loadAll();
    }
  };

  const handlePurchaseAction = async (
    action: "refund" | "revoke" | "activate",
    payload: { purchaseId?: string; licenseId?: string }
  ) => {
    const res = await fetch("/api/admin/marketplace/purchases", {
      method: "PATCH",
      headers,
      body: JSON.stringify({ action, ...payload }),
    });
    if (res.ok) {
      flash(`Action "${action}" completed`);
      loadAll();
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/marketplace/settings", {
      method: "PATCH",
      headers,
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      flash("Marketplace settings saved!");
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const kpis = overview?.kpis || {};
  const rz = overview?.razorpay || {};

  return (
    <div className="space-y-6">
      {/* KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase text-gray-400">App Revenue</p>
          <p className="text-2xl font-black text-blue-600 mt-1">
            ₹{Number(kpis.totalRevenue || 0).toLocaleString("en-IN")}
          </p>
          <p className="text-[11px] text-gray-500 mt-1">
            {kpis.totalPurchases || 0} paid purchases
          </p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase text-gray-400">Customers</p>
          <p className="text-2xl font-black text-gray-900 mt-1">
            {kpis.totalCustomers || 0}
          </p>
          <p className="text-[11px] text-gray-500 mt-1">Registered accounts</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase text-gray-400">Active Licenses</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">
            {kpis.activeLicenses || 0}
          </p>
          <p className="text-[11px] text-gray-500 mt-1">
            {kpis.enabledApps || 0}/{kpis.totalApps || 10} apps enabled
          </p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase text-gray-400">Razorpay Status</p>
          <p className="text-sm font-black uppercase text-gray-900 mt-2">
            {rz.mode === "live" ? "Live Mode" : rz.mode === "test" ? "Test Mode" : "Missing Keys"}
          </p>
          <p className="text-[11px] text-gray-500 mt-1">
            Webhook: {rz.webhookConfigured ? "Configured" : "Secret Not Set"}
          </p>
        </div>
      </div>

      {feedback && (
        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
          {feedback}
        </div>
      )}

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "apps", label: `Apps (${apps.length})`, icon: Package },
          { id: "customers", label: `Customers (${customers.length})`, icon: Users },
          { id: "purchases", label: `Payments (${purchases.length})`, icon: CreditCard },
          { id: "licenses", label: `Licenses (${licenses.length})`, icon: KeyRound },
          { id: "settings", label: "Analytics & Settings", icon: Settings },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                subTab === t.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-100"
              }`}
            >
              <Icon size={14} /> {t.label}
            </button>
          );
        })}
      </div>

      {/* Apps Editor */}
      {subTab === "apps" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {apps.map((app) => (
            <div
              key={app.slug}
              className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-black text-gray-900">{app.name}</h3>
                  <p className="text-[11px] text-gray-400 font-mono">/apps/{app.slug}</p>
                </div>
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={app.isEnabled}
                    onChange={(e) =>
                      setApps(
                        apps.map((a) =>
                          a.slug === app.slug ? { ...a, isEnabled: e.target.checked } : a
                        )
                      )
                    }
                    className="w-4 h-4 accent-blue-600"
                  />
                  {app.isEnabled ? "Enabled" : "Disabled"}
                </label>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={app.price}
                    onChange={(e) =>
                      setApps(
                        apps.map((a) =>
                          a.slug === app.slug ? { ...a, price: Number(e.target.value) } : a
                        )
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-black"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1">
                    MRP (₹)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={app.originalPrice}
                    onChange={(e) =>
                      setApps(
                        apps.map((a) =>
                          a.slug === app.slug
                            ? { ...a, originalPrice: Number(e.target.value) }
                            : a
                        )
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1">
                    Badge
                  </label>
                  <input
                    type="text"
                    value={app.badge || ""}
                    onChange={(e) =>
                      setApps(
                        apps.map((a) =>
                          a.slug === app.slug ? { ...a, badge: e.target.value } : a
                        )
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={app.tagline}
                  onChange={(e) =>
                    setApps(
                      apps.map((a) =>
                        a.slug === app.slug ? { ...a, tagline: e.target.value } : a
                      )
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={app.description}
                  onChange={(e) =>
                    setApps(
                      apps.map((a) =>
                        a.slug === app.slug ? { ...a, description: e.target.value } : a
                      )
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-1">
                  Primary Screenshot Image URL (optional)
                </label>
                <input
                  type="text"
                  value={app.screenshots?.[0]?.imageUrl || ""}
                  placeholder="/img/... or https://..."
                  onChange={(e) =>
                    setApps(
                      apps.map((a) => {
                        if (a.slug !== app.slug) return a;
                        const shots = [...(a.screenshots || [])];
                        if (shots[0]) shots[0] = { ...shots[0], imageUrl: e.target.value };
                        return { ...a, screenshots: shots };
                      })
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
                />
              </div>

              <button
                type="button"
                disabled={savingSlug === app.slug}
                onClick={() => saveApp(app)}
                className="w-full py-2.5 rounded-xl bg-gray-900 hover:bg-blue-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Save size={14} />
                {savingSlug === app.slug ? "Saving..." : "Save Changes"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Customers Table */}
      {subTab === "customers" && (
        <div className="bg-white rounded-3xl border border-gray-100 overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[640px]">
            <thead className="bg-gray-50 text-gray-400 uppercase font-black">
              <tr>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Licensed Apps</th>
                <th className="px-5 py-4">Spent</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-5 py-4">
                    <p className="font-bold text-gray-900">{c.name}</p>
                    <p className="text-gray-500">{c.email}</p>
                  </td>
                  <td className="px-5 py-4">
                    {c.licensedApps.length > 0 ? c.licensedApps.join(", ") : "Demo only"}
                  </td>
                  <td className="px-5 py-4 font-black text-blue-600">
                    ₹{c.totalSpent} ({c.purchasesCount})
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        c.isActive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                      }`}
                    >
                      {c.isActive ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => toggleCustomerStatus(c.id, c.isActive)}
                      className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold cursor-pointer"
                    >
                      {c.isActive ? "Disable" : "Enable"}
                    </button>
                  </td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-gray-400">
                    No registered customers yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Purchases Table */}
      {subTab === "purchases" && (
        <div className="bg-white rounded-3xl border border-gray-100 overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[700px]">
            <thead className="bg-gray-50 text-gray-400 uppercase font-black">
              <tr>
                <th className="px-5 py-4">Buyer</th>
                <th className="px-5 py-4">App & Amount</th>
                <th className="px-5 py-4">Razorpay IDs</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {purchases.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-4">
                    <p className="font-bold">{p.userName}</p>
                    <p className="text-gray-500">{p.userEmail}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold">{p.appName}</p>
                    <p className="font-black text-blue-600">₹{p.amount}</p>
                  </td>
                  <td className="px-5 py-4 font-mono text-[10px] text-gray-500">
                    <div>Order: {p.razorpayOrderId}</div>
                    {p.razorpayPaymentId && <div>Pay: {p.razorpayPaymentId}</div>}
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-2 py-0.5 rounded-full bg-gray-100 font-bold uppercase text-[10px]">
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {p.status === "paid" && (
                      <button
                        type="button"
                        onClick={() => handlePurchaseAction("refund", { purchaseId: p.id })}
                        className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold cursor-pointer"
                      >
                        Mark Refunded
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {purchases.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-gray-400">
                    No app purchases recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Licenses Table */}
      {subTab === "licenses" && (
        <div className="bg-white rounded-3xl border border-gray-100 overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[650px]">
            <thead className="bg-gray-50 text-gray-400 uppercase font-black">
              <tr>
                <th className="px-5 py-4">License Key</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">App</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {licenses.map((l) => (
                <tr key={l.id}>
                  <td className="px-5 py-4 font-mono font-bold">{l.licenseKey}</td>
                  <td className="px-5 py-4">
                    <p className="font-bold">{l.userName}</p>
                    <p className="text-gray-500">{l.userEmail}</p>
                  </td>
                  <td className="px-5 py-4 font-bold">{l.appSlug}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        l.status === "active"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {l.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {l.status === "active" ? (
                      <button
                        type="button"
                        onClick={() => handlePurchaseAction("revoke", { licenseId: l.id })}
                        className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Ban size={12} /> Revoke
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePurchaseAction("activate", { licenseId: l.id })}
                        className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw size={12} /> Reactivate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {licenses.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-gray-400">
                    No licenses generated yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Analytics & Settings */}
      {subTab === "settings" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-4">
            <h3 className="font-black text-base flex items-center gap-2">
              <IndianRupee size={16} className="text-blue-600" /> App Sales Breakdown
            </h3>
            {(overview?.perAppStats || []).length === 0 ? (
              <p className="text-xs text-gray-400">No paid app sales yet.</p>
            ) : (
              (overview?.perAppStats || []).map((row: any) => (
                <div key={row._id} className="flex items-center justify-between text-xs p-3 rounded-xl bg-gray-50">
                  <span className="font-bold">{row._id}</span>
                  <span className="font-black text-blue-600">
                    ₹{row.revenue} ({row.salesCount} sales)
                  </span>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={saveSettings}
            className="bg-white p-6 rounded-3xl border border-gray-100 space-y-4"
          >
            <h3 className="font-black text-base">Marketplace Settings</h3>
            <div>
              <label className="block text-xs font-bold mb-1">Support Email</label>
              <input
                type="email"
                value={settings.supportEmail || ""}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Support WhatsApp</label>
              <input
                type="text"
                value={settings.supportWhatsapp || ""}
                onChange={(e) => setSettings({ ...settings, supportWhatsapp: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">
                Marketplace Banner Notice (optional)
              </label>
              <input
                type="text"
                value={settings.bannerNotice || ""}
                onChange={(e) => setSettings({ ...settings, bannerNotice: e.target.value })}
                placeholder="e.g. Launch Offer: Lifetime licenses starting at ₹99!"
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 size={14} /> Save Settings
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
