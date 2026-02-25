import { RootState } from '../../app/store'

export const selectChatMessages = (state: RootState) => state.chat.messages
export const selectIsTyping = (state: RootState) => state.chat.isTyping
export const selectChatId = (state: RootState) => state.chat.chatId