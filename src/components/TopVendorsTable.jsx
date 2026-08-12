import { topVendors } from '../data/mockData'

export default function TopVendorsTable() {
  return (
    <div className="panel">
      <p className="panel-title">Top Vendors by Spend</p>
      <p className="panel-sub">Vendor master (LFA1) joined with PO history</p>
      <table className="vendor-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Vendor</th>
            <th>Code</th>
            <th>Spend</th>
            <th>POs</th>
            <th>On-time</th>
            <th>Risk</th>
          </tr>
        </thead>
        <tbody>
          {topVendors.map((v) => (
            <tr key={v.code}>
              <td>{v.rank}</td>
              <td className="vendor-name">{v.vendor}</td>
              <td style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 12 }}>{v.code}</td>
              <td>{v.spend}</td>
              <td>{v.poCount}</td>
              <td>{v.onTime}</td>
              <td><span className={`risk-badge risk-${v.risk}`}>{v.risk}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
