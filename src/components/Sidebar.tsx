"use client";

import { ViewMode } from "@/lib/types";

interface SidebarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  taskCount: number;
  employeeCount: number;
}

export default function Sidebar({
  currentView,
  onViewChange,
  taskCount,
  employeeCount,
}: SidebarProps) {
  const navItems: { id: ViewMode; label: string; icon: string; badge?: number }[] = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "tasks", label: "Work Tracker", icon: "📋", badge: taskCount },
    { id: "employees", label: "Employees", icon: "👥", badge: employeeCount },
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white flex flex-col shrink-0">
      <div className="p-5 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🖥️</span>
          <div>
            <h1 className="text-base font-bold leading-tight">IT Daily Work</h1>
            <p className="text-xs text-slate-400">Tracker</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-3 px-5 py-3 text-sm transition-colors ${
              currentView === item.id
                ? "bg-blue-600/30 text-blue-300 border-r-3 border-blue-400"
                : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge !== undefined && (
              <span className="bg-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <p className="text-xs text-slate-500 text-center">
          IT Professional Tracker v1.0
        </p>
      </div>
    </aside>
  );
}
