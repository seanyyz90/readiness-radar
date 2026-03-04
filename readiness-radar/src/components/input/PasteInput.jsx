import { useState } from 'react';
import { parseText } from '../../utils/dataParser';
import OrientationToggle from './OrientationToggle';
import DataPreview from './DataPreview';

const EXAMPLE_ROWS = `Audience\tAwareness\tDesire\tKnowledge\tAbility\tReinforcement\tConfidence
Senior Leaders\t4.2\t3.8\t4.1\t3.6\t2.9\t4.0
Managers\t3.7\t3.2\t3.5\t3.1\t2.8\t3.3
Front-line Staff\t2.8\t2.5\t2.9\t2.7\t2.4\t2.6`;

export default function PasteInput({ dimensions, onLoad }) {
  const [raw, setRaw] = useState('');
  const [orientation, setOrientation] = useState('audiences-as-rows');
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');

  const handleParse = () => {
    setError('');
    setPreview(null);
    try {
      const result = parseText(raw, orientation, dimensions);
      if (result.audiences.length === 0) throw new Error('No audience rows found.');
      setPreview(result);
    } catch (e) {
      setError(e.message);
    }
  };

  const handleConfirm = () => {
    if (preview) onLoad(preview.audiences);
  };

  const loadExample = () => {
    setRaw(EXAMPLE_ROWS);
    setOrientation('audiences-as-rows');
    setError('');
    setPreview(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <OrientationToggle value={orientation} onChange={setOrientation} />
        <button
          onClick={loadExample}
          className="text-xs text-indigo-600 hover:text-indigo-700 font-medium underline underline-offset-2"
        >
          Load example data
        </button>
      </div>

      <div>
        <label className="text-xs font-medium text-slate-500 mb-1.5 block">
          Paste your data (tab-separated from Excel, or comma-separated CSV)
        </label>
        <textarea
          value={raw}
          onChange={e => { setRaw(e.target.value); setPreview(null); setError(''); }}
          placeholder={`Audience\tAwareness\tDesire\t...\nSenior Leaders\t4.2\t3.8\t...`}
          rows={8}
          className="w-full text-sm font-mono border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-y transition"
          spellCheck={false}
        />
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleParse}
          disabled={!raw.trim()}
          className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Parse & Preview
        </button>
        {preview && (
          <button
            onClick={handleConfirm}
            className="px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Confirm & Go to Dashboard →
          </button>
        )}
      </div>

      {preview && <DataPreview result={preview} dimensions={dimensions} />}
    </div>
  );
}
