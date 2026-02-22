import { baseApi } from '../../services/baseApi'
import { DashboardResponse } from './types'
export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.query<DashboardResponse, { baseUrl?: string } | void>({
      query: (arg) => (arg && typeof arg === 'object' && 'baseUrl' in arg && arg.baseUrl ? { url: '/dashboard', baseUrl: arg.baseUrl } : { url: '/dashboard' }),
    }),
  }),
})

export const { useGetDashboardQuery } = dashboardApi