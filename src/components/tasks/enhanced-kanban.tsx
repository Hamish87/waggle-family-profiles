"use client"

import { useState, useCallback } from "react"
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd"
import { Plus, MoreHorizontal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { TaskCard } from "./task-card"
import { cn } from "@/lib/utils"
import type { 
  EnhancedTask, 
  FamilyMember, 
  TaskViewProps,
  TaskStatus 
} from "@/types/enhanced-tasks"

interface KanbanColumn {
  id: TaskStatus
  title: string
  color: string
  bgColor: string
  limit?: number
}

const KANBAN_COLUMNS: KanbanColumn[] = [
  {
    id: "pending",
    title: "To Do",
    color: "text-slate-700 dark:text-slate-300",
    bgColor: "bg-slate-100 dark:bg-slate-800",
  },
  {
    id: "in_progress", 
    title: "In Progress",
    color: "text-blue-700 dark:text-blue-300",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    limit: 3 // WIP limit
  },
  {
    id: "completed",
    title: "Done",
    color: "text-green-700 dark:text-green-300", 
    bgColor: "bg-green-100 dark:bg-green-900/30",
  }
]

interface EnhancedKanbanProps extends TaskViewProps {
  onStatusChange?: (taskId: string, newStatus: TaskStatus) => void
  onAddTask?: (status: TaskStatus) => void
  showWipLimits?: boolean
}

export function EnhancedKanban({
  tasks,
  members,
  onComplete,
  onEdit,
  onDelete,
  onStatusChange,
  onAddTask,
  loading = false,
  viewSettings,
  showWipLimits = true
}: EnhancedKanbanProps) {
  const [draggedTask, setDraggedTask] = useState<string | null>(null)

  // Filter out completed tasks if setting is disabled
  const visibleTasks = viewSettings?.show_completed 
    ? tasks 
    : tasks.filter(task => task.status !== 'completed')

  // Group tasks by status
  const getTasksByStatus = useCallback((status: TaskStatus) => {
    return visibleTasks.filter(task => task.status === status)
  }, [visibleTasks])

  const handleDragStart = useCallback((start: any) => {
    setDraggedTask(start.draggableId)
  }, [])

  const handleDragEnd = useCallback((result: DropResult) => {
    setDraggedTask(null)
    
    const { destination, source, draggableId } = result

    // Dropped outside a droppable area
    if (!destination) return

    // Dropped in the same position
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return
    }

    const newStatus = destination.droppableId as TaskStatus
    const task = tasks.find(t => t.id === draggableId)
    
    if (!task) return

    // Check WIP limits
    if (showWipLimits && newStatus === 'in_progress') {
      const column = KANBAN_COLUMNS.find(col => col.id === newStatus)
      const currentTasks = getTasksByStatus(newStatus)
      
      if (column?.limit && currentTasks.length >= column.limit && task.status !== newStatus) {
        // Could show a toast notification here
        return
      }
    }

    // Handle status change
    if (onStatusChange) {
      onStatusChange(draggableId, newStatus)
    }

    // Auto-complete task when moved to completed
    if (newStatus === 'completed' && task.status !== 'completed') {
      onComplete(draggableId)
    }
  }, [tasks, getTasksByStatus, onStatusChange, onComplete, showWipLimits])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {KANBAN_COLUMNS.map((column) => (
          <div key={column.id} className="space-y-4">
            <div className="h-12 bg-muted animate-pulse rounded-lg" />
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-24 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <DragDropContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {KANBAN_COLUMNS.map((column) => {
          const columnTasks = getTasksByStatus(column.id)
          const isOverLimit = showWipLimits && column.limit && columnTasks.length > column.limit

          return (
            <div key={column.id} className="flex flex-col min-h-[600px]">
              {/* Column Header */}
              <Card className="mb-4">
                <CardHeader className={cn("pb-3", column.bgColor)}>
                  <div className="flex items-center justify-between">
                    <CardTitle className={cn("text-sm font-semibold", column.color)}>
                      {column.title}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={isOverLimit ? "destructive" : "secondary"}
                        className="text-xs"
                      >
                        {columnTasks.length}
                        {showWipLimits && column.limit && ` / ${column.limit}`}
                      </Badge>
                      {onAddTask && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => onAddTask(column.id)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  {/* WIP Limit Warning */}
                  {isOverLimit && (
                    <div className="text-xs text-destructive mt-1">
                      Over WIP limit! Consider moving tasks to completion.
                    </div>
                  )}
                </CardHeader>
              </Card>

              {/* Column Content */}
              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <Card 
                    className={cn(
                      "flex-1 transition-colors",
                      snapshot.isDraggingOver && "bg-muted/50 border-primary/50"
                    )}
                  >
                    <CardContent className="p-4">
                      <ScrollArea 
                        className="h-full max-h-[500px]"
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                      >
                        <div className="space-y-3">
                          {columnTasks.length === 0 ? (
                            <div className="flex items-center justify-center h-32 text-muted-foreground text-sm border-2 border-dashed border-muted rounded-lg">
                              {snapshot.isDraggingOver ? "Drop here" : "No tasks"}
                            </div>
                          ) : (
                            columnTasks.map((task, index) => (
                              <Draggable
                                key={task.id}
                                draggableId={task.id}
                                index={index}
                              >
                                {(provided, snapshot) => (
                                  <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                    className={cn(
                                      "transition-transform",
                                      snapshot.isDragging && "rotate-2 scale-105 shadow-lg",
                                      draggedTask === task.id && "opacity-50"
                                    )}
                                  >
                                    <TaskCard
                                      task={task}
                                      members={members}
                                      onComplete={onComplete}
                                      onEdit={onEdit}
                                      onDelete={onDelete}
                                      compact={true}
                                      showActions={!snapshot.isDragging}
                                    />
                                  </div>
                                )}
                              </Draggable>
                            ))
                          )}
                          {provided.placeholder}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                )}
              </Droppable>
            </div>
          )
        })}
      </div>
    </DragDropContext>
  )
}
