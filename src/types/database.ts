export type UserRole = "parent" | "child"

export type TaskStatus = "pending" | "in_progress" | "completed" | "overdue"
export type TaskPriority = "low" | "medium" | "high" | "urgent"
export type TaskCategory = "chore" | "homework" | "errand" | "other"
export type RecurringType = "none" | "daily" | "weekly" | "monthly"

export type TimeOfDay = "morning" | "afternoon" | "evening" | "anytime"

export type RewardCategory = "screen_time" | "treat" | "activity" | "privilege" | "money"
export type RedemptionStatus = "pending" | "approved" | "denied"

export type SubscriptionPlan = "free" | "family" | "pro"
export type SubscriptionStatus = "active" | "trialing" | "past_due" | "canceled" | "incomplete"

export interface Family {
  id: string
  name: string
  created_at: string
  updated_at: string
}

export interface FamilyMember {
  id: string
  family_id: string
  user_id: string
  name: string
  role: UserRole
  avatar_url: string | null
  points: number
  created_at: string
}

export interface Subscription {
  id: string
  family_id: string
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  plan: SubscriptionPlan
  status: SubscriptionStatus
  current_period_start: string | null
  current_period_end: string | null
  cancel_at_period_end: boolean
  trial_end: string | null
  created_at: string
  updated_at: string
}

export interface Task {
  id: string
  family_id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority | null
  category: TaskCategory | null
  assigned_to: string | null
  created_by: string | null
  points: number
  due_date: string | null
  completed_at: string | null
  recurring: RecurringType
  created_at: string
  updated_at: string
}

export interface Routine {
  id: string
  family_id: string
  name: string
  description: string | null
  time_of_day: TimeOfDay
  assigned_to: string | null
  active: boolean
  created_at: string
}

export interface RoutineStep {
  id: string
  routine_id: string
  title: string
  order_index: number
  points: number
  created_at: string
}

export interface RoutineCompletion {
  id: string
  routine_id: string
  member_id: string
  completed_steps: number[]
  total_points: number
  completed_at: string
}

export interface Reward {
  id: string
  family_id: string
  title: string
  description: string | null
  cost: number
  category: RewardCategory
  icon: string | null
  available: boolean
  created_at: string
}

export interface RewardRedemption {
  id: string
  reward_id: string
  member_id: string
  status: RedemptionStatus
  redeemed_at: string
  approved_by: string | null
  approved_at: string | null
}

export interface PointsHistory {
  id: string
  member_id: string
  points: number
  reason: string
  related_type: "task" | "routine" | "reward" | "manual" | null
  related_id: string | null
  created_at: string
}
