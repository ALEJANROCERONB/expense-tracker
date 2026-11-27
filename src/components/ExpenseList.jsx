import { useState } from 'react'
import { CATEGORIES } from '../App'

export default function ExpenseList({ expenses, onRemove, filter, onFilter }) {
  const [sort, setSort] = useState('date-desc')

  const sorted = [...expenses].sort((a, b) => {
    if (sort === 'date-desc') return b.date.localeCompare(a.date)
    if (sort === 'date-asc')  return a.date.localeCompare(b.date)
    if (sort === 'amount-desc') return b.amount - a.amount
    if (sort === 'amount-asc')  return a.amount - b.amount
    return 0
  })

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <FilterBtn value="all" active={filter} label="All" onClick={onFilter} />
          {Object.entries(CATEGORIES).map(([k, c]) => (
            <FilterBtn key={k} value={k} active={filter} label={`${c.icon} ${c.label}`} onClick={onFilter} />
          ))}
        </div>
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 7, color: 'var(--text)', padding: '6px 10px', fontSize: 12
          }}
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {sorted.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)' }}>
            No expenses found
          </div>
        ) : sorted.map(exp => (
          <ExpenseRow key={exp.id} expense={exp} onRemove={onRemove} />
        ))}
      </div>
    </div>
  )
}

function FilterBtn({ value, active, label, onClick }) {
  return (
    <button
      onClick={() => onClick(value)}
      style={{
        padding: '5px 10px', borderRadius: 20, border: '1px solid',
        fontSize: 12, fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s',
        background: active === value ? 'var(--accent)' : 'var(--surface)',
        color:      active === value ? '#000'          : 'var(--text-muted)',
        borderColor: active === value ? 'var(--accent)' : 'var(--border)',
      }}
    >
      {label}
    </button>
  )
}

function ExpenseRow({ expense, onRemove }) {
  const cat = CATEGORIES[expense.category] || CATEGORIES.other
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '12px 14px',
      transition: 'border-color 0.15s',
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = cat.color}
    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      <div style={{
        width: 38, height: 38, borderRadius: 9, background: cat.color + '22',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18, flexShrink: 0
      }}>
        {cat.icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 500, fontSize: 14, truncate: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
          {expense.desc}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>
          <span style={{ color: cat.color }}>{cat.label}</span>
          <span style={{ margin: '0 6px' }}>·</span>
          {expense.date}
        </div>
      </div>
      <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text)', flexShrink: 0 }}>
        ${expense.amount.toFixed(2)}
      </div>
      <button
        onClick={() => onRemove(expense.id)}
        className="btn btn-ghost"
        style={{ padding: '5px 8px', fontSize: 14 }}
        title="Delete"
      >
        ✕
      </button>
    </div>
  )
}
