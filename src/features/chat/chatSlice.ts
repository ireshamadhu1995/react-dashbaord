import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Message } from './types'

interface ChatState {
  messages: Message[]
  chatId?: string       // Current session ID
   isTyping: boolean   // ← add this
}

const initialState: ChatState = {
  messages: [],
  chatId: undefined,
   isTyping: false   // ← add this
}

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload)
    },
    setChatId: (state, action: PayloadAction<string>) => {
      state.chatId = action.payload
    },
    setHistory: (state, action: PayloadAction<Message[]>) => {
      state.messages = action.payload
    },
    clearChat: (state) => {
      state.messages = []
      state.chatId = undefined
    },
     setIsTyping(state, action: PayloadAction<boolean>) {   // reducer to update typing
      state.isTyping = action.payload
    },
  },
})

export const { addMessage, setChatId, setHistory, clearChat, setIsTyping } = chatSlice.actions
export default chatSlice.reducer