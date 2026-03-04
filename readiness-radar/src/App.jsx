import { useAppState } from './hooks/useAppState';
import Header from './components/layout/Header';
import SetupPage from './components/setup/SetupPage';
import InputPanel from './components/input/InputPanel';
import Dashboard from './components/dashboard/Dashboard';

export default function App() {
  const state = useAppState();
  const {
    dimensions, updateDimension, addDimension, removeDimension,
    audiences, addAudience, removeAudience, updateAudienceScore, updateAudienceLabel,
    thresholds, setThresholds,
    claudeApiKey, setClaudeApiKey,
    openaiApiKey, setOpenaiApiKey,
    activeTab, setActiveTab,
    loadAudiences,
  } = state;

  const hasData = audiences.length > 0;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} hasData={hasData} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'setup' && (
          <SetupPage
            dimensions={dimensions}
            updateDimension={updateDimension}
            addDimension={addDimension}
            removeDimension={removeDimension}
            thresholds={thresholds}
            setThresholds={setThresholds}
            claudeApiKey={claudeApiKey}
            setClaudeApiKey={setClaudeApiKey}
            openaiApiKey={openaiApiKey}
            setOpenaiApiKey={setOpenaiApiKey}
            setActiveTab={setActiveTab}
            loadAudiences={loadAudiences}
          />
        )}

        {activeTab === 'import' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Import Data</h2>
              <p className="text-sm text-slate-400 mt-0.5">
                Paste from Excel, upload a CSV, or enter scores manually. Dimensions configured: {dimensions.map(d => d.label).join(', ')}.
              </p>
            </div>
            <InputPanel
              dimensions={dimensions}
              audiences={audiences}
              onLoad={loadAudiences}
              addAudience={addAudience}
              removeAudience={removeAudience}
              updateAudienceScore={updateAudienceScore}
              updateAudienceLabel={updateAudienceLabel}
              setActiveTab={setActiveTab}
            />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            audiences={audiences}
            dimensions={dimensions}
            thresholds={thresholds}
            claudeApiKey={claudeApiKey}
            openaiApiKey={openaiApiKey}
          />
        )}
      </main>
    </div>
  );
}
