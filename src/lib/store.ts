import { Employee, Task } from "./types";
import { sampleEmployees, sampleTasks } from "./sampleData";

const TASKS_KEY = "it-tracker-tasks";
const EMPLOYEES_KEY = "it-tracker-employees";

export function loadTasks(): Task[] {
  if (typeof window === "undefined") return sampleTasks;
  const stored = localStorage.getItem(TASKS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as Task[];
    } catch {
      return sampleTasks;
    }
  }
  localStorage.setItem(TASKS_KEY, JSON.stringify(sampleTasks));
  return sampleTasks;
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export function loadEmployees(): Employee[] {
  if (typeof window === "undefined") return sampleEmployees;
  const stored = localStorage.getItem(EMPLOYEES_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as Employee[];
    } catch {
      return sampleEmployees;
    }
  }
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(sampleEmployees));
  return sampleEmployees;
}

export function saveEmployees(employees: Employee[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
}
