import { http } from 'msw'
import { chatHistoryMock } from '../data/chat.data'

export const chatHandlers = [
  http.post('/api/chat/:chatId/send', (request) => {
    // console.log('Received chat message:', request.body)
    const chatId = request.params.chatId as string

    // In browser, req.body is already parsed JSON
    // const body = request.body as { message?: string }
    const message = "Hi, How are you?" // body.message

    if (!message) {
      return new Response(
        JSON.stringify({ error: 'Message is required' }),
        { status: 400 }
      )
    }

    if (!chatHistoryMock[chatId]) chatHistoryMock[chatId] = []

    const userMsg = {
      id: crypto.randomUUID(),
      role: 'user' as const,
      content: message,
      timestamp: new Date().toISOString(),
    }
    chatHistoryMock[chatId].push(userMsg)

    const assistantMsg = {
      id: crypto.randomUUID(),
      role: 'assistant' as const,
      content: `Bot: ${message}`,
      timestamp: new Date().toISOString(),
    }
    chatHistoryMock[chatId].push(assistantMsg)

    return new Response(
      JSON.stringify({ chatId, reply: assistantMsg.content }),
      { status: 200 }
    )
  }),
]