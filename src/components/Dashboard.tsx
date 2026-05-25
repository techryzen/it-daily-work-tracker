"use client";

import { Task, Employee } from "@/lib/types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";

interface DashboardProps {
  tasks: Task[];
  employees: Employee[];
}

const PIE_COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#84cc16",
  "#f97316",
  "#6366f1",
  "#14b8a6",
];

export default function Dashboard({ tasks, employees }: DashboardProps) {
  const totalHours = tasks.reduce((s, t) => s + t.hoursSpent, 0);
  const totalBugsFound = tasks.reduce((s, t) => s + t.bugsFound, 0);
  const totalBugsFixed = tasks.reduce((s, t) => s + t.bugsFixed, 0);
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const inProgressTasks = tasks.filter(
    (t) => t.status === "In Progress"
  ).length;
  const avgCompletion =
    tasks.length > 0
      ? Math.round(
          tasks.reduce((s, t) => s + t.percentComplete, 0) / tasks.length
        )
      : 0;

  const statCards = [
    {
      label: "Total Tasks",
      value: tasks.length,
      icon: "📋",
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Completed",
      value: completedTasks,
      icon: "✅",
      color: "from-emerald-500 to-emerald-600",
    },
    {
      label: "In Progress",
      value: inProgressTasks,
      icon: "🔄",
      color: "from-amber-500 to-amber-600",
    },
    {
      label: "Total Hours",
      value: `${totalHours.toFixed(1)}h`,
      icon: "⏱️",
      color: "from-purple-500 to-purple-600",
    },
    {
      label: "Bugs Found",
      value: totalBugsFound,
      icon: "🐛",
      color: "from-red-500 to-red-600",
    },
    {
      label: "Bugs Fixed",
      value: totalBugsFixed,
      icon: "🔧",
      color: "from-teal-500 to-teal-600",
    },
    {
      label: "Employees",
      value: employees.length,
      icon: "👥",
      color: "from-indigo-500 to-indigo-600",
    },
    {
      label: "Avg Completion",
      value: `${avgCompletion}%`,
      icon: "📈",
      color: "from-pink-500 to-pink-600",
    },
  ];

  const statusData = [
    {
      name: "Completed",
      value: tasks.filter((t) => t.status === "Completed").length,
    },
    {
      name: "In Progress",
      value: tasks.filter((t) => t.status === "In Progress").length,
    },
    {
      name: "Pending",
      value: tasks.filter((t) => t.status === "Pending").length,
    },
    {
      name: "On Hold",
      value: tasks.filter((t) => t.status === "On Hold").length,
    },
    {
      name: "Cancelled",
      value: tasks.filter((t) => t.status === "Cancelled").length,
    },
  ].filter((d) => d.value > 0);

  const categoryMap = new Map<string, number>();
  tasks.forEach((t) => {
    categoryMap.set(t.category, (categoryMap.get(t.category) || 0) + 1);
  });
  const categoryData = Array.from(categoryMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const employeeHoursData = employees.map((emp) => {
    const empTasks = tasks.filter((t) => t.employeeId === emp.id);
    return {
      name: emp.name.split(" ")[0],
      hours: Number(empTasks.reduce((s, t) => s + t.hoursSpent, 0).toFixed(1)),
      tasks: empTasks.length,
    };
  });

  const dateMap = new Map<string, { hours: number; tasks: number }>();
  tasks.forEach((t) => {
    const existing = dateMap.get(t.date) || { hours: 0, tasks: 0 };
    existing.hours += t.hoursSpent;
    existing.tasks += 1;
    dateMap.set(t.date, existing);
  });
  const dailyTrend = Array.from(dateMap.entries())
    .map(([date, data]) => ({
      date: new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      }),
      ...data,
    }))
    .sort(
      (a, b) =>
        new Date(a.date).getTime() - new Date(b.date).getTime()
    );

  const priorityData = [
    {
      name: "Critical",
      value: tasks.filter((t) => t.priority === "Critical").length,
    },
    { name: "High", value: tasks.filter((t) => t.priority === "High").length },
    {
      name: "Medium",
      value: tasks.filter((t) => t.priority === "Medium").length,
    },
    { name: "Low", value: tasks.filter((t) => t.priority === "Low").length },
  ].filter((d) => d.value > 0);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">📊 Dashboard</h2>
        <p className="text-sm text-slate-500">
          Overview of all tracked work activities
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="relative overflow-hidden bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow"
          >
            <div
              className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${card.color} opacity-10 rounded-bl-[40px]`}
            />
            <div className="text-2xl mb-2">{card.icon}</div>
            <p className="text-2xl font-bold text-slate-800">{card.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">
            Tasks by Status
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((_entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">
            Tasks by Category
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical">
                <XAxis type="number" allowDecimals={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={130}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">
            Hours by Employee
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={employeeHoursData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="hours"
                  fill="#8b5cf6"
                  name="Hours"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="tasks"
                  fill="#06b6d4"
                  name="Tasks"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">
            Priority Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {priorityData.map((_entry, index) => (
                    <Cell
                      key={`cell-p-${index}`}
                      fill={
                        ["#ef4444", "#f97316", "#eab308", "#22c55e"][index] ||
                        PIE_COLORS[index]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">
          Daily Trend — Hours & Tasks
        </h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="hours"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Hours"
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="tasks"
                stroke="#10b981"
                strokeWidth={2}
                name="Tasks"
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
