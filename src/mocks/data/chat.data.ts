// src/data/chat.data.ts

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

// Mock storage for chat history per chat session
export const chatHistoryMock: Record<string, ChatMessage[]> = {}

// Example: pre-fill a chatId with some messages (optional)
chatHistoryMock['demo-chat-1'] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Hello! How can I help you today?',
    timestamp: new Date().toISOString(),
  },
]