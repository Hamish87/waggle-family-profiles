"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatDistanceToNow } from "date-fns"
import { Conversation } from "../types"

interface ConversationListProps {
  conversations: Conversation[]
  activeConversationId?: string
  onConversationSelect: (conversationId: string) => void
  onNewConversation?: () => void
}

export default function ConversationList({
  conversations,
  activeConversationId,
  onConversationSelect,
  onNewConversation
}: ConversationListProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.participants.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="flex w-80 flex-col border-r border-zinc-200 dark:border-zinc-800">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 p-4 dark:border-zinc-800">
        <h1 className="text-lg font-semibold">Messages</h1>
        {onNewConversation && (
          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onNewConversation}>
            <Plus className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Conversations List */}
      <ScrollArea className="flex-1">
        <div className="space-y-1 p-2">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => onConversationSelect(conversation.id)}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-200 hover:bg-zinc-100 dark:hover:bg-zinc-800",
                activeConversationId === conversation.id && "bg-primary/10 text-primary ring-1 ring-primary/20"
              )}
            >
              <div className="relative">
                <Avatar className="h-12 w-12">
                  <AvatarImage 
                    src={conversation.avatar || conversation.participants[0]?.avatar} 
                    alt={conversation.name} 
                  />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {conversation.name[0]}
                  </AvatarFallback>
                </Avatar>
                {conversation.type === 'direct' && conversation.participants[1]?.isOnline && (
                  <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                )}
              </div>
              
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium truncate">{conversation.name}</h3>
                  {conversation.lastMessage && (
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(conversation.lastMessage.timestamp, { addSuffix: true })}
                    </span>
                  )}
                </div>
                
                {conversation.lastMessage && (
                  <p className="text-sm text-muted-foreground truncate">
                    {conversation.lastMessage.senderName}: {conversation.lastMessage.content}
                  </p>
                )}
                
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center gap-1">
                    {conversation.type === 'family' && (
                      <Badge variant="outline" className="text-xs">Family</Badge>
                    )}
                    {conversation.type === 'group' && (
                      <Badge variant="outline" className="text-xs">Group</Badge>
                    )}
                  </div>
                  {conversation.unreadCount > 0 && (
                    <Badge className="h-5 w-5 rounded-full p-0 text-xs animate-pulse">
                      {conversation.unreadCount}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
