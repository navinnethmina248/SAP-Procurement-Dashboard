import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { poStatusBreakdown } from '../data/mockData'

const total = poStatusBreakdown.reduce((sum, d) => sum + d.value, 0)

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={{
      background: '#1c2740', border: '1px solid #2a3552', borderRadius: 8,
      padding: '8px 12px', fontFamily: 'IBM Plex Mono, monospace', fontSize: 12,
    }}>
      <div style={{ color: '#eaedf5' }}>{d.status}</div>
      <div style={{ color: '#9aa5c0' }}>{d.value} POs ({((d.value / total) * 100).toFixed(1)}%)</div>
    </div>
  )
}

export default function PoStatusDonut() {
  return (
    <div className="panel">
      <p className="panel-title">Purchase Order Status</p>
      <p className="panel-sub">Current quarter, {total} POs total</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={poStatusBreakdown}
            dataKey="value"
            nameKey="status"
            innerRadius={62}
            outerRadius={92}
            paddingAngle={2}
            strokeWidth={0}
          >
            {poStatusBreakdown.map((d, i) => (
              <Cell key={i} fill={d.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            iconType="circle"
            iconSize={8}
            formatter={(value) => <span style={{ color: '#9aa5c0', fontSize: 12 }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
