"use client"

import { useState, useMemo } from "react"
import { Search, Filter, SortAsc, SortDesc, Grid3X3, List } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { TaskCard } from "./task-card"
import { cn } from "@/lib/utils"
import type { 
  EnhancedTask, 
  FamilyMember, 
  TaskViewProps, 
  TaskFilter, 
  TaskSort,
  TaskGroup 
} from "@/types/enhanced-tasks"
import { isTaskOverdue } from "@/types/enhanced-tasks"

interface BeautifulListViewProps extends TaskViewProps {
  showSearch?: boolean
  showFilters?: boolean
  showGrouping?: boolean
}

export function BeautifulListView({
  tasks,
  members,
  onComplete,
  onEdit,
  onDelete,
  loading = false,
  viewSettings,
  showSearch = true,
  showFilters = true,
  showGrouping = true
}: BeautifulListViewProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<TaskFilter>({})
  const [sort, setSort] = useState<TaskSort>({ field: 'due_date', direction: 'asc' })
  const [groupBy, setGroupBy] = useState<string>(viewSettings?.group_by || 'none')
  const [compactMode, setCompactMode] = useState(viewSettings?.compact_mode || false)

  // Filter and sort tasks
  const filteredAndSortedTasks = useMemo(() => {
    let filtered = tasks

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(task => 
        task.title.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query) ||
        task.category?.toLowerCase().includes(query)
      )
    }

    // Apply status filter
    if (filter.status && filter.status.length > 0) {
      filtered = filtered.filter(task => filter.status!.includes(task.status))
    }

    // Apply priority filter
    if (filter.priority && filter.priority.length > 0) {
      filtered = filtered.filter(task => task.priority && filter.priority!.includes(task.priority))
    }

    // Apply category filter
    if (filter.category && filter.category.length > 0) {
      filtered = filtered.filter(task => task.category && filter.category!.includes(task.category))
    }

    // Apply assigned to filter
    if (filter.assigned_to && filter.assigned_to.length > 0) {
      filtered = filtered.filter(task => 
        task.assigned_to && filter.assigned_to!.includes(task.assigned_to)
      )
    }

    // Apply overdue filter
    if (filter.is_overdue) {
      filtered = filtered.filter(task => isTaskOverdue(task))
    }

    // Hide completed tasks if setting is disabled
    if (!viewSettings?.show_completed) {
      filtered = filtered.filter(task => task.status !== 'completed')
    }

    // Sort tasks
    filtered.sort((a, b) => {
      let aValue: any = a[sort.field]
      let bValue: any = b[sort.field]

      // Handle special sorting cases
      if (sort.field === 'priority') {
        const priorityOrder = { low: 0, medium: 1, high: 2, urgent: 3 }
        aValue = priorityOrder[a.priority || 'medium']
        bValue = priorityOrder[b.priority || 'medium']
      } else if (sort.field === 'due_date') {
        aValue = a.due_date ? new Date(a.due_date).getTime() : 0
        bValue = b.due_date ? new Date(b.due_date).getTime() : 0
      }

      if (aValue < bValue) return sort.direction === 'asc' ? -1 : 1
      if (aValue > bValue) return sort.direction === 'asc' ? 1 : -1
      return 0
    })

    return filtered
  }, [tasks, searchQuery, filter, sort, viewSettings?.show_completed])

  // Group tasks
  const groupedTasks = useMemo(() => {
    if (groupBy === 'none') {
      return [{ id: 'all', title: 'All Tasks', tasks: filteredAndSortedTasks }]
    }

    const groups: TaskGroup[] = []

    if (groupBy === 'status') {
      const statusGroups = {
        pending: 'To Do',
        in_progress: 'In Progress', 
        completed: 'Completed',
        overdue: 'Overdue'
      }

      Object.entries(statusGroups).forEach(([status, title]) => {
        const groupTasks = filteredAndSortedTasks.filter(task => task.status === status)
        if (groupTasks.length > 0) {
          groups.push({ id: status, title, tasks: groupTasks })
        }
      })
    } else if (groupBy === 'priority') {
      const priorityGroups = {
        urgent: 'Urgent',
        high: 'High Priority',
        medium: 'Medium Priority',
        low: 'Low Priority'
      }

      Object.entries(priorityGroups).forEach(([priority, title]) => {
        const groupTasks = filteredAndSortedTasks.filter(task => task.priority === priority)
        if (groupTasks.length > 0) {
          groups.push({ id: priority, title, tasks: groupTasks })
        }
      })
    } else if (groupBy === 'due_date') {
      const today = new Date()
      const tomorrow = new Date(today)
      tomorrow.setDate(tomorrow.getDate() + 1)
      const nextWeek = new Date(today)
      nextWeek.setDate(today.getDate() + 7)

      const dateGroups = [
        {
          id: 'overdue',
          title: 'Overdue',
          tasks: filteredAndSortedTasks.filter(task => isTaskOverdue(task))
        },
        {
          id: 'today',
          title: 'Today',
          tasks: filteredAndSortedTasks.filter(task => 
            task.due_date && 
            new Date(task.due_date).toDateString() === today.toDateString() &&
            !isTaskOverdue(task)
          )
        },
        {
          id: 'tomorrow',
          title: 'Tomorrow',
          tasks: filteredAndSortedTasks.filter(task => 
            task.due_date && 
            new Date(task.due_date).toDateString() === tomorrow.toDateString()
          )
        },
        {
          id: 'this_week',
          title: 'This Week',
          tasks: filteredAndSortedTasks.filter(task => 
            task.due_date && 
            new Date(task.due_date) > tomorrow &&
            new Date(task.due_date) <= nextWeek
          )
        },
        {
          id: 'later',
          title: 'Later',
          tasks: filteredAndSortedTasks.filter(task => 
            !task.due_date || new Date(task.due_date) > nextWeek
          )
        }
      ]

      groups.push(...dateGroups.filter(group => group.tasks.length > 0))
    }

    return groups.length > 0 ? groups : [{ id: 'all', title: 'All Tasks', tasks: filteredAndSortedTasks }]
  }, [filteredAndSortedTasks, groupBy])

  const handleSortChange = (field: string) => {
    setSort(prev => ({
      field: field as TaskSort['field'],
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-32 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">Tasks</h2>
          <Badge variant="secondary">{filteredAndSortedTasks.length}</Badge>
        </div>

        <div className="flex items-center gap-2">
          {/* Compact Mode Toggle */}
          <Button
            variant={compactMode ? "default" : "outline"}
            size="sm"
            onClick={() => setCompactMode(!compactMode)}
          >
            {compactMode ? <List className="h-4 w-4" /> : <Grid3X3 className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      {(showSearch || showFilters) && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          {/* Search */}
          {showSearch && (
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          )}

          {/* Filters */}
          {showFilters && (
            <div className="flex items-center gap-2">
              {/* Sort */}
              <Select value={sort.field} onValueChange={handleSortChange}>
                <SelectTrigger className="w-[140px]">
                  <div className="flex items-center gap-2">
                    {sort.direction === 'asc' ? 
                      <SortAsc className="h-4 w-4" /> : 
                      <SortDesc className="h-4 w-4" />
                    }
                    <SelectValue />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="due_date">Due Date</SelectItem>
                  <SelectItem value="priority">Priority</SelectItem>
                  <SelectItem value="title">Title</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                  <SelectItem value="created_at">Created</SelectItem>
                </SelectContent>
              </Select>

              {/* Group By */}
              {showGrouping && (
                <Select value={groupBy} onValueChange={setGroupBy}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Group by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Grouping</SelectItem>
                    <SelectItem value="status">Status</SelectItem>
                    <SelectItem value="priority">Priority</SelectItem>
                    <SelectItem value="due_date">Due Date</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>
          )}
        </div>
      )}

      {/* Task Groups */}
      <div className="space-y-8">
        {groupedTasks.map((group) => (
          <div key={group.id} className="space-y-4">
            {/* Group Header */}
            {groupBy !== 'none' && (
              <div className="flex items-center gap-3">
                <h3 className="text-sm font-medium text-muted-foreground">
                  {group.title}
                </h3>
                <Badge variant="outline" className="text-xs">
                  {group.tasks.length}
                </Badge>
                <Separator className="flex-1" />
              </div>
            )}

            {/* Task Grid */}
            {group.tasks.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No tasks found</p>
              </div>
            ) : (
              <div className={cn(
                "grid gap-4",
                compactMode 
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              )}>
                {group.tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    members={members}
                    onComplete={onComplete}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    compact={compactMode}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
