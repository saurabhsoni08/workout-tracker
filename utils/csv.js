/**
 * Export workout entries to CSV format
 * @param {Array} entries - Array of workout entries
 * @returns {string} CSV formatted string
 */
function escapeCsvField(value) {
  const s = String(value ?? '');
  if (/[",\n\r]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

export function exportToCSV(entries) {
  const headers = ['Date', 'Exercise', 'Sets', 'Reps', 'Weight (kg)', '1RM', 'Volume (kg)', 'PR'];

  const rows = entries.map(entry => [
    entry.date,
    entry.exercise,
    entry.sets,
    entry.reps,
    entry.weight,
    entry.oneRM,
    entry.volume,
    entry.isPR ? 'true' : 'false'
  ].map(escapeCsvField));

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n') + '\n';
}