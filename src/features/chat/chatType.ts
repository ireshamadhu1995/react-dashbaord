export type ChatRole = 'user' | 'bot'

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  timestamp: number
}

export interface ChatState {
  messages: ChatMessage[]
  isTyping: boolean
}