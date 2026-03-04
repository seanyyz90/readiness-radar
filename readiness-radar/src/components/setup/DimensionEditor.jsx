import { Pencil, Trash2, Plus, GripVertical } from 'lucide-react';

export default function DimensionEditor({ dimensions, updateDimension, addDimension, removeDimension }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Survey Dimensions</h2>
          <p className="text-sm text-slate-500 mt-0.5">Define the readiness dimensions consultants will score. Defaults to ADKAR + Confidence.</p>
        </div>
        <button
          onClick={addDimension}
          className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors"
        >
          <Plus size={14} />
          Add dimension
        </button>
      </div>

      <div className="space-y-3">
        {dimensions.map((dim, i) => (
          <div key={dim.id} className="flex gap-3 items-start group">
            <div className="flex items-center pt-2 text-slate-300">
              <GripVertical size={16} />
            </div>
            <div className="flex-1 grid grid-cols-5 gap-3">
              <div className="col-span-2">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Name</label>
                <input
                  type="text"
                  value={dim.label}
                  onChange={e => updateDimension(dim.id, { label: e.target.value })}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
                  placeholder="Dimension name"
                />
              </div>
              <div className="col-span-3">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Description</label>
                <input
                  type="text"
                  value={dim.description}
                  onChange={e => updateDimension(dim.id, { description: e.target.value })}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
                  placeholder="Brief description (shown in tooltips)"
                />
              </div>
            </div>
            <button
              onClick={() => removeDimension(dim.id)}
              disabled={dimensions.length <= 2}
              className="mt-6 p-1.5 text-slate-300 hover:text-red-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              title="Remove dimension"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-400 mt-4">Minimum 2 dimensions required. Changes apply immediately to all views.</p>
    </div>
  );
}
