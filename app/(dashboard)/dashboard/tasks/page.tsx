"use client";

import { useState } from "react";
import { tasks as initialTasks, type Task } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Check, Search } from "lucide-react";

const priorityColor: Record<Task["priority"], string> = {
  URGENT: "bg-red-100 text-red-700 border-red-200",
  HIGH:   "bg-orange-100 text-orange-700 border-orange-200",
  MEDIUM: "bg-yellow-100 text-yellow-700 border-yellow-200",
  LOW:    "bg-gray-100 text-gray-600 border-gray-200",
};

const typeEmoji: Record<Task["type"], string> = {
  CALL:      "📞",
  EMAIL:     "📧",
  MEETING:   "🤝",
  FOLLOW_UP: "🔁",
  DEMO:      "🖥️",
};

const statusCols: { id: Task["status"]; label: string }[] = [
  { id: "TODO",        label: "To Do"       },
  { id: "IN_PROGRESS", label: "In Progress" },
  { id: "DONE",        label: "Done"        },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");

  const filtered = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.contactName.toLowerCase().includes(search.toLowerCase())
  );

  function toggleDone(id: string) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "DONE" ? "TODO" : "DONE" }
          : t
      )
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          <p className="text-sm text-gray-500">
            {tasks.filter((t) => t.status !== "DONE").length} pending
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add Task
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search tasks…"
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Kanban columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {statusCols.map((col) => {
          const colTasks = filtered.filter((t) => t.status === col.id);
          return (
            <div key={col.id} className="bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                <span className="text-sm font-semibold text-gray-700">{col.label}</span>
                <Badge variant="secondary">{colTasks.length}</Badge>
              </div>
              <div className="p-3 space-y-3">
                {colTasks.map((t) => (
                  <div
                    key={t.id}
                    className={`bg-white rounded-lg border p-3 shadow-sm ${
                      t.status === "DONE" ? "opacity-60" : ""
                    }`}
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <button
                        onClick={() => toggleDone(t.id)}
                        className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                          t.status === "DONE"
                            ? "bg-green-500 border-green-500 text-white"
                            : "border-gray-300 hover:border-indigo-400"
                        }`}
                      >
                        {t.status === "DONE" && <Check className="w-2.5 h-2.5" />}
                      </button>
                      <p className={`text-sm font-medium leading-tight ${t.status === "DONE" ? "line-through text-gray-400" : "text-gray-800"}`}>
                        {t.title}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 ml-6 mb-2 flex-wrap">
                      <span className="text-xs">{typeEmoji[t.type]}</span>
                      <span className="text-xs text-gray-500">{t.type.replace("_", " ")}</span>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full border font-medium ${priorityColor[t.priority]}`}
                      >
                        {t.priority}
                      </span>
                    </div>

                    <div className="ml-6 space-y-0.5">
                      <p className="text-xs text-gray-500">👤 {t.contactName}</p>
                      {t.dealTitle && (
                        <p className="text-xs text-gray-400 truncate">🤝 {t.dealTitle}</p>
                      )}
                      <p className="text-xs text-gray-400">📅 {t.dueDate}</p>
                      <p className="text-xs text-gray-400">👥 {t.assignedTo}</p>
                    </div>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <p className="text-center py-6 text-xs text-gray-300">No tasks</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
