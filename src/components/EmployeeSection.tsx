"use client";

import { useState } from "react";
import { Employee, Task } from "@/lib/types";
import { v4 as uuidv4 } from "uuid";

interface EmployeeSectionProps {
  employees: Employee[];
  tasks: Task[];
  onAddEmployee: (employee: Employee) => void;
  onUpdateEmployee: (employee: Employee) => void;
  onDeleteEmployee: (id: string) => void;
}

export default function EmployeeSection({
  employees,
  tasks,
  onAddEmployee,
  onUpdateEmployee,
  onDeleteEmployee,
}: EmployeeSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [editEmp, setEditEmp] = useState<Employee | null>(null);
  const [form, setForm] = useState({
    name: "",
    role: "",
    department: "",
    email: "",
  });

  function openAdd() {
    setEditEmp(null);
    setForm({ name: "", role: "", department: "", email: "" });
    setShowForm(true);
  }

  function openEdit(emp: Employee) {
    setEditEmp(emp);
    setForm({
      name: emp.name,
      role: emp.role,
      department: emp.department,
      email: emp.email,
    });
    setShowForm(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editEmp) {
      onUpdateEmployee({ ...editEmp, ...form });
    } else {
      onAddEmployee({ id: uuidv4(), ...form });
    }
    setShowForm(false);
    setEditEmp(null);
  }

  function getStats(empId: string) {
    const empTasks = tasks.filter((t) => t.employeeId === empId);
    const totalHours = empTasks.reduce((s, t) => s + t.hoursSpent, 0);
    const completed = empTasks.filter((t) => t.status === "Completed").length;
    const bugsFixed = empTasks.reduce((s, t) => s + t.bugsFixed, 0);
    return { totalTasks: empTasks.length, totalHours, completed, bugsFixed };
  }

  const inputClass =
    "block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            👥 Employee Management
          </h2>
          <p className="text-sm text-slate-500">
            {employees.length} employee{employees.length !== 1 ? "s" : ""}{" "}
            registered
          </p>
        </div>
        <button
          onClick={openAdd}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-1.5"
        >
          + Add Employee
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {employees.map((emp) => {
          const stats = getStats(emp.id);
          return (
            <div
              key={emp.id}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                    {emp.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      {emp.name}
                    </h3>
                    <p className="text-xs text-slate-500">{emp.role}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(emp)}
                    className="text-xs px-2 py-1 rounded text-blue-600 hover:bg-blue-50"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => {
                      if (
                        confirm(
                          `Delete ${emp.name}? Tasks will remain but be unassigned.`
                        )
                      )
                        onDeleteEmployee(emp.id);
                    }}
                    className="text-xs px-2 py-1 rounded text-red-600 hover:bg-red-50"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 mb-4">
                <p className="text-xs text-slate-500 flex items-center gap-2">
                  <span>🏢</span> {emp.department}
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-2">
                  <span>📧</span> {emp.email}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-50 rounded-lg p-2.5 text-center">
                  <p className="text-lg font-bold text-slate-800">
                    {stats.totalTasks}
                  </p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                    Tasks
                  </p>
                </div>
                <div className="bg-slate-50 rounded-lg p-2.5 text-center">
                  <p className="text-lg font-bold text-blue-600">
                    {stats.totalHours.toFixed(1)}h
                  </p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                    Hours
                  </p>
                </div>
                <div className="bg-slate-50 rounded-lg p-2.5 text-center">
                  <p className="text-lg font-bold text-emerald-600">
                    {stats.completed}
                  </p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                    Done
                  </p>
                </div>
                <div className="bg-slate-50 rounded-lg p-2.5 text-center">
                  <p className="text-lg font-bold text-amber-600">
                    {stats.bugsFixed}
                  </p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                    Bugs Fixed
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                {editEmp ? "Edit Employee" : "Add Employee"}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-slate-400 hover:text-slate-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  className={inputClass}
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  required
                  placeholder="e.g., John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Role *
                </label>
                <input
                  type="text"
                  className={inputClass}
                  value={form.role}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, role: e.target.value }))
                  }
                  required
                  placeholder="e.g., Software Engineer"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Department *
                </label>
                <input
                  type="text"
                  className={inputClass}
                  value={form.department}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, department: e.target.value }))
                  }
                  required
                  placeholder="e.g., Engineering"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  className={inputClass}
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  required
                  placeholder="e.g., john@company.com"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  {editEmp ? "Update" : "Add Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
