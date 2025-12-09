"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { formatDistanceToNow } from "date-fns"
import { Message } from "../types"

interface MessageBubbleProps {
  message: Message
  isCurrentUser: boolean
  showAvatar: boolean
  showTimestamp?: boolean
}

export default function MessageBubble({ 
  message, 
  isCurrentUser, 
  showAvatar, 
  showTimestamp = true 
}: MessageBubbleProps) {
  return (
    <div
      className={cn(
        "flex gap-3",
        isCurrentUser && "flex-row-reverse"
      )}
    >
      {showAvatar && !isCurrentUser && (
        <Avatar className="h-8 w-8">
          <AvatarImage src={message.senderAvatar} alt={message.senderName} />
          <AvatarFallback className="bg-primary/10 text-primary text-xs">
            {message.senderName[0]}
          </AvatarFallback>
        </Avatar>
      )}
      
      <div className={cn(
        "flex flex-col gap-1",
        isCurrentUser && "items-end",
        !showAvatar && !isCurrentUser && "ml-11"
      )}>
        {showAvatar && !isCurrentUser && (
          <span className="text-xs font-medium text-muted-foreground">
            {message.senderName}
          </span>
        )}
        
        <div
          className={cn(
            "max-w-xs rounded-2xl px-4 py-2 text-sm break-words",
            isCurrentUser
              ? "bg-primary text-primary-foreground"
              : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
          )}
        >
          {message.content}
        </div>
        
        {showTimestamp && (
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(message.timestamp, { addSuffix: true })}
          </span>
        )}
      </div>
    </div>
  )
}
