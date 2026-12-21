"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Trash2, Download, CheckSquare, Square } from "lucide-react";

interface NotesTodoAppProps {
  isLicensed: boolean;
}

interface NoteItem {
  id: string;
  title: string;
  content: string;
  category: "Work" | "Personal" | "Ideas" | "Clients";
  updatedAt: string;
}

interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

const DEMO_NOTES: NoteItem[] = [
  {
    id: "n1",
    title: "Q4 Marketing Launch Checklist",
    content: "1. Finalize ad creatives\n2. Connect Razorpay checkout\n3. Verify PWA offline assets",
    category: "Work",
    updatedAt: "Today",
  },
  {
    id: "n2",
    title: "Client Discovery Questions",
    content: "Ask about monthly lead volume, CRM integration, and target CPL.",
    category: "Clients",
    updatedAt: "Yesterday",
  },
];

const DEMO_TODOS: TodoItem[] = [
  { id: "td1", text: "Publish updated pricing page", done: true },
  { id: "td2", text: "Follow up with Jharkhand hotel client", done: false },
];

export default function NotesTodoApp({ isLicensed }: NotesTodoAppProps) {
  const [notes, setNotes] = useState<NoteItem[]>(DEMO_NOTES);
  const [todos, setTodos] = useState<TodoItem[]>(DEMO_TODOS);
  const [selectedId, setSelectedId] = useState<string>("n1");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    if (!isLicensed) return;
    fetch("/api/apps/notes/data")
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.data?.notes) {
          setNotes(res.data.notes);
          if (res.data.notes[0]) setSelectedId(res.data.notes[0].id);
        } else {
          const local = localStorage.getItem("ataur_notes_licensed");
          if (local) {
            const parsed = JSON.parse(local);
            if (parsed.notes) setNotes(parsed.notes);
            if (parsed.todos) setTodos(parsed.todos);
          }
        }
        if (res?.data?.todos) setTodos(res.data.todos);
      })
      .catch(() => {});
  }, [isLicensed]);

  const persist = (nextNotes = notes, nextTodos = todos) => {
    if (!isLicensed) return;
    localStorage.setItem(
      "ataur_notes_licensed",
      JSON.stringify({ notes: nextNotes, todos: nextTodos })
    );
    fetch("/api/apps/notes/data", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: { notes: nextNotes, todos: nextTodos } }),
    }).catch(() => {});
  };

  const activeNote = notes.find((n) => n.id === selectedId) || notes[0] || null;

  const createNote = () => {
    const id = Date.now().toString(36);
    const created: NoteItem = {
      id,
      title: "Untitled Note",
      content: "",
      category: "Work",
      updatedAt: new Date().toLocaleDateString(),
    };
    const next = [created, ...notes];
    setNotes(next);
    setSelectedId(id);
    persist(next, todos);
  };

  const updateActiveNote = (field: keyof NoteItem, val: string) => {
    if (!activeNote) return;
    const next = notes.map((n) =>
      n.id === activeNote.id
        ? { ...n, [field]: val, updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
        : n
    );
    setNotes(next);
    persist(next, todos);
  };

  const deleteNote = (id: string) => {
    const next = notes.filter((n) => n.id !== id);
    setNotes(next);
    if (selectedId === id && next[0]) setSelectedId(next[0].id);
    persist(next, todos);
  };

  const exportMarkdown = () => {
    const md = notes
      .map((n) => `# ${n.title}\nCategory: ${n.category}\n\n${n.content}\n\n---\n`)
      .join("\n");
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ataur-notes-export.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredNotes = notes.filter((n) => {
    const matchesCat = categoryFilter === "All" || n.category === categoryFilter;
    const q = search.toLowerCase();
    const matchesQuery =
      !q || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const next = [{ id: Date.now().toString(36), text: newTodo.trim(), done: false }, ...todos];
    setTodos(next);
    setNewTodo("");
    persist(notes, next);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Notes List */}
      <div className="lg:col-span-4 space-y-3 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={createNote}
            className="flex-1 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus size={14} /> New Note
          </button>
          <button
            type="button"
            onClick={exportMarkdown}
            className="px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <Download size={13} /> .MD
          </button>
        </div>

        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full pl-8 pr-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
          />
        </div>

        <div className="flex flex-wrap gap-1">
          {["All", "Work", "Personal", "Ideas", "Clients"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoryFilter(c)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                categoryFilter === c
                  ? "bg-violet-600 text-white"
                  : "bg-white dark:bg-gray-900 text-gray-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="space-y-1.5 max-h-64 overflow-y-auto">
          {filteredNotes.map((n) => (
            <div
              key={n.id}
              onClick={() => setSelectedId(n.id)}
              className={`p-3 rounded-xl border cursor-pointer flex items-start justify-between gap-2 ${
                activeNote?.id === n.id
                  ? "bg-violet-600/10 border-violet-500"
                  : "bg-white dark:bg-gray-900 border-gray-200 dark:border-white/10"
              }`}
            >
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{n.title || "Untitled"}</p>
                <p className="text-[10px] text-gray-400">
                  {n.category} • {n.updatedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNote(n.id);
                }}
                className="text-gray-400 hover:text-red-500 p-1"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Note Editor */}
      <div className="lg:col-span-5 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex flex-col space-y-3">
        {activeNote ? (
          <>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={activeNote.title}
                onChange={(e) => updateActiveNote("title", e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-bold"
              />
              <select
                value={activeNote.category}
                onChange={(e) => updateActiveNote("category", e.target.value)}
                className="px-2.5 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold"
              >
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Ideas">Ideas</option>
                <option value="Clients">Clients</option>
              </select>
            </div>
            <textarea
              rows={10}
              value={activeNote.content}
              onChange={(e) => updateActiveNote("content", e.target.value)}
              placeholder="Write your note..."
              className="flex-1 w-full p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm leading-relaxed"
            />
          </>
        ) : (
          <p className="text-xs text-gray-400 m-auto">Create a note to start writing.</p>
        )}
      </div>

      {/* Daily To-Do List */}
      <div className="lg:col-span-3 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase text-gray-500">Daily To-Dos</h3>
          <span className="text-[11px] font-bold text-violet-600">
            {todos.filter((t) => t.done).length}/{todos.length}
          </span>
        </div>
        <form onSubmit={addTodo} className="flex gap-1.5">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add task..."
            className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
          />
          <button type="submit" className="p-2 rounded-xl bg-violet-600 text-white cursor-pointer">
            <Plus size={14} />
          </button>
        </form>
        <div className="space-y-2 max-h-72 overflow-y-auto">
          {todos.map((td) => (
            <div
              key={td.id}
              className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10"
            >
              <button
                type="button"
                onClick={() => {
                  const next = todos.map((x) => (x.id === td.id ? { ...x, done: !x.done } : x));
                  setTodos(next);
                  persist(notes, next);
                }}
                className="flex items-center gap-2 text-left flex-1 min-w-0 cursor-pointer"
              >
                {td.done ? (
                  <CheckSquare size={15} className="text-violet-600 shrink-0" />
                ) : (
                  <Square size={15} className="text-gray-400 shrink-0" />
                )}
                <span className={`text-xs truncate ${td.done ? "line-through text-gray-400" : ""}`}>
                  {td.text}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = todos.filter((x) => x.id !== td.id);
                  setTodos(next);
                  persist(notes, next);
                }}
                className="text-gray-400 hover:text-red-500 p-1"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
