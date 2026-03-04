export default function DataPreview({ result, dimensions }) {
  const { audiences, dimLabels } = result;

  // Find dimension objects for the detected labels
  const cols = dimLabels?.length
    ? dimLabels.map(label => {
        const found = dimensions.find(d => d.label.toLowerCase() === label.toLowerCase() || d.id === label.toLowerCase());
        return found || { id: label.toLowerCase().replace(/\s+/g, '-'), label };
      })
    : dimensions;

  return (
    <div className="rounded-lg border border-slate-200 overflow-hidden">
      <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600">
          Preview — {audiences.length} audience{audiences.length !== 1 ? 's' : ''} detected
        </span>
        <span className="text-xs text-emerald-600 font-medium">✓ Data looks good</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white border-b border-slate-100">
              <th className="text-left px-4 py-2 font-medium text-slate-600 text-xs">Audience</th>
              {cols.map(d => (
                <th key={d.id} className="px-3 py-2 font-medium text-slate-600 text-xs text-center">
                  {d.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {audiences.map((aud, i) => (
              <tr key={aud.id} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                <td className="px-4 py-2 font-medium text-slate-800 text-xs whitespace-nowrap">{aud.label}</td>
                {cols.map(d => {
                  const score = aud.scores[d.id];
                  return (
                    <td key={d.id} className="px-3 py-2 text-center">
                      {score !== null && score !== undefined ? (
                        <span className="font-mono text-xs text-slate-700">{score.toFixed(1)}</span>
                      ) : (
                        <span className="text-slate-300 text-xs">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
