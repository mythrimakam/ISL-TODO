import React, { useState } from 'react'
import { login } from '../api.js'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('qa@example.com')
  const [password, setPassword] = useState('password123')
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      setError('')
      const { token } = await login(email, password)
      onLogin(token)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div style={{ maxWidth: 380, margin: '48px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto' }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div style={{ marginBottom: 12 }}>
          <label>Email</label><br/>
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="email" style={{ width: '100%' }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Password</label><br/>
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="password" style={{ width: '100%' }} />
        </div>
        <button type="submit">Sign in</button>
      </form>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
    </div>
  )
}
