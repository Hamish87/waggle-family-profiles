export type TaskStatus = "pending" | "in_progress" | "completed" | "overdue";
export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type TaskCategory = "chore" | "errand" | "appointment" | "homework" | "activity" | "other";

export interface FamilyMember {
  id: string;
  name: string;
  avatar_url?: string | null;
}

export interface Task {
  id: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  category: TaskCategory;
  points_reward: number;
  assigned_to: string[];
  due_date?: string | null;
  due_time?: string | null;
  location?: string | null;
  is_recurring?: boolean;
  created_at?: string;
}

export interface TaskFilters {
  status?: TaskStatus | "all";
  priority?: TaskPriority | "all";
  query?: string;
}

