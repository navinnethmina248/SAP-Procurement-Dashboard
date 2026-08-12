import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts'
import { spendByCategory } from '../data/mockData'

const palette = ['#d4a24c', '#c99a4a', '#be9247', '#b38a45', '#a88242', '#9d7a40', '#92723d', '#876a3b']

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#1c2740', border: '1px solid #2a3552', borderRadius: 8,
      padding: '8px 12px', fontFamily: 'IBM Plex Mono, monospace', fontSize: 12,
    }}>
      <div style={{ color: '#9aa5c0', marginBottom: 4 }}>{label}</div>
      <div style={{ color: '#eaedf5' }}>${(payload[0].value / 1000000).toFixed(2)}M</div>
    </div>
  )
}

export default function SpendByCategoryChart() {
  const data = [...spendByCategory].sort((a, b) => b.spend - a.spend)
  return (
    <div className="panel">
      <p className="panel-title">Spend by Material / Service Category</p>
      <p className="panel-sub">Year-to-date spend, aggregated by SAP material group</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3552" horizontal={false} />
          <XAxis
            type="number"
            tickFormatter={(v) => `$${v / 1000000}M`}
            stroke="#6b7593"
            tick={{ fontSize: 11, fontFamily: 'IBM Plex Mono, monospace' }}
            axisLine={{ stroke: '#2a3552' }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="category"
            width={130}
            stroke="#9aa5c0"
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: '#2a3552' }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(212,162,76,0.06)' }} />
          <Bar dataKey="spend" radius={[0, 4, 4, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={palette[i % palette.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
