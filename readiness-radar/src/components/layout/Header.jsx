import { Activity } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, hasData }) {
  const tabs = [
    { id: 'setup', label: 'Setup' },
    { id: 'import', label: 'Import Data' },
    { id: 'dashboard', label: 'Dashboard', disabled: !hasData },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Activity size={16} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-slate-900 text-lg tracking-tight">Readiness Radar</span>
              <span className="ml-2 text-xs text-slate-400 font-medium hidden sm:inline">Change Management Analytics</span>
            </div>
          </div>

          <nav className="flex items-center gap-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => !tab.disabled && setActiveTab(tab.id)}
                disabled={tab.disabled}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150
                  ${tab.disabled
                    ? 'text-slate-300 cursor-not-allowed'
                    : activeTab === tab.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }
                `}
              >
                {tab.label}
                {tab.id === 'dashboard' && !hasData && (
                  <span className="ml-1.5 text-xs text-slate-300">(import data first)</span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
