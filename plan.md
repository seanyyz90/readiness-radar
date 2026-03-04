# Readiness Radar — Implementation Plan

## App Overview

**Name:** Readiness Radar
**Purpose:** A client-facing web app for Change Management consultants to visualize pulse survey data across audience groups and generate targeted intervention recommendations.
**Users:** Small consulting team (~5–10 people); output shared with clients
**Constraint:** Fully client-side — no backend, no database

---

## Confirmed Requirements

| Topic | Decision |
|---|---|
| Dimensions | 6: ADKAR (Awareness, Desire, Knowledge, Ability, Reinforcement) + Confidence — all editable |
| Score format | 1–5 Likert scale |
| Input format | Paste or upload CSV; orientation toggled at import time (rows=audiences or rows=dimensions) |
| Risk thresholds | Two tiers: 3.0–3.4 = ⚠ Warning (amber), <3.0 = ✕ Critical (red) |
| Insights | Rule-based by default; optional Claude API key for AI-enhanced narrative |
| Export | One-click PDF of full dashboard |
| Design | Professional, minimal — blues/purples palette |

---

## Tech Stack

| Layer | Tool | Reason |
|---|---|---|
| Build | Vite + React 18 | Fast dev, no boilerplate |
| Styling | Tailwind CSS v3 | Utility-first, easy professional look |
| Charts | Recharts | Composable radar, bar, and custom charts in React |
| CSV parsing | PapaParse | Robust CSV/TSV parsing incl. clipboard paste |
| PDF export | html2canvas + jsPDF | Capture DOM as canvas then export as PDF |
| AI (optional) | Anthropic JS SDK (browser) | Claude API if user supplies key |

---

## Project Structure

```
readiness-radar/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── layout/
    │   │   ├── Header.jsx          # App title + nav tabs
    │   │   └── TabNav.jsx          # Setup / Import / Dashboard tabs
    │   ├── setup/
    │   │   ├── DimensionEditor.jsx # Edit dimension names + descriptions
    │   │   └── ThresholdConfig.jsx # Warning/critical threshold sliders
    │   ├── input/
    │   │   ├── InputPanel.jsx      # Tabbed: Paste / Upload / Manual
    │   │   ├── PasteInput.jsx      # Textarea + orientation toggle + parse
    │   │   ├── CSVUpload.jsx       # File drop zone
    │   │   └── ManualEntry.jsx     # Spreadsheet-style manual grid entry
    │   ├── dashboard/
    │   │   ├── Dashboard.jsx       # Orchestrates all viz + insights
    │   │   ├── AudienceRadar.jsx   # Radar/spider chart for one audience
    │   │   ├── HeatMap.jsx         # All audiences × dimensions grid
    │   │   ├── BarComparison.jsx   # Grouped bar chart, all audiences
    │   │   └── InsightsPanel.jsx   # Risk flags + recommendations per audience
    │   └── shared/
    │       ├── ScoreBadge.jsx      # Color-coded score pill
    │       ├── RiskTag.jsx         # Warning / Critical tag chip
    │       └── ExportButton.jsx    # PDF export trigger
    ├── hooks/
    │   └── useAppState.js          # Central state (dimensions, audiences, scores)
    ├── utils/
    │   ├── dataParser.js           # Parse paste/CSV into internal data model
    │   ├── insightsEngine.js       # Rule-based risk detection + interventions library
    │   ├── claudeInsights.js       # Optional AI enhancement via Anthropic API
    │   └── pdfExport.js            # html2canvas + jsPDF export logic
    └── constants/
        └── defaults.js             # Default dimensions, thresholds, color palette
```

---

## Data Model

### Internal representation (post-parse)

```js
// State shape
{
  dimensions: [
    { id: "awareness", label: "Awareness", description: "..." },
    { id: "desire",    label: "Desire",    description: "..." },
    { id: "knowledge", label: "Knowledge", description: "..." },
    { id: "ability",   label: "Ability",   description: "..." },
    { id: "reinforcement", label: "Reinforcement", description: "..." },
    { id: "confidence", label: "Confidence", description: "..." },
  ],
  audiences: [
    {
      id: "senior-leaders",
      label: "Senior Leaders",
      scores: {
        awareness: 4.2,
        desire: 3.8,
        knowledge: 4.5,
        ability: 3.1,
        reinforcement: 3.8,
        confidence: 4.0,
      }
    },
    // ...
  ],
  thresholds: { warning: 3.4, critical: 3.0 },
  claudeApiKey: "",   // optional, stored in sessionStorage only
}
```

---

## App Flow (3-tab UI)

### Tab 1 — Setup
- Edit dimension names and short descriptions (defaults to ADKAR + Confidence)
- Set warning/critical threshold values (sliders, default 3.4 / 3.0)
- Optional: paste Claude API key for enhanced AI insights

### Tab 2 — Import Data
- Three sub-tabs: **Paste**, **Upload CSV**, **Manual Entry**
- **Paste tab:** large textarea; toggle for orientation (audiences-as-rows vs dimensions-as-rows); Parse button validates and loads data
- **Upload tab:** drag-and-drop zone; same orientation toggle; auto-parses on drop
- **Manual tab:** editable grid — rows = audiences, columns = dimensions; add/remove audience rows
- Preview table shows parsed data before confirming

### Tab 3 — Dashboard
All visualizations rendered once data is loaded:

1. **Radar charts** — one per audience (Recharts `<RadarChart>`), displayed in a responsive grid. Each chart shows all 6 dimensions on axes. Score fill color reflects worst risk tier.

2. **Heat map** — full grid (audiences × dimensions). Cells color-coded:
   - Green ≥ 4.0
   - Blue 3.5–3.9
   - Amber 3.0–3.4 (warning)
   - Red < 3.0 (critical)
   Score printed inside each cell.

3. **Grouped bar chart** — one bar group per audience, one bar per dimension. Allows direct cross-audience comparison. Reference lines at threshold values.

4. **Insights panel** — one card per audience:
   - Overall readiness score (average)
   - Risk flags for dimensions in warning/critical tier
   - 2–4 curated intervention recommendations from the rules library
   - If Claude API key is set: a paragraph of AI-generated narrative is appended

### Export
- "Export PDF" button captures the `#dashboard` DOM node using html2canvas, then wraps in jsPDF A4 landscape. Filename includes date.

---

## Rule-Based Insights Library

Each dimension × tier maps to a pool of intervention recommendations:

| Dimension | Warning (3.0–3.4) | Critical (<3.0) |
|---|---|---|
| Awareness | Run targeted comms campaign; increase leadership visibility | Urgent: reset communications strategy; conduct listening sessions |
| Desire | Share WIIFM messaging; involve this group in decisions | Co-design workshops; address resistance head-on |
| Knowledge | Deploy role-specific training modules | Intensive training intervention; assess skill gaps formally |
| Ability | Provide job aids and peer coaching | Structured capability-building program; reduce change scope if possible |
| Reinforcement | Recognize early adopters; celebrate wins | Formal reinforcement mechanisms; tie to performance objectives |
| Confidence | Share success stories; increase manager support | Senior leader engagement sessions; clear roadmap communication |

---

## AI Enhancement (Optional)

If the user supplies a Claude API key:
- Each audience card gets an "Enhance with AI" button (or auto-triggers)
- A prompt is built including: audience name, dimension scores, risk flags, and threshold context
- Claude generates a 2–3 sentence narrative + prioritized action summary
- Response streamed into the insights card
- API key stored in `sessionStorage` only (never localStorage, never sent to any server other than Anthropic's)

---

## Design System

| Token | Value |
|---|---|
| Primary | `#4F46E5` (indigo-600) |
| Accent | `#7C3AED` (violet-600) |
| Critical | `#DC2626` (red-600) |
| Warning | `#D97706` (amber-600) |
| Safe | `#059669` (emerald-600) |
| Background | `#F8FAFC` (slate-50) |
| Card | White with `shadow-sm` border |
| Font | Inter (via Google Fonts) |

---

## Implementation Order

1. Scaffold Vite + React + Tailwind project
2. `constants/defaults.js` — dimensions, thresholds, palette
3. `useAppState.js` — central state hook
4. `dataParser.js` + `insightsEngine.js` — core utilities
5. Layout: `Header`, `TabNav`, `App.jsx` shell
6. Tab 1: `DimensionEditor` + `ThresholdConfig`
7. Tab 2: `PasteInput` + `CSVUpload` + `ManualEntry` + `InputPanel`
8. Tab 3: `AudienceRadar` + `HeatMap` + `BarComparison`
9. Tab 3: `InsightsPanel` (rule-based)
10. `ExportButton` (PDF)
11. `claudeInsights.js` + API key UI (optional AI)
12. Polish: responsive layout, loading states, empty states, error handling
13. Commit + push to `claude/readiness-radar-app-ALJg7`
