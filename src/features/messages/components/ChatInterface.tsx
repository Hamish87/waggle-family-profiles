"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Phone, 
  Video, 
  Info, 
  MoreVertical,
  MessageCircle 
} from "lucide-react"
import { Conversation, Message } from "../types"
import MessageBubble from "./MessageBubble"
import MessageComposer from "./MessageComposer"

interface ChatInterfaceProps {
  conversation?: Conversation
  messages: Message[]
  currentUserId: string
  onSendMessage: (content: string) => void
  onCall?: () => void
  onVideoCall?: () => void
  onShowInfo?: () => void
}

export default function ChatInterface({
  conversation,
  messages,
  currentUserId,
  onSendMessage,
  onCall,
  onVideoCall,
  onShowInfo
}: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  if (!conversation) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center">
          <MessageCircle className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">Select a conversation</h3>
          <p className="text-muted-foreground">
            Choose a conversation from the sidebar to start messaging
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 p-4 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage 
              src={conversation.avatar || conversation.participants[0]?.avatar} 
              alt={conversation.name} 
            />
            <AvatarFallback className="bg-primary/10 text-primary">
              {conversation.name[0]}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold">{conversation.name}</h2>
            <p className="text-sm text-muted-foreground">
              {conversation.participants.length} member{conversation.participants.length !== 1 ? 's' : ''}
              {conversation.type === 'direct' && conversation.participants[1]?.isOnline && (
                <span className="text-green-600"> • Online</span>
              )}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {onCall && (
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onCall}>
              <Phone className="h-4 w-4" />
            </Button>
          )}
          {onVideoCall && (
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onVideoCall}>
              <Video className="h-4 w-4" />
            </Button>
          )}
          {onShowInfo && (
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onShowInfo}>
              <Info className="h-4 w-4" />
            </Button>
          )}
          <Button size="icon" variant="ghost" className="h-8 w-8">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message, index) => {
            const isCurrentUser = message.senderId === currentUserId
            const showAvatar = !isCurrentUser && (
              index === 0 || 
              messages[index - 1]?.senderId !== message.senderId
            )
            
            return (
              <MessageBubble
                key={message.id}
                message={message}
                isCurrentUser={isCurrentUser}
                showAvatar={showAvatar}
              />
            )
          })}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Message Composer */}
      <MessageComposer onSendMessage={onSendMessage} />
    </div>
  )
}
