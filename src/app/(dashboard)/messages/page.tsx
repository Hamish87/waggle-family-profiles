"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { 
  MessageCircle, 
  Send, 
  Search, 
  Plus, 
  MoreVertical,
  Phone,
  Video,
  Info,
  Smile,
  Paperclip,
  ArrowLeft,
  Menu
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useMessaging } from "@/features/messages/hooks"
import { formatDistanceToNow } from "date-fns"

export default function MessagesPage() {
  const { 
    conversations, 
    messages, 
    activeConversationId, 
    drafts,
    sendMessage, 
    setActiveConversation, 
    updateDraft 
  } = useMessaging()
  
  const [searchQuery, setSearchQuery] = useState("")
  const [messageInput, setMessageInput] = useState("")
  const [showSidebar, setShowSidebar] = useState(false)

  const activeConversation = conversations.find(c => c.id === activeConversationId)
  const activeMessages = activeConversationId ? messages[activeConversationId] || [] : []
  const currentDraft = activeConversationId ? drafts[activeConversationId]?.content || "" : ""

  const handleSendMessage = () => {
    if (messageInput.trim() && activeConversationId) {
      sendMessage(activeConversationId, messageInput.trim())
      setMessageInput("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleConversationSelect = (conversationId: string) => {
    setActiveConversation(conversationId)
    setShowSidebar(false) // Close sidebar on mobile after selection
  }

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.participants.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const ConversationSidebar = () => (
    <div className="flex h-full w-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 p-4 dark:border-zinc-800">
        <h1 className="text-lg font-semibold">Messages</h1>
        <Button size="icon" variant="ghost" className="h-8 w-8">
          <Plus className="h-4 w-4" />
        </Button>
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
              onClick={() => handleConversationSelect(conversation.id)}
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

  return (
    <div className="flex h-[calc(100vh-2rem)] max-h-[800px] overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-80 border-r border-zinc-200 dark:border-zinc-800">
        <ConversationSidebar />
      </div>

      {/* Mobile Sidebar Sheet */}
      <Sheet open={showSidebar} onOpenChange={setShowSidebar}>
        <SheetContent side="left" className="w-80 p-0 md:hidden">
          <ConversationSidebar />
        </SheetContent>
      </Sheet>

      {/* Chat Area */}
      <div className="flex flex-1 flex-col">
        {activeConversation ? (
          <>
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                {/* Mobile back/menu button */}
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-8 w-8 md:hidden"
                  onClick={() => setShowSidebar(true)}
                >
                  <Menu className="h-4 w-4" />
                </Button>
                
                <Avatar className="h-10 w-10">
                  <AvatarImage 
                    src={activeConversation.avatar || activeConversation.participants[0]?.avatar} 
                    alt={activeConversation.name} 
                  />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {activeConversation.name[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="font-semibold">{activeConversation.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {activeConversation.participants.length} member{activeConversation.participants.length !== 1 ? 's' : ''}
                    {activeConversation.type === 'direct' && activeConversation.participants[1]?.isOnline && (
                      <span className="text-green-600"> • Online</span>
                    )}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-1">
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 hidden sm:flex">
                  <Video className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 hidden sm:flex">
                  <Info className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {activeMessages.map((message, index) => {
                  const isCurrentUser = message.senderId === '1' // Current user ID
                  const showAvatar = !isCurrentUser && (
                    index === 0 || 
                    activeMessages[index - 1]?.senderId !== message.senderId
                  )
                  
                  return (
                    <div
                      key={message.id}
                      className={cn(
                        "flex gap-3",
                        isCurrentUser && "flex-row-reverse"
                      )}
                    >
                      {showAvatar && !isCurrentUser && (
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarImage src={message.senderAvatar} alt={message.senderName} />
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {message.senderName[0]}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      
                      <div className={cn(
                        "flex flex-col gap-1 max-w-[85%] sm:max-w-xs",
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
                            "rounded-2xl px-4 py-2 text-sm break-words",
                            isCurrentUser
                              ? "bg-primary text-primary-foreground"
                              : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                          )}
                        >
                          {message.content}
                        </div>
                        
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(message.timestamp, { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-end gap-2">
                <Button size="icon" variant="ghost" className="h-8 w-8 flex-shrink-0 hidden sm:flex">
                  <Paperclip className="h-4 w-4" />
                </Button>
                
                <div className="flex-1">
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="resize-none"
                  />
                </div>
                
                <Button size="icon" variant="ghost" className="h-8 w-8 flex-shrink-0 hidden sm:flex">
                  <Smile className="h-4 w-4" />
                </Button>
                
                <Button 
                  size="icon" 
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim()}
                  className="h-8 w-8 flex-shrink-0"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          /* No Conversation Selected */
          <div className="flex flex-1 items-center justify-center p-8">
            <div className="text-center">
              {/* Mobile: Show button to open sidebar */}
              <div className="md:hidden mb-6">
                <Button onClick={() => setShowSidebar(true)} variant="outline">
                  <Menu className="mr-2 h-4 w-4" />
                  View Conversations
                </Button>
              </div>
              
              <MessageCircle className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">Select a conversation</h3>
              <p className="text-muted-foreground text-center max-w-sm">
                Choose a conversation from the sidebar to start messaging with your family
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
