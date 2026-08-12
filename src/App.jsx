import './App.css'
import { kpis } from './data/mockData'
import KpiCard from './components/KpiCard'
import S2PPipeline from './components/S2PPipeline'
import SpendByCategoryChart from './components/SpendByCategoryChart'
import PoStatusDonut from './components/PoStatusDonut'
import SpendTrendChart from './components/SpendTrendChart'
import VendorPerformanceChart from './components/VendorPerformanceChart'
import TopVendorsTable from './components/TopVendorsTable'

export default function App() {
  return (
    <div className="dashboard">
      <header className="header">
        <div>
          <p className="header-eyebrow">SAP MM · Procurement Analytics</p>
          <h1>Procurement Analytics Dashboard</h1>
          <p>
            Spend visibility, supplier performance, and source-to-pay cycle metrics
            modeled on SAP Materials Management (MM) data — purchase requisitions,
            purchase orders, and vendor master records.
          </p>
        </div>
        <div className="header-meta">
          <div><strong>Fiscal Year</strong> 2026</div>
          <div><strong>Company Code</strong> 1000 — Global Mfg. Inc.</div>
          <div><strong>Data as of</strong> Jul 12, 2026</div>
        </div>
      </header>

      <section className="kpi-grid">
        {kpis.map((k) => (
          <KpiCard key={k.label} {...k} />
        ))}
      </section>

      <S2PPipeline />

      <section className="grid-2">
        <SpendByCategoryChart />
        <PoStatusDonut />
      </section>

      <section className="grid-2">
        <SpendTrendChart />
        <VendorPerformanceChart />
      </section>

      <TopVendorsTable />

      <footer className="footer">
        <span>Built with React + Recharts · Mock data for demonstration purposes</span>
        <span>SAP Procurement Analytics Dashboard</span>
      </footer>
    </div>
  )
}
