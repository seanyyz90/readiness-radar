/**
 * Rule-based insights engine.
 * Produces risk flags and intervention recommendations per audience.
 */

const INTERVENTIONS = {
  awareness: {
    warning: [
      'Run targeted communications highlighting the "why" behind the change.',
      'Increase leadership visibility through town halls or video messages.',
      'Share FAQs and key-message toolkits with managers to cascade.',
    ],
    critical: [
      'Urgently reset the communications strategy — current messaging is not landing.',
      'Conduct listening sessions to understand barriers to awareness.',
      'Deploy a dedicated communications campaign with executive sponsorship.',
    ],
  },
  desire: {
    warning: [
      'Share clear WIIFM (What\'s In It For Me) messaging tailored to this group.',
      'Involve this audience in decisions where possible to build ownership.',
      'Share early success stories and benefits realised by similar groups.',
    ],
    critical: [
      'Co-design workshops to surface and address resistance root causes.',
      'Engage sponsors to have direct conversations with resistant stakeholders.',
      'Review the change approach — resistance at this level may signal design issues.',
    ],
  },
  knowledge: {
    warning: [
      'Deploy role-specific training modules before go-live.',
      'Provide quick-reference guides and job aids for day-one readiness.',
      'Set up peer learning sessions and knowledge-sharing communities.',
    ],
    critical: [
      'Commission a formal skill-gap assessment before proceeding.',
      'Implement an intensive, structured training intervention.',
      'Consider a phased rollout to allow more knowledge-build time.',
    ],
  },
  ability: {
    warning: [
      'Provide on-the-job coaching and structured practice opportunities.',
      'Create a super-user network to offer peer support post-go-live.',
      'Ensure job aids are accessible at the point of need.',
    ],
    critical: [
      'Pause and reassess whether go-live readiness criteria are met.',
      'Commission a structured capability-building programme.',
      'Consider reducing change scope to match current ability levels.',
    ],
  },
  reinforcement: {
    warning: [
      'Recognise and celebrate early adopters publicly.',
      'Set milestone check-ins to track and reinforce new behaviours.',
      'Ensure managers are equipped to reinforce the change day-to-day.',
    ],
    critical: [
      'Establish formal reinforcement mechanisms (KPIs, performance objectives).',
      'Identify and address root causes of reversion to old behaviours.',
      'Schedule a post-implementation review to embed lessons learned.',
    ],
  },
  confidence: {
    warning: [
      'Share success stories from comparable changes to build confidence.',
      'Increase manager visibility and support during the transition.',
      'Provide clear roadmaps so people know what to expect and when.',
    ],
    critical: [
      'Arrange senior leader engagement sessions for this audience group.',
      'Implement dedicated confidence-building workshops.',
      'Address rumours and uncertainty head-on with transparent communication.',
    ],
  },
};

const DEFAULT_WARNING = [
  'Increase engagement and communication for this area.',
  'Review current support mechanisms for this dimension.',
];
const DEFAULT_CRITICAL = [
  'Immediate intervention required — escalate to change leadership.',
  'Commission targeted assessment and action planning for this dimension.',
];

/**
 * @param {Object} audience - { id, label, scores: { dimId: number } }
 * @param {Array}  dimensions - [{ id, label }]
 * @param {Object} thresholds - { warning: number, critical: number }
 * @returns {Object} insights
 */
export function generateInsights(audience, dimensions, thresholds) {
  const { scores } = audience;
  const validScores = Object.values(scores).filter(v => v !== null && v !== undefined);
  const overallScore = validScores.length
    ? +(validScores.reduce((a, b) => a + b, 0) / validScores.length).toFixed(2)
    : null;

  const risks = [];
  const recommendations = [];

  dimensions.forEach(dim => {
    const score = scores[dim.id];
    if (score === null || score === undefined) return;

    if (score < thresholds.critical) {
      risks.push({ dimId: dim.id, dimLabel: dim.label, score, tier: 'critical' });
      const pool = INTERVENTIONS[dim.id]?.critical || DEFAULT_CRITICAL;
      recommendations.push(...pool.slice(0, 2).map(text => ({
        dimId: dim.id,
        dimLabel: dim.label,
        tier: 'critical',
        text,
      })));
    } else if (score <= thresholds.warning) {
      risks.push({ dimId: dim.id, dimLabel: dim.label, score, tier: 'warning' });
      const pool = INTERVENTIONS[dim.id]?.warning || DEFAULT_WARNING;
      recommendations.push(...pool.slice(0, 2).map(text => ({
        dimId: dim.id,
        dimLabel: dim.label,
        tier: 'warning',
        text,
      })));
    }
  });

  // Sort recommendations: critical first
  recommendations.sort((a, b) => (a.tier === 'critical' ? -1 : 1));

  const overallTier =
    risks.some(r => r.tier === 'critical')
      ? 'critical'
      : risks.some(r => r.tier === 'warning')
      ? 'warning'
      : 'safe';

  return { overallScore, overallTier, risks, recommendations };
}
