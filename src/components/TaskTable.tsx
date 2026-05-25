"use client";

import { useState } from "react";
import { Task, Employee, FilterState } from "@/lib/types";
import {
  formatDate,
  getDayName,
  priorityColor,
  statusColor,
  complexityStars,
  exportToCSV,
} from "@/lib/utils";
import FilterBar from "./FilterBar";
import TaskForm from "./TaskForm";

interface TaskTableProps {
  tasks: Task[];
  employees: Employee[];
  onAddTask: (task: Task) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

type SortKey = keyof Task;
type SortDir = "asc" | "desc";

const defaultFilters: FilterState = {
  employee: "",
  category: "",
  priority: "",
  status: "",
  dateFrom: "",
  dateTo: "",
  search: "",
};

export default function TaskTable({
  tasks,
  employees,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
}: TaskTableProps) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);

  function getEmployeeName(empId: string): string {
    return employees.find((e) => e.id === empId)?.name || "Unknown";
  }

  const filtered = tasks.filter((t) => {
    if (filters.employee && t.employeeId !== filters.employee) return false;
    if (filters.category && t.category !== filters.category) return false;
    if (filters.priority && t.priority !== filters.priority) return false;
    if (filters.status && t.status !== filters.status) return false;
    if (filters.dateFrom && t.date < filters.dateFrom) return false;
    if (filters.dateTo && t.date > filters.dateTo) return false;
    if (filters.search) {
      const s = filters.search.toLowerCase();
      const matchFields = [
        t.description,
        t.taskId,
        t.deliverable,
        t.blockers,
        t.toolsUsed,
        getEmployeeName(t.employeeId),
      ];
      if (!matchFields.some((f) => f.toLowerCase().includes(s))) return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (typeof aVal === "number" && typeof bVal === "number") {
      return sortDir === "asc" ? aVal - bVal : bVal - aVal;
    }
    const aStr = String(aVal || "");
    const bStr = String(bVal || "");
    return sortDir === "asc"
      ? aStr.localeCompare(bStr)
      : bStr.localeCompare(aStr);
  });

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function handleExport() {
    const rows = sorted.map((t) => ({
      Date: formatDate(t.date),
      Day: getDayName(t.date),
      "Employee Name": getEmployeeName(t.employeeId),
      "Task ID": t.taskId,
      Category: t.category,
      Description: t.description,
      Priority: t.priority,
      Status: t.status,
      "Start Time": t.startTime,
      "End Time": t.endTime,
      "Hours Spent": t.hoursSpent,
      Complexity: t.complexity,
      "Tools Used": t.toolsUsed,
      "% Complete": t.percentComplete,
      "Bugs Found": t.bugsFound,
      "Bugs Fixed": t.bugsFixed,
      "Blockers / Notes": t.blockers,
      Deliverable: t.deliverable,
    }));
    exportToCSV(rows, "it-daily-work-tracker.csv");
  }

  const sortArrow = (key: SortKey) =>
    sortKey === key ? (sortDir === "asc" ? " ↑" : " ↓") : "";

  const thClass =
    "px-3 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider cursor-pointer hover:text-blue-600 select-none whitespace-nowrap";

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            📋 Daily Work Tracker
          </h2>
          <p className="text-sm text-slate-500">
            {sorted.length} task{sorted.length !== 1 ? "s" : ""} shown
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExport}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
          >
            📥 Export CSV
          </button>
          <button
            onClick={() => {
              setEditTask(null);
              setShowForm(true);
            }}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-1.5"
          >
            + Add Task
          </button>
        </div>
      </div>

      <FilterBar
        filters={filters}
        employees={employees}
        onFilterChange={setFilters}
        onReset={() => setFilters(defaultFilters)}
      />

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className={thClass} onClick={() => handleSort("date")}>
                  Date{sortArrow("date")}
                </th>
                <th className={thClass}>Day</th>
                <th
                  className={thClass}
                  onClick={() => handleSort("employeeId")}
                >
                  Employee{sortArrow("employeeId")}
                </th>
                <th className={thClass} onClick={() => handleSort("taskId")}>
                  Task ID{sortArrow("taskId")}
                </th>
                <th className={thClass} onClick={() => handleSort("category")}>
                  Category{sortArrow("category")}
                </th>
                <th
                  className={thClass}
                  onClick={() => handleSort("description")}
                >
                  Description{sortArrow("description")}
                </th>
                <th className={thClass} onClick={() => handleSort("priority")}>
                  Priority{sortArrow("priority")}
                </th>
                <th className={thClass} onClick={() => handleSort("status")}>
                  Status{sortArrow("status")}
                </th>
                <th className={thClass}>Time</th>
                <th
                  className={thClass}
                  onClick={() => handleSort("hoursSpent")}
                >
                  Hrs{sortArrow("hoursSpent")}
                </th>
                <th className={thClass}>Cmplx</th>
                <th
                  className={thClass}
                  onClick={() => handleSort("percentComplete")}
                >
                  %{sortArrow("percentComplete")}
                </th>
                <th className={thClass}>Bugs</th>
                <th className={thClass}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.length === 0 ? (
                <tr>
                  <td
                    colSpan={14}
                    className="px-4 py-12 text-center text-slate-400 text-sm"
                  >
                    No tasks found. Add a task or adjust your filters.
                  </td>
                </tr>
              ) : (
                sorted.map((task) => (
                  <tr
                    key={task.id}
                    className="hover:bg-blue-50/40 transition-colors"
                  >
                    <td className="px-3 py-2.5 text-sm text-slate-700 whitespace-nowrap">
                      {formatDate(task.date)}
                    </td>
                    <td className="px-3 py-2.5 text-xs text-slate-500">
                      {getDayName(task.date)}
                    </td>
                    <td className="px-3 py-2.5 text-sm text-slate-700 font-medium">
                      {getEmployeeName(task.employeeId)}
                    </td>
                    <td className="px-3 py-2.5 text-xs font-mono text-slate-500">
                      {task.taskId}
                    </td>
                    <td className="px-3 py-2.5 text-xs text-slate-600">
                      {task.category}
                    </td>
                    <td className="px-3 py-2.5 text-sm text-slate-700 max-w-[200px] truncate">
                      {task.description}
                    </td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium border ${priorityColor(task.priority)}`}
                      >
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium border ${statusColor(task.status)}`}
                      >
                        {task.status}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-xs text-slate-500 whitespace-nowrap">
                      {task.startTime}–{task.endTime}
                    </td>
                    <td className="px-3 py-2.5 text-sm text-slate-700 font-medium text-center">
                      {task.hoursSpent}h
                    </td>
                    <td className="px-3 py-2.5 text-center" title={task.complexity}>
                      {complexityStars(task.complexity)}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <div className="flex-1 bg-slate-200 rounded-full h-1.5 w-12 overflow-hidden">
                          <div
                            className="bg-blue-500 h-full rounded-full transition-all"
                            style={{ width: `${task.percentComplete}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500">
                          {task.percentComplete}%
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-xs text-slate-500 whitespace-nowrap">
                      🐛 {task.bugsFound} / ✅ {task.bugsFixed}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex gap-1">
                        <button
                          onClick={() => {
                            setEditTask(task);
                            setShowForm(true);
                          }}
                          className="text-blue-600 hover:text-blue-800 text-xs font-medium px-2 py-1 rounded hover:bg-blue-50"
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => {
                            if (confirm("Delete this task?"))
                              onDeleteTask(task.id);
                          }}
                          className="text-red-600 hover:text-red-800 text-xs font-medium px-2 py-1 rounded hover:bg-red-50"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {sorted.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-6 text-sm text-slate-600">
              <span>
                <strong>Total Hours:</strong>{" "}
                {sorted.reduce((s, t) => s + t.hoursSpent, 0).toFixed(1)}h
              </span>
              <span>
                <strong>Bugs Found:</strong>{" "}
                {sorted.reduce((s, t) => s + t.bugsFound, 0)}
              </span>
              <span>
                <strong>Bugs Fixed:</strong>{" "}
                {sorted.reduce((s, t) => s + t.bugsFixed, 0)}
              </span>
              <span>
                <strong>Avg Completion:</strong>{" "}
                {sorted.length > 0
                  ? Math.round(
                      sorted.reduce((s, t) => s + t.percentComplete, 0) /
                        sorted.length
                    )
                  : 0}
                %
              </span>
            </div>
          </div>
        )}
      </div>

      {showForm && (
        <TaskForm
          task={editTask}
          employees={employees}
          existingTaskIds={tasks.map((t) => t.taskId)}
          onSave={(t) => {
            if (editTask) {
              onUpdateTask(t);
            } else {
              onAddTask(t);
            }
            setShowForm(false);
            setEditTask(null);
          }}
          onCancel={() => {
            setShowForm(false);
            setEditTask(null);
          }}
        />
      )}
    </div>
  );
}
