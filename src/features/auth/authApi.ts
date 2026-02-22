import { baseApi } from '../../services/baseApi'
import { WithBaseUrl } from '../../services/apiTypes'

type LoginRequest = { username: string; password: string }
type LoginResponse = { accessToken: string }

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, WithBaseUrl<LoginRequest>>({
      query: (arg) => ({ url: '/auth/login', method: 'POST', body: arg }),
    }),
    refresh: builder.mutation<void, WithBaseUrl<void>>({
      query: (arg) => (arg && arg.baseUrl ? { url: '/auth/refresh', method: 'POST', baseUrl: arg.baseUrl } : { url: '/auth/refresh', method: 'POST' }),
    }),
  }),
})

export const { useLoginMutation, useRefreshMutation } = authApi