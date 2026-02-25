import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { DashboardState } from './types'

const initialState: DashboardState = {
  isLoading: false,
  error: null,
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const { setLoading, setError } = dashboardSlice.actions
export default dashboardSlice.reducer