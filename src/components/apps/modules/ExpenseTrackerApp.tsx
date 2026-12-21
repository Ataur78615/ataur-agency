"use client";

import { useEffect, useState } from "react";
import { Plus, Download, Trash2, TrendingUp, TrendingDown, PiggyBank, CreditCard } from "lucide-react";

interface ExpenseTrackerAppProps {
  isLicensed: boolean;
}

interface Entry {
  id: string;
  date: string;
  type: "income" | "expense" | "emi";
  category: string;
  title: string;
  amount: number;
}

const SAMPLE_ENTRIES: Entry[] = [
  { id: "s1", date: "2026-12-01", type: "income", category: "Client Retainer", title: "Web Design Project", amount: 28000 },
  { id: "s2", date: "2026-12-02", type: "expense", category: "Marketing", title: "Meta Ads Top-up", amount: 4500 },
  { id: "s3", date: "2026-12-03", type: "emi", category: "EMI", title: "MacBook Pro EMI", amount: 6200 },
  { id: "s4", date: "2026-12-04", type: "expense", category: "Office", title: "Internet & Cloud", amount: 1800 },
];

export default function ExpenseTrackerApp({ isLicensed }: ExpenseTrackerAppProps) {
  const [entries, setEntries] = useState<Entry[]>(SAMPLE_ENTRIES);
  const [monthlyBudget, setMonthlyBudget] = useState(25000);
  const [savingsGoal, setSavingsGoal] = useState(20000);

  const [type, setType] = useState<"income" | "expense" | "emi">("expense");
  const [category, setCategory] = useState("Operations");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  useEffect(() => {
    if (!isLicensed) return;
    fetch("/api/apps/expense-tracker/data")
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.data?.entries) {
          setEntries(res.data.entries);
          if (res.data.monthlyBudget) setMonthlyBudget(res.data.monthlyBudget);
          if (res.data.savingsGoal) setSavingsGoal(res.data.savingsGoal);
        } else {
          // Licensed user starts with clean personal ledger rather than demo data
          const local = localStorage.getItem("ataur_expense_licensed");
          if (local) {
            setEntries(JSON.parse(local));
          } else {
            setEntries([]);
          }
        }
      })
      .catch(() => {});
  }, [isLicensed]);

  const persist = (nextEntries: Entry[], budget = monthlyBudget, goal = savingsGoal) => {
    if (!isLicensed) return;
    localStorage.setItem("ataur_expense_licensed", JSON.stringify(nextEntries));
    fetch("/api/apps/expense-tracker/data", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: { entries: nextEntries, monthlyBudget: budget, savingsGoal: goal },
      }),
    }).catch(() => {});
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!title.trim() || !amt || amt <= 0) return;
    const next: Entry[] = [
      { id: Date.now().toString(36), date, type, category, title: title.trim(), amount: amt },
      ...entries,
    ];
    setEntries(next);
    setTitle("");
    setAmount("");
    persist(next);
  };

  const handleDelete = (id: string) => {
    const next = entries.filter((e) => e.id !== id);
    setEntries(next);
    persist(next);
  };

  const totalIncome = entries.filter((e) => e.type === "income").reduce((s, e) => s + e.amount, 0);
  const totalExpense = entries.filter((e) => e.type === "expense").reduce((s, e) => s + e.amount, 0);
  const totalEmi = entries.filter((e) => e.type === "emi").reduce((s, e) => s + e.amount, 0);
  const totalOutflow = totalExpense + totalEmi;
  const netSavings = totalIncome - totalOutflow;
  const budgetPct = Math.min(100, Math.round((totalOutflow / Math.max(1, monthlyBudget)) * 100));
  const savingsPct = Math.min(100, Math.max(0, Math.round((netSavings / Math.max(1, savingsGoal)) * 100)));

  // Category totals for monthly report
  const categoryTotals = entries
    .filter((e) => e.type !== "income")
    .reduce<Record<string, number>>((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});

  const exportCsv = () => {
    const headers = ["Date", "Type", "Category", "Description", "Amount (INR)"];
    const rows = entries.map((e) => [
      e.date,
      e.type.toUpperCase(),
      `"${e.category.replace(/"/g, '""')}"`,
      `"${e.title.replace(/"/g, '""')}"`,
      e.amount.toString(),
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ataur-expenses-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
          <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
            <TrendingUp size={13} /> Income
          </p>
          <p className="text-xl font-black mt-1">₹{totalIncome.toLocaleString("en-IN")}</p>
        </div>
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20">
          <p className="text-[11px] font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1">
            <TrendingDown size={13} /> Expenses
          </p>
          <p className="text-xl font-black mt-1">₹{totalExpense.toLocaleString("en-IN")}</p>
        </div>
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
          <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1">
            <CreditCard size={13} /> EMIs
          </p>
          <p className="text-xl font-black mt-1">₹{totalEmi.toLocaleString("en-IN")}</p>
        </div>
        <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20">
          <p className="text-[11px] font-bold text-blue-700 dark:text-blue-400 flex items-center gap-1">
            <PiggyBank size={13} /> Net Savings
          </p>
          <p className="text-xl font-black mt-1">₹{netSavings.toLocaleString("en-IN")}</p>
        </div>
      </div>

      {/* Budget & Savings Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>Monthly Budget (₹{monthlyBudget.toLocaleString("en-IN")})</span>
            <span className={budgetPct > 90 ? "text-rose-600" : "text-cyan-600"}>{budgetPct}% used</span>
          </div>
          <div className="h-2.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full ${budgetPct > 90 ? "bg-rose-500" : "bg-cyan-500"}`}
              style={{ width: `${budgetPct}%` }}
            />
          </div>
          <input
            type="number"
            value={monthlyBudget}
            onChange={(e) => {
              const v = Number(e.target.value) || 1000;
              setMonthlyBudget(v);
              persist(entries, v, savingsGoal);
            }}
            className="mt-1 px-2.5 py-1 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs w-36"
          />
        </div>

        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>Savings Goal (₹{savingsGoal.toLocaleString("en-IN")})</span>
            <span className="text-emerald-600">{savingsPct}% reached</span>
          </div>
          <div className="h-2.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-emerald-500" style={{ width: `${savingsPct}%` }} />
          </div>
          <input
            type="number"
            value={savingsGoal}
            onChange={(e) => {
              const v = Number(e.target.value) || 1000;
              setSavingsGoal(v);
              persist(entries, monthlyBudget, v);
            }}
            className="mt-1 px-2.5 py-1 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs w-36"
          />
        </div>
      </div>

      {/* Add Entry Form */}
      <form
        onSubmit={handleAdd}
        className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10"
      >
        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          className="sm:col-span-2 px-3 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
          <option value="emi">EMI</option>
        </select>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
          className="sm:col-span-2 px-3 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
        />
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Description (e.g. Fuel, Client Fee)"
          className="sm:col-span-3 px-3 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
        />
        <input
          type="number"
          required
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount ₹"
          className="sm:col-span-2 px-3 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="sm:col-span-2 px-2 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
        />
        <button
          type="submit"
          className="sm:col-span-1 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center justify-center cursor-pointer"
        >
          <Plus size={16} />
        </button>
      </form>

      {/* Ledger + Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase text-gray-500">Transactions ({entries.length})</h3>
            <button
              type="button"
              onClick={exportCsv}
              className="px-3 py-1.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={13} /> Export CSV
            </button>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {entries.length === 0 ? (
              <p className="text-xs text-gray-400 py-8 text-center">No entries yet. Add your first transaction above.</p>
            ) : (
              entries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10"
                >
                  <div>
                    <p className="text-sm font-bold">{entry.title}</p>
                    <p className="text-[11px] text-gray-500">
                      {entry.date} • {entry.category} • {entry.type.toUpperCase()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-black text-sm ${
                        entry.type === "income" ? "text-emerald-600" : "text-rose-600"
                      }`}
                    >
                      {entry.type === "income" ? "+" : "-"}₹{entry.amount.toLocaleString("en-IN")}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete(entry.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
          <h3 className="text-xs font-black uppercase text-gray-500">Monthly Spend Breakdown</h3>
          {Object.entries(categoryTotals).length === 0 ? (
            <p className="text-xs text-gray-400">No expenses logged.</p>
          ) : (
            Object.entries(categoryTotals).map(([cat, val]) => {
              const pct = Math.round((val / Math.max(1, totalOutflow)) * 100);
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{cat}</span>
                    <span>₹{val.toLocaleString("en-IN")} ({pct}%)</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
