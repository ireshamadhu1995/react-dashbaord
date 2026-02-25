import { RootState } from '../../app/store'

export const selectDashboardState = (state: RootState) => state.dashboard

export const selectDashboardLoading = (state: RootState) =>
  state.dashboard?.isLoading

export const selectDashboardError = (state: RootState) =>
  state.dashboard?.error