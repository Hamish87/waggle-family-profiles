import type { 
  AITaskInput, 
  AITaskResponse, 
  TaskSuggestion, 
  EnhancedTask, 
  FamilyMember,
  TaskCategory,
  TaskPriority 
} from "@/types/task-planning"

export class AITaskService {
  private familyMembers: FamilyMember[] = []
  
  constructor(familyMembers: FamilyMember[] = []) {
    this.familyMembers = familyMembers
  }

  updateFamilyMembers(members: FamilyMember[]) {
    this.familyMembers = members
  }

  async parseNaturalLanguage(input: AITaskInput): Promise<AITaskResponse> {
    const text = input.text.toLowerCase().trim()
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 800))

    // Pattern matching for different types of requests
    if (this.isTaskCreationRequest(text)) {
      return this.handleTaskCreation(input)
    }
    
    if (this.isSuggestionRequest(text)) {
      return this.handleSuggestionRequest(input)
    }
    
    if (this.isSchedulingRequest(text)) {
      return this.handleSchedulingRequest(input)
    }

    // Default response for unclear requests
    return {
      tasks: [],
      suggestions: [],
      confidence: 0.3,
      explanation: "I'm not sure what you'd like me to help with. Try being more specific, like 'Remind Sarah to practice piano every Tuesday at 4pm' or 'What tasks should we focus on this week?'",
      requires_clarification: [
        {
          field: "intent",
          question: "What would you like me to help you with?",
          options: ["Create a new task", "Get task suggestions", "Schedule existing tasks", "Other"]
        }
      ]
    }
  }

  private isTaskCreationRequest(text: string): boolean {
    const taskKeywords = ['remind', 'task', 'create', 'add', 'schedule', 'assign']
    return taskKeywords.some(keyword => text.includes(keyword))
  }

  private isSuggestionRequest(text: string): boolean {
    const suggestionKeywords = ['suggest', 'recommend', 'what should', 'ideas', 'help me']
    return suggestionKeywords.some(keyword => text.includes(keyword))
  }

  private isSchedulingRequest(text: string): boolean {
    const scheduleKeywords = ['when', 'schedule', 'plan', 'organize', 'time']
    return scheduleKeywords.some(keyword => text.includes(keyword))
  }

  private async handleTaskCreation(input: AITaskInput): Promise<AITaskResponse> {
    const text = input.text
    
    const task: Partial<EnhancedTask> = {
      title: this.extractTaskTitle(text),
      category: this.guessCategory(text),
      priority: this.guessPriority(text),
      due_date: this.extractDueDate(text),
      due_time: this.extractDueTime(text),
      assigned_to: this.extractAssignedTo(text),
      description: `Created from: "${text}"`,
      points: this.guessPoints(text),
      ai_generated: true,
      ai_confidence: 0.8,
      tags: this.extractTags(text)
    }

    return {
      tasks: [task],
      suggestions: [],
      confidence: 0.8,
      explanation: `I've created a task based on your request. The task "${task.title}" has been set up with the details I could understand from your message.`
    }
  }

  private async handleSuggestionRequest(input: AITaskInput): Promise<AITaskResponse> {
    const suggestions = await this.generateSmartSuggestions(input.context)
    
    return {
      tasks: [],
      suggestions,
      confidence: 0.75,
      explanation: "Based on your family's patterns and current tasks, here are some suggestions that might be helpful."
    }
  }

  private async handleSchedulingRequest(input: AITaskInput): Promise<AITaskResponse> {
    return {
      tasks: [],
      suggestions: [],
      confidence: 0.6,
      explanation: "I can help you schedule tasks! Try telling me something like 'Schedule piano practice for Sarah every Tuesday at 4pm' or 'When should we do grocery shopping?'"
    }
  }

  private extractTaskTitle(text: string): string {
    // Remove common prefixes and extract the main action
    let title = text
      .replace(/^(remind|tell|ask|have|make|get)\s+\w+\s+to\s+/i, '')
      .replace(/^(create|add|schedule)\s+(a\s+)?(task\s+)?(to\s+)?/i, '')
      .replace(/\s+(every|on|at|by)\s+.*/i, '')
      .trim()

    // Capitalize first letter
    return title.charAt(0).toUpperCase() + title.slice(1)
  }

  private guessCategory(text: string): TaskCategory {
    const lowerText = text.toLowerCase()
    
    if (lowerText.includes('clean') || lowerText.includes('chore') || lowerText.includes('dishes') || lowerText.includes('laundry')) {
      return 'chore'
    }
    if (lowerText.includes('homework') || lowerText.includes('study') || lowerText.includes('assignment')) {
      return 'homework'
    }
    if (lowerText.includes('appointment') || lowerText.includes('doctor') || lowerText.includes('dentist')) {
      return 'appointment'
    }
    if (lowerText.includes('practice') || lowerText.includes('activity') || lowerText.includes('sport') || lowerText.includes('music')) {
      return 'activity'
    }
    if (lowerText.includes('buy') || lowerText.includes('shop') || lowerText.includes('pick up') || lowerText.includes('errand')) {
      return 'errand'
    }
    
    return 'other'
  }

  private guessPriority(text: string): TaskPriority {
    const lowerText = text.toLowerCase()
    
    if (lowerText.includes('urgent') || lowerText.includes('asap') || lowerText.includes('immediately')) {
      return 'urgent'
    }
    if (lowerText.includes('important') || lowerText.includes('high') || lowerText.includes('must')) {
      return 'high'
    }
    if (lowerText.includes('low') || lowerText.includes('when you can') || lowerText.includes('eventually')) {
      return 'low'
    }
    
    return 'medium'
  }

  private extractDueDate(text: string): string | undefined {
    const today = new Date()
    const lowerText = text.toLowerCase()
    
    if (lowerText.includes('today')) {
      return today.toISOString().split('T')[0]
    }
    if (lowerText.includes('tomorrow')) {
      const tomorrow = new Date(today)
      tomorrow.setDate(tomorrow.getDate() + 1)
      return tomorrow.toISOString().split('T')[0]
    }
    
    // Check for specific days of the week
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
    for (let i = 0; i < days.length; i++) {
      if (lowerText.includes(days[i])) {
        return this.getNextWeekday(i)
      }
    }
    
    return undefined
  }

  private extractDueTime(text: string): string | undefined {
    const timeMatch = text.match(/at\s+(\d{1,2}):?(\d{2})?\s*(am|pm)?/i)
    if (timeMatch) {
      let hour = parseInt(timeMatch[1])
      const minute = timeMatch[2] ? parseInt(timeMatch[2]) : 0
      const period = timeMatch[3]?.toLowerCase()
      
      if (period === 'pm' && hour !== 12) hour += 12
      if (period === 'am' && hour === 12) hour = 0
      
      return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
    }
    
    return undefined
  }

  private extractAssignedTo(text: string): string | null {
    // Find family member names in the text
    const foundMember = this.familyMembers.find(member => 
      text.toLowerCase().includes(member.name.toLowerCase())
    )
    
    return foundMember?.id || null
  }

  private guessPoints(text: string): number {
    const category = this.guessCategory(text)
    const priority = this.guessPriority(text)
    
    let basePoints = 10
    
    // Adjust based on category
    switch (category) {
      case 'homework': basePoints = 20; break
      case 'chore': basePoints = 15; break
      case 'activity': basePoints = 25; break
      case 'errand': basePoints = 20; break
      case 'appointment': basePoints = 10; break
      default: basePoints = 10
    }
    
    // Adjust based on priority
    switch (priority) {
      case 'urgent': basePoints += 10; break
      case 'high': basePoints += 5; break
      case 'low': basePoints -= 5; break
    }
    
    return Math.max(5, basePoints)
  }

  private extractTags(text: string): string[] {
    const tags: string[] = []
    const lowerText = text.toLowerCase()
    
    // Add category-based tags
    if (lowerText.includes('daily')) tags.push('daily')
    if (lowerText.includes('weekly')) tags.push('weekly')
    if (lowerText.includes('practice')) tags.push('practice')
    if (lowerText.includes('family')) tags.push('family')
    if (lowerText.includes('school')) tags.push('school')
    
    return tags
  }

  private getNextWeekday(targetDay: number): string {
    const today = new Date()
    const currentDay = today.getDay()
    let daysUntilTarget = targetDay - currentDay
    
    if (daysUntilTarget <= 0) {
      daysUntilTarget += 7 // Next week
    }
    
    const targetDate = new Date(today)
    targetDate.setDate(today.getDate() + daysUntilTarget)
    
    return targetDate.toISOString().split('T')[0]
  }

  private async generateSmartSuggestions(context?: AITaskInput['context']): Promise<TaskSuggestion[]> {
    if (!context) return []

    const suggestions: TaskSuggestion[] = []
    const now = new Date()

    // Suggest based on time of day and patterns
    const hour = now.getHours()
    
    if (hour >= 16 && hour <= 18) { // Afternoon
      suggestions.push({
        id: `suggestion-${Date.now()}-1`,
        suggested_task: {
          title: "Homework time",
          category: "homework",
          priority: "high",
          due_date: now.toISOString().split('T')[0],
          due_time: "16:30",
          points: 20
        },
        reason: "It's a good time for homework after school",
        confidence_score: 0.8,
        suggested_for: this.familyMembers.filter(m => m.role === 'child').map(m => m.id),
        expires_at: new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours
        created_at: now.toISOString()
      })
    }

    if (now.getDay() === 0) { // Sunday
      suggestions.push({
        id: `suggestion-${Date.now()}-2`,
        suggested_task: {
          title: "Plan the week ahead",
          category: "other",
          priority: "medium",
          due_date: now.toISOString().split('T')[0],
          due_time: "19:00",
          points: 15
        },
        reason: "Sunday is perfect for weekly planning",
        confidence_score: 0.75,
        suggested_for: this.familyMembers.filter(m => m.role === 'parent').map(m => m.id),
        expires_at: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(),
        created_at: now.toISOString()
      })
    }

    return suggestions
  }
}

// Export singleton instance
export const aiTaskService = new AITaskService()
