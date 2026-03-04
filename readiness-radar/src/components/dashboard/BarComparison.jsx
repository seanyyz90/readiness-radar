import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { AUDIENCE_COLORS } from '../../constants/defaults';

export default function BarComparison({ audiences, dimensions, thresholds }) {
  // Data: one entry per dimension, each with a key per audience
  const data = dimensions.map(d => {
    const entry = { dimension: d.label };
    audiences.forEach(a => {
      entry[a.label] = a.scores[d.id] ?? null;
    });
    return entry;
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-slate-900 text-sm">Audience Comparison</h3>
        <p className="text-xs text-slate-400 mt-0.5">Side-by-side scores per dimension across all audiences</p>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="dimension"
            tick={{ fontSize: 11, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 5]}
            ticks={[1, 2, 3, 4, 5]}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
            formatter={v => [v !== null ? v.toFixed(1) : '—', '']}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, paddingTop: 12 }}
            iconType="circle"
            iconSize={8}
          />
          <ReferenceLine
            y={thresholds.warning}
            stroke="#D97706"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: `Warning (${thresholds.warning.toFixed(1)})`, position: 'insideTopRight', fontSize: 10, fill: '#D97706' }}
          />
          <ReferenceLine
            y={thresholds.critical}
            stroke="#DC2626"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: `Critical (${thresholds.critical.toFixed(1)})`, position: 'insideTopRight', fontSize: 10, fill: '#DC2626' }}
          />
          {audiences.map((aud, i) => (
            <Bar
              key={aud.id}
              dataKey={aud.label}
              fill={AUDIENCE_COLORS[i % AUDIENCE_COLORS.length]}
              radius={[3, 3, 0, 0]}
              maxBarSize={40}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
