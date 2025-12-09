"use client"

import useSWR from "swr"
import type { Task } from "@/types/database"

// Mock data for development - replace with real Supabase queries
const mockTasks: Task[] = [
  {
    id: "1",
    family_id: "fam1",
    title: "Clean bedroom",
    description: "Make bed, organize desk, vacuum floor",
    status: "completed",
    priority: "medium",
    category: "chore",
    assigned_to: "member1",
    created_by: "parent1",
    points: 25,
    due_date: new Date().toISOString(),
    completed_at: new Date().toISOString(),
    recurring: "weekly",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    family_id: "fam1",
    title: "Math homework",
    description: "Complete pages 45-47",
    status: "in_progress",
    priority: "high",
    category: "homework",
    assigned_to: "member2",
    created_by: "parent1",
    points: 30,
    due_date: new Date(Date.now() + 86400000).toISOString(),
    completed_at: null,
    recurring: "none",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "3",
    family_id: "fam1",
    title: "Take out trash",
    description: "Empty all trash cans and take to curb",
    status: "pending",
    priority: "low",
    category: "chore",
    assigned_to: "member1",
    created_by: "parent1",
    points: 15,
    due_date: new Date(Date.now() + 172800000).toISOString(),
    completed_at: null,
    recurring: "weekly",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "4",
    family_id: "fam1",
    title: "Feed the dog",
    description: "Morning and evening feeding",
    status: "pending",
    priority: "high",
    category: "chore",
    assigned_to: "member2",
    created_by: "parent1",
    points: 20,
    due_date: new Date().toISOString(),
    completed_at: null,
    recurring: "daily",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "5",
    family_id: "fam1",
    title: "Practice piano",
    description: "30 minutes practice",
    status: "overdue",
    priority: "medium",
    category: "other",
    assigned_to: "member1",
    created_by: "parent1",
    points: 35,
    due_date: new Date(Date.now() - 86400000).toISOString(),
    completed_at: null,
    recurring: "daily",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const fetcher = () => Promise.resolve(mockTasks)

export function useTasks() {
  const { data: tasks, error, mutate } = useSWR<Task[]>("/api/tasks", fetcher)

  const createTask = async (task: Partial<Task>) => {
    // TODO: Replace with real Supabase insert
    const newTask: Task = {
      ...task,
      id: Math.random().toString(),
      family_id: "fam1",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Task
    await mutate([...(tasks || []), newTask], false)
    return newTask
  }

  const updateTask = async (id: string, updates: Partial<Task>) => {
    // TODO: Replace with real Supabase update
    await mutate(
      tasks?.map((t) => (t.id === id ? { ...t, ...updates, updated_at: new Date().toISOString() } : t)),
      false,
    )
  }

  const deleteTask = async (id: string) => {
    // TODO: Replace with real Supabase delete
    await mutate(
      tasks?.filter((t) => t.id !== id),
      false,
    )
  }

  const completeTask = async (id: string) => {
    // TODO: Replace with real Supabase function call
    await updateTask(id, {
      status: "completed",
      completed_at: new Date().toISOString(),
    })
  }

  return {
    tasks: tasks || [],
    isLoading: !error && !tasks,
    isError: error,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
  }
}
