"use client";

import { useEffect, useState } from "react";
import { Bell, Droplets, Pill, CheckCircle2, Flame, Plus, Trash2, ShieldAlert } from "lucide-react";

interface DailyReminderAppProps {
  isLicensed: boolean;
}

interface TaskReminder {
  id: string;
  title: string;
  time: string;
  done: boolean;
}

interface MedicineItem {
  id: string;
  name: string;
  dosage: string;
  slot: "Morning" | "Afternoon" | "Night";
  taken: boolean;
}

interface HabitItem {
  id: string;
  name: string;
  streak: number;
  doneToday: boolean;
}

const DEMO_TASKS: TaskReminder[] = [
  { id: "t1", title: "Review client campaign leads", time: "10:00", done: true },
  { id: "t2", title: "Send weekly GST invoice summary", time: "16:30", done: false },
];

const DEMO_MEDS: MedicineItem[] = [
  { id: "m1", name: "Vitamin D3", dosage: "1 Tab after breakfast", slot: "Morning", taken: true },
  { id: "m2", name: "Omega-3", dosage: "1 Cap after dinner", slot: "Night", taken: false },
];

const DEMO_HABITS: HabitItem[] = [
  { id: "h1", name: "20 min Morning Walk", streak: 5, doneToday: true },
  { id: "h2", name: "Zero-sugar evening", streak: 3, doneToday: false },
];

export default function DailyReminderApp({ isLicensed }: DailyReminderAppProps) {
  const [tasks, setTasks] = useState<TaskReminder[]>(DEMO_TASKS);
  const [meds, setMeds] = useState<MedicineItem[]>(DEMO_MEDS);
  const [habits, setHabits] = useState<HabitItem[]>(DEMO_HABITS);
  const [waterCups, setWaterCups] = useState(4);
  const [waterGoal, setWaterGoal] = useState(8);
  const [permState, setPermState] = useState<string>("default");
  const [notifFeedback, setNotifFeedback] = useState("");

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskTime, setNewTaskTime] = useState("18:00");
  const [newMedName, setNewMedName] = useState("");
  const [newMedDose, setNewMedDose] = useState("1 Tablet");
  const [newMedSlot, setNewMedSlot] = useState<"Morning" | "Afternoon" | "Night">("Morning");
  const [newHabitName, setNewHabitName] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      setPermState(Notification.permission);
    } else {
      setPermState("unsupported");
    }
  }, []);

  useEffect(() => {
    if (!isLicensed) return;
    fetch("/api/apps/daily-reminder/data")
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.data) {
          if (res.data.tasks) setTasks(res.data.tasks);
          if (res.data.meds) setMeds(res.data.meds);
          if (res.data.habits) setHabits(res.data.habits);
          if (typeof res.data.waterCups === "number") setWaterCups(res.data.waterCups);
          if (typeof res.data.waterGoal === "number") setWaterGoal(res.data.waterGoal);
        }
      })
      .catch(() => {});
  }, [isLicensed]);

  const sync = (
    nextTasks = tasks,
    nextMeds = meds,
    nextHabits = habits,
    nextWater = waterCups,
    nextGoal = waterGoal
  ) => {
    if (!isLicensed) return;
    fetch("/api/apps/daily-reminder/data", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: {
          tasks: nextTasks,
          meds: nextMeds,
          habits: nextHabits,
          waterCups: nextWater,
          waterGoal: nextGoal,
        },
      }),
    }).catch(() => {});
  };

  const requestNotificationPermission = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setNotifFeedback("This browser does not support desktop/web notifications.");
      return;
    }
    const result = await Notification.requestPermission();
    setPermState(result);
    if (result === "granted") {
      new Notification("Ataur Daily Reminder Active", {
        body: "You will now receive task, medicine, and water alerts.",
      });
      setNotifFeedback("Notifications enabled! A test alert was dispatched.");
    } else if (result === "denied") {
      setNotifFeedback(
        "Permission blocked. In-app reminders remain active; enable notifications in browser site settings anytime."
      );
    }
  };

  const sendTestAlert = () => {
    if (permState === "granted" && "Notification" in window) {
      new Notification("Hydration & Task Check-in", {
        body: `Water: ${waterCups}/${waterGoal} cups • ${
          tasks.filter((t) => !t.done).length
        } tasks pending today.`,
      });
      setNotifFeedback("Test notification triggered.");
    } else {
      requestNotificationPermission();
    }
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const next = [
      { id: Date.now().toString(36), title: newTaskTitle.trim(), time: newTaskTime, done: false },
      ...tasks,
    ];
    setTasks(next);
    setNewTaskTitle("");
    sync(next);
  };

  const addMed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedName.trim()) return;
    const next = [
      {
        id: Date.now().toString(36),
        name: newMedName.trim(),
        dosage: newMedDose.trim(),
        slot: newMedSlot,
        taken: false,
      },
      ...meds,
    ];
    setMeds(next);
    setNewMedName("");
    sync(tasks, next);
  };

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    const next = [
      { id: Date.now().toString(36), name: newHabitName.trim(), streak: 0, doneToday: false },
      ...habits,
    ];
    setHabits(next);
    setNewHabitName("");
    sync(tasks, meds, next);
  };

  return (
    <div className="space-y-6">
      {/* Notification Permission Card */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Bell size={20} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-black text-gray-900 dark:text-white">
              Notification Permission Status:{" "}
              <span className="uppercase text-amber-600">{permState}</span>
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5">
              Notifications are used strictly to alert you for your scheduled tasks, medicines, and water breaks.
            </p>
            {notifFeedback && (
              <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-1">
                {notifFeedback}
              </p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={sendTestAlert}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shrink-0 cursor-pointer"
        >
          {permState === "granted" ? "Send Test Alert" : "Enable Notifications"}
        </button>
      </div>

      {/* Water Reminder Widget */}
      <div className="p-5 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-sky-500 text-white">
            <Droplets size={22} />
          </div>
          <div>
            <h3 className="font-black text-base">Daily Water Reminder</h3>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              {waterCups} of {waterGoal} glasses completed ({Math.round((waterCups / Math.max(1, waterGoal)) * 100)}%)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const next = Math.max(0, waterCups - 1);
              setWaterCups(next);
              sync(tasks, meds, habits, next);
            }}
            className="px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 font-bold text-sm cursor-pointer"
          >
            -1
          </button>
          <button
            type="button"
            onClick={() => {
              const next = waterCups + 1;
              setWaterCups(next);
              sync(tasks, meds, habits, next);
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 text-white font-bold text-sm cursor-pointer"
          >
            +1 Glass Water
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Daily Tasks */}
        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
          <h3 className="text-xs font-black uppercase text-gray-500">Daily Task Reminders</h3>
          <form onSubmit={addTask} className="flex gap-1.5">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="New task..."
              className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
            <input
              type="time"
              value={newTaskTime}
              onChange={(e) => setNewTaskTime(e.target.value)}
              className="px-2 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
            <button type="submit" className="p-2 rounded-xl bg-amber-600 text-white cursor-pointer">
              <Plus size={15} />
            </button>
          </form>
          <div className="space-y-2">
            {tasks.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10"
              >
                <button
                  type="button"
                  onClick={() => {
                    const next = tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x));
                    setTasks(next);
                    sync(next);
                  }}
                  className="flex items-center gap-2 text-left flex-1 min-w-0 cursor-pointer"
                >
                  <CheckCircle2
                    size={16}
                    className={t.done ? "text-emerald-500 shrink-0" : "text-gray-300 shrink-0"}
                  />
                  <div className="min-w-0">
                    <p className={`text-xs font-bold truncate ${t.done ? "line-through text-gray-400" : ""}`}>
                      {t.title}
                    </p>
                    <p className="text-[10px] text-gray-400">{t.time}</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = tasks.filter((x) => x.id !== t.id);
                    setTasks(next);
                    sync(next);
                  }}
                  className="text-gray-400 hover:text-red-500 p-1"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Medicine Reminders */}
        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
          <h3 className="text-xs font-black uppercase text-gray-500 flex items-center gap-1.5">
            <Pill size={13} /> Medicine Schedule
          </h3>
          <form onSubmit={addMed} className="space-y-2">
            <div className="flex gap-1.5">
              <input
                type="text"
                value={newMedName}
                onChange={(e) => setNewMedName(e.target.value)}
                placeholder="Medicine / Supplement"
                className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
              />
              <button type="submit" className="p-2 rounded-xl bg-rose-600 text-white cursor-pointer">
                <Plus size={15} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                value={newMedDose}
                onChange={(e) => setNewMedDose(e.target.value)}
                placeholder="Dosage"
                className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-[11px]"
              />
              <select
                value={newMedSlot}
                onChange={(e) => setNewMedSlot(e.target.value as any)}
                className="px-2 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-[11px] font-bold"
              >
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Night">Night</option>
              </select>
            </div>
          </form>
          <div className="space-y-2">
            {meds.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10"
              >
                <button
                  type="button"
                  onClick={() => {
                    const next = meds.map((x) => (x.id === m.id ? { ...x, taken: !x.taken } : x));
                    setMeds(next);
                    sync(tasks, next);
                  }}
                  className="flex items-center gap-2 text-left flex-1 min-w-0 cursor-pointer"
                >
                  <CheckCircle2
                    size={16}
                    className={m.taken ? "text-emerald-500 shrink-0" : "text-gray-300 shrink-0"}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{m.name}</p>
                    <p className="text-[10px] text-gray-400">
                      {m.slot} • {m.dosage}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = meds.filter((x) => x.id !== m.id);
                    setMeds(next);
                    sync(tasks, next);
                  }}
                  className="text-gray-400 hover:text-red-500 p-1"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-400 flex items-center gap-1 pt-1">
            <ShieldAlert size={11} /> Reminder tool only; follow your doctor’s prescription.
          </p>
        </div>

        {/* Habit Tracker */}
        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
          <h3 className="text-xs font-black uppercase text-gray-500 flex items-center gap-1.5">
            <Flame size={13} /> Habit Tracker
          </h3>
          <form onSubmit={addHabit} className="flex gap-1.5">
            <input
              type="text"
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              placeholder="New daily habit..."
              className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
            <button type="submit" className="p-2 rounded-xl bg-emerald-600 text-white cursor-pointer">
              <Plus size={15} />
            </button>
          </form>
          <div className="space-y-2">
            {habits.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10"
              >
                <button
                  type="button"
                  onClick={() => {
                    const next = habits.map((x) =>
                      x.id === h.id
                        ? {
                            ...x,
                            doneToday: !x.doneToday,
                            streak: !x.doneToday ? x.streak + 1 : Math.max(0, x.streak - 1),
                          }
                        : x
                    );
                    setHabits(next);
                    sync(tasks, meds, next);
                  }}
                  className="flex items-center gap-2 text-left flex-1 min-w-0 cursor-pointer"
                >
                  <CheckCircle2
                    size={16}
                    className={h.doneToday ? "text-emerald-500 shrink-0" : "text-gray-300 shrink-0"}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{h.name}</p>
                    <p className="text-[10px] text-amber-600 font-bold">🔥 {h.streak} day streak</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = habits.filter((x) => x.id !== h.id);
                    setHabits(next);
                    sync(tasks, meds, next);
                  }}
                  className="text-gray-400 hover:text-red-500 p-1"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
