import { useState } from 'react';
import { Eye, EyeOff, Sparkles } from 'lucide-react';

export default function ApiKeyConfig({ apiKey, setApiKey, openaiApiKey, setOpenaiApiKey }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <div className="flex items-start gap-3 mb-5">
        <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Sparkles size={15} className="text-violet-600" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            AI-Enhanced Insights <span className="text-xs font-normal text-slate-400 ml-1">(optional)</span>
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Provide an API key to generate narrative AI insights per audience group, on top of the rule-based recommendations.
            Keys are stored in session memory only and never sent anywhere except the respective AI provider.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <KeyField
          label="OpenAI (ChatGPT)"
          placeholder="sk-..."
          badge="GPT-4o mini"
          badgeColor="bg-emerald-50 text-emerald-700 ring-emerald-200"
          value={openaiApiKey}
          onChange={setOpenaiApiKey}
          hint="Get your key at platform.openai.com → API keys"
        />
        <KeyField
          label="Anthropic (Claude)"
          placeholder="sk-ant-..."
          badge="Claude Haiku"
          badgeColor="bg-violet-50 text-violet-700 ring-violet-200"
          value={apiKey}
          onChange={setApiKey}
          hint="Get your key at console.anthropic.com → API keys"
        />
      </div>

      {(openaiApiKey || apiKey) && (
        <p className="text-xs text-slate-500 mt-4 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
          {openaiApiKey && apiKey
            ? '✓ Both keys set — OpenAI will be used for AI narrative (takes priority).'
            : openaiApiKey
            ? '✓ OpenAI key set — AI insights will use ChatGPT on the Dashboard.'
            : '✓ Claude key set — AI insights will use Anthropic Claude on the Dashboard.'}
        </p>
      )}
    </div>
  );
}

function KeyField({ label, placeholder, badge, badgeColor, value, onChange, hint }) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div className="flex items-center gap-2 mb-1.5">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        <span className={`text-xs font-medium px-1.5 py-0.5 rounded ring-1 ${badgeColor}`}>{badge}</span>
      </div>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent font-mono transition"
          autoComplete="off"
        />
        <button
          type="button"
          onClick={() => setShow(s => !s)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          {show ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
      <p className="text-xs text-slate-400 mt-1">{hint}</p>
    </div>
  );
}
