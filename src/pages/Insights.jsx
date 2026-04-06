import { useMemo } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, Award, DollarSign, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import useStore from '../context/useStore';
import { monthlyChartData, CATEGORY_COLORS } from '../data/mockData';
import { formatCurrency } from '../utils/helpers';

function InsightCard({ icon: Icon, iconBg, iconColor, title, value, sub, badge, badgeColor }) {
  return (
    <div className="card p-5 animate-slide-up">
      <div className="flex items-start gap-3">
        <div className={`${iconBg} p-2.5 rounded-xl flex-shrink-0`}>
          <Icon size={18} className={iconColor} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">{title}</p>
          <p className="text-xl font-bold text-slate-800 dark:text-slate-100 truncate">{value}</p>
          {sub && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{sub}</p>}
          {badge && (
            <span className={`inline-block mt-2 text-xs font-medium px-2 py-0.5 rounded-full ${badgeColor}`}>{badge}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Insights() {
  const { getCategoryBreakdown, transactions } = useStore();
  const breakdown = getCategoryBreakdown();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const incomes  = transactions.filter(t => t.type === 'income');
    const totalExp = expenses.reduce((s,t) => s+t.amount, 0);
    const totalInc = incomes.reduce((s,t) => s+t.amount, 0);

    // highest category
    const topCat = breakdown[0] || { name: 'N/A', value: 0 };
    const topPct = totalExp > 0 ? ((topCat.value / totalExp) * 100).toFixed(1) : 0;

    // month comparison (last 2 months in chartData)
    const months = monthlyChartData;
    const prev = months[months.length - 2];
    const curr = months[months.length - 1];
    const expDiff = curr.expenses - prev.expenses;
    const expPct  = prev.expenses > 0 ? ((expDiff / prev.expenses) * 100).toFixed(1) : 0;

    // savings rate
    const savingsRate = totalInc > 0 ? (((totalInc - totalExp) / totalInc) * 100).toFixed(1) : 0;

    // largest single transaction
    const largest = [...expenses].sort((a,b) => b.amount - a.amount)[0];

    return { topCat, topPct, prev, curr, expDiff, expPct, savingsRate, totalExp, totalInc, largest };
  }, [breakdown, transactions]);

  const { topCat, topPct, prev, curr, expDiff, expPct, savingsRate, totalExp, totalInc, largest } = insights;

  const top5 = breakdown.slice(0, 6);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Insights</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Smart analysis of your financial data.</p>
      </div>

      {/* Insight cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard
          icon={AlertTriangle}
          iconBg="bg-orange-50 dark:bg-orange-900/20"
          iconColor="text-orange-500"
          title="Highest Spending Category"
          value={topCat.name}
          sub={`${formatCurrency(topCat.value)} spent`}
          badge={`${topPct}% of total expenses`}
          badgeColor="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400"
        />
        <InsightCard
          icon={expDiff > 0 ? TrendingUp : TrendingDown}
          iconBg={expDiff > 0 ? 'bg-red-50 dark:bg-red-900/20' : 'bg-green-50 dark:bg-green-900/20'}
          iconColor={expDiff > 0 ? 'text-red-500' : 'text-green-500'}
          title="Month-to-Month Expenses"
          value={`${expDiff > 0 ? '+' : ''}${formatCurrency(expDiff)}`}
          sub={`vs ${prev?.month} → ${curr?.month}`}
          badge={`${expPct > 0 ? '+' : ''}${expPct}% change`}
          badgeColor={expDiff > 0 ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'}
        />
        <InsightCard
          icon={Target}
          iconBg="bg-blue-50 dark:bg-blue-900/20"
          iconColor="text-blue-500"
          title="Savings Rate"
          value={`${savingsRate}%`}
          sub="of total income saved"
          badge={savingsRate >= 20 ? '🎉 Great job!' : savingsRate >= 10 ? 'Keep it up' : 'Needs attention'}
          badgeColor={savingsRate >= 20 ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : savingsRate >= 10 ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'}
        />
        <InsightCard
          icon={DollarSign}
          iconBg="bg-purple-50 dark:bg-purple-900/20"
          iconColor="text-purple-500"
          title="Largest Single Expense"
          value={largest ? formatCurrency(largest.amount) : 'N/A'}
          sub={largest?.description}
          badge={largest?.category}
          badgeColor="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400"
        />
      </div>

      {/* Spending by Category bar chart */}
      <div className="card p-5">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Spending by Category</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={top5} layout="vertical" margin={{ top:0, right:16, left:8, bottom:0 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" strokeOpacity={0.6} />
            <XAxis type="number" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(1)}k`} />
            <YAxis type="category" dataKey="name" tick={{ fontSize:12, fill:'#64748b' }} axisLine={false} tickLine={false} width={110} />
            <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ borderRadius:12, border:'1px solid #e2e8f0', fontSize:12 }} />
            <Bar dataKey="value" name="Amount" radius={[0,6,6,0]} maxBarSize={28}>
              {top5.map((entry) => (
                <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#6366f1'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly income vs expenses comparison */}
      <div className="card p-5">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Month-to-Month Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                {['Month','Income','Expenses','Balance','Savings Rate'].map(h => (
                  <th key={h} className="text-left py-2 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
              {monthlyChartData.map((row, i) => {
                const sr = ((row.income - row.expenses) / row.income * 100).toFixed(1);
                const prev = monthlyChartData[i-1];
                const expChange = prev ? row.expenses - prev.expenses : 0;
                return (
                  <tr key={row.month} className="hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-colors">
                    <td className="py-3 px-3 font-medium text-slate-700 dark:text-slate-200">{row.month}</td>
                    <td className="py-3 px-3 text-green-600 dark:text-green-400 font-mono">{formatCurrency(row.income)}</td>
                    <td className="py-3 px-3 font-mono">
                      <span className="text-red-500 dark:text-red-400">{formatCurrency(row.expenses)}</span>
                      {prev && (
                        <span className={`ml-2 text-xs ${expChange > 0 ? 'text-red-400' : 'text-green-500'}`}>
                          {expChange > 0 ? '↑' : '↓'}{formatCurrency(Math.abs(expChange))}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-primary-600 dark:text-primary-400 font-mono font-semibold">{formatCurrency(row.balance)}</td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full bg-primary-500 rounded-full" style={{ width:`${Math.min(sr,100)}%` }} />
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{sr}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
