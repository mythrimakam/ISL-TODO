import React, { useEffect, useState } from 'react'
import Login from './pages/Login.jsx'
import Todos from './pages/Todos.jsx'

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  return token ? <Todos token={token} onLogout={() => setToken(null)} /> : <Login onLogin={setToken} />
}
