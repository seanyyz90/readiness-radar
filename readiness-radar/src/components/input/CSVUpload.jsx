import { useState, useRef } from 'react';
import { Upload } from 'lucide-react';
import { parseCSVFile } from '../../utils/dataParser';
import OrientationToggle from './OrientationToggle';
import DataPreview from './DataPreview';

export default function CSVUpload({ dimensions, onLoad }) {
  const [orientation, setOrientation] = useState('audiences-as-rows');
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  const handleFile = async file => {
    if (!file) return;
    setError('');
    setPreview(null);
    try {
      const result = await parseCSVFile(file, orientation, dimensions);
      if (result.audiences.length === 0) throw new Error('No audiences found in file.');
      setPreview(result);
    } catch (e) {
      setError(e.message);
    }
  };

  const onDrop = e => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleConfirm = () => {
    if (preview) onLoad(preview.audiences);
  };

  return (
    <div className="space-y-4">
      <OrientationToggle value={orientation} onChange={setOrientation} />

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
          dragging
            ? 'border-indigo-400 bg-indigo-50'
            : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
        }`}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
            <Upload size={20} className="text-slate-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700">Drop your CSV file here</p>
            <p className="text-xs text-slate-400 mt-1">or click to browse — .csv or .tsv files accepted</p>
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept=".csv,.tsv,.txt"
          className="hidden"
          onChange={e => handleFile(e.target.files[0])}
        />
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      {preview && (
        <>
          <DataPreview result={preview} dimensions={dimensions} />
          <button
            onClick={handleConfirm}
            className="px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Confirm & Go to Dashboard →
          </button>
        </>
      )}
    </div>
  );
}
