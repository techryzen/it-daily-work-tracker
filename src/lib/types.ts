export type Priority = "Critical" | "High" | "Medium" | "Low";
export type Status =
  | "Completed"
  | "In Progress"
  | "Pending"
  | "On Hold"
  | "Cancelled";
export type Complexity = "Simple" | "Moderate" | "Complex";
export type Category =
  | "Backend Development"
  | "Frontend Development"
  | "Database"
  | "DevOps"
  | "Testing / QA"
  | "Documentation"
  | "Bug Fix"
  | "Code Review"
  | "Meetings"
  | "Research"
  | "Other";

export interface Task {
  id: string;
  employeeId: string;
  date: string;
  taskId: string;
  category: Category;
  description: string;
  priority: Priority;
  status: Status;
  startTime: string;
  endTime: string;
  hoursSpent: number;
  complexity: Complexity;
  toolsUsed: string;
  percentComplete: number;
  bugsFound: number;
  bugsFixed: number;
  blockers: string;
  deliverable: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
}

export type ViewMode = "dashboard" | "tasks" | "employees";

export interface FilterState {
  employee: string;
  category: string;
  priority: string;
  status: string;
  dateFrom: string;
  dateTo: string;
  search: string;
}
