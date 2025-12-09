"use client"

import { useState } from "react"
import { format, isToday, isTomorrow, isPast, parseISO } from "date-fns"
import {
  CheckCircle2,
  Circle,
  Repeat,
  AlertCircle,
  Trophy,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Task, TaskCategory, TaskPriority, FamilyMember } from "@/types/tasks"

const categoryIcons: Record<TaskCategory, string> = {
  chore: "🧹",
  errand: "🚗",
  appointment: "📅",
  homework: "📚",
  activity: "⚽",
  other: "📌",
}

const priorityColors: Record<TaskPriority, string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-secondary/50 text-secondary-foreground",
  high: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  urgent: "bg-destructive/10 text-destructive",
}

function formatDueDate(dueDate?: string, dueTime?: string): string {
  if (!dueDate) return ""
  const date = parseISO(dueDate)

  let dateStr = ""
  if (isToday(date)) {
    dateStr = "Today"
  } else if (isTomorrow(date)) {
    dateStr = "Tomorrow"
  } else {
    dateStr = format(date, "MMM d, yyyy")
  }

  if (dueTime) {
    dateStr += ` ${dueTime}`
  }

  return dateStr
}

type SortField = "title" | "priority" | "due_date" | "status" | "category"
type SortDirection = "asc" | "desc"

interface TaskTableProps {
  tasks: Task[]
  members: FamilyMember[]
  onComplete: (taskId: string) => void
  onDelete?: (taskId: string) => void
}

function SortIcon({
  field,
  sortField,
  sortDirection,
}: {
  field: SortField
  sortField: SortField
  sortDirection: SortDirection
}) {
  if (sortField !== field) return <ArrowUpDown className="h-4 w-4 ml-1" />
  return sortDirection === "asc" ? <ArrowUp className="h-4 w-4 ml-1" /> : <ArrowDown className="h-4 w-4 ml-1" />
}

export function TaskTable({ tasks, members, onComplete, onDelete }: TaskTableProps) {
  const [sortField, setSortField] = useState<SortField>("due_date")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const sortedTasks = [...tasks].sort((a, b) => {
    let aValue: any = a[sortField]
    let bValue: any = b[sortField]

    // Handle priority sorting with custom order
    if (sortField === "priority") {
      const priorityOrder = { low: 0, medium: 1, high: 2, urgent: 3 }
      aValue = priorityOrder[a.priority]
      bValue = priorityOrder[b.priority]
    }

    // Handle date sorting
    if (sortField === "due_date") {
      aValue = a.due_date ? new Date(a.due_date).getTime() : 0
      bValue = b.due_date ? new Date(b.due_date).getTime() : 0
    }

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
    return 0
  })

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-[40px]"></TableHead>
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("title")} className="font-semibold p-0">
                Task
                <SortIcon field="title" sortField={sortField} sortDirection={sortDirection} />
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("category")} className="font-semibold p-0">
                Category
                <SortIcon field="category" sortField={sortField} sortDirection={sortDirection} />
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("priority")} className="font-semibold p-0">
                Priority
                <SortIcon field="priority" sortField={sortField} sortDirection={sortDirection} />
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("due_date")} className="font-semibold p-0">
                Due Date
                <SortIcon field="due_date" sortField={sortField} sortDirection={sortDirection} />
              </Button>
            </TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("status")} className="font-semibold p-0">
                Status
                <SortIcon field="status" sortField={sortField} sortDirection={sortDirection} />
              </Button>
            </TableHead>
            <TableHead className="text-center">Points</TableHead>
            <TableHead className="w-[40px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedTasks.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="text-center text-muted-foreground py-8">
                No tasks found
              </TableCell>
            </TableRow>
          ) : (
            sortedTasks.map((task) => {
              const isOverdue = task.due_date && isPast(parseISO(task.due_date)) && task.status !== "completed"
              const assignedMembers = members.filter((m) => task.assigned_to.includes(m.id))

              return (
                <TableRow
                  key={task.id}
                  className={`${task.status === "completed" ? "opacity-60" : ""} ${isOverdue ? "bg-destructive/5" : ""}`}
                >
                  {/* Checkbox */}
                  <TableCell>
                    <button
                      onClick={() => task.status !== "completed" && onComplete(task.id)}
                      className={`transition-colors ${
                        task.status === "completed" ? "text-primary" : "text-muted-foreground hover:text-primary"
                      }`}
                      disabled={task.status === "completed"}
                    >
                      {task.status === "completed" ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                  </TableCell>

                  {/* Title */}
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{categoryIcons[task.category]}</span>
                      <div className="min-w-0">
                        <p
                          className={`font-medium ${task.status === "completed" ? "line-through text-muted-foreground" : ""}`}
                        >
                          {task.title}
                        </p>
                        {task.description && (
                          <p className="text-xs text-muted-foreground line-clamp-1">{task.description}</p>
                        )}
                      </div>
                    </div>
                  </TableCell>

                  {/* Category */}
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {task.category}
                    </Badge>
                  </TableCell>

                  {/* Priority */}
                  <TableCell>
                    <Badge variant="outline" className={priorityColors[task.priority]}>
                      {task.priority}
                    </Badge>
                  </TableCell>

                  {/* Due Date */}
                  <TableCell>
                    {task.due_date ? (
                      <div className="flex items-center gap-1.5">
                        {isOverdue && <AlertCircle className="h-4 w-4 text-destructive" />}
                        <span className={`text-sm ${isOverdue ? "text-destructive font-medium" : ""}`}>
                          {formatDueDate(task.due_date, task.due_time)}
                        </span>
                        {task.is_recurring && <Repeat className="h-3.5 w-3.5 text-muted-foreground" />}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-sm">-</span>
                    )}
                  </TableCell>

                  {/* Assigned To */}
                  <TableCell>
                    {assignedMembers.length > 0 ? (
                      <div className="flex -space-x-2">
                        {assignedMembers.slice(0, 3).map((member) => (
                          <Avatar key={member.id} className="h-7 w-7 border-2 border-background">
                            <AvatarImage src={member.avatar_url || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">{member.name[0]}</AvatarFallback>
                          </Avatar>
                        ))}
                        {assignedMembers.length > 3 && (
                          <div className="h-7 w-7 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                            +{assignedMembers.length - 3}
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-sm">Unassigned</span>
                    )}
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <Badge variant={task.status === "completed" ? "default" : "secondary"} className="capitalize">
                      {task.status.replace("_", " ")}
                    </Badge>
                  </TableCell>

                  {/* Points */}
                  <TableCell className="text-center">
                    {task.points_reward > 0 ? (
                      <Badge variant="secondary" className="gap-1">
                        <Trophy className="h-3 w-3" />
                        {task.points_reward}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground text-sm">-</span>
                    )}
                  </TableCell>

                  {/* Actions */}
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Pencil className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        {onDelete && (
                          <DropdownMenuItem className="text-destructive" onClick={() => onDelete(task.id)}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}
