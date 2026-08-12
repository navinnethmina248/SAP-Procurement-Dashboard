import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { vendorPerformance } from '../data/mockData'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={{
      background: '#1c2740', border: '1px solid #2a3552', borderRadius: 8,
      padding: '8px 12px', fontFamily: 'IBM Plex Mono, monospace', fontSize: 12,
    }}>
      <div style={{ color: '#eaedf5', marginBottom: 4 }}>{d.vendor}</div>
      <div style={{ color: '#9aa5c0' }}>On-time: {d.onTime}%</div>
      <div style={{ color: '#9aa5c0' }}>Quality: {d.quality}%</div>
      <div style={{ color: '#9aa5c0' }}>Spend: ${(d.spend / 1000000).toFixed(2)}M</div>
    </div>
  )
}

export default function VendorPerformanceChart() {
  return (
    <div className="panel">
      <p className="panel-title">Supplier Performance</p>
      <p className="panel-sub">On-time delivery vs. quality score — bubble size = spend</p>
      <ResponsiveContainer width="100%" height={280}>
        <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: -10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3552" />
          <XAxis
            type="number"
            dataKey="onTime"
            name="On-time %"
            domain={[70, 100]}
            stroke="#6b7593"
            tick={{ fontSize: 11, fontFamily: 'IBM Plex Mono, monospace' }}
            axisLine={{ stroke: '#2a3552' }}
            tickLine={false}
            label={{ value: 'On-time delivery %', position: 'insideBottom', offset: -6, fill: '#6b7593', fontSize: 11 }}
          />
          <YAxis
            type="number"
            dataKey="quality"
            name="Quality %"
            domain={[75, 100]}
            stroke="#6b7593"
            tick={{ fontSize: 11, fontFamily: 'IBM Plex Mono, monospace' }}
            axisLine={{ stroke: '#2a3552' }}
            tickLine={false}
            label={{ value: 'Quality score %', angle: -90, position: 'insideLeft', fill: '#6b7593', fontSize: 11 }}
          />
          <ZAxis type="number" dataKey="spend" range={[80, 500]} />
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#2a3552' }} />
          <Scatter data={vendorPerformance} fill="#5b7fd1" fillOpacity={0.75} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  )
}
