"use client"

import { useState, useEffect, useCallback } from 'react'
import { Message, Conversation, MessageDraft, MessagingState } from './types'

// Mock data for development
const mockConversations: Conversation[] = [
  {
    id: '1',
    name: 'Family Chat',
    type: 'family',
    participants: [
      { id: '1', name: 'Sarah', avatar: '/parent-avatar.jpg', role: 'parent', isOnline: true },
      { id: '2', name: 'Mike', avatar: '/parent-avatar.jpg', role: 'parent', isOnline: false, lastSeen: new Date(Date.now() - 30 * 60 * 1000) },
      { id: '3', name: 'Leo', avatar: '/boy-avatar.jpg', role: 'child', isOnline: true },
      { id: '4', name: 'Emma', avatar: '/girl-avatar.jpg', role: 'child', isOnline: true },
    ],
    unreadCount: 2,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 60 * 1000),
    lastMessage: {
      id: 'msg-1',
      conversationId: '1',
      senderId: '3',
      senderName: 'Leo',
      senderAvatar: '/boy-avatar.jpg',
      content: 'Can we have pizza for dinner? 🍕',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      type: 'text',
      isRead: false,
    }
  },
  {
    id: '2',
    name: 'Parents Only',
    type: 'group',
    participants: [
      { id: '1', name: 'Sarah', avatar: '/parent-avatar.jpg', role: 'parent', isOnline: true },
      { id: '2', name: 'Mike', avatar: '/parent-avatar.jpg', role: 'parent', isOnline: false, lastSeen: new Date(Date.now() - 30 * 60 * 1000) },
    ],
    unreadCount: 1,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    lastMessage: {
      id: 'msg-2',
      conversationId: '2',
      senderId: '2',
      senderName: 'Mike',
      senderAvatar: '/parent-avatar.jpg',
      content: 'Leo\'s soccer practice is moved to 4pm tomorrow',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      type: 'text',
      isRead: false,
    }
  },
  {
    id: '3',
    name: 'Emma',
    type: 'direct',
    participants: [
      { id: '1', name: 'Sarah', avatar: '/parent-avatar.jpg', role: 'parent', isOnline: true },
      { id: '4', name: 'Emma', avatar: '/girl-avatar.jpg', role: 'child', isOnline: true },
    ],
    unreadCount: 0,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    lastMessage: {
      id: 'msg-3',
      conversationId: '3',
      senderId: '4',
      senderName: 'Emma',
      senderAvatar: '/girl-avatar.jpg',
      content: 'Thanks for helping with my homework! ❤️',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      type: 'text',
      isRead: true,
    }
  }
]

const mockMessages: Record<string, Message[]> = {
  '1': [
    {
      id: 'msg-1-1',
      conversationId: '1',
      senderId: '1',
      senderName: 'Sarah',
      senderAvatar: '/parent-avatar.jpg',
      content: 'Good morning everyone! Don\'t forget Leo has soccer practice at 3pm today.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      type: 'text',
      isRead: true,
    },
    {
      id: 'msg-1-2',
      conversationId: '1',
      senderId: '3',
      senderName: 'Leo',
      senderAvatar: '/boy-avatar.jpg',
      content: 'Got it mom! 👍',
      timestamp: new Date(Date.now() - 90 * 60 * 1000),
      type: 'text',
      isRead: true,
    },
    {
      id: 'msg-1-3',
      conversationId: '1',
      senderId: '4',
      senderName: 'Emma',
      senderAvatar: '/girl-avatar.jpg',
      content: 'Can I come watch?',
      timestamp: new Date(Date.now() - 85 * 60 * 1000),
      type: 'text',
      isRead: true,
    },
    {
      id: 'msg-1-4',
      conversationId: '1',
      senderId: '1',
      senderName: 'Sarah',
      senderAvatar: '/parent-avatar.jpg',
      content: 'Of course! We\'ll all go together.',
      timestamp: new Date(Date.now() - 80 * 60 * 1000),
      type: 'text',
      isRead: true,
    },
    {
      id: 'msg-1-5',
      conversationId: '1',
      senderId: '3',
      senderName: 'Leo',
      senderAvatar: '/boy-avatar.jpg',
      content: 'Can we have pizza for dinner? 🍕',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      type: 'text',
      isRead: false,
    }
  ]
}

export function useMessaging(): MessagingState & {
  sendMessage: (conversationId: string, content: string) => void
  markAsRead: (conversationId: string, messageId: string) => void
  setActiveConversation: (conversationId: string) => void
  updateDraft: (conversationId: string, content: string) => void
} {
  const [state, setState] = useState<MessagingState>({
    conversations: mockConversations,
    messages: mockMessages,
    drafts: {},
    isLoading: false,
  })

  const sendMessage = useCallback((conversationId: string, content: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: '1', // Current user
      senderName: 'Sarah',
      senderAvatar: '/parent-avatar.jpg',
      content,
      timestamp: new Date(),
      type: 'text',
      isRead: true,
    }

    setState(prev => ({
      ...prev,
      messages: {
        ...prev.messages,
        [conversationId]: [...(prev.messages[conversationId] || []), newMessage]
      },
      conversations: prev.conversations.map(conv => 
        conv.id === conversationId 
          ? { ...conv, lastMessage: newMessage, updatedAt: new Date() }
          : conv
      ),
      drafts: {
        ...prev.drafts,
        [conversationId]: { conversationId, content: '' }
      }
    }))
  }, [])

  const markAsRead = useCallback((conversationId: string, messageId: string) => {
    setState(prev => ({
      ...prev,
      messages: {
        ...prev.messages,
        [conversationId]: prev.messages[conversationId]?.map(msg =>
          msg.id === messageId ? { ...msg, isRead: true } : msg
        ) || []
      },
      conversations: prev.conversations.map(conv =>
        conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
      )
    }))
  }, [])

  const setActiveConversation = useCallback((conversationId: string) => {
    setState(prev => ({ ...prev, activeConversationId: conversationId }))
  }, [])

  const updateDraft = useCallback((conversationId: string, content: string) => {
    setState(prev => ({
      ...prev,
      drafts: {
        ...prev.drafts,
        [conversationId]: { conversationId, content }
      }
    }))
  }, [])

  return {
    ...state,
    sendMessage,
    markAsRead,
    setActiveConversation,
    updateDraft,
  }
}
