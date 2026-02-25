import { createApi, fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react'

const dynamicBaseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
  const resolvedBaseUrl = (args as any)?.baseUrl || import.meta.env.VITE_API_BASE_URL

  const baseQuery = fetchBaseQuery({
    baseUrl: resolvedBaseUrl,
    prepareHeaders: (headers) => headers,
    credentials: 'include',
  })

  const result = await baseQuery(args, api, extraOptions)

  return result
}

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: dynamicBaseQuery,
  tagTypes: ['Dashboard'],
  endpoints: () => ({}),
})