"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send, Smile, Paperclip, Mic } from "lucide-react"

interface MessageComposerProps {
  onSendMessage: (content: string) => void
  placeholder?: string
  disabled?: boolean
  multiline?: boolean
}

export default function MessageComposer({
  onSendMessage,
  placeholder = "Type a message...",
  disabled = false,
  multiline = false
}: MessageComposerProps) {
  const [message, setMessage] = useState("")

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim())
      setMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !multiline) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
      <div className="flex items-end gap-2">
        <Button size="icon" variant="ghost" className="h-8 w-8 flex-shrink-0">
          <Paperclip className="h-4 w-4" />
        </Button>
        
        <div className="flex-1">
          {multiline ? (
            <Textarea
              placeholder={placeholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={disabled}
              className="min-h-[40px] max-h-32 resize-none"
              rows={1}
            />
          ) : (
            <Input
              placeholder={placeholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={disabled}
            />
          )}
        </div>
        
        <Button size="icon" variant="ghost" className="h-8 w-8 flex-shrink-0">
          <Smile className="h-4 w-4" />
        </Button>
        
        <Button size="icon" variant="ghost" className="h-8 w-8 flex-shrink-0">
          <Mic className="h-4 w-4" />
        </Button>
        
        <Button 
          size="icon" 
          onClick={handleSend}
          disabled={!message.trim() || disabled}
          className="h-8 w-8 flex-shrink-0"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
