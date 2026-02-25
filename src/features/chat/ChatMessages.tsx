import { useSelector } from 'react-redux'
import { selectChatMessages } from './chatSelectors'

const ChatMessages = () => {
  const messages = useSelector(selectChatMessages)

  return (
    <div className="chat-messages">
      {messages.map((msg: any) => (
        <div key={msg.id} className={`msg ${msg.role}`}>
          {msg.content}
        </div>
      ))}
    </div>
  )
}

export default ChatMessages