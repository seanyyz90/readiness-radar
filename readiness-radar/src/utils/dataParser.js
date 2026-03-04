import Papa from 'papaparse';

/**
 * Parse raw text (tab/comma separated) into audience data.
 * orientation: 'audiences-as-rows' | 'dimensions-as-rows'
 * Returns { audiences: [...], dimensionLabels: [...] } or throws on error.
 */
export function parseText(raw, orientation, knownDimensions) {
  const result = Papa.parse(raw.trim(), {
    delimiter: raw.includes('\t') ? '\t' : ',',
    skipEmptyLines: true,
  });

  if (result.errors.length && result.data.length === 0) {
    throw new Error('Could not parse pasted data. Check format and try again.');
  }

  const rows = result.data;
  return orientation === 'audiences-as-rows'
    ? parseAudiencesAsRows(rows, knownDimensions)
    : parseDimensionsAsRows(rows, knownDimensions);
}

/** Header row: [Audience, dim1, dim2, ...]; Data rows: [audienceName, score, score, ...] */
function parseAudiencesAsRows(rows, knownDimensions) {
  const [header, ...dataRows] = rows;
  if (header.length < 2) throw new Error('Expected at least 2 columns (Audience + one dimension).');

  const dimLabels = header.slice(1).map(s => s.trim()).filter(Boolean);
  const audiences = dataRows
    .filter(r => r.some(c => c.toString().trim()))
    .map((row, i) => {
      const label = row[0]?.toString().trim() || `Audience ${i + 1}`;
      const scores = {};
      dimLabels.forEach((dimLabel, j) => {
        const id = resolveDimId(dimLabel, knownDimensions);
        const raw = row[j + 1]?.toString().trim();
        const val = parseFloat(raw);
        scores[id] = isNaN(val) ? null : clamp(val);
      });
      return { id: slugify(label), label, scores };
    });

  return { audiences, dimLabels };
}

/** Header row: [Dimension, aud1, aud2, ...]; Data rows: [dimensionName, score, score, ...] */
function parseDimensionsAsRows(rows, knownDimensions) {
  const [header, ...dataRows] = rows;
  if (header.length < 2) throw new Error('Expected at least 2 columns (Dimension + one audience).');

  const audLabels = header.slice(1).map(s => s.trim()).filter(Boolean);
  const dimLabels = [];
  const scoreMap = {}; // { audId: { dimId: score } }

  audLabels.forEach(a => {
    scoreMap[slugify(a)] = {};
  });

  dataRows.filter(r => r.some(c => c.toString().trim())).forEach(row => {
    const dimLabel = row[0]?.toString().trim();
    if (!dimLabel) return;
    dimLabels.push(dimLabel);
    const dimId = resolveDimId(dimLabel, knownDimensions);
    audLabels.forEach((audLabel, j) => {
      const raw = row[j + 1]?.toString().trim();
      const val = parseFloat(raw);
      scoreMap[slugify(audLabel)][dimId] = isNaN(val) ? null : clamp(val);
    });
  });

  const audiences = audLabels.map(label => ({
    id: slugify(label),
    label,
    scores: scoreMap[slugify(label)],
  }));

  return { audiences, dimLabels };
}

export function parseCSVFile(file, orientation, knownDimensions) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      try {
        resolve(parseText(e.target.result, orientation, knownDimensions));
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsText(file);
  });
}

// ---------- helpers ----------

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function clamp(v) {
  return Math.min(5, Math.max(1, v));
}

function resolveDimId(label, knownDimensions) {
  const lower = label.toLowerCase();
  const match = knownDimensions.find(d =>
    d.label.toLowerCase() === lower || d.id === lower
  );
  return match ? match.id : slugify(label);
}
