import React, { useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from './store'
import { ToastContainer, toast } from 'react-toastify'
import { removeToast } from './notificationsSlice'

export default function ToastRenderer() {
  const toasts = useSelector((s: RootState) => s.notifications.toasts)
  const dispatch = useDispatch()
  const shownRef = useRef(new Set<string>())

  useEffect(() => {
    toasts.forEach((t) => {
      if (shownRef.current.has(t.id)) return
      shownRef.current.add(t.id)
      const options = {
        toastId: t.id,
        onClose: () => dispatch(removeToast(t.id)),
        autoClose: t.type === 'error' ? 5000 : 3000,
      }
      if (t.type === 'error') toast.error(t.message, options)
      else toast.success(t.message, options)
    })
  }, [toasts, dispatch])

  return <ToastContainer position="top-right" />
}
