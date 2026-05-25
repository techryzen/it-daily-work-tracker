"use client";

import { useState, useMemo } from "react";
import {
  Task,
  Employee,
  Category,
  Priority,
  Status,
  Complexity,
} from "@/lib/types";
import { calculateHoursSpent, generateTaskId } from "@/lib/utils";
import { v4 as uuidv4 } from "uuid";

const CATEGORIES: Category[] = [
  "Backend Development",
  "Frontend Development",
  "Database",
  "DevOps",
  "Testing / QA",
  "Documentation",
  "Bug Fix",
  "Code Review",
  "Meetings",
  "Research",
  "Other",
];
const PRIORITIES: Priority[] = ["Critical", "High", "Medium", "Low"];
const STATUSES: Status[] = [
  "Completed",
  "In Progress",
  "Pending",
  "On Hold",
  "Cancelled",
];
const COMPLEXITIES: Complexity[] = ["Simple", "Moderate", "Complex"];

interface TaskFormProps {
  task: Task | null;
  employees: Employee[];
  existingTaskIds: string[];
  onSave: (task: Task) => void;
  onCancel: () => void;
}

type FormState = Omit<Task, "id" | "hoursSpent">;

function buildInitialForm(
  task: Task | null,
  employees: Employee[],
  existingTaskIds: string[]
): FormState {
  if (task) {
    return {
      employeeId: task.employeeId,
      date: task.date,
      taskId: task.taskId,
      category: task.category,
      description: task.description,
      priority: task.priority,
      status: task.status,
      startTime: task.startTime,
      endTime: task.endTime,
      complexity: task.complexity,
      toolsUsed: task.toolsUsed,
      percentComplete: task.percentComplete,
      bugsFound: task.bugsFound,
      bugsFixed: task.bugsFixed,
      blockers: task.blockers,
      deliverable: task.deliverable,
    };
  }
  return {
    employeeId: employees[0]?.id || "",
    date: new Date().toISOString().split("T")[0],
    taskId: generateTaskId(existingTaskIds),
    category: "Backend Development",
    description: "",
    priority: "Medium",
    status: "Pending",
    startTime: "09:00",
    endTime: "17:00",
    complexity: "Moderate",
    toolsUsed: "",
    percentComplete: 0,
    bugsFound: 0,
    bugsFixed: 0,
    blockers: "",
    deliverable: "",
  };
}

export default function TaskForm({
  task,
  employees,
  existingTaskIds,
  onSave,
  onCancel,
}: TaskFormProps) {
  const isEdit = !!task;

  const initialForm = useMemo(
    () => buildInitialForm(task, employees, existingTaskIds),
    [task, employees, existingTaskIds]
  );

  const [form, setForm] = useState<FormState>(initialForm);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const hours = calculateHoursSpent(form.startTime, form.endTime);
    onSave({
      id: task?.id || uuidv4(),
      ...form,
      hoursSpent: hours,
    });
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  const inputClass =
    "block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none";
  const labelClass = "block text-xs font-medium text-slate-600 mb-1";

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 rounded-t-2xl flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">
            {isEdit ? "Edit Task" : "New Task"}
          </h2>
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-slate-600 text-xl leading-none"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Employee *</label>
              <select
                className={inputClass}
                value={form.employeeId}
                onChange={(e) => update("employeeId", e.target.value)}
                required
              >
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Date *</label>
              <input
                type="date"
                className={inputClass}
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Task ID</label>
              <input
                type="text"
                className={`${inputClass} bg-slate-50`}
                value={form.taskId}
                onChange={(e) => update("taskId", e.target.value)}
                readOnly={!isEdit}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Category *</label>
              <select
                className={inputClass}
                value={form.category}
                onChange={(e) => update("category", e.target.value as Category)}
                required
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Priority</label>
              <select
                className={inputClass}
                value={form.priority}
                onChange={(e) => update("priority", e.target.value as Priority)}
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Status</label>
              <select
                className={inputClass}
                value={form.status}
                onChange={(e) => update("status", e.target.value as Status)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Task Description *</label>
            <textarea
              className={`${inputClass} min-h-[72px]`}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              required
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className={labelClass}>Start Time</label>
              <input
                type="time"
                className={inputClass}
                value={form.startTime}
                onChange={(e) => update("startTime", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>End Time</label>
              <input
                type="time"
                className={inputClass}
                value={form.endTime}
                onChange={(e) => update("endTime", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Hours (auto)</label>
              <input
                type="text"
                className={`${inputClass} bg-slate-50`}
                value={calculateHoursSpent(form.startTime, form.endTime)}
                readOnly
              />
            </div>
            <div>
              <label className={labelClass}>Complexity</label>
              <select
                className={inputClass}
                value={form.complexity}
                onChange={(e) =>
                  update("complexity", e.target.value as Complexity)
                }
              >
                {COMPLEXITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Tools Used</label>
              <input
                type="text"
                className={inputClass}
                value={form.toolsUsed}
                onChange={(e) => update("toolsUsed", e.target.value)}
                placeholder="e.g., VS Code, Docker"
              />
            </div>
            <div>
              <label className={labelClass}>
                % Complete: {form.percentComplete}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                className="w-full mt-1 accent-blue-600"
                value={form.percentComplete}
                onChange={(e) =>
                  update("percentComplete", Number(e.target.value))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className={labelClass}>Bugs Found</label>
              <input
                type="number"
                min="0"
                className={inputClass}
                value={form.bugsFound}
                onChange={(e) => update("bugsFound", Number(e.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Bugs Fixed</label>
              <input
                type="number"
                min="0"
                className={inputClass}
                value={form.bugsFixed}
                onChange={(e) => update("bugsFixed", Number(e.target.value))}
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Deliverable</label>
              <input
                type="text"
                className={inputClass}
                value={form.deliverable}
                onChange={(e) => update("deliverable", e.target.value)}
                placeholder="e.g., API v1.0"
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Blockers / Notes</label>
            <textarea
              className={`${inputClass} min-h-[56px]`}
              value={form.blockers}
              onChange={(e) => update("blockers", e.target.value)}
              rows={2}
              placeholder="Any blockers or notes..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              {isEdit ? "Update Task" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
