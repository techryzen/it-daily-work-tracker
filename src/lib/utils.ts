export function calculateHoursSpent(
  startTime: string,
  endTime: string
): number {
  if (!startTime || !endTime) return 0;
  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  const startMinutes = sh * 60 + sm;
  const endMinutes = eh * 60 + em;
  const diff = endMinutes - startMinutes;
  return diff > 0 ? Math.round((diff / 60) * 100) / 100 : 0;
}

export function getDayName(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { weekday: "long" });
}

export function generateTaskId(existingIds: string[]): string {
  const nums = existingIds
    .map((id) => {
      const match = id.match(/TSK-(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    })
    .filter(Boolean);
  const next = nums.length > 0 ? Math.max(...nums) + 1 : 1;
  return `TSK-${String(next).padStart(3, "0")}`;
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function exportToCSV(
  tasks: Array<Record<string, unknown>>,
  filename: string
): void {
  if (tasks.length === 0) return;
  const headers = Object.keys(tasks[0]);
  const csvRows = [
    headers.join(","),
    ...tasks.map((task) =>
      headers
        .map((h) => {
          const val = String(task[h] ?? "");
          return `"${val.replace(/"/g, '""')}"`;
        })
        .join(",")
    ),
  ];
  const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function priorityColor(p: string): string {
  switch (p) {
    case "Critical":
      return "bg-red-100 text-red-800 border-red-200";
    case "High":
      return "bg-orange-100 text-orange-800 border-orange-200";
    case "Medium":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "Low":
      return "bg-green-100 text-green-800 border-green-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export function statusColor(s: string): string {
  switch (s) {
    case "Completed":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "In Progress":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "Pending":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "On Hold":
      return "bg-purple-100 text-purple-800 border-purple-200";
    case "Cancelled":
      return "bg-gray-100 text-gray-500 border-gray-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export function complexityStars(c: string): string {
  switch (c) {
    case "Simple":
      return "\u2B50";
    case "Moderate":
      return "\u2B50\u2B50";
    case "Complex":
      return "\u2B50\u2B50\u2B50";
    default:
      return "";
  }
}
