"use client";

import { useState, useCallback, useSyncExternalStore } from "react";
import { Task, Employee, ViewMode } from "@/lib/types";
import { loadTasks, saveTasks, loadEmployees, saveEmployees } from "@/lib/store";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import TaskTable from "./TaskTable";
import EmployeeSection from "./EmployeeSection";

function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export default function App() {
  const hydrated = useHydrated();
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [employees, setEmployees] = useState<Employee[]>(() => loadEmployees());
  const [currentView, setCurrentView] = useState<ViewMode>("dashboard");

  const persistTasks = useCallback((next: Task[]) => {
    setTasks(next);
    saveTasks(next);
  }, []);

  const persistEmployees = useCallback((next: Employee[]) => {
    setEmployees(next);
    saveEmployees(next);
  }, []);

  function handleAddTask(task: Task) {
    persistTasks([...tasks, task]);
  }

  function handleUpdateTask(updated: Task) {
    persistTasks(tasks.map((t) => (t.id === updated.id ? updated : t)));
  }

  function handleDeleteTask(id: string) {
    persistTasks(tasks.filter((t) => t.id !== id));
  }

  function handleAddEmployee(emp: Employee) {
    persistEmployees([...employees, emp]);
  }

  function handleUpdateEmployee(updated: Employee) {
    persistEmployees(
      employees.map((e) => (e.id === updated.id ? updated : e))
    );
  }

  function handleDeleteEmployee(id: string) {
    persistEmployees(employees.filter((e) => e.id !== id));
  }

  if (!hydrated) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="text-4xl mb-3 animate-pulse">🖥️</div>
          <p className="text-slate-500 text-sm">Loading Work Tracker...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        taskCount={tasks.length}
        employeeCount={employees.length}
      />

      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-slate-200 px-6 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-slate-800">
                IT Professional — Daily Work Tracker
              </h1>
              <p className="text-xs text-slate-500">
                {new Date().toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1.5 rounded-full">
                {tasks.filter((t) => t.status === "In Progress").length} active
                tasks
              </span>
            </div>
          </div>
        </header>

        <div className="p-6">
          {currentView === "dashboard" && (
            <Dashboard tasks={tasks} employees={employees} />
          )}
          {currentView === "tasks" && (
            <TaskTable
              tasks={tasks}
              employees={employees}
              onAddTask={handleAddTask}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />
          )}
          {currentView === "employees" && (
            <EmployeeSection
              employees={employees}
              tasks={tasks}
              onAddEmployee={handleAddEmployee}
              onUpdateEmployee={handleUpdateEmployee}
              onDeleteEmployee={handleDeleteEmployee}
            />
          )}
        </div>
      </main>
    </div>
  );
}
