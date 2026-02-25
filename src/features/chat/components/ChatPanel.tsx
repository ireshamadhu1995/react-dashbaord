import React, { useRef, useEffect, useState } from 'react'
import ChatMessages from './ChatMessages'
import ChatInput from './ChatInput'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { selectChatMessages } from '../chatSelectors'
import { addMessage } from '../chatSlice'
import '../chat.css'
import { useSendMessageMutation } from '../chatApi'
import VoiceInput from './VoiceInput'
import TypingIndicator from './TypingIndicator'

const ChatPanel: React.FC = () => {
  let chatId = useAppSelector((state) => state.chat.chatId)
  if (!chatId) {
    chatId = crypto.randomUUID()
  }
  const [sendMessage] = useSendMessageMutation()
  const messages = useAppSelector(selectChatMessages)
  const dispatch = useAppDispatch()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isTyping, setIsTyping] = useState(false)

  // Scroll to bottom on new message
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, isTyping])

  // Handle sending user message
  const handleSend = async (message: string) => {
    dispatch(
      addMessage({
        id: crypto.randomUUID(),
        role: 'user',
        content: message,
        timestamp: new Date().toISOString(),
      })
    );
     setIsTyping(true)
    try {
        const response = await sendMessage({ chatId, message }).unwrap()
          console.log('Message sent, got reply:', response)
          dispatch(
        addMessage({
          id: chatId,
          role: 'assistant',
          content: response.reply,
          timestamp: new Date().toISOString(),
        })
      )
        setIsTyping(false)
    } catch (err) {
    console.log(`Exception while doing something: ${err}`);
  }
  }

  return (
    <div className="chat-panel">
      <h3>Assistant</h3>
      <div className="chat-messages" ref={scrollRef}>
        <ChatMessages messages={messages} />
          {isTyping && <TypingIndicator />}
      </div>
      <ChatInput onSend={handleSend} />
      <VoiceInput onSend={handleSend} />
    </div>
  )
}

export default ChatPanel