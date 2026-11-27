import { useState, useEffect } from 'react'

const SEED = [
  { id: '1', desc: 'Grocery shopping',   amount: 85.40,  category: 'food',          date: '2026-11-01' },
  { id: '2', desc: 'Netflix',            amount: 15.99,  category: 'entertainment', date: '2026-11-03' },
  { id: '3', desc: 'Electricity bill',   amount: 120.00, category: 'utilities',     date: '2026-11-05' },
  { id: '4', desc: 'Uber to airport',    amount: 34.50,  category: 'transport',     date: '2026-11-08' },
  { id: '5', desc: 'Gym membership',     amount: 40.00,  category: 'health',        date: '2026-11-10' },
  { id: '6', desc: 'Restaurant dinner',  amount: 62.00,  category: 'food',          date: '2026-11-12' },
  { id: '7', desc: 'Online course',      amount: 29.99,  category: 'education',     date: '2026-11-14' },
  { id: '8', desc: 'Gas',               amount: 55.00,  category: 'transport',     date: '2026-11-16' },
  { id: '9', desc: 'Concert tickets',    amount: 90.00,  category: 'entertainment', date: '2026-11-18' },
  { id:'10', desc: 'Doctor visit',       amount: 50.00,  category: 'health',        date: '2026-11-20' },
  { id:'11', desc: 'Coffee shop',        amount: 18.50,  category: 'food',          date: '2026-11-22' },
  { id:'12', desc: 'Internet bill',      amount: 65.00,  category: 'utilities',     date: '2026-11-24' },
]

function load() {
  try { return JSON.parse(localStorage.getItem('expenses')) || SEED }
  catch { return SEED }
}

export function useExpenses() {
  const [expenses, setExpenses] = useState(load)

  useEffect(() => {
    try { localStorage.setItem('expenses', JSON.stringify(expenses)) }
    catch {}
  }, [expenses])

  const add = (exp) => setExpenses(prev => [{ ...exp, id: Date.now().toString() }, ...prev])
  const remove = (id) => setExpenses(prev => prev.filter(e => e.id !== id))

  return { expenses, add, remove }
}
