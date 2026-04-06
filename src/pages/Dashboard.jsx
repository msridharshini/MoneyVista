// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import useStore from '../context/useStore';
import SummaryCards from '../components/ui/SummaryCards';
import MonthlyChart from '../components/charts/MonthlyChart';
import SpendingPieChart from '../components/charts/SpendingPieChart';
import { CardSkeleton, ChartSkeleton } from '../components/skeletons/Skeletons';
import { formatCurrency, formatDate } from '../utils/helpers';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const { getSummary, getCategoryBreakdown, transactions } = useStore();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const summary   = getSummary();
  const breakdown = getCategoryBreakdown();
  const recent    = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Welcome back! Here's your financial overview.</p>
      </div>

      {/* Summary Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1,2,3].map(i => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <SummaryCards summary={summary} />
      )}

      {/* Charts */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3"><ChartSkeleton /></div>
          <div className="lg:col-span-2"><ChartSkeleton /></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3"><MonthlyChart /></div>
          <div className="lg:col-span-2"><SpendingPieChart data={breakdown} /></div>
        </div>
      )}

      {/* Recent Transactions */}
      <div className="card p-5 animate-slide-up" style={{ animationDelay: '200ms' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">Recent Transactions</h3>
          <a href="/transactions" className="text-xs text-primary-600 dark:text-primary-400 font-medium hover:underline">
            View all →
          </a>
        </div>

        {recent.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-sm">No transactions yet.</div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {recent.map((tx) => (
              <div key={tx.id} className="flex items-center gap-3 py-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0
                  ${tx.type === 'income'
                    ? 'bg-green-50 dark:bg-green-900/20'
                    : 'bg-red-50 dark:bg-red-900/20'
                  }`}>
                  {tx.type === 'income'
                    ? <ArrowUpRight size={16} className="text-green-600 dark:text-green-400" />
                    : <ArrowDownLeft size={16} className="text-red-500 dark:text-red-400" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{tx.description}</p>
                  <p className="text-xs text-slate-400">{tx.category} · {formatDate(tx.date)}</p>
                </div>
                <span className={`text-sm font-semibold font-mono flex-shrink-0
                  ${tx.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                  {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
