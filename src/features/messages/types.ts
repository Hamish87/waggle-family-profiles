export interface Message {
  id: string
  conversationId: string
  senderId: string
  senderName: string
  senderAvatar?: string
  content: string
  timestamp: Date
  type: 'text' | 'image' | 'file' | 'system'
  isRead: boolean
  reactions?: MessageReaction[]
}

export interface MessageReaction {
  emoji: string
  userId: string
  userName: string
}

export interface Conversation {
  id: string
  name: string
  type: 'direct' | 'group' | 'family'
  participants: ConversationParticipant[]
  lastMessage?: Message
  unreadCount: number
  avatar?: string
  isOnline?: boolean
  lastSeen?: Date
  createdAt: Date
  updatedAt: Date
}

export interface ConversationParticipant {
  id: string
  name: string
  avatar?: string
  role: 'parent' | 'child' | 'admin'
  isOnline: boolean
  lastSeen?: Date
}

export interface MessageDraft {
  conversationId: string
  content: string
  attachments?: File[]
}

export interface MessagingState {
  conversations: Conversation[]
  activeConversationId?: string
  messages: Record<string, Message[]>
  drafts: Record<string, MessageDraft>
  isLoading: boolean
  error?: string
}
