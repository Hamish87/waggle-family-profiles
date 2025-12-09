"use client"
import { format, isToday, isTomorrow, isPast, parseISO } from "date-fns"
import { Clock, MapPin, Repeat, AlertCircle, Trophy, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import type { Task, TaskCategory, TaskPriority, TaskStatus, FamilyMember } from "@/types/tasks"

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
    dateStr = format(date, "EEE, MMM d")
  }

  if (dueTime) {
    dateStr += ` at ${dueTime}`
  }

  return dateStr
}

interface KanbanCardProps {
  task: Task
  members: FamilyMember[]
  onComplete: (taskId: string) => void
  onDelete?: (taskId: string) => void
}

function KanbanCard({ task, members, onComplete, onDelete }: KanbanCardProps) {
  const isOverdue = task.due_date && isPast(parseISO(task.due_date)) && task.status !== "completed"
  const assignedMembers = members.filter((m) => task.assigned_to.includes(m.id))

  return (
    <Card className="mb-3 border-border transition-all hover:shadow-md cursor-grab active:cursor-grabbing">
      <CardContent className="p-3">
        <div className="space-y-2">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span className="text-base">{categoryIcons[task.category]}</span>
              <h4 className="font-medium text-sm leading-tight line-clamp-2">{task.title}</h4>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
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
          </div>

          {/* Description */}
          {task.description && <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>}

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {task.due_date && (
              <span
                className={`flex items-center gap-1 ${
                  isOverdue ? "text-destructive font-medium" : "text-muted-foreground"
                }`}
              >
                {isOverdue && <AlertCircle className="h-3 w-3" />}
                <Clock className="h-3 w-3" />
                <span className="text-xs">{formatDueDate(task.due_date, task.due_time)}</span>
              </span>
            )}
            {task.location && (
              <span className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span className="text-xs truncate max-w-[100px]">{task.location}</span>
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5">
              <Badge variant="outline" className={`${priorityColors[task.priority]} text-xs px-1.5 py-0`}>
                {task.priority}
              </Badge>
              {task.is_recurring && (
                <Badge variant="outline" className="text-xs px-1.5 py-0">
                  <Repeat className="h-2.5 w-2.5" />
                </Badge>
              )}
              {task.points_reward > 0 && (
                <Badge variant="secondary" className="flex items-center gap-1 text-xs px-1.5 py-0">
                  <Trophy className="h-2.5 w-2.5" />
                  {task.points_reward}
                </Badge>
              )}
            </div>

            {/* Assigned members */}
            {assignedMembers.length > 0 && (
              <div className="flex -space-x-1.5">
                {assignedMembers.slice(0, 3).map((member) => (
                  <Avatar key={member.id} className="h-5 w-5 border border-background">
                    <AvatarImage src={member.avatar_url || "/placeholder.svg"} />
                    <AvatarFallback className="text-[10px]">{member.name[0]}</AvatarFallback>
                  </Avatar>
                ))}
                {assignedMembers.length > 3 && (
                  <div className="h-5 w-5 rounded-full bg-muted border border-background flex items-center justify-center text-[10px] font-medium">
                    +{assignedMembers.length - 3}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface TaskKanbanProps {
  tasks: Task[]
  members: FamilyMember[]
  onComplete: (taskId: string) => void
  onDelete?: (taskId: string) => void
}

export function TaskKanban({ tasks, members, onComplete, onDelete }: TaskKanbanProps) {
  const columns: { id: TaskStatus; title: string; color: string }[] = [
    { id: "pending", title: "To Do", color: "bg-slate-100 dark:bg-slate-800" },
    { id: "in_progress", title: "In Progress", color: "bg-blue-100 dark:bg-blue-900/30" },
    { id: "completed", title: "Done", color: "bg-green-100 dark:bg-green-900/30" },
  ]

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {columns.map((column) => {
        const columnTasks = getTasksByStatus(column.id)
        return (
          <div key={column.id} className="flex flex-col min-h-[400px]">
            {/* Column Header */}
            <div className={`${column.color} rounded-t-xl p-3 border border-border`}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">{column.title}</h3>
                <Badge variant="secondary" className="text-xs">
                  {columnTasks.length}
                </Badge>
              </div>
            </div>

            {/* Column Content */}
            <div className="flex-1 bg-muted/30 rounded-b-xl border border-t-0 border-border p-3 overflow-y-auto max-h-[600px]">
              {columnTasks.length === 0 ? (
                <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">No tasks</div>
              ) : (
                columnTasks.map((task) => (
                  <KanbanCard key={task.id} task={task} members={members} onComplete={onComplete} onDelete={onDelete} />
                ))
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
