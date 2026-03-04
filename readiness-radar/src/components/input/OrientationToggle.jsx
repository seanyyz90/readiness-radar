export default function OrientationToggle({ value, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-medium text-slate-500">Data orientation:</span>
      <div className="flex rounded-lg border border-slate-200 overflow-hidden text-xs font-medium">
        <button
          onClick={() => onChange('audiences-as-rows')}
          className={`px-3 py-1.5 transition-colors ${
            value === 'audiences-as-rows'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          Rows = Audiences
        </button>
        <button
          onClick={() => onChange('dimensions-as-rows')}
          className={`px-3 py-1.5 border-l border-slate-200 transition-colors ${
            value === 'dimensions-as-rows'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          Rows = Dimensions
        </button>
      </div>
    </div>
  );
}
