// Mock data modeled on SAP MM (Materials Management) procurement concepts:
// Purchase Requisitions, Purchase Orders, Vendors, Material Groups, and
// the Source-to-Pay process. In a live system this would come from
// SAP tables/CDS views such as EKKO/EKPO (PO header/item), LFA1 (vendor
// master), and EBAN (purchase requisitions), exposed via OData/CDS services.

export const kpis = [
  { label: 'Total Spend (YTD)', value: '$18.4M', delta: '+6.2%', trend: 'up', mono: '18,420,300' },
  { label: 'Open PO Value', value: '$2.1M', delta: '-3.1%', trend: 'down', mono: '2,104,880' },
  { label: 'Avg PO Cycle Time', value: '4.8 days', delta: '-0.6d', trend: 'down-good' },
  { label: 'Maverick Spend', value: '7.3%', delta: '+1.1pp', trend: 'up-bad' },
  { label: 'Active Vendors', value: '186', delta: '+9', trend: 'up' },
  { label: 'Cost Savings (YTD)', value: '$1.02M', delta: '+14%', trend: 'up-good' },
]

export const spendByCategory = [
  { category: 'Raw Materials', spend: 5240000 },
  { category: 'IT & Software', spend: 3120000 },
  { category: 'MRO', spend: 2380000 },
  { category: 'Packaging', spend: 1960000 },
  { category: 'Logistics', spend: 1740000 },
  { category: 'Professional Svcs', spend: 1580000 },
  { category: 'Facilities', spend: 1240000 },
  { category: 'Marketing', spend: 1140000 },
]

export const spendTrend = [
  { month: 'Jan', spend: 1.32, savings: 0.06 },
  { month: 'Feb', spend: 1.41, savings: 0.07 },
  { month: 'Mar', spend: 1.55, savings: 0.08 },
  { month: 'Apr', spend: 1.38, savings: 0.09 },
  { month: 'May', spend: 1.62, savings: 0.07 },
  { month: 'Jun', spend: 1.70, savings: 0.1 },
  { month: 'Jul', spend: 1.58, savings: 0.09 },
  { month: 'Aug', spend: 1.66, savings: 0.11 },
  { month: 'Sep', spend: 1.74, savings: 0.1 },
  { month: 'Oct', spend: 1.61, savings: 0.12 },
  { month: 'Nov', spend: 1.49, savings: 0.08 },
  { month: 'Dec', spend: 1.30, savings: 0.05 },
]

// Vendor performance: on-time delivery vs. quality score, sized by spend.
export const vendorPerformance = [
  { vendor: 'Meridian Steel Co.', onTime: 96, quality: 94, spend: 2100000 },
  { vendor: 'Nordic Components', onTime: 88, quality: 91, spend: 1450000 },
  { vendor: 'Pacific Packaging', onTime: 92, quality: 87, spend: 980000 },
  { vendor: 'Altair IT Solutions', onTime: 99, quality: 97, spend: 1800000 },
  { vendor: 'Bridgeport Logistics', onTime: 79, quality: 85, spend: 1200000 },
  { vendor: 'Summit MRO Supply', onTime: 85, quality: 80, spend: 760000 },
  { vendor: 'Kestrel Facilities', onTime: 90, quality: 89, spend: 640000 },
  { vendor: 'Vantage Consulting', onTime: 97, quality: 93, spend: 1050000 },
]

export const topVendors = [
  { rank: 1, vendor: 'Meridian Steel Co.', code: 'V-10231', spend: '$2,100,000', poCount: 142, onTime: '96%', risk: 'Low' },
  { rank: 2, vendor: 'Altair IT Solutions', code: 'V-10589', spend: '$1,800,000', poCount: 88, onTime: '99%', risk: 'Low' },
  { rank: 3, vendor: 'Nordic Components', code: 'V-10344', spend: '$1,450,000', poCount: 201, onTime: '88%', risk: 'Medium' },
  { rank: 4, vendor: 'Bridgeport Logistics', code: 'V-10022', spend: '$1,200,000', poCount: 96, onTime: '79%', risk: 'High' },
  { rank: 5, vendor: 'Vantage Consulting', code: 'V-10877', spend: '$1,050,000', poCount: 34, onTime: '97%', risk: 'Low' },
  { rank: 6, vendor: 'Pacific Packaging', code: 'V-10165', spend: '$980,000', poCount: 118, onTime: '92%', risk: 'Medium' },
]

// Source-to-pay process stages with average duration, used for the
// signature pipeline visualization.
export const s2pStages = [
  { stage: 'Purchase Requisition', code: 'PR', avgDays: 0.6 },
  { stage: 'Approval Workflow', code: 'APV', avgDays: 1.1 },
  { stage: 'Purchase Order', code: 'PO', avgDays: 0.4 },
  { stage: 'Goods Receipt', code: 'GR', avgDays: 1.8 },
  { stage: 'Invoice Receipt', code: 'IR', avgDays: 0.7 },
  { stage: 'Payment', code: 'PMT', avgDays: 0.2 },
]

export const poStatusBreakdown = [
  { status: 'Completed', value: 612, color: '#4fa89b' },
  { status: 'In Approval', value: 84, color: '#d4a24c' },
  { status: 'Open / Awaiting GR', value: 146, color: '#5b7fd1' },
  { status: 'Blocked / Exception', value: 39, color: '#e4572e' },
]
