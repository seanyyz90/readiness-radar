import AudienceRadar from './AudienceRadar';
import HeatMap from './HeatMap';
import BarComparison from './BarComparison';
import InsightsPanel from './InsightsPanel';
import ExportButton from '../shared/ExportButton';

export default function Dashboard({ audiences, dimensions, thresholds, claudeApiKey, openaiApiKey }) {
  if (audiences.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
          <span className="text-2xl">📊</span>
        </div>
        <h3 className="text-slate-700 font-semibold">No data loaded</h3>
        <p className="text-slate-400 text-sm mt-1">Go to Import Data tab to paste or upload your survey results.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Dashboard toolbar */}
      <div className="flex items-center justify-between mb-6 no-print">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Dashboard</h2>
          <p className="text-sm text-slate-400 mt-0.5">
            {audiences.length} audience group{audiences.length !== 1 ? 's' : ''} · {dimensions.length} dimensions
          </p>
        </div>
        <ExportButton />
      </div>

      {/* Exportable region */}
      <div id="dashboard-export" className="space-y-6">

        {/* Header for PDF */}
        <div className="hidden print:block mb-4">
          <h1 className="text-2xl font-bold text-slate-900">Readiness Radar Report</h1>
          <p className="text-slate-500 text-sm mt-1">Generated {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>

        {/* Radar charts grid */}
        <section>
          <SectionLabel>Radar Profiles</SectionLabel>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map(aud => (
              <AudienceRadar
                key={aud.id}
                audience={aud}
                dimensions={dimensions}
                thresholds={thresholds}
              />
            ))}
          </div>
        </section>

        {/* Heat map */}
        <section>
          <SectionLabel>Heat Map</SectionLabel>
          <HeatMap audiences={audiences} dimensions={dimensions} thresholds={thresholds} />
        </section>

        {/* Bar comparison */}
        <section>
          <SectionLabel>Audience Comparison</SectionLabel>
          <BarComparison audiences={audiences} dimensions={dimensions} thresholds={thresholds} />
        </section>

        {/* Insights */}
        <section>
          <SectionLabel>Insights & Recommendations</SectionLabel>
          <InsightsPanel
            audiences={audiences}
            dimensions={dimensions}
            thresholds={thresholds}
            claudeApiKey={claudeApiKey}
            openaiApiKey={openaiApiKey}
          />
        </section>
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{children}</span>
      <div className="flex-1 h-px bg-slate-100" />
    </div>
  );
}
