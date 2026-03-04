import { useState } from 'react';
import { ClipboardPaste, Upload, TableProperties } from 'lucide-react';
import PasteInput from './PasteInput';
import CSVUpload from './CSVUpload';
import ManualEntry from './ManualEntry';

const TABS = [
  { id: 'paste', label: 'Paste Data', icon: ClipboardPaste },
  { id: 'upload', label: 'Upload CSV', icon: Upload },
  { id: 'manual', label: 'Manual Entry', icon: TableProperties },
];

export default function InputPanel({
  dimensions, audiences, onLoad, addAudience, removeAudience,
  updateAudienceScore, updateAudienceLabel, setActiveTab,
}) {
  const [subTab, setSubTab] = useState('paste');

  const goToDashboard = () => setActiveTab('dashboard');

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
      {/* Sub-tabs */}
      <div className="flex border-b border-slate-200">
        {TABS.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-medium border-b-2 transition-colors ${
                subTab === tab.id
                  ? 'border-indigo-600 text-indigo-700'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-200'
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="p-6">
        {subTab === 'paste' && (
          <PasteInput dimensions={dimensions} onLoad={ids => { onLoad(ids); }} />
        )}
        {subTab === 'upload' && (
          <CSVUpload dimensions={dimensions} onLoad={ids => { onLoad(ids); }} />
        )}
        {subTab === 'manual' && (
          <ManualEntry
            dimensions={dimensions}
            audiences={audiences}
            addAudience={addAudience}
            removeAudience={removeAudience}
            updateAudienceScore={updateAudienceScore}
            updateAudienceLabel={updateAudienceLabel}
            onGo={goToDashboard}
          />
        )}
      </div>
    </div>
  );
}
