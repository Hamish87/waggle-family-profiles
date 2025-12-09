import { addDays, addWeeks, addMonths, addYears, format, parseISO, isAfter, isBefore } from "date-fns"
import type { TaskTemplate, RecurringPattern, EnhancedTask, FamilyMember, TaskCategory, TaskPriority } from "@/types/task-planning"

export class TemplateEngine {
  private templates: TaskTemplate[] = []
  
  constructor() {
    this.initializeDefaultTemplates()
  }

  private initializeDefaultTemplates() {
    this.templates = [
      {
        id: "template-1",
        name: "Weekly Room Cleaning",
        description: "Clean and organize bedroom",
        category: "chore" as TaskCategory,
        priority: "medium" as TaskPriority,
        estimated_duration: 30,
        instructions: "Make bed, pick up clothes, vacuum floor, dust surfaces",
        tags: ["cleaning", "weekly", "bedroom"],
        default_points_reward: 15,
        created_by: "system",
        is_public: true,
        usage_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        age_range: { min: 8, max: 18 },
        required_materials: ["vacuum", "duster", "laundry basket"]
      },
      {
        id: "template-2", 
        name: "Homework Time",
        description: "Complete daily homework assignments",
        category: "homework" as TaskCategory,
        priority: "high" as TaskPriority,
        estimated_duration: 60,
        instructions: "Review assignments, complete work, organize materials for tomorrow",
        tags: ["homework", "daily", "school"],
        default_points_reward: 20,
        created_by: "system",
        is_public: true,
        usage_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        suggested_time: "16:00",
        age_range: { min: 6, max: 18 }
      },
      {
        id: "template-3",
        name: "Piano Practice",
        description: "Practice piano for 30 minutes",
        category: "activity" as TaskCategory,
        priority: "medium" as TaskPriority, 
        estimated_duration: 30,
        instructions: "Warm up with scales, practice assigned pieces, work on technique",
        tags: ["music", "practice", "skill-building"],
        default_points_reward: 25,
        created_by: "system",
        is_public: true,
        usage_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        age_range: { min: 5, max: 18 }
      },
      {
        id: "template-4",
        name: "Grocery Shopping",
        description: "Weekly grocery shopping trip",
        category: "errand" as TaskCategory,
        priority: "medium" as TaskPriority,
        estimated_duration: 90,
        instructions: "Review meal plan, check pantry, make shopping list, shop for groceries",
        tags: ["shopping", "weekly", "family"],
        default_points_reward: 30,
        created_by: "system",
        is_public: true,
        usage_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        required_materials: ["shopping list", "reusable bags", "wallet"]
      },
      {
        id: "template-5",
        name: "Family Game Night",
        description: "Weekly family bonding time with games",
        category: "activity" as TaskCategory,
        priority: "low" as TaskPriority,
        estimated_duration: 120,
        instructions: "Choose games together, set up playing area, enjoy quality time",
        tags: ["family", "fun", "weekly", "bonding"],
        default_points_reward: 10,
        created_by: "system",
        is_public: true,
        usage_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        suggested_time: "19:00"
      }
    ]
  }

  // Template Management
  getTemplates(filters?: {
    category?: TaskCategory
    age_range?: { min: number, max: number }
    tags?: string[]
    is_public?: boolean
  }): TaskTemplate[] {
    let filtered = this.templates

    if (filters?.category) {
      filtered = filtered.filter(t => t.category === filters.category)
    }

    if (filters?.age_range) {
      filtered = filtered.filter(t => 
        t.age_range && 
        t.age_range.min <= filters.age_range!.max && 
        t.age_range.max >= filters.age_range!.min
      )
    }

    if (filters?.tags && filters.tags.length > 0) {
      filtered = filtered.filter(t => 
        filters.tags!.some(tag => t.tags.includes(tag))
      )
    }

    if (filters?.is_public !== undefined) {
      filtered = filtered.filter(t => t.is_public === filters.is_public)
    }

    return filtered.sort((a, b) => b.usage_count - a.usage_count)
  }

  getTemplate(id: string): TaskTemplate | undefined {
    return this.templates.find(t => t.id === id)
  }

  createTemplate(template: Omit<TaskTemplate, 'id' | 'created_at' | 'updated_at' | 'usage_count'>): TaskTemplate {
    const newTemplate: TaskTemplate = {
      ...template,
      id: `template-${Date.now()}`,
      usage_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    this.templates.push(newTemplate)
    return newTemplate
  }

  updateTemplate(id: string, updates: Partial<TaskTemplate>): TaskTemplate | null {
    const index = this.templates.findIndex(t => t.id === id)
    if (index === -1) return null

    this.templates[index] = {
      ...this.templates[index],
      ...updates,
      updated_at: new Date().toISOString()
    }

    return this.templates[index]
  }

  deleteTemplate(id: string): boolean {
    const index = this.templates.findIndex(t => t.id === id)
    if (index === -1) return false

    this.templates.splice(index, 1)
    return true
  }

  // Task Creation from Templates
  createTaskFromTemplate(
    templateId: string, 
    overrides: Partial<EnhancedTask> = {},
    assignedTo?: string[]
  ): Partial<EnhancedTask> | null {
    const template = this.getTemplate(templateId)
    if (!template) return null

    // Increment usage count
    template.usage_count++

    const task: Partial<EnhancedTask> = {
      title: template.name,
      description: template.description,
      category: template.category,
      priority: template.priority,
      points: template.default_points_reward,
      location: template.location,
      estimated_duration: template.estimated_duration,
      instructions: template.instructions,
      required_materials: template.required_materials,
      tags: [...template.tags],
      template_id: template.id,
      assigned_to: assignedTo || template.default_assigned_to?.[0] || null,
      due_time: template.suggested_time,
      ...overrides
    }

    return task
  }

  // Recurring Pattern Management
  generateRecurringTasks(
    baseTask: Partial<EnhancedTask>,
    pattern: RecurringPattern,
    startDate: Date = new Date(),
    maxTasks: number = 52 // Default to 1 year of weekly tasks
  ): Partial<EnhancedTask>[] {
    const tasks: Partial<EnhancedTask>[] = []
    let currentDate = new Date(startDate)
    let occurrenceCount = 0

    while (
      occurrenceCount < maxTasks &&
      (!pattern.max_occurrences || occurrenceCount < pattern.max_occurrences) &&
      (!pattern.end_date || isBefore(currentDate, parseISO(pattern.end_date)))
    ) {
      // Check if this date matches the pattern
      if (this.dateMatchesPattern(currentDate, pattern)) {
        const task: Partial<EnhancedTask> = {
          ...baseTask,
          due_date: format(currentDate, 'yyyy-MM-dd'),
          recurring_pattern_id: pattern.id,
          parent_task_id: baseTask.id,
          title: `${baseTask.title} - ${format(currentDate, 'MMM d')}`
        }

        tasks.push(task)
        occurrenceCount++
      }

      // Move to next date based on pattern
      currentDate = this.getNextDate(currentDate, pattern)
    }

    return tasks
  }

  private dateMatchesPattern(date: Date, pattern: RecurringPattern): boolean {
    switch (pattern.type) {
      case 'daily':
        return true // Every day matches for daily patterns

      case 'weekly':
        if (pattern.days_of_week && pattern.days_of_week.length > 0) {
          return pattern.days_of_week.includes(date.getDay())
        }
        return true

      case 'monthly':
        if (pattern.day_of_month) {
          return date.getDate() === pattern.day_of_month
        }
        return true

      case 'yearly':
        if (pattern.months && pattern.day_of_month) {
          return pattern.months.includes(date.getMonth() + 1) && 
                 date.getDate() === pattern.day_of_month
        }
        return true

      case 'custom':
        // Custom patterns would need more complex logic
        return true

      default:
        return false
    }
  }

  private getNextDate(currentDate: Date, pattern: RecurringPattern): Date {
    switch (pattern.type) {
      case 'daily':
        return addDays(currentDate, pattern.interval)

      case 'weekly':
        if (pattern.days_of_week && pattern.days_of_week.length > 0) {
          // Find next matching day of week
          let nextDate = addDays(currentDate, 1)
          while (!pattern.days_of_week.includes(nextDate.getDay())) {
            nextDate = addDays(nextDate, 1)
          }
          return nextDate
        }
        return addWeeks(currentDate, pattern.interval)

      case 'monthly':
        return addMonths(currentDate, pattern.interval)

      case 'yearly':
        return addYears(currentDate, pattern.interval)

      default:
        return addDays(currentDate, 1)
    }
  }

  // Utility methods for common patterns
  createWeeklyPattern(daysOfWeek: number[], endDate?: string): RecurringPattern {
    return {
      id: `pattern-${Date.now()}`,
      type: 'weekly',
      interval: 1,
      days_of_week: daysOfWeek,
      end_date: endDate
    }
  }

  createDailyPattern(interval: number = 1, endDate?: string): RecurringPattern {
    return {
      id: `pattern-${Date.now()}`,
      type: 'daily',
      interval,
      end_date: endDate
    }
  }

  createMonthlyPattern(dayOfMonth: number, interval: number = 1): RecurringPattern {
    return {
      id: `pattern-${Date.now()}`,
      type: 'monthly',
      interval,
      day_of_month: dayOfMonth
    }
  }
}

// Export singleton instance
export const templateEngine = new TemplateEngine()
