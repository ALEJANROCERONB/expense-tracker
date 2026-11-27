import { useState } from 'react'
import { useExpenses } from './hooks/useExpenses'
import Summary from './components/Summary'
import AddExpense from './components/AddExpense'
import ExpenseList from './components/ExpenseList'
import DonutChart from './components/DonutChart'
import './App.css'

export const CATEGORIES = {
  food:          { label: 'Food',          color: '#3fb950', icon: '🍔' },
  transport:     { label: 'Transport',     color: '#58a6ff', icon: '🚗' },
  utilities:     { label: 'Utilities',     color: '#d29922', icon: '💡' },
  entertainment: { label: 'Entertainment', color: '#bc8cff', icon: '🎬' },
  health:        { label: 'Health',        color: '#ff7b72', icon: '❤️' },
  education:     { label: 'Education',     color: '#ffa657', icon: '📚' },
  other:         { label: 'Other',         color: '#7d8590', icon: '📦' },
}

export default function App() {
  const { expenses, add, remove } = useExpenses()
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? expenses : expenses.filter(e => e.category === filter)
  const total = expenses.reduce((s, e) => s + e.amount, 0)

  const byCategory = Object.entries(CATEGORIES).map(([key, cat]) => ({
    key, ...cat,
    amount: expenses.filter(e => e.category === key).reduce((s, e) => s + e.amount, 0)
  })).filter(c => c.amount > 0)

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div>
            <h1 className="app-title">💰 Expense Tracker</h1>
            <p className="app-subtitle">Track your spending at a glance</p>
          </div>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <Summary expenses={expenses} total={total} />
          <DonutChart data={byCategory} total={total} />
          <AddExpense onAdd={add} />
        </aside>

        <main className="main">
          <ExpenseList
            expenses={filtered}
            onRemove={remove}
            filter={filter}
            onFilter={setFilter}
          />
        </main>
      </div>
    </div>
  )
}
