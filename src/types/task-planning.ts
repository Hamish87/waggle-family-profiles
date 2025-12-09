// Re-export existing types for compatibility
export type { TaskStatus, TaskPriority, TaskCategory, FamilyMember, Task } from "./database"

export interface TaskTemplate {
  id: string
  name: string
  description?: string
  category: TaskCategory
  priority: TaskPriority
  estimated_duration?: number // in minutes
  instructions?: string
  tags: string[]
  default_points_reward: number
  created_by: string
  is_public: boolean
  usage_count: number
  created_at: string
  updated_at: string
  
  // Template-specific fields
  default_assigned_to?: string[]
  suggested_time?: string
  location?: string
  required_materials?: string[]
  age_range?: {
    min: number
    max: number
  }
}

export interface RecurringPattern {
  id: string
  type: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom'
  interval: number // every N days/weeks/months
  days_of_week?: number[] // 0-6, Sunday = 0
  day_of_month?: number // 1-31
  months?: number[] // 1-12
  end_date?: string
  max_occurrences?: number
  skip_holidays?: boolean
  custom_rule?: string // for complex patterns
}

export interface TaskDependency {
  id: string
  task_id: string
  depends_on_task_id: string
  dependency_type: 'blocks' | 'enables' | 'related'
  created_at: string
}

export interface TaskProgress {
  task_id: string
  family_member_id: string
  progress_percentage: number
  time_spent?: number // in minutes
  notes?: string
  updated_at: string
}

export interface TaskSuggestion {
  id: string
  suggested_task: Partial<Task>
  reason: string
  confidence_score: number
  suggested_for: string[] // family member IDs
  expires_at: string
  created_at: string
}

// Enhanced Task interface
export interface EnhancedTask extends Task {
  template_id?: string
  recurring_pattern_id?: string
  parent_task_id?: string // for recurring task instances
  dependencies?: TaskDependency[]
  progress?: TaskProgress[]
  estimated_duration?: number
  actual_duration?: number
  required_materials?: string[]
  instructions?: string
  tags: string[]
  
  // AI-generated fields
  ai_generated?: boolean
  ai_confidence?: number
  ai_suggestions?: string[]
}

export interface TaskGroup {
  id: string
  title: string
  tasks: EnhancedTask[]
  color?: string
  collapsed?: boolean
}

export interface TaskFilter {
  status?: TaskStatus[]
  priority?: TaskPriority[]
  category?: TaskCategory[]
  assigned_to?: string[]
  due_date_range?: {
    start: string
    end: string
  }
  tags?: string[]
  has_dependencies?: boolean
  is_overdue?: boolean
  search_query?: string
}

export interface TaskSort {
  field: 'title' | 'priority' | 'due_date' | 'status' | 'category' | 'created_at' | 'points'
  direction: 'asc' | 'desc'
}

export interface TaskViewSettings {
  view_type: 'list' | 'kanban' | 'table' | 'calendar'
  group_by?: 'none' | 'status' | 'priority' | 'assigned_to' | 'due_date' | 'category'
  show_completed: boolean
  compact_mode: boolean
  show_descriptions: boolean
  show_avatars: boolean
}

// AI Assistant types
export interface AITaskInput {
  text: string
  context?: {
    family_members: FamilyMember[]
    existing_tasks: EnhancedTask[]
    current_date: string
    family_schedule?: any[]
  }
}

export interface AITaskResponse {
  tasks: Partial<EnhancedTask>[]
  suggestions: TaskSuggestion[]
  confidence: number
  explanation: string
  requires_clarification?: {
    field: string
    question: string
    options?: string[]
  }[]
}

export interface AITaskSuggestionEngine {
  generateSuggestions: (context: {
    family_members: FamilyMember[]
    completed_tasks: EnhancedTask[]
    current_tasks: EnhancedTask[]
    family_goals?: string[]
  }) => Promise<TaskSuggestion[]>
  
  parseNaturalLanguage: (input: AITaskInput) => Promise<AITaskResponse>
  
  optimizeSchedule: (tasks: EnhancedTask[], constraints: any) => Promise<{
    optimized_tasks: EnhancedTask[]
    suggestions: string[]
  }>
}
