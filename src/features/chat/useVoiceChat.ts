import React from "react"

export const useVoiceChat = (onResult: (text: string) => void) => {
  const recognition = React.useRef<any>(null)

  React.useEffect(() => {
    const SpeechRecognition =
      (globalThis as any).SpeechRecognition ||
      (globalThis as any).webkitSpeechRecognition

    if (!SpeechRecognition) return

    recognition.current = new SpeechRecognition()
    recognition.current.lang = 'en-US'
    recognition.current.onresult = (event: any) => {
      onResult(event.results[0][0].transcript)
    }
  }, [])

  const startListening = () => {
    recognition.current?.start()
  }

  return { startListening }
}