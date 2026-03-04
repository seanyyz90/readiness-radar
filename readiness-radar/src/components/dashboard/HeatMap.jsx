import ScoreBadge from '../shared/ScoreBadge';

function cellColor(score, thresholds) {
  if (score === null || score === undefined) return 'bg-slate-100';
  if (score < thresholds.critical) return 'bg-red-100';
  if (score <= thresholds.warning) return 'bg-amber-100';
  if (score >= 4.0) return 'bg-emerald-100';
  return 'bg-blue-50';
}

function cellTextColor(score, thresholds) {
  if (score === null || score === undefined) return 'text-slate-300';
  if (score < thresholds.critical) return 'text-red-700';
  if (score <= thresholds.warning) return 'text-amber-700';
  if (score >= 4.0) return 'text-emerald-700';
  return 'text-blue-700';
}

export default function HeatMap({ audiences, dimensions, thresholds }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="font-semibold text-slate-900 text-sm">Readiness Heat Map</h3>
        <p className="text-xs text-slate-400 mt-0.5">All audiences × all dimensions at a glance</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500 bg-slate-50 border-b border-r border-slate-100 w-36">
                Audience
              </th>
              {dimensions.map(d => (
                <th
                  key={d.id}
                  className="px-3 py-3 text-center text-xs font-medium text-slate-600 bg-slate-50 border-b border-r border-slate-100 last:border-r-0"
                  title={d.description}
                >
                  {d.label}
                </th>
              ))}
              <th className="px-3 py-3 text-center text-xs font-medium text-slate-600 bg-slate-50 border-b border-slate-100">
                Avg
              </th>
            </tr>
          </thead>
          <tbody>
            {audiences.map((aud, i) => {
              const scores = dimensions.map(d => aud.scores[d.id]).filter(v => v !== null && v !== undefined);
              const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;

              return (
                <tr key={aud.id} className="border-b border-slate-100 last:border-0">
                  <td className="px-5 py-3 text-xs font-medium text-slate-700 border-r border-slate-100 whitespace-nowrap">
                    {aud.label}
                  </td>
                  {dimensions.map(d => {
                    const score = aud.scores[d.id];
                    return (
                      <td
                        key={d.id}
                        className={`px-3 py-3 text-center border-r border-slate-100 last:border-r-0 transition-colors ${cellColor(score, thresholds)}`}
                      >
                        <span className={`text-xs font-mono font-semibold ${cellTextColor(score, thresholds)}`}>
                          {score !== null && score !== undefined ? score.toFixed(1) : '—'}
                        </span>
                      </td>
                    );
                  })}
                  <td className={`px-3 py-3 text-center ${avg !== null ? cellColor(avg, thresholds) : ''}`}>
                    <span className={`text-xs font-mono font-bold ${avg !== null ? cellTextColor(avg, thresholds) : 'text-slate-300'}`}>
                      {avg !== null ? avg.toFixed(1) : '—'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center gap-5 flex-wrap">
        <span className="text-xs text-slate-500 font-medium">Legend:</span>
        {[
          { color: 'bg-emerald-100 text-emerald-700', label: '≥ 4.0 On Track' },
          { color: 'bg-blue-50 text-blue-700', label: '3.5–3.9 Good' },
          { color: 'bg-amber-100 text-amber-700', label: 'Warning' },
          { color: 'bg-red-100 text-red-700', label: 'Critical' },
        ].map(item => (
          <div key={item.label} className={`flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded ${item.color}`}>
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
