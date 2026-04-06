// src/components/ui/SummaryCards.jsx
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

const cards = [
  {
    key: 'balance',
    label: 'Total Balance',
    icon: Wallet,
    color: 'text-primary-600 dark:text-primary-400',
    bg: 'bg-primary-50 dark:bg-primary-900/20',
    border: 'border-primary-100 dark:border-primary-800/30',
  },
  {
    key: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    color: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-50 dark:bg-green-900/20',
    border: 'border-green-100 dark:border-green-800/30',
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: TrendingDown,
    color: 'text-red-500 dark:text-red-400',
    bg: 'bg-red-50 dark:bg-red-900/20',
    border: 'border-red-100 dark:border-red-800/30',
  },
];

export default function SummaryCards({ summary }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map(({ key, label, icon: Icon, color, bg, border }, i) => (
        <div
          key={key}
          className={`card p-5 border ${border} animate-slide-up`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
                {label}
              </p>
              <p className={`text-2xl font-bold font-mono ${color}`}>
                {formatCurrency(summary[key])}
              </p>
            </div>
            <div className={`${bg} p-2.5 rounded-xl`}>
              <Icon size={20} className={color} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
