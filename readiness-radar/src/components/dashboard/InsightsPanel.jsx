import { useState } from 'react';
import { generateInsights } from '../../utils/insightsEngine';
import { fetchClaudeInsights } from '../../utils/claudeInsights';
import { fetchOpenAIInsights } from '../../utils/openaiInsights';
import RiskTag from '../shared/RiskTag';
import ScoreBadge from '../shared/ScoreBadge';
import { Sparkles, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';

export default function InsightsPanel({ audiences, dimensions, thresholds, claudeApiKey, openaiApiKey }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-900 text-sm">Audience Insights</h3>
          <p className="text-xs text-slate-400 mt-0.5">Risk flags and targeted change interventions per audience group</p>
        </div>
      </div>
      {audiences.map(aud => (
        <AudienceInsightCard
          key={aud.id}
          audience={aud}
          dimensions={dimensions}
          thresholds={thresholds}
          claudeApiKey={claudeApiKey}
          openaiApiKey={openaiApiKey}
        />
      ))}
    </div>
  );
}

function AudienceInsightCard({ audience, dimensions, thresholds, claudeApiKey, openaiApiKey }) {
  const insights = generateInsights(audience, dimensions, thresholds);
  const [expanded, setExpanded] = useState(true);
  const [aiText, setAiText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  // OpenAI takes priority if both keys are set
  const hasAI = openaiApiKey || claudeApiKey;
  const aiProvider = openaiApiKey ? 'ChatGPT' : 'Claude';
  const aiColor = openaiApiKey ? 'text-emerald-600' : 'text-violet-600';
  const aiButtonBg = openaiApiKey
    ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
    : 'bg-violet-50 hover:bg-violet-100 text-violet-600 hover:text-violet-700';
  const aiCardBg = openaiApiKey
    ? 'bg-emerald-50 border-emerald-100'
    : 'bg-violet-50 border-violet-100';
  const aiSpinnerColor = openaiApiKey
    ? 'border-emerald-300 border-t-emerald-600'
    : 'border-violet-300 border-t-violet-600';

  const handleAI = async () => {
    setAiLoading(true);
    setAiError('');
    try {
      const text = openaiApiKey
        ? await fetchOpenAIInsights(audience, dimensions, thresholds, openaiApiKey)
        : await fetchClaudeInsights(audience, dimensions, thresholds, claudeApiKey);
      setAiText(text);
    } catch (e) {
      setAiError(e.message);
    } finally {
      setAiLoading(false);
    }
  };

  const borderColor =
    insights.overallTier === 'critical'
      ? 'border-l-red-500'
      : insights.overallTier === 'warning'
      ? 'border-l-amber-400'
      : 'border-l-emerald-400';

  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm border-l-4 ${borderColor} overflow-hidden`}>
      {/* Card header */}
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors"
        onClick={() => setExpanded(e => !e)}
      >
        <div className="flex items-center gap-3">
          <div>
            <span className="font-semibold text-slate-900 text-sm">{audience.label}</span>
            <div className="flex items-center gap-2 mt-1">
              <RiskTag tier={insights.overallTier} />
              <span className="text-xs text-slate-400">
                Avg readiness:{' '}
                <ScoreBadge score={insights.overallScore} thresholds={thresholds} size="sm" />
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {insights.risks.length > 0 && (
            <span className="text-xs text-slate-400">{insights.risks.length} risk{insights.risks.length !== 1 ? 's' : ''}</span>
          )}
          {expanded ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-slate-100">
          {/* Score row */}
          <div className="grid grid-cols-3 gap-3 py-4 sm:grid-cols-6">
            {dimensions.map(d => (
              <div key={d.id} className="text-center">
                <div className="text-xs text-slate-400 mb-1 truncate" title={d.label}>{d.label}</div>
                <ScoreBadge score={audience.scores[d.id]} thresholds={thresholds} size="md" />
              </div>
            ))}
          </div>

          {/* Risks */}
          {insights.risks.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Risk Areas</p>
              <div className="flex flex-wrap gap-2">
                {insights.risks.map(r => (
                  <span
                    key={r.dimId}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                      r.tier === 'critical'
                        ? 'bg-red-50 text-red-700 ring-1 ring-red-200'
                        : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
                    }`}
                  >
                    {r.dimLabel}
                    <span className="font-mono font-bold">{r.score.toFixed(1)}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          {insights.recommendations.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Recommended Interventions</p>
              <ul className="space-y-2">
                {insights.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      rec.tier === 'critical' ? 'bg-red-500' : 'bg-amber-400'
                    }`} />
                    <span>
                      <span className="text-xs font-medium text-slate-400 mr-1.5">[{rec.dimLabel}]</span>
                      {rec.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {insights.risks.length === 0 && (
            <p className="text-sm text-emerald-600 font-medium py-2">
              ✓ All dimensions are on track for this audience.
            </p>
          )}

          {/* AI enhancement */}
          {hasAI && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              {!aiText && !aiLoading && (
                <button
                  onClick={handleAI}
                  className={`flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${aiButtonBg}`}
                >
                  <Sparkles size={12} />
                  Generate AI narrative via {aiProvider}
                </button>
              )}
              {aiLoading && (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <div className={`w-3 h-3 rounded-full border-2 animate-spin ${aiSpinnerColor}`} />
                  Generating AI insights via {aiProvider}…
                </div>
              )}
              {aiError && (
                <div className="flex items-start gap-2 text-xs text-red-600 bg-red-50 rounded-lg px-3 py-2">
                  <AlertCircle size={12} className="mt-0.5 flex-shrink-0" />
                  {aiError}
                </div>
              )}
              {aiText && (
                <div className={`rounded-lg px-4 py-3 text-sm text-slate-700 leading-relaxed border ${aiCardBg}`}>
                  <div className={`flex items-center gap-1.5 mb-2 text-xs font-semibold ${aiColor}`}>
                    <Sparkles size={11} /> AI Narrative · {aiProvider}
                  </div>
                  <p className="whitespace-pre-wrap">{aiText}</p>
                  <button
                    onClick={handleAI}
                    className={`mt-2 text-xs underline underline-offset-2 opacity-60 hover:opacity-100 ${aiColor}`}
                  >
                    Regenerate
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
