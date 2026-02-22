import { baseApi } from '../../services/baseApi'
import { WithBaseUrl } from '../../services/apiTypes'

type LoginRequest = { username: string; password: string }
type LoginResponse = { accessToken: string }

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, WithBaseUrl<LoginRequest>>({
      query: (arg) => {
        const a: any = arg ?? {}
        const baseUrl = a.baseUrl
        const body: any = { ...a }
        if ('baseUrl' in body) delete body.baseUrl
        return baseUrl ? { url: '/auth/login', method: 'POST', body, baseUrl } : { url: '/auth/login', method: 'POST', body }
      },
    }),
    refresh: builder.mutation<void, { baseUrl?: string } | void>({
      query: (arg) => {
        const a: any = arg ?? {}
        return a?.baseUrl ? { url: '/auth/refresh', method: 'POST', baseUrl: a.baseUrl } : { url: '/auth/refresh', method: 'POST' }
      },
    }),
  }),
})

export const { useLoginMutation, useRefreshMutation } = authApi