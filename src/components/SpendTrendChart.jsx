import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { spendTrend } from '../data/mockData'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#1c2740', border: '1px solid #2a3552', borderRadius: 8,
      padding: '8px 12px', fontFamily: 'IBM Plex Mono, monospace', fontSize: 12,
    }}>
      <div style={{ color: '#9aa5c0', marginBottom: 4 }}>{label}</div>
      <div style={{ color: '#d4a24c' }}>Spend: ${payload[0].value}M</div>
      <div style={{ color: '#4fa89b' }}>Savings: ${payload[1].value}M</div>
    </div>
  )
}

export default function SpendTrendChart() {
  return (
    <div className="panel">
      <p className="panel-title">Monthly Spend vs. Realized Savings</p>
      <p className="panel-sub">Rolling 12 months, $M</p>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={spendTrend} margin={{ left: -10, right: 10 }}>
          <defs>
            <linearGradient id="spendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4a24c" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#d4a24c" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="savingsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4fa89b" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#4fa89b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3552" vertical={false} />
          <XAxis dataKey="month" stroke="#6b7593" tick={{ fontSize: 11 }} axisLine={{ stroke: '#2a3552' }} tickLine={false} />
          <YAxis stroke="#6b7593" tick={{ fontSize: 11, fontFamily: 'IBM Plex Mono, monospace' }} axisLine={{ stroke: '#2a3552' }} tickLine={false} tickFormatter={(v) => `$${v}M`} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="spend" stroke="#d4a24c" strokeWidth={2} fill="url(#spendFill)" />
          <Area type="monotone" dataKey="savings" stroke="#4fa89b" strokeWidth={2} fill="url(#savingsFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
