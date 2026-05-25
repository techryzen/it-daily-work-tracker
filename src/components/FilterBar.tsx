"use client";

import { Employee, FilterState, Category, Priority, Status } from "@/lib/types";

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

interface FilterBarProps {
  filters: FilterState;
  employees: Employee[];
  onFilterChange: (filters: FilterState) => void;
  onReset: () => void;
}

export default function FilterBar({
  filters,
  employees,
  onFilterChange,
  onReset,
}: FilterBarProps) {
  function update(key: keyof FilterState, value: string) {
    onFilterChange({ ...filters, [key]: value });
  }

  const selectClass =
    "block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none";
  const inputClass = selectClass;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
          <span>🔍</span> Filters
        </h3>
        <button
          onClick={onReset}
          className="text-xs text-blue-600 hover:text-blue-800 font-medium"
        >
          Reset All
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Employee
          </label>
          <select
            className={selectClass}
            value={filters.employee}
            onChange={(e) => update("employee", e.target.value)}
          >
            <option value="">All</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Category
          </label>
          <select
            className={selectClass}
            value={filters.category}
            onChange={(e) => update("category", e.target.value)}
          >
            <option value="">All</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Priority
          </label>
          <select
            className={selectClass}
            value={filters.priority}
            onChange={(e) => update("priority", e.target.value)}
          >
            <option value="">All</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Status
          </label>
          <select
            className={selectClass}
            value={filters.status}
            onChange={(e) => update("status", e.target.value)}
          >
            <option value="">All</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            From Date
          </label>
          <input
            type="date"
            className={inputClass}
            value={filters.dateFrom}
            onChange={(e) => update("dateFrom", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            To Date
          </label>
          <input
            type="date"
            className={inputClass}
            value={filters.dateTo}
            onChange={(e) => update("dateTo", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Search
          </label>
          <input
            type="text"
            placeholder="Search tasks..."
            className={inputClass}
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
