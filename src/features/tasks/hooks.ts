"use client";

import { useMemo, useState } from "react";
import { addDays } from "date-fns";

import { mockMembers, mockTasks } from "./mock-data";
import type { Task, TaskFilters } from "./types";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [filters, setFilters] = useState<TaskFilters>({ status: "all", priority: "all", query: "" });

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus = filters.status === "all" || task.status === filters.status;
      const matchesPriority = filters.priority === "all" || task.priority === filters.priority;
      const query = filters.query?.trim().toLowerCase() || "";
      const matchesQuery = query.length === 0 || task.title.toLowerCase().includes(query) || task.description?.toLowerCase().includes(query);
      return matchesStatus && matchesPriority && matchesQuery;
    });
  }, [filters.priority, filters.query, filters.status, tasks]);

  const createTask = (task: Pick<Task, "title" | "category" | "priority" | "points_reward"> & Partial<Task>) => {
    const id = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `task-${Date.now()}`;
    const nextTask: Task = {
      id,
      status: "pending",
      assigned_to: [],
      due_date: addDays(new Date(), 1).toISOString(),
      ...task,
    };
    setTasks((prev) => [nextTask, ...prev]);
    return nextTask;
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...updates } : task)));
  };

  const completeTask = (id: string) => {
    updateTask(id, { status: "completed" });
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    members: mockMembers,
    filters,
    setFilters,
    createTask,
    updateTask,
    completeTask,
    deleteTask,
    isLoading: false,
  };
}

