import ChatMessages from './ChatMessages'
import ChatInput from './ChatInput'

const ChatPanel = () => {
  return (
    <div className="chat-panel">
      <h3>Assistant</h3>
      <ChatMessages />
      <ChatInput />
    </div>
  )
}

export default ChatPanel