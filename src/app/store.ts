import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import { baseApi } from '../services/baseApi'
import notificationsReducer from './notificationsSlice'
import notificationsMiddleware from './notificationsMiddleware'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    notifications: notificationsReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (gDM) => gDM().concat(baseApi.middleware, notificationsMiddleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch