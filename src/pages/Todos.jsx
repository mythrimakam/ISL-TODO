import React, { useEffect, useState } from 'react'
import { getTasks, createTask, updateTask, deleteTask } from '../api.js'
import TodoItem from '../components/TodoItem.jsx'

export default function Todos({ token, onLogout }) {
  const [items, setItems] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  async function refresh() {
    try {
      setError('')
      const data = await getTasks(token)
      setItems(data)
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(() => { refresh() }, [])

  const add = async (e) => {
    e.preventDefault()
    try {
      const created = await createTask(token, { title, description })
      setItems(prev => [created, ...prev])
      setTitle(''); setDescription('')
    } catch (e) {
      setError(e.message)
    }
  }

  const toggle = async (id, done) => {
    try {
      const updated = await updateTask(token, id, { done })
      setItems(prev => prev.map(t => t.id === id ? updated : t))
    } catch (e) { setError(e.message) }
  }

  const remove = async (id) => {
    try {
      await deleteTask(token, id)
      setItems(prev => prev.filter(t => t.id !== id))
    } catch (e) { setError(e.message) }
  }

  return (
    <div style={{ maxWidth: 640, margin: '24px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Todos</h2>
        <button onClick={onLogout}>Logout</button>
      </div>
      <form onSubmit={add} style={{ marginBottom: 16 }}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" style={{ width: '100%', padding: 8, marginBottom: 8 }} />
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description (optional)" style={{ width: '100%', padding: 8 }} />
        <div style={{ marginTop: 8 }}>
          <button type="submit">Add Task</button>
        </div>
      </form>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(t => (
          <TodoItem key={t.id} item={t} onToggle={toggle} onDelete={remove} />
        ))}
      </ul>
    </div>
  )
}
