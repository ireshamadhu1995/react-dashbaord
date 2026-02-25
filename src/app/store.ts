import { configureStore } from '@reduxjs/toolkit'
import { rootReducer } from './rootReducer'
import { apiSlice } from '../services/apiSlice'
import { chatApi } from '../features/chat/chatApi'

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware() .concat(apiSlice.middleware)
      .concat(chatApi.middleware),
  devTools: import.meta.env.DEV,
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
////
// import { configureStore } from '@reduxjs/toolkit'
// import { rootReducer } from './rootReducer'
// import apiSlice from '../services/apiSlice'

// export const store = configureStore({
//   reducer: rootReducer,
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(apiSlice.middleware),
//   devTools: import.meta.env.DEV,
// })