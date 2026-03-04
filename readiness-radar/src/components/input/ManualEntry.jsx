import { Plus, Trash2 } from 'lucide-react';

export default function ManualEntry({ dimensions, audiences, addAudience, removeAudience, updateAudienceScore, updateAudienceLabel, onGo }) {
  const hasData = audiences.length > 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">Enter scores directly into the grid. Scores must be between 1.0 and 5.0.</p>
        <button
          onClick={addAudience}
          className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors"
        >
          <Plus size={14} />
          Add audience
        </button>
      </div>

      {hasData ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-4 py-3 font-medium text-slate-600 text-xs w-40">Audience</th>
                {dimensions.map(d => (
                  <th key={d.id} className="px-3 py-3 font-medium text-slate-600 text-xs text-center min-w-24" title={d.description}>
                    {d.label}
                  </th>
                ))}
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {audiences.map((aud, i) => (
                <tr key={aud.id} className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={aud.label}
                      onChange={e => updateAudienceLabel(aud.id, e.target.value)}
                      className="w-full text-xs font-medium border border-slate-200 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                    />
                  </td>
                  {dimensions.map(d => (
                    <td key={d.id} className="px-2 py-2">
                      <input
                        type="number"
                        min={1}
                        max={5}
                        step={0.1}
                        value={aud.scores[d.id] ?? ''}
                        onChange={e => {
                          const v = parseFloat(e.target.value);
                          updateAudienceScore(aud.id, d.id, isNaN(v) ? null : Math.min(5, Math.max(1, v)));
                        }}
                        className="w-full text-center text-xs font-mono border border-slate-200 rounded-md px-1 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                        placeholder="—"
                      />
                    </td>
                  ))}
                  <td className="px-2 py-2">
                    <button
                      onClick={() => removeAudience(aud.id)}
                      className="p-1 text-slate-300 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="border-2 border-dashed border-slate-200 rounded-xl p-12 text-center">
          <p className="text-slate-400 text-sm">Click "Add audience" to start entering data.</p>
        </div>
      )}

      {hasData && (
        <button
          onClick={onGo}
          className="px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
        >
          Go to Dashboard →
        </button>
      )}
    </div>
  );
}
