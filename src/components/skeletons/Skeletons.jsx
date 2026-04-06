// src/components/skeletons/Skeletons.jsx

export function CardSkeleton() {
  return (
    <div className="card p-5 space-y-3">
      <div className="skeleton h-3 w-24 rounded" />
      <div className="skeleton h-8 w-36 rounded" />
      <div className="skeleton h-3 w-20 rounded" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="card p-5 space-y-4">
      <div className="skeleton h-4 w-40 rounded" />
      <div className="skeleton h-48 w-full rounded-xl" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="card divide-y divide-slate-100 dark:divide-slate-700">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-5 py-4">
          <div className="skeleton h-8 w-8 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-3 w-40 rounded" />
            <div className="skeleton h-3 w-24 rounded" />
          </div>
          <div className="skeleton h-4 w-16 rounded" />
        </div>
      ))}
    </div>
  );
}
