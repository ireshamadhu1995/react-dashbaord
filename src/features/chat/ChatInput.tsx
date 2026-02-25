import { useDispatch } from 'react-redux'
import { addMessage, setTyping } from './chatSlice'
import { v4 as uuid } from 'uuid'
import { useVoiceChat } from './useVoiceChat'
import React from 'react'

const ChatInput = () => {
  const dispatch = useDispatch()
  const [text, setText] = React.useState('')
  const { startListening } = useVoiceChat(text => setText(text))

  const sendMessage = () => {
    if (!text.trim()) return

    dispatch(addMessage({
      id: uuid(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    }))

    setText('')
    mockBotReply()
  }

  const mockBotReply = () => {
    dispatch(setTyping(true))
    setTimeout(() => {
      dispatch(addMessage({
        id: uuid(),
        role: 'bot',
        content: 'This is a mock AI response 🤖',
        timestamp: Date.now(),
      }))
      dispatch(setTyping(false))
    }, 1000)
  }

  return (
    <div className="chat-input">
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
      <button onClick={startListening}>🎤</button>
    </div>
  )
}

export default ChatInput