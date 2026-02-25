import React, { useState, useEffect } from 'react'
import { useAppDispatch } from '../app/hooks'
import { useLoginMutation } from '../features/auth/authApi'
import { setCredentials } from '../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'
import '../styles/login.css'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const [login, { data, isSuccess, isLoading, error }] = useLoginMutation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await login({ email, password }).unwrap()
    } catch (err) {
      console.error('Login failed:', err)
    }
  }

  // Redirect on success
  useEffect(() => {
    if (isSuccess && data) {
      dispatch(
        setCredentials({ user: data.user, accessToken: data.accessToken })
      )
      navigate('/dashboard')
    }
  }, [isSuccess, data, dispatch, navigate])

return (
  <div className="login-page">
    <div className="login-card">
      <h2>Welcome back</h2>
      <p className="login-subtitle">Sign in to your account</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      {error && <p className="login-error">Invalid email or password</p>}
    </div>
  </div>
)
}

export default LoginPage