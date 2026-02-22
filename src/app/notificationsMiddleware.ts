import { Middleware } from '@reduxjs/toolkit'
import { apiFulfilled, apiRejected, addToast } from './notificationsSlice'

const notificationsMiddleware: Middleware = (store) => (next) => (action: any) => {
  const result = next(action)

  try {
    if (typeof action === 'object' && action !== null) {
      if (action.type === apiRejected.type) {
        const { id, url, error } = action.payload || {}
        const msg = error?.status ? `${url} — error ${error.status}` : `${url} — error`
        store.dispatch(addToast({ id, message: msg, type: 'error' }))
      }

      if (action.type === apiFulfilled.type) {
        const { id, url, status } = action.payload || {}
        // do not show success toast for 200 responses
        if (typeof status === 'number' && status !== 200) {
          store.dispatch(addToast({ id, message: `${url} — success`, type: 'success' }))
        }
      }
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('notificationsMiddleware error', err)
  }

  return result
}

export default notificationsMiddleware
