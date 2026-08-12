import { s2pStages } from '../data/mockData'

export default function S2PPipeline() {
  const total = s2pStages.reduce((sum, s) => sum + s.avgDays, 0)
  return (
    <div className="pipeline-panel">
      <p className="panel-title">Source-to-Pay Cycle</p>
      <p className="panel-sub">Average days spent in each stage, purchase requisition through payment</p>
      <div className="pipeline-track">
        {s2pStages.map((s, i) => (
          <div className="pipeline-stage" key={s.code}>
            <div className="pipeline-stage-code">{s.code} {i < s2pStages.length - 1 ? '→' : ''}</div>
            <div className="pipeline-stage-name">{s.stage}</div>
            <div className="pipeline-stage-days">{s.avgDays}<span>days</span></div>
          </div>
        ))}
      </div>
      <div className="pipeline-total">
        <span>Purchase Requisition created</span>
        <span>Total cycle time: <strong>{total.toFixed(1)} days</strong></span>
        <span>Payment posted</span>
      </div>
    </div>
  )
}
