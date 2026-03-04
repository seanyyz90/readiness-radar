import DimensionEditor from './DimensionEditor';
import ThresholdConfig from './ThresholdConfig';
import ApiKeyConfig from './ApiKeyConfig';
import { SAMPLE_DATA } from '../../constants/defaults';
import { ArrowRight, FlaskConical } from 'lucide-react';

export default function SetupPage({
  dimensions, updateDimension, addDimension, removeDimension,
  thresholds, setThresholds,
  claudeApiKey, setClaudeApiKey,
  openaiApiKey, setOpenaiApiKey,
  setActiveTab, loadAudiences,
}) {
  const loadSample = () => {
    loadAudiences(SAMPLE_DATA);
  };

  return (
    <div className="space-y-5">
      {/* Intro banner */}
      <div className="bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-100 rounded-xl p-5 flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0">
          <span className="text-white text-lg">🎯</span>
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-base font-bold text-slate-900">Welcome to Readiness Radar</h1>
          <p className="text-sm text-slate-600 mt-1 leading-relaxed">
            Configure your survey dimensions and risk thresholds below, then head to <strong>Import Data</strong> to load your pulse survey results.
          </p>
          <div className="flex items-center gap-3 mt-3 flex-wrap">
            <button
              onClick={() => setActiveTab('import')}
              className="flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:text-indigo-800 bg-white border border-indigo-200 hover:border-indigo-300 px-3 py-1.5 rounded-lg shadow-sm transition-all"
            >
              Go to Import Data <ArrowRight size={13} />
            </button>
            <button
              onClick={loadSample}
              className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-800 bg-white border border-slate-200 hover:border-slate-300 px-3 py-1.5 rounded-lg shadow-sm transition-all"
            >
              <FlaskConical size={13} />
              Load sample data
            </button>
          </div>
        </div>
      </div>

      <DimensionEditor
        dimensions={dimensions}
        updateDimension={updateDimension}
        addDimension={addDimension}
        removeDimension={removeDimension}
      />

      <ThresholdConfig thresholds={thresholds} setThresholds={setThresholds} />

      <ApiKeyConfig
        apiKey={claudeApiKey}
        setApiKey={setClaudeApiKey}
        openaiApiKey={openaiApiKey}
        setOpenaiApiKey={setOpenaiApiKey}
      />
    </div>
  );
}
