# FinanceOS – Finance Dashboard

A clean, responsive Finance Dashboard built with React + Vite + TailwindCSS.

##  Tech Stack
- **React 18** – UI library
- **Vite** – Build tool
- **TailwindCSS** – Styling
- **Zustand** – State management (with localStorage persistence)
- **Recharts** – Charts
- **React Router v6** – Routing
- **Lucide React** – Icons

##  Features
-  Dashboard with summary cards, monthly trend chart, spending pie chart
-  Transactions page with search, filter by type/category, sort by date/amount
-  Role-based UI (Viewer / Admin) – Admin can add, edit, delete transactions
-  Insights page – top spending category, month-to-month comparison, savings rate
-  Dark mode toggle
-  LocalStorage persistence via Zustand
-  Export transactions to CSV
-  Loading skeleton states
-  Fully responsive (mobile / tablet / desktop)

##  File Structure
```
src/
├── App.jsx
├── main.jsx
├── index.css
├── data/
│   └── mockData.js          # Mock transactions + chart data
├── context/
│   └── useStore.js          # Zustand store (state + actions)
├── utils/
│   └── helpers.js           # formatCurrency, formatDate, exportCSV
├── pages/
│   ├── Dashboard.jsx        # Overview page
│   ├── Transactions.jsx     # Transactions table + CRUD
│   └── Insights.jsx         # Smart insights page
└── components/
    ├── layout/
    │   └── Layout.jsx       # Sidebar + Topbar
    ├── ui/
    │   └── SummaryCards.jsx
    ├── charts/
    │   ├── MonthlyChart.jsx
    │   └── SpendingPieChart.jsx
    ├── modals/
    │   ├── TransactionModal.jsx
    │   └── DeleteModal.jsx
    └── skeletons/
        └── Skeletons.jsx
```

## 🛠 Installation



# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## 🏗 Build for Production

```bash
npm run build
npm run preview
```


