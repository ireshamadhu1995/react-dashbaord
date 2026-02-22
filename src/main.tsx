import React from 'react'
import 'react-toastify/dist/ReactToastify.css'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './app/store'
import App from './App'
import ToastRenderer from './app/ToastRenderer'

if (import.meta.env.VITE_API_MODE === 'mock') {
  const { worker } = await import('./mocks/browser')
  await worker.start()
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
      <ToastRenderer />
    </Provider>
  </React.StrictMode>
)