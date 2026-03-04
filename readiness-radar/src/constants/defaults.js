export const DEFAULT_DIMENSIONS = [
  {
    id: 'awareness',
    label: 'Awareness',
    description: 'Do people know why the change is happening?',
  },
  {
    id: 'desire',
    label: 'Desire',
    description: 'Do people want to support and participate in the change?',
  },
  {
    id: 'knowledge',
    label: 'Knowledge',
    description: 'Do people know how to change?',
  },
  {
    id: 'ability',
    label: 'Ability',
    description: 'Can people implement the required skills and behaviours?',
  },
  {
    id: 'reinforcement',
    label: 'Reinforcement',
    description: 'Are mechanisms in place to sustain the change?',
  },
  {
    id: 'confidence',
    label: 'Confidence',
    description: 'How confident do people feel about navigating the change?',
  },
];

export const DEFAULT_THRESHOLDS = {
  warning: 3.4,
  critical: 3.0,
};

export const SCORE_MIN = 1;
export const SCORE_MAX = 5;

export const SAMPLE_DATA = [
  {
    id: 'senior-leaders',
    label: 'Senior Leaders',
    scores: {
      awareness: 4.2,
      desire: 3.8,
      knowledge: 4.1,
      ability: 3.6,
      reinforcement: 2.9,
      confidence: 4.0,
    },
  },
  {
    id: 'managers',
    label: 'Managers',
    scores: {
      awareness: 3.7,
      desire: 3.2,
      knowledge: 3.5,
      ability: 3.1,
      reinforcement: 2.8,
      confidence: 3.3,
    },
  },
  {
    id: 'frontline-staff',
    label: 'Front-line Staff',
    scores: {
      awareness: 2.8,
      desire: 2.5,
      knowledge: 2.9,
      ability: 2.7,
      reinforcement: 2.4,
      confidence: 2.6,
    },
  },
];

export const PALETTE = {
  primary: '#4F46E5',
  accent: '#7C3AED',
  critical: '#DC2626',
  warning: '#D97706',
  safe: '#059669',
  neutral: '#64748B',
};

// Distinct chart colours for multi-audience bar charts
export const AUDIENCE_COLORS = [
  '#4F46E5',
  '#7C3AED',
  '#0891B2',
  '#059669',
  '#D97706',
  '#DC2626',
  '#DB2777',
  '#9333EA',
];
