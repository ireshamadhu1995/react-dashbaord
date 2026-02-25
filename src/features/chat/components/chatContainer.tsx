import React, { useEffect } from 'react'
import ChatInput from './ChatInput'
import VoiceInput from './VoiceInput'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { useFetchHistoryQuery, useSendMessageMutation } from '../chatApi'
import { addMessage, setHistory } from '../chatSlice'

const ChatContainer: React.FC = () => {
  const dispatch = useAppDispatch()
  const { chatId, messages } = useAppSelector((state) => state.chat)

  // Fetch backend history when chatId is available
  const { data: history } = useFetchHistoryQuery(chatId || '', { skip: !chatId })

  useEffect(() => {
    if (history) {
      dispatch(setHistory(history))
    }
  }, [history])

  const [sendMessage] = useSendMessageMutation()

  const handleSend = async (message: string) => {
    if (!chatId) return
    try {
      const response = await sendMessage({ chatId, message }).unwrap()
      console.log('Message sent, got reply:', response)
    //   dispatch(addMessage(response.reply))
    } catch (err) {
      console.error('Send message failed:', err)
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-history">
        {messages.map((msg: any) => (
          <div key={msg.id} className={`message ${msg.role}`}>
            <span>{msg.content}</span>
          </div>
        ))}
      </div>
        <div className="chat-input-wrapper">
        <ChatInput onSend={handleSend} />
        <VoiceInput onSend={handleSend} />
      </div>
    </div>
  )
}

export default ChatContainer