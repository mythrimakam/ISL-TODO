import React from 'react'

export default function TodoItem({ item, onToggle, onDelete }) {
  return (
    <li style={{ display: 'flex', gap: 12, alignItems: 'center', borderBottom: '1px solid #eee', padding: '8px 0' }}>
      <input type="checkbox" checked={item.done} onChange={e => onToggle(item.id, e.target.checked)} />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, textDecoration: item.done ? 'line-through' : 'none' }}>{item.title}</div>
        {item.description && <div style={{ color: '#555' }}>{item.description}</div>}
      </div>
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </li>
  )
}
