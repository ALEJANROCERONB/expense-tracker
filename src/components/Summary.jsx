export default function Summary({ expenses, total }) {
  const thisMonth = new Date().toISOString().slice(0, 7)
  const monthlyTotal = expenses
    .filter(e => e.date.startsWith(thisMonth))
    .reduce((s, e) => s + e.amount, 0)

  const largest = expenses.length
    ? expenses.reduce((a, b) => a.amount > b.amount ? a : b)
    : null

  return (
    <div className="card">
      <p className="card-title">Overview</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <StatRow label="Total spent" value={`$${total.toFixed(2)}`} color="var(--accent)" />
        <StatRow label="This month"  value={`$${monthlyTotal.toFixed(2)}`} color="var(--green)" />
        <StatRow label="Transactions" value={expenses.length} />
        {largest && (
          <StatRow label="Largest expense" value={`$${largest.amount.toFixed(2)}`} color="var(--orange)" sub={largest.desc} />
        )}
      </div>
    </div>
  )
}

function StatRow({ label, value, color, sub }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{label}</span>
      <div style={{ textAlign: 'right' }}>
        <span style={{ fontWeight: 700, fontSize: 15, color: color || 'var(--text)' }}>{value}</span>
        {sub && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{sub}</div>}
      </div>
    </div>
  )
}
