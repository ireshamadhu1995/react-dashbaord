import { apiSlice } from '../../services/apiSlice'
import { DashboardResponse } from './types'
export const dashboardApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.query<DashboardResponse, { baseUrl?: string } | void>({
      query: (arg) => (arg && typeof arg === 'object' && 'baseUrl' in arg && arg.baseUrl ? { url: '/dashboard', baseUrl: arg.baseUrl } : { url: '/dashboard' }),
    }),
  }),
})

export const { useGetDashboardQuery } = dashboardApi