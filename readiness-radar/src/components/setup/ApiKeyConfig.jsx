import { useState } from 'react';
import { Eye, EyeOff, Sparkles } from 'lucide-react';

export default function ApiKeyConfig({ apiKey, setApiKey }) {
  const [show, setShow] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Sparkles size={15} className="text-violet-600" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-slate-900">AI-Enhanced Insights <span className="text-xs font-normal text-slate-400 ml-1">(optional)</span></h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Provide a Claude API key to generate narrative AI insights per audience group in addition to the rule-based recommendations.
            Your key is stored in session memory only and never sent anywhere except Anthropic's API.
          </p>
        </div>
      </div>

      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={apiKey}
          onChange={e => setApiKey(e.target.value)}
          placeholder="sk-ant-..."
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
      {apiKey && (
        <p className="text-xs text-violet-600 mt-2 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 inline-block" />
          API key set — AI insights will be available on the Dashboard tab.
        </p>
      )}
    </div>
  );
}
