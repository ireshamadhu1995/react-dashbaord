import { combineReducers } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import dashboardReducer from '../features/dashboard/dashboardSlice'
import { apiSlice } from '../services/apiSlice'
import chatReducer from '../features/chat/chatSlice'

export const rootReducer = combineReducers({
  auth: authReducer,
  dashboard: dashboardReducer,
  chat: chatReducer,
  [apiSlice.reducerPath]: apiSlice.reducer,
})