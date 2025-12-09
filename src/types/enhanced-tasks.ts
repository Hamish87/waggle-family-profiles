// Re-export existing types for compatibility
export type { TaskStatus, TaskPriority, TaskCategory, FamilyMember } from "./database"
import type { TaskStatus, TaskPriority, TaskCategory, FamilyMember, Task } from "./database"

// Enhanced Task interface with additional fields for better UI
export interface EnhancedTask extends Omit<Task, 'points'> {
  points_reward: number // Rename for consistency
  due_time?: string
  location?: string
  tags?: string[]
  estimated_duration?: number // in minutes
  actual_duration?: number // in minutes
  instructions?: string
  is_recurring?: boolean
  
  // UI-specific fields
  isOverdue?: boolean
  completionPercentage?: number
}

// Task view settings
export interface TaskViewSettings {
  view_type: 'list' | 'kanban' | 'table'
  group_by?: 'none' | 'status' | 'priority' | 'assigned_to' | 'due_date' | 'category'
  show_completed: boolean
  compact_mode: boolean
  show_descriptions: boolean
  show_avatars: boolean
}

// Filter and sort options
export interface TaskFilter {
  status?: TaskStatus[]
  priority?: TaskPriority[]
  category?: TaskCategory[]
  assigned_to?: string[]
  search_query?: string
  due_date_range?: {
    start: string
    end: string
  }
  is_overdue?: boolean
}

export interface TaskSort {
  field: 'title' | 'priority' | 'due_date' | 'status' | 'category' | 'created_at' | 'points_reward'
  direction: 'asc' | 'desc'
}

// Task group for organizing tasks
export interface TaskGroup {
  id: string
  title: string
  tasks: EnhancedTask[]
  color?: string
  collapsed?: boolean
}

// Props for task components
export interface TaskCardProps {
  task: EnhancedTask
  members: FamilyMember[]
  onComplete: (taskId: string) => void
  onEdit?: (task: EnhancedTask) => void
  onDelete?: (taskId: string) => void
  compact?: boolean
  showActions?: boolean
}

export interface TaskViewProps {
  tasks: EnhancedTask[]
  members: FamilyMember[]
  onComplete: (taskId: string) => void
  onEdit?: (task: EnhancedTask) => void
  onDelete?: (taskId: string) => void
  onStatusChange?: (taskId: string, status: TaskStatus) => void
  loading?: boolean
  viewSettings?: TaskViewSettings
}

// Utility functions for task management
export const getTaskPriorityColor = (priority: TaskPriority): string => {
  const colors = {
    low: "bg-muted text-muted-foreground",
    medium: "bg-secondary/50 text-secondary-foreground",
    high: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    urgent: "bg-destructive/10 text-destructive"
  }
  return colors[priority] || colors.medium
}

export const getTaskStatusColor = (status: TaskStatus): string => {
  const colors = {
    pending: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    in_progress: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    completed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    overdue: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
  }
  return colors[status] || colors.pending
}

export const getCategoryIcon = (category: TaskCategory): string => {
  const icons = {
    chore: "🧹",
    errand: "🚗",
    appointment: "📅",
    homework: "📚",
    activity: "⚽",
    other: "📌"
  }
  return icons[category] || icons.other
}

export const isTaskOverdue = (task: EnhancedTask): boolean => {
  if (!task.due_date || task.status === 'completed') return false
  return new Date(task.due_date) < new Date()
}

export const formatDueDate = (dueDate?: string, dueTime?: string): string => {
  if (!dueDate) return ""
  
  const date = new Date(dueDate)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  const isToday = date.toDateString() === today.toDateString()
  const isTomorrow = date.toDateString() === tomorrow.toDateString()
  
  let dateStr = ""
  if (isToday) {
    dateStr = "Today"
  } else if (isTomorrow) {
    dateStr = "Tomorrow"
  } else {
    dateStr = date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    })
  }
  
  if (dueTime) {
    dateStr += ` at ${dueTime}`
  }
  
  return dateStr
}
