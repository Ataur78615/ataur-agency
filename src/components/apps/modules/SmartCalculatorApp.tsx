"use client";

import { useEffect, useState } from "react";
import { Trash2, Copy, Check, History } from "lucide-react";

interface SmartCalculatorAppProps {
  isLicensed: boolean;
}

type CalcTab = "gst" | "percentage" | "discount" | "emi" | "basic";

interface HistoryItem {
  id: string;
  mode: string;
  expression: string;
  result: string;
}

function safeEvalBasic(expr: string): string {
  const cleaned = expr.replace(/[^0-9+\-*/().% ]/g, "");
  if (!cleaned.trim()) return "0";
  try {
    const normalized = cleaned.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
    const fn = new Function(`"use strict"; return (${normalized});`);
    const val = fn();
    if (typeof val !== "number" || !Number.isFinite(val)) return "Error";
    return Number(val.toFixed(6)).toString();
  } catch {
    return "Error";
  }
}

export default function SmartCalculatorApp({ isLicensed }: SmartCalculatorAppProps) {
  const [tab, setTab] = useState<CalcTab>("gst");
  const [history, setHistory] = useState<HistoryItem[]>([
    { id: "sample-1", mode: "GST", expression: "₹1,000 + 18% GST", result: "₹1,180.00" },
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // GST state
  const [gstAmount, setGstAmount] = useState("1000");
  const [gstRate, setGstRate] = useState("18");
  const [gstMode, setGstMode] = useState<"exclusive" | "inclusive">("exclusive");

  // Percentage state
  const [pctA, setPctA] = useState("15");
  const [pctB, setPctB] = useState("2500");

  // Discount state
  const [discPrice, setDiscPrice] = useState("1999");
  const [discRate, setDiscRate] = useState("25");
  const [discExtra, setDiscExtra] = useState("10");

  // EMI state
  const [loanAmt, setLoanAmt] = useState("500000");
  const [interestRate, setInterestRate] = useState("9.5");
  const [tenureMonths, setTenureMonths] = useState("36");

  // Basic state
  const [basicExpr, setBasicExpr] = useState("1250*1.18");
  const [basicResult, setBasicResult] = useState("1475");

  useEffect(() => {
    if (!isLicensed) return;
    fetch("/api/apps/smart-calculator/data")
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.data?.history) setHistory(res.data.history);
      })
      .catch(() => {});
  }, [isLicensed]);

  const pushHistory = (mode: string, expression: string, result: string) => {
    const limit = isLicensed ? 30 : 3;
    const next = [{ id: Date.now().toString(36), mode, expression, result }, ...history].slice(
      0,
      limit
    );
    setHistory(next);
    if (isLicensed) {
      fetch("/api/apps/smart-calculator/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: { history: next } }),
      }).catch(() => {});
    }
  };

  // GST math
  const amtNum = Number(gstAmount) || 0;
  const rateNum = Number(gstRate) || 0;
  const gstBase =
    gstMode === "exclusive" ? amtNum : amtNum / (1 + rateNum / 100);
  const gstTax =
    gstMode === "exclusive" ? (amtNum * rateNum) / 100 : amtNum - gstBase;
  const gstTotal = gstBase + gstTax;

  // Percentage math
  const pctAVal = Number(pctA) || 0;
  const pctBVal = Number(pctB) || 0;
  const pctOfVal = (pctAVal / 100) * pctBVal;
  const pctWhatOf = pctBVal !== 0 ? (pctAVal / pctBVal) * 100 : 0;

  // Discount math
  const orig = Number(discPrice) || 0;
  const d1 = Number(discRate) || 0;
  const d2 = Number(discExtra) || 0;
  const afterD1 = orig * (1 - d1 / 100);
  const afterD2 = afterD1 * (1 - d2 / 100);
  const totalSaved = orig - afterD2;

  // EMI math
  const P = Number(loanAmt) || 0;
  const r = (Number(interestRate) || 0) / 12 / 100;
  const n = Math.max(1, Number(tenureMonths) || 1);
  const emi =
    r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;

  const handleBasicKey = (key: string) => {
    if (key === "C") {
      setBasicExpr("");
      setBasicResult("0");
      return;
    }
    if (key === "DEL") {
      setBasicExpr((prev) => prev.slice(0, -1));
      return;
    }
    if (key === "=") {
      const res = safeEvalBasic(basicExpr);
      setBasicResult(res);
      if (res !== "Error") {
        pushHistory("Basic", basicExpr, res);
      }
      return;
    }
    setBasicExpr((prev) => prev + key);
  };

  const copyResult = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const tabs: { id: CalcTab; label: string }[] = [
    { id: "gst", label: "GST" },
    { id: "percentage", label: "Percentage" },
    { id: "discount", label: "Discount" },
    { id: "emi", label: "Loan EMI" },
    { id: "basic", label: "Basic Pad" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 space-y-5">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                tab === t.id
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                  : "bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "gst" && (
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">Amount (₹)</label>
                <input
                  type="number"
                  value={gstAmount}
                  onChange={(e) => setGstAmount(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">GST Rate (%)</label>
                <div className="flex gap-1.5">
                  {["5", "12", "18", "28"].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setGstRate(rate)}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold border ${
                        gstRate === rate
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white dark:bg-gray-900 border-gray-200 dark:border-white/10"
                      }`}
                    >
                      {rate}%
                    </button>
                  ))}
                  <input
                    type="number"
                    value={gstRate}
                    onChange={(e) => setGstRate(e.target.value)}
                    className="w-16 px-2 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs text-center font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setGstMode("exclusive")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                  gstMode === "exclusive"
                    ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                    : "bg-white dark:bg-gray-900 text-gray-500 border border-gray-200 dark:border-white/10"
                }`}
              >
                GST Exclusive (+Add Tax)
              </button>
              <button
                type="button"
                onClick={() => setGstMode("inclusive")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                  gstMode === "inclusive"
                    ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                    : "bg-white dark:bg-gray-900 text-gray-500 border border-gray-200 dark:border-white/10"
                }`}
              >
                GST Inclusive (Extract Tax)
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10">
                <p className="text-[10px] font-bold uppercase text-gray-400">Net Base</p>
                <p className="text-base font-black">₹{gstBase.toFixed(2)}</p>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10">
                <p className="text-[10px] font-bold uppercase text-gray-400">
                  CGST ({rateNum / 2}%)
                </p>
                <p className="text-base font-black">₹{(gstTax / 2).toFixed(2)}</p>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10">
                <p className="text-[10px] font-bold uppercase text-gray-400">
                  SGST ({rateNum / 2}%)
                </p>
                <p className="text-base font-black">₹{(gstTax / 2).toFixed(2)}</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-600 text-white">
                <p className="text-[10px] font-bold uppercase opacity-80">Grand Total</p>
                <p className="text-base font-black">₹{gstTotal.toFixed(2)}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                pushHistory(
                  "GST",
                  `₹${amtNum} (${rateNum}% ${gstMode})`,
                  `₹${gstTotal.toFixed(2)}`
                )
              }
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              Save to History
            </button>
          </div>
        )}

        {tab === "percentage" && (
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">Value X</label>
                <input
                  type="number"
                  value={pctA}
                  onChange={(e) => setPctA(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Value Y</label>
                <input
                  type="number"
                  value={pctB}
                  onChange={(e) => setPctB(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10">
                <p className="text-xs text-gray-500">
                  {pctAVal}% of {pctBVal}
                </p>
                <p className="text-2xl font-black text-emerald-600">
                  {pctOfVal.toFixed(2)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10">
                <p className="text-xs text-gray-500">
                  {pctAVal} is what % of {pctBVal}?
                </p>
                <p className="text-2xl font-black text-blue-600">
                  {pctWhatOf.toFixed(2)}%
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                pushHistory("Percentage", `${pctAVal}% of ${pctBVal}`, pctOfVal.toFixed(2))
              }
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              Save to History
            </button>
          </div>
        )}

        {tab === "discount" && (
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">MRP / Price (₹)</label>
                <input
                  type="number"
                  value={discPrice}
                  onChange={(e) => setDiscPrice(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Discount (%)</label>
                <input
                  type="number"
                  value={discRate}
                  onChange={(e) => setDiscRate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Extra Coupon (%)</label>
                <input
                  type="number"
                  value={discExtra}
                  onChange={(e) => setDiscExtra(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-emerald-600 text-white">
                <p className="text-xs opacity-80">Final Payable Price</p>
                <p className="text-2xl font-black">₹{afterD2.toFixed(2)}</p>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10">
                <p className="text-xs text-gray-500">Total You Save</p>
                <p className="text-2xl font-black text-emerald-600">
                  ₹{totalSaved.toFixed(2)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                pushHistory(
                  "Discount",
                  `₹${orig} - ${d1}% - ${d2}%`,
                  `₹${afterD2.toFixed(2)}`
                )
              }
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              Save to History
            </button>
          </div>
        )}

        {tab === "emi" && (
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Loan Amount (₹)</label>
                <input
                  type="number"
                  value={loanAmt}
                  onChange={(e) => setLoanAmt(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Interest (% p.a.)</label>
                <input
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Tenure (Months)</label>
                <input
                  type="number"
                  min="1"
                  value={tenureMonths}
                  onChange={(e) => setTenureMonths(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-emerald-600 text-white">
                <p className="text-xs opacity-80">Monthly EMI</p>
                <p className="text-2xl font-black">₹{emi.toFixed(0)}</p>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10">
                <p className="text-xs text-gray-500">Total Interest</p>
                <p className="text-xl font-black text-amber-600">
                  ₹{totalInterest.toFixed(0)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10">
                <p className="text-xs text-gray-500">Total Payable</p>
                <p className="text-xl font-black">₹{totalPayment.toFixed(0)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                pushHistory(
                  "EMI",
                  `₹${P} @ ${interestRate}% (${n}m)`,
                  `₹${emi.toFixed(0)}/mo`
                )
              }
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              Save to History
            </button>
          </div>
        )}

        {tab === "basic" && (
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 max-w-sm mx-auto space-y-3">
            <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-right">
              <p className="text-xs font-mono text-gray-400 truncate min-h-[18px]">
                {basicExpr || "0"}
              </p>
              <p className="text-3xl font-black text-gray-900 dark:text-white mt-1">
                {basicResult}
              </p>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                "C",
                "(",
                ")",
                "/",
                "7",
                "8",
                "9",
                "*",
                "4",
                "5",
                "6",
                "-",
                "1",
                "2",
                "3",
                "+",
                "0",
                ".",
                "DEL",
                "=",
              ].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleBasicKey(k)}
                  className={`py-3 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                    k === "="
                      ? "bg-emerald-600 text-white"
                      : ["/", "*", "-", "+"].includes(k)
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                        : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* History Sidebar */}
      <div className="lg:col-span-4 p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
            <History size={14} /> Calculation History
          </h3>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-xs text-red-500 hover:underline flex items-center gap-1"
            >
              <Trash2 size={12} /> Clear
            </button>
          )}
        </div>
        {!isLicensed && (
          <p className="text-[11px] text-amber-600 dark:text-amber-400 mb-3 font-medium">
            Demo mode stores up to 3 temporary entries. Licensed mode syncs up to 30.
          </p>
        )}
        <div className="space-y-2 flex-1 overflow-y-auto max-h-80">
          {history.length === 0 ? (
            <p className="text-xs text-gray-400 py-8 text-center">No calculations saved yet.</p>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-emerald-600">
                    {item.mode}
                  </span>
                  <p className="text-xs text-gray-500 truncate">{item.expression}</p>
                  <p className="text-sm font-black text-gray-900 dark:text-white">
                    {item.result}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyResult(item.id, item.result)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-400"
                  title="Copy result"
                >
                  {copiedId === item.id ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
