import React from 'react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

interface ChatMessagesProps {
  messages: Message[]
}

const ChatMessages: React.FC<ChatMessagesProps> = ({ messages }) => {
  return (
    <>
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`chat-message ${msg.role}`}
        >
          <div className="message-content">{msg.content}</div>
        </div>
      ))}
    </>
  )
}

export default ChatMessages