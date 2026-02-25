export interface Message {
  id: string          // UUID
  chatId?: string     // Backend session ID
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  savedAt?: string    // Optional backend saved timestamp
}