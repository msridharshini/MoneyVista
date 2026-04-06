// src/components/charts/SpendingPieChart.jsx
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CATEGORY_COLORS } from '../../data/mockData';
import { formatCurrency } from '../../utils/helpers';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 shadow-lg text-xs">
      <p className="font-semibold text-slate-700 dark:text-slate-200">{d.name}</p>
      <p className="text-slate-500 dark:text-slate-400">{formatCurrency(d.value)}</p>
      <p className="text-slate-400 dark:text-slate-500">{d.payload.percent?.toFixed(1)}%</p>
    </div>
  );
};

export default function SpendingPieChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="card p-5 flex items-center justify-center h-64 text-slate-400 text-sm">
        No expense data available
      </div>
    );
  }

  const total = data.reduce((s, d) => s + d.value, 0);
  const dataWithPercent = data.map(d => ({ ...d, percent: (d.value / total) * 100 }));

  return (
    <div className="card p-5">
      <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Spending Breakdown</h3>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={dataWithPercent}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {dataWithPercent.map((entry) => (
              <Cell
                key={entry.name}
                fill={CATEGORY_COLORS[entry.name] || '#94a3b8'}
                stroke="none"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
