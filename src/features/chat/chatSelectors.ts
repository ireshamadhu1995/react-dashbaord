import { RootState } from '../../app/store'

export const selectChatMessages = (state: RootState) => state.chat.messages
export const selectIsTyping = (state: RootState) => state.chat.isTyping