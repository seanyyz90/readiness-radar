export default function ScoreBadge({ score, thresholds, size = 'md' }) {
  if (score === null || score === undefined) {
    return <span className="text-slate-400 text-sm">—</span>;
  }

  const tier =
    score < thresholds.critical
      ? 'critical'
      : score <= thresholds.warning
      ? 'warning'
      : 'safe';

  const colors = {
    critical: 'bg-red-100 text-red-700 ring-1 ring-red-200',
    warning: 'bg-amber-100 text-amber-700 ring-1 ring-amber-200',
    safe: 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200',
  };

  const sizes = {
    sm: 'text-xs px-1.5 py-0.5 rounded',
    md: 'text-sm px-2 py-0.5 rounded-md font-medium',
    lg: 'text-base px-3 py-1 rounded-lg font-semibold',
  };

  return (
    <span className={`inline-flex items-center font-mono ${colors[tier]} ${sizes[size]}`}>
      {score.toFixed(1)}
    </span>
  );
}
