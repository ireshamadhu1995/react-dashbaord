import { baseApi } from '../../services/baseApi'
import { DashboardResponse } from './types'
import { WithBaseUrl } from '../../services/apiTypes'

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.query<DashboardResponse, WithBaseUrl<void> | void>({
      query: (arg) => (arg && arg.baseUrl ? { url: '/dashboard', baseUrl: arg.baseUrl } : { url: '/dashboard' }),
    }),
  }),
})

export const { useGetDashboardQuery } = dashboardApi