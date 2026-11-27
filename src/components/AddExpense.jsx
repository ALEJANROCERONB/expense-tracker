import { useState } from 'react'
import { CATEGORIES } from '../App'

const today = () => new Date().toISOString().slice(0, 10)

export default function AddExpense({ onAdd }) {
  const [form, setForm] = useState({ desc: '', amount: '', category: 'food', date: today() })
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.desc.trim()) return setError('Description required')
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) return setError('Enter a valid amount')
    setError('')
    onAdd({ ...form, amount: parseFloat(form.amount) })
    setForm({ desc: '', amount: '', category: 'food', date: today() })
  }

  return (
    <div className="card">
      <p className="card-title">Add Expense</p>
      <form onSubmit={submit}>
        <div className="field">
          <label>Description</label>
          <input value={form.desc} onChange={e => set('desc', e.target.value)} placeholder="What did you spend on?" />
        </div>
        <div className="field">
          <label>Amount ($)</label>
          <input type="number" step="0.01" min="0" value={form.amount} onChange={e => set('amount', e.target.value)} placeholder="0.00" />
        </div>
        <div className="field">
          <label>Category</label>
          <select value={form.category} onChange={e => set('category', e.target.value)}>
            {Object.entries(CATEGORIES).map(([k, c]) => (
              <option key={k} value={k}>{c.icon} {c.label}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Date</label>
          <input type="date" value={form.date} onChange={e => set('date', e.target.value)} />
        </div>
        {error && <p style={{ color: 'var(--red)', fontSize: 12, marginBottom: 8 }}>{error}</p>}
        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          + Add Expense
        </button>
      </form>
    </div>
  )
}
