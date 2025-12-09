import { addDays, subDays } from "date-fns";

import type { FamilyMember, Task } from "./types";

export const mockMembers: FamilyMember[] = [
  { id: "member1", name: "Jordan" },
  { id: "member2", name: "Taylor" },
  { id: "member3", name: "Sam" },
  { id: "member4", name: "Alex" },
];

export const mockTasks: Task[] = [
  {
    id: "task-1",
    title: "Clean bedroom",
    description: "Make bed, organize desk, vacuum floor",
    status: "completed",
    priority: "medium",
    category: "chore",
    assigned_to: ["member1"],
    points_reward: 25,
    due_date: addDays(new Date(), -1).toISOString(),
    due_time: "18:00",
    is_recurring: true,
  },
  {
    id: "task-2",
    title: "Math homework",
    description: "Complete pages 45-47",
    status: "in_progress",
    priority: "high",
    category: "homework",
    assigned_to: ["member2"],
    points_reward: 30,
    due_date: addDays(new Date(), 1).toISOString(),
    due_time: "20:00",
  },
  {
    id: "task-3",
    title: "Take out trash",
    description: "Empty all trash cans and take to curb",
    status: "pending",
    priority: "low",
    category: "chore",
    assigned_to: ["member1", "member3"],
    points_reward: 15,
    due_date: addDays(new Date(), 2).toISOString(),
  },
  {
    id: "task-4",
    title: "Feed the dog",
    description: "Morning and evening feeding",
    status: "pending",
    priority: "high",
    category: "other",
    assigned_to: ["member2"],
    points_reward: 20,
    due_date: new Date().toISOString(),
    due_time: "08:00",
    is_recurring: true,
  },
  {
    id: "task-5",
    title: "Practice piano",
    description: "30 minutes practice",
    status: "overdue",
    priority: "medium",
    category: "activity",
    assigned_to: ["member1"],
    points_reward: 35,
    due_date: subDays(new Date(), 1).toISOString(),
  },
];

