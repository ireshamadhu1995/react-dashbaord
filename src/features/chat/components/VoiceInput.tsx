// VoiceInput.tsx
import React, { useState } from 'react'
import { useVoiceChat } from '../useVoiceChat'


interface VoiceInputProps {
  onSend: (text: string) => void
}

const VoiceInput: React.FC<VoiceInputProps> = ({ onSend }) => {
  const [listening, setListening] = useState(false)
  const { startListening } = useVoiceChat((text) => {
    onSend(text)
    setListening(false)
  })

  return (
   <button
  className={`voice-input-btn ${listening ? 'listening' : ''}`}
  onClick={() => {
    setListening(true)
    startListening()
  }}
>
  {listening ? '🎙️ Listening...' : '🎤 Voice Input'}
</button>
  )
}

export default VoiceInput