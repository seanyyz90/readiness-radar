/**
 * Optional AI-enhanced insights via Anthropic Claude API.
 * Called only when the user supplies an API key.
 */

export async function fetchClaudeInsights(audience, dimensions, thresholds, apiKey) {
  if (!apiKey) throw new Error('No API key provided.');

  const scoreLines = dimensions.map(d => {
    const score = audience.scores[d.id];
    const tier =
      score < thresholds.critical
        ? '⚠ CRITICAL'
        : score <= thresholds.warning
        ? '⚠ WARNING'
        : '✓ OK';
    return `  - ${d.label}: ${score?.toFixed(1) ?? 'N/A'} / 5.0 (${tier})`;
  });

  const prompt = `You are an expert Change Management consultant analysing pulse survey results.

Audience group: ${audience.label}
Risk thresholds: Warning ≤ ${thresholds.warning}, Critical < ${thresholds.critical}

Readiness scores (1–5 scale):
${scoreLines.join('\n')}

Provide a concise analysis (3–4 sentences) covering:
1. Overall readiness assessment for this audience
2. The most important risk(s) to address first
3. One or two high-priority recommended actions

Write in a professional, consulting tone suitable for sharing with senior stakeholders. Be specific and actionable.`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 400,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${response.status}`);
  }

  const data = await response.json();
  return data.content?.[0]?.text || '';
}
