/**
 * Optional AI-enhanced insights via OpenAI ChatGPT API.
 * Called only when the user supplies an OpenAI API key.
 */

export async function fetchOpenAIInsights(audience, dimensions, thresholds, apiKey) {
  if (!apiKey) throw new Error('No OpenAI API key provided.');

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

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      max_tokens: 400,
      messages: [
        {
          role: 'system',
          content: 'You are an expert Change Management consultant. Be concise, specific, and professional.',
        },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = err?.error?.message || `OpenAI API error ${response.status}`;
    throw new Error(msg);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}
