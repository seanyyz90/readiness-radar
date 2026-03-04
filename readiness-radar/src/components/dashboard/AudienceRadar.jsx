import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip,
} from 'recharts';
import { PALETTE } from '../../constants/defaults';

export default function AudienceRadar({ audience, dimensions, thresholds }) {
  const data = dimensions.map(d => ({
    dimension: d.label,
    score: audience.scores[d.id] ?? 0,
    fullMark: 5,
  }));

  const scores = dimensions.map(d => audience.scores[d.id]).filter(Boolean);
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  const hasCritical = scores.some(s => s < thresholds.critical);
  const hasWarning = scores.some(s => s <= thresholds.warning);

  const fill = hasCritical
    ? PALETTE.critical
    : hasWarning
    ? PALETTE.warning
    : PALETTE.safe;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-slate-900 text-sm">{audience.label}</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Avg score:{' '}
            <span className="font-mono font-semibold" style={{ color: fill }}>{avg.toFixed(2)}</span>
            {' '}/ 5.0
          </p>
        </div>
        <StatusDot tier={hasCritical ? 'critical' : hasWarning ? 'warning' : 'safe'} />
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fontSize: 10, fill: '#64748b', fontWeight: 500 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 5]}
            tick={{ fontSize: 9, fill: '#94a3b8' }}
            tickCount={6}
          />
          <Radar
            name={audience.label}
            dataKey="score"
            stroke={fill}
            fill={fill}
            fillOpacity={0.15}
            strokeWidth={2}
            dot={{ r: 3, fill }}
          />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
            formatter={v => [v.toFixed(1), 'Score']}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

function StatusDot({ tier }) {
  const map = {
    critical: 'bg-red-500',
    warning: 'bg-amber-500',
    safe: 'bg-emerald-500',
  };
  return (
    <span className={`w-2.5 h-2.5 rounded-full mt-1 ${map[tier]} flex-shrink-0`} />
  );
}
