import { exportToCSV } from '../utils/csv.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';

describe('CSV Export', () => {
  it('exports workout entries as CSV with header', () => {
    const entries = [
      {
        id: '1',
        date: '2026-12-20',
        exercise: 'Bench Press',
        sets: 3,
        reps: 10,
        weight: 100,
        oneRM: 133.33,
        volume: 3000,
        isPR: true
      }
    ];
    const result = exportToCSV(entries);
    assert.ok(result.includes('Date,Exercise,Sets,Reps,Weight (kg),1RM,Volume (kg),PR'));
    assert.ok(result.includes('2026-12-20,Bench Press,3,10,100,133.33,3000,true'));
  });

  it('handles empty entries array', () => {
    const result = exportToCSV([]);
    assert.ok(result.includes('Date,Exercise,Sets,Reps,Weight (kg),1RM,Volume (kg),PR'));
    assert.strictEqual(result.split('\n').length, 2); // header + empty line
  });

  it('handles multiple entries', () => {
    const entries = [
      {
        id: '1', date: '2026-12-20', exercise: 'Bench Press',
        sets: 3, reps: 10, weight: 100, oneRM: 133.33, volume: 3000, isPR: true
      },
      {
        id: '2', date: '2026-12-21', exercise: 'Squat',
        sets: 4, reps: 8, weight: 150, oneRM: 190, volume: 4800, isPR: false
      }
    ];
    const result = exportToCSV(entries);
    const lines = result.split('\n');
    assert.strictEqual(lines.length, 4); // header + 2 entries + trailing newline
    assert.ok(lines[1].includes('Bench Press'));
    assert.ok(lines[2].includes('Squat'));
  });
});