# Pulse Analytics Dashboard

A modern, responsive analytics dashboard built with Next.js 16, TypeScript, and Tailwind CSS. Features real-time data visualization, dark mode support, and a clean UI powered by shadcn/ui components.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss)

## Features

- **KPI Cards** — Revenue, users, active users, and conversion rate with trend indicators
- **Revenue Chart** — Area chart showing revenue and profit over 12 months
- **User Growth Chart** — Bar chart comparing total vs active users
- **Traffic Sources** — Donut chart with breakdown by source
- **Recent Orders Table** — Sortable transaction list with status badges
- **Top Products** — Ranked product performance with growth indicators
- **Dark Mode** — Toggle between light and dark themes
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Collapsible Sidebar** — Space-efficient navigation

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 + shadcn/ui |
| Charts | Recharts |
| Icons | Lucide React |

## Getting Started

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/analytics-dashboard.git
cd analytics-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with sidebar + header
│   ├── page.tsx            # Dashboard page
│   └── globals.css         # Theme variables + Tailwind
├── components/
│   ├── dashboard/
│   │   ├── header.tsx      # Top navigation bar
│   │   ├── sidebar.tsx     # Collapsible sidebar navigation
│   │   ├── kpi-cards.tsx   # KPI metric cards
│   │   ├── revenue-chart.tsx
│   │   ├── user-growth-chart.tsx
│   │   ├── traffic-sources-chart.tsx
│   │   ├── recent-orders-table.tsx
│   │   └── top-products-table.tsx
│   └── ui/                 # shadcn/ui components
└── lib/
    ├── data.ts             # Mock data & types
    └── utils.ts            # Utility functions
```

## License

MIT
