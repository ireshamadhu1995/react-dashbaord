export interface ChartItem {
  label: string
  value: number
}

export interface DashboardResponse {
  totalUsers: number
  activeUsers: number
  revenue: number
  chartData: ChartItem[]
}

export interface DashboardState {
  isLoading: boolean
  error: string | null
}