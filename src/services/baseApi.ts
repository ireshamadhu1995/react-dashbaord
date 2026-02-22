import { createApi, fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../app/store'
import { apiPending, apiFulfilled, apiRejected } from '../app/notificationsSlice'

const dynamicBaseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
  const id = `${Date.now()}_${Math.random().toString(36).slice(2)}`
  // resolve baseUrl and url for notifications
  const resolvedBaseUrl = (args as any)?.baseUrl || import.meta.env.VITE_API_BASE_URL
  const anyArgs = args as any
  let urlPart = ''
  if (typeof args === 'string') urlPart = args
  else if (typeof anyArgs.url === 'string') urlPart = anyArgs.url
  const resolvedUrl = resolvedBaseUrl?.replace(/\/$/, '') + (urlPart?.startsWith('/') ? urlPart : `/${urlPart}`)

  // notify pending via Redux
  try {
    api.dispatch(apiPending({ id, url: resolvedUrl }))
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('apiPending dispatch failed', err)
  }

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

  // notify result via Redux
  try {
    const err = (result as any).error
    const status = (result as any).meta?.response?.status ?? (err?.status ?? undefined)
    if (err) {
      api.dispatch(apiRejected({ id, url: resolvedUrl, error: err }))
    } else {
      api.dispatch(apiFulfilled({ id, url: resolvedUrl, status }))
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('api result dispatch failed', err)
  }

  return result
}

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: dynamicBaseQuery,
  endpoints: () => ({}),
})