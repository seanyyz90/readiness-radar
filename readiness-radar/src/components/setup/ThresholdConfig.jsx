export default function ThresholdConfig({ thresholds, setThresholds }) {
  const update = (key, value) => {
    const num = parseFloat(value);
    if (isNaN(num)) return;
    setThresholds(prev => ({ ...prev, [key]: num }));
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <h2 className="text-base font-semibold text-slate-900 mb-1">Risk Thresholds</h2>
      <p className="text-sm text-slate-500 mb-6">Scores at or below these values trigger risk flags in the dashboard.</p>

      <div className="grid grid-cols-2 gap-6">
        <ThresholdSlider
          label="Warning threshold"
          description="Amber flag — needs attention"
          color="amber"
          value={thresholds.warning}
          min={2.0}
          max={4.5}
          onChange={v => update('warning', v)}
        />
        <ThresholdSlider
          label="Critical threshold"
          description="Red flag — immediate action"
          color="red"
          value={thresholds.critical}
          min={1.0}
          max={thresholds.warning - 0.1}
          onChange={v => update('critical', v)}
        />
      </div>

      <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-100">
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            <span className="text-slate-600">On Track: &gt; {thresholds.warning.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
            <span className="text-slate-600">Warning: {thresholds.critical.toFixed(1)}–{thresholds.warning.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
            <span className="text-slate-600">Critical: &lt; {thresholds.critical.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThresholdSlider({ label, description, color, value, min, max, onChange }) {
  const colorMap = {
    amber: 'text-amber-600',
    red: 'text-red-600',
  };
  const ringMap = {
    amber: 'accent-amber-500',
    red: 'accent-red-500',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-sm font-medium text-slate-700">{label}</p>
          <p className="text-xs text-slate-400">{description}</p>
        </div>
        <span className={`text-lg font-bold font-mono ${colorMap[color]}`}>{value.toFixed(1)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={0.1}
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-200 ${ringMap[color]}`}
      />
      <div className="flex justify-between text-xs text-slate-400 mt-1">
        <span>{min.toFixed(1)}</span>
        <span>{max.toFixed(1)}</span>
      </div>
    </div>
  );
}
