export default function KpiCard({ label, value, delta, trend }) {
  return (
    <div className="kpi-card">
      <p className="kpi-label">{label}</p>
      <p className="kpi-value">{value}</p>
      <span className={`kpi-delta ${trend}`}>{delta}</span>
    </div>
  )
}
