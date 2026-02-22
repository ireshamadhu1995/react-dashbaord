import { createApi, fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../app/store'

const dynamicBaseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
  const resolvedBaseUrl = (args as any)?.baseUrl || import.meta.env.VITE_API_BASE_URL

  const baseQuery = fetchBaseQuery({
    baseUrl: resolvedBaseUrl,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken
      if (token) headers.set('authorization', `Bearer ${token}`)
      return headers
    },
    credentials: 'include',
  })

  const result = await baseQuery(args, api, extraOptions)

  return result
}

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: dynamicBaseQuery,
  endpoints: () => ({}),
})