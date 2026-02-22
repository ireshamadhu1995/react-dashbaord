import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { DashboardResponse } from './types'

export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
  }),
  endpoints: (builder) => ({
    getDashboard: builder.query<DashboardResponse, void>({
      query: () => '/dashboard',
    }),
  }),
})

export const { useGetDashboardQuery } = dashboardApi