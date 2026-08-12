# SAP Procurement Analytics Dashboard

A procurement analytics dashboard built with **React** and **Recharts**, modeled on core **SAP Materials Management (MM)** concepts — purchase requisitions, purchase orders, vendor master data, and the source-to-pay process. Built as a portfolio project to demonstrate how SAP procurement data can be visualized for spend management and supplier performance decisions.

![Tech](https://img.shields.io/badge/React-18-61dafb) ![Tech](https://img.shields.io/badge/Recharts-2.12-d4a24c) ![Tech](https://img.shields.io/badge/Vite-5-646cff)

## Overview

The dashboard answers the questions a procurement or purchasing team asks every day:

- Where is spend going, by material group / category?
- Which vendors are performing well — and which are a risk?
- How long does it take a purchase requisition to become a paid invoice?
- Where is spend being realized outside of approved contracts ("maverick spend")?

## SAP concepts represented

| Dashboard element | SAP MM concept |
|---|---|
| Spend by Category | Material Group (MATKL) aggregation |
| Top Vendors table | Vendor Master (LFA1) joined to PO history |
| PO Status donut | Purchase Order release/approval status |
| Source-to-Pay pipeline | PR → Approval → PO → Goods Receipt (GR) → Invoice Receipt (IR) → Payment |
| Supplier Performance | Vendor evaluation (on-time delivery, quality score) |

In a connected SAP system, this data would be sourced from tables/CDS views such as `EBAN` (purchase requisitions), `EKKO`/`EKPO` (PO header/item), and `LFA1` (vendor master) — typically exposed through OData or CDS views via SAP BTP / API Business Hub.

> **Note:** This project uses mock data (`src/data/mockData.js`) so it can run standalone without an SAP system. The structure mirrors real SAP field names and processes so it can be swapped for a live OData service later — see [Connecting to real SAP data](#connecting-to-real-sap-data) below.

## Tech stack

- **React 18** — component-based UI
- **Recharts** — charting (bar, area, scatter, donut)
- **Vite** — build tooling and dev server
- Plain CSS with a custom design token system (no framework dependency)

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (usually http://localhost:5173)
```

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
sap-procurement-dashboard/
├── src/
│   ├── components/       # Chart and UI components
│   ├── data/
│   │   └── mockData.js   # Mock procurement dataset (edit or replace this)
│   ├── App.jsx            # Dashboard layout
│   ├── App.css             # Dashboard-specific styles
│   ├── index.css           # Design tokens (colors, type, spacing)
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Connecting to real SAP data

To point this at a real SAP system instead of mock data:

1. Expose the relevant CDS views (e.g. purchase order, vendor, spend) as OData services via SAP Gateway or SAP BTP.
2. Replace the static imports from `src/data/mockData.js` with `fetch` calls to those OData endpoints.
3. Handle SAP's OData response envelope (`d.results`) and map fields to the shapes already used by each chart component.

## Roadmap ideas

- [ ] Filter by purchasing organization / plant
- [ ] Drill-down from category chart into individual POs
- [ ] Live OData integration via SAP BTP destination service
- [ ] Contract compliance / maverick spend detail view

## License

MIT — free to use as a learning reference or portfolio base.
