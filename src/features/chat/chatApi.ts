import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { Message } from './types'

export const chatApi = createApi({
  reducerPath: 'chatApi',
    baseQuery: fetchBaseQuery({
    baseUrl: '/api', // <-- relative URL
  }),
  endpoints: (builder) => ({
    fetchHistory: builder.query<Message[], string>({ // string = chatId
      query: (chatId) => `/chat/${chatId}/history`,
    }),
    sendMessage: builder.mutation<{ reply: string },{ chatId: string; message: string }>({
  query: ({ chatId, message }) => ({
    url: `chat/${chatId}/send`,
    method: 'POST',
    body: { message },
    headers: { 'Content-Type': 'application/json' }, // <-- VERY IMPORTANT
  }),
})
  }),
})

export const { useFetchHistoryQuery, useSendMessageMutation } = chatApi