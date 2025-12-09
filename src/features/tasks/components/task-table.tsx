"use client";

import { useMemo, useState } from "react";
import { format, isPast, isToday, isTomorrow, parseISO } from "date-fns";
import { AlertCircle, ArrowDown, ArrowUp, ArrowUpDown, CheckCircle2, Circle, MoreHorizontal, Pencil, Repeat, Trash2, Trophy } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { FamilyMember, Task, TaskCategory, TaskPriority } from "@/features/tasks/types";

const categoryIcons: Record<TaskCategory, string> = {
  chore: "🧹",
  errand: "🚗",
  appointment: "📅",
  homework: "📚",
  activity: "⚽",
  other: "📌",
};

const priorityColors: Record<TaskPriority, string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-secondary/50 text-secondary-foreground",
  high: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  urgent: "bg-destructive/10 text-destructive",
};

function formatDueDate(dueDate?: string | null, dueTime?: string | null): string {
  if (!dueDate) return "";
  const date = parseISO(dueDate);
  let dateStr = "";

  if (isToday(date)) {
    dateStr = "Today";
  } else if (isTomorrow(date)) {
    dateStr = "Tomorrow";
  } else {
    dateStr = format(date, "MMM d, yyyy");
  }

  if (dueTime) {
    dateStr += ` ${dueTime}`;
  }

  return dateStr;
}

type SortField = "title" | "priority" | "due_date" | "status" | "category";
type SortDirection = "asc" | "desc";

interface TaskTableProps {
  tasks: Task[];
  members: FamilyMember[];
  onComplete: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
}

export function TaskTable({ tasks, members, onComplete, onDelete }: TaskTableProps) {
  const [sortField, setSortField] = useState<SortField>("due_date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const getSortValue = (task: Task, field: SortField): number | string => {
    if (field === "priority") {
      const priorityOrder: Record<TaskPriority, number> = { low: 0, medium: 1, high: 2, urgent: 3 };
      return priorityOrder[task.priority];
    }
    if (field === "due_date") {
      return task.due_date ? new Date(task.due_date).getTime() : 0;
    }
    return task[field] ?? "";
  };

  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      const aValue = getSortValue(a, sortField);
      const bValue = getSortValue(b, sortField);

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [sortDirection, sortField, tasks]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-[40px]" />
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("title")} className="font-semibold p-0">
                Task
                <SortIcon active={sortField === "title"} direction={sortDirection} />
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("category")} className="font-semibold p-0">
                Category
                <SortIcon active={sortField === "category"} direction={sortDirection} />
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("priority")} className="font-semibold p-0">
                Priority
                <SortIcon active={sortField === "priority"} direction={sortDirection} />
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("due_date")} className="font-semibold p-0">
                Due Date
                <SortIcon active={sortField === "due_date"} direction={sortDirection} />
              </Button>
            </TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>
              <Button variant="ghost" size="sm" onClick={() => handleSort("status")} className="font-semibold p-0">
                Status
                <SortIcon active={sortField === "status"} direction={sortDirection} />
              </Button>
            </TableHead>
            <TableHead className="text-center">Points</TableHead>
            <TableHead className="w-[40px]" />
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
              const isOverdue = task.due_date && isPast(parseISO(task.due_date)) && task.status !== "completed";
              const assignedMembers = members.filter((m) => task.assigned_to.includes(m.id));

              return (
                <TableRow key={task.id} className={`${task.status === "completed" ? "opacity-60" : ""} ${isOverdue ? "bg-destructive/5" : ""}`}>
                  <TableCell>
                    <button
                      onClick={() => task.status !== "completed" && onComplete(task.id)}
                      className={`transition-colors ${task.status === "completed" ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
                      disabled={task.status === "completed"}
                    >
                      {task.status === "completed" ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                    </button>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{categoryIcons[task.category]}</span>
                      <div className="min-w-0">
                        <p className={`font-medium ${task.status === "completed" ? "line-through text-muted-foreground" : ""}`}>{task.title}</p>
                        {task.description && <p className="text-xs text-muted-foreground line-clamp-1">{task.description}</p>}
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {task.category}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <Badge variant="outline" className={priorityColors[task.priority]}>
                      {task.priority}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    {task.due_date ? (
                      <div className="flex items-center gap-1.5">
                        {isOverdue && <AlertCircle className="h-4 w-4 text-destructive" />}
                        <span className={`text-sm ${isOverdue ? "text-destructive font-medium" : ""}`}>{formatDueDate(task.due_date, task.due_time ?? undefined)}</span>
                        {task.is_recurring && <Repeat className="h-3.5 w-3.5 text-muted-foreground" />}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-sm">-</span>
                    )}
                  </TableCell>

                  <TableCell>
                    {assignedMembers.length > 0 ? (
                      <div className="flex -space-x-2">
                        {assignedMembers.slice(0, 3).map((member) => (
                          <Avatar key={member.id} className="h-7 w-7 border-2 border-background">
                            <AvatarImage src={member.avatar_url || "/placeholder-logo.svg"} />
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

                  <TableCell>
                    <Badge variant={task.status === "completed" ? "default" : "secondary"} className="capitalize">
                      {task.status.replace("_", " ")}
                    </Badge>
                  </TableCell>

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

                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onComplete(task.id)}>
                          <Pencil className="h-4 w-4 mr-2" />
                          Mark complete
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
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}

function SortIcon({ active, direction }: { active: boolean; direction: SortDirection }) {
  if (!active) return <ArrowUpDown className="h-4 w-4 ml-1" />;
  return direction === "asc" ? <ArrowUp className="h-4 w-4 ml-1" /> : <ArrowDown className="h-4 w-4 ml-1" />;
}

