import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type Toast = { id: string; message: string; type: 'success' | 'error' }

interface NotificationsState {
  loadingCount: number
  toasts: Toast[]
}

const initialState: NotificationsState = { loadingCount: 0, toasts: [] }

const slice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    apiPending(state, action: PayloadAction<{ id: string; url: string }>) {
      if (action.payload) {
        /* payload read intentionally for type compatibility */
      }
      state.loadingCount += 1
    },
    apiFulfilled(state, action: PayloadAction<{ id: string; url: string; status?: number }>) {
      if (action.payload) {
        /* payload read intentionally for type compatibility */
      }
      state.loadingCount = Math.max(0, state.loadingCount - 1)
      // don't automatically add success toasts here; middleware will decide
    },
    apiRejected(state, action: PayloadAction<{ id: string; url: string; error?: any }>) {
      if (action.payload) {
        /* payload read intentionally for type compatibility */
      }
      state.loadingCount = Math.max(0, state.loadingCount - 1)
      // don't add error toast here; middleware will dispatch addToast
    },
    addToast(state, action: PayloadAction<Toast>) {
      state.toasts.push(action.payload)
    },
    removeToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload)
    },
  },
})

export const { apiPending, apiFulfilled, apiRejected, addToast, removeToast } = slice.actions
export default slice.reducer
