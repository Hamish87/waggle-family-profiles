"use client"

import { useState } from "react"
import { format, isPast, parseISO } from "date-fns"
import { 
  Clock, 
  MapPin, 
  Repeat, 
  AlertCircle, 
  Trophy, 
  MoreHorizontal, 
  Pencil, 
  Trash2,
  CheckCircle2,
  Circle,
  Timer
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import type { 
  EnhancedTask, 
  FamilyMember, 
  TaskCardProps 
} from "@/types/enhanced-tasks"
import { 
  getTaskPriorityColor, 
  getTaskStatusColor, 
  getCategoryIcon, 
  isTaskOverdue, 
  formatDueDate 
} from "@/types/enhanced-tasks"

export function TaskCard({ 
  task, 
  members, 
  onComplete, 
  onEdit, 
  onDelete,
  compact = false,
  showActions = true 
}: TaskCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const overdue = isTaskOverdue(task)
  const assignedMember = members.find(m => m.id === task.assigned_to)
  const isCompleted = task.status === 'completed'

  const handleComplete = () => {
    if (!isCompleted) {
      onComplete(task.id)
    }
  }

  return (
    <Card 
      className={cn(
        "group transition-all duration-200 hover:shadow-md border-border",
        isCompleted && "opacity-75",
        overdue && !isCompleted && "border-destructive/30 bg-destructive/5",
        compact ? "p-2" : "p-3"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className={cn("p-0", compact ? "space-y-2" : "space-y-3")}>
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {/* Completion Checkbox */}
            <button
              onClick={handleComplete}
              className={cn(
                "mt-0.5 transition-colors flex-shrink-0",
                isCompleted 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              {isCompleted ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <Circle className="h-5 w-5" />
              )}
            </button>

            {/* Task Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg flex-shrink-0">
                  {getCategoryIcon(task.category || 'other')}
                </span>
                <h3 className={cn(
                  "font-medium text-sm leading-tight line-clamp-2",
                  isCompleted && "line-through text-muted-foreground"
                )}>
                  {task.title}
                </h3>
              </div>

              {/* Description */}
              {task.description && !compact && (
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                  {task.description}
                </p>
              )}

              {/* Metadata Row */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {/* Due Date */}
                {task.due_date && (
                  <div className={cn(
                    "flex items-center gap-1",
                    overdue && !isCompleted 
                      ? "text-destructive font-medium" 
                      : "text-muted-foreground"
                  )}>
                    {overdue && !isCompleted && <AlertCircle className="h-3 w-3" />}
                    <Clock className="h-3 w-3" />
                    <span>{formatDueDate(task.due_date, task.due_time)}</span>
                  </div>
                )}

                {/* Location */}
                {task.location && (
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span className="truncate max-w-[100px]">{task.location}</span>
                  </div>
                )}

                {/* Duration */}
                {task.estimated_duration && (
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Timer className="h-3 w-3" />
                    <span>{task.estimated_duration}min</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Actions Menu */}
          {showActions && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={cn(
                    "h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity",
                    isHovered && "opacity-100"
                  )}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onEdit && (
                  <DropdownMenuItem onClick={() => onEdit(task)}>
                    <Pencil className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                )}
                {onDelete && (
                  <DropdownMenuItem 
                    className="text-destructive" 
                    onClick={() => onDelete(task.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Priority Badge */}
            {task.priority && (
              <Badge 
                variant="outline" 
                className={cn(
                  getTaskPriorityColor(task.priority),
                  "text-xs px-2 py-0"
                )}
              >
                {task.priority}
              </Badge>
            )}

            {/* Status Badge */}
            <Badge 
              variant="outline"
              className={cn(
                getTaskStatusColor(task.status),
                "text-xs px-2 py-0"
              )}
            >
              {task.status.replace('_', ' ')}
            </Badge>

            {/* Recurring Indicator */}
            {task.is_recurring && (
              <Badge variant="outline" className="text-xs px-2 py-0">
                <Repeat className="h-2.5 w-2.5" />
              </Badge>
            )}

            {/* Points */}
            {task.points_reward > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1 text-xs px-2 py-0">
                <Trophy className="h-2.5 w-2.5" />
                {task.points_reward}
              </Badge>
            )}
          </div>

          {/* Assigned Member */}
          {assignedMember && (
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6 border border-background">
                <AvatarImage src={assignedMember.avatar_url || "/placeholder.svg"} />
                <AvatarFallback className="text-xs">
                  {assignedMember.name[0]}
                </AvatarFallback>
              </Avatar>
              {!compact && (
                <span className="text-xs text-muted-foreground">
                  {assignedMember.name}
                </span>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
