"use client";

import { useEffect, useState } from "react";
import { HeartPulse, Droplets, Footprints, Moon, Sparkles, AlertTriangle, Plus } from "lucide-react";

interface AIHealthTrackerAppProps {
  isLicensed: boolean;
}

interface WellnessLog {
  id: string;
  date: string;
  activeMinutes: number;
  waterMl: number;
  sleepHours: number;
  mood: "Great" | "Good" | "Tired";
}

const SAMPLE_LOGS: WellnessLog[] = [
  { id: "w1", date: "2026-12-03", activeMinutes: 35, waterMl: 2000, sleepHours: 7.5, mood: "Good" },
  { id: "w2", date: "2026-12-04", activeMinutes: 45, waterMl: 2500, sleepHours: 8, mood: "Great" },
  { id: "w3", date: "2026-12-05", activeMinutes: 25, waterMl: 1750, sleepHours: 6.5, mood: "Tired" },
];

export default function AIHealthTrackerApp({ isLicensed }: AIHealthTrackerAppProps) {
  const [logs, setLogs] = useState<WellnessLog[]>(SAMPLE_LOGS);
  const [activeMinutes, setActiveMinutes] = useState("30");
  const [waterMl, setWaterMl] = useState("2000");
  const [sleepHours, setSleepHours] = useState("7.5");
  const [mood, setMood] = useState<"Great" | "Good" | "Tired">("Good");

  useEffect(() => {
    if (!isLicensed) return;
    fetch("/api/apps/ai-health-tracker/data")
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.data?.logs) {
          setLogs(res.data.logs);
        } else {
          setLogs([]);
        }
      })
      .catch(() => {});
  }, [isLicensed]);

  const handleLog = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: WellnessLog = {
      id: Date.now().toString(36),
      date: new Date().toISOString().slice(0, 10),
      activeMinutes: Math.max(0, Number(activeMinutes) || 0),
      waterMl: Math.max(0, Number(waterMl) || 0),
      sleepHours: Math.max(0, Number(sleepHours) || 0),
      mood,
    };
    const next = [entry, ...logs].slice(0, isLicensed ? 60 : 5);
    setLogs(next);
    if (isLicensed) {
      fetch("/api/apps/ai-health-tracker/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: { logs: next } }),
      }).catch(() => {});
    }
  };

  const avgActive = logs.length
    ? Math.round(logs.reduce((s, l) => s + l.activeMinutes, 0) / logs.length)
    : 0;
  const avgWater = logs.length
    ? Math.round(logs.reduce((s, l) => s + l.waterMl, 0) / logs.length)
    : 0;
  const avgSleep = logs.length
    ? (logs.reduce((s, l) => s + l.sleepHours, 0) / logs.length).toFixed(1)
    : "0.0";

  // General non-medical wellness suggestions
  const suggestions: string[] = [];
  if (avgWater < 2200) {
    suggestions.push("Keep a 500ml water bottle at your desk and take small hydration breaks every 90 minutes.");
  } else {
    suggestions.push("Your average daily hydration is steady—keep spacing water intake evenly across the day.");
  }
  if (avgActive < 30) {
    suggestions.push("Try adding a 15-minute post-meal walk or light stretching session to boost daily movement.");
  } else {
    suggestions.push("Great consistency on daily movement minutes! Balance active days with light mobility.");
  }
  if (Number(avgSleep) < 7) {
    suggestions.push("Consider a consistent wind-down routine 30 minutes before bed without bright screens.");
  } else {
    suggestions.push("Your sleep duration averages 7+ hours, supporting steady daytime focus and recovery.");
  }

  return (
    <div className="space-y-5">
      {/* Medical Disclaimer */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
        <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs text-gray-800 dark:text-gray-200 leading-relaxed">
          <strong>Medical Disclaimer:</strong> Ataur AI Health Tracker is a personal lifestyle and general wellness log only. It does <strong>not</strong> provide medical diagnosis, clinical advice, or treatment, and is not a substitute for a qualified healthcare professional. Only minimal wellness fields are stored, isolated to your account.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
            <Footprints size={14} /> Avg Activity
          </p>
          <p className="text-2xl font-black mt-1">{avgActive} min/day</p>
        </div>
        <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/20">
          <p className="text-xs font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
            <Droplets size={14} /> Avg Water Intake
          </p>
          <p className="text-2xl font-black mt-1">{avgWater} ml/day</p>
        </div>
        <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
          <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5">
            <Moon size={14} /> Avg Rest
          </p>
          <p className="text-2xl font-black mt-1">{avgSleep} hrs/night</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Check-in Form */}
        <form
          onSubmit={handleLog}
          className="lg:col-span-5 p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3"
        >
          <h3 className="text-xs font-black uppercase text-gray-500 flex items-center gap-1.5">
            <HeartPulse size={14} className="text-teal-500" /> Log Daily Wellness
          </h3>
          <div>
            <label className="block text-xs font-bold mb-1">Active Minutes</label>
            <input
              type="number"
              min="0"
              value={activeMinutes}
              onChange={(e) => setActiveMinutes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Water Intake (ml)</label>
            <input
              type="number"
              min="0"
              step="250"
              value={waterMl}
              onChange={(e) => setWaterMl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Sleep Hours</label>
            <input
              type="number"
              min="0"
              max="24"
              step="0.5"
              value={sleepHours}
              onChange={(e) => setSleepHours(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Energy Level</label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
            >
              <option value="Great">Great</option>
              <option value="Good">Good</option>
              <option value="Tired">Tired</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus size={15} /> Save Wellness Check-In
          </button>
        </form>

        {/* Suggestions + Recent Logs */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-2xl bg-teal-500/10 border border-teal-500/20 space-y-2.5">
            <h3 className="text-xs font-black uppercase text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
              <Sparkles size={14} /> General Wellness Suggestions (Non-Medical)
            </h3>
            <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-200">
              {suggestions.map((s, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-teal-500 font-black">•</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-2">
            <h3 className="text-xs font-black uppercase text-gray-500">Activity History</h3>
            {logs.length === 0 ? (
              <p className="text-xs text-gray-400 py-4 text-center">No wellness records yet. Log your first entry.</p>
            ) : (
              logs.map((l) => (
                <div
                  key={l.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
                >
                  <span className="font-bold">{l.date}</span>
                  <span className="text-gray-500">
                    {l.activeMinutes}m active • {l.waterMl}ml • {l.sleepHours}h • {l.mood}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
