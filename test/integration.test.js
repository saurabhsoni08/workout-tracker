import { describe, it } from 'node:test';
import assert from 'node:assert';
import { calculateOneRM, calculateVolume } from '../utils/math.js';
import { checkNewPR } from '../utils/pr.js';
import { exportToCSV } from '../utils/csv.js';

describe('End-to-End Workflow Verification', () => {
  // Simulated localStorage and state
  let workouts = [];

  function logWorkout({ exercise, sets, reps, weight, date }) {
    const entry = {
      id: String(workouts.length + 1),
      exercise,
      sets,
      reps,
      weight,
      date,
      oneRM: calculateOneRM(weight, reps),
      volume: calculateVolume(sets, reps, weight),
      isPR: false
    };

    // calculatePRStatus logic from index.html
    const priorEntries = workouts.filter(w => w.exercise === entry.exercise && w.date < entry.date);
    const history = priorEntries.map(w => ({
      exercise: w.exercise,
      bestOneRM: w.oneRM,
      bestWeight: w.weight
    }));
    const prResult = checkNewPR(entry, history);
    entry.isPR = prResult.isPR;
    entry.prType = prResult.type;

    workouts.push(entry);
    return entry;
  }

  it('1. Log baseline set (Leg Press, 45-degree, 3 sets, 10 reps, 160 kg)', () => {
    const entry = logWorkout({
      exercise: 'Leg Press, 45-degree',
      sets: 3,
      reps: 10,
      weight: 160,
      date: '2026-12-01'
    });

    // 1RM: 160 * (1 + 10/30) = 160 * 1.3333... = 213.333...
    assert.strictEqual(entry.oneRM, 160 * (1 + 10 / 30));
    // Volume: 3 * 10 * 160 = 4800
    assert.strictEqual(entry.volume, 4800);
    // Initial entry for an exercise should trigger PR
    assert.strictEqual(entry.isPR, true);
    assert.strictEqual(entry.prType, 'oneRM');
  });

  it('2. Log heavier set with lower reps (170 kg x 2) and verify Weight PR is triggered', () => {
    const entry = logWorkout({
      exercise: 'Leg Press, 45-degree',
      sets: 1,
      reps: 2,
      weight: 170,
      date: '2026-12-02'
    });

    // 1RM: 170 * (1 + 2/30) = 170 * 1.0666... = 181.333... (less than previous 1RM 213.33)
    assert.ok(entry.oneRM < 213.33);
    // Weight: 170 > 160, so this beats the previous bestWeight
    assert.strictEqual(entry.isPR, true);
    assert.strictEqual(entry.prType, 'weight');
  });

  it('3. Log a second exercise (Bench Press, 3 x 8 x 80 kg) and verify filtering', () => {
    const entry = logWorkout({
      exercise: 'Bench Press',
      sets: 3,
      reps: 8,
      weight: 80,
      date: '2026-12-03'
    });

    assert.strictEqual(entry.isPR, true);
    assert.strictEqual(workouts.length, 3);

    // Exercise dropdown list verification
    const exercises = [...new Set(workouts.map(w => w.exercise))];
    assert.deepStrictEqual(exercises, ['Leg Press, 45-degree', 'Bench Press']);

    // Progress chart filter logic:
    const filterAll = workouts.filter(w => true);
    assert.strictEqual(filterAll.length, 3);

    const filterLegPress = workouts.filter(w => w.exercise === 'Leg Press, 45-degree');
    assert.strictEqual(filterLegPress.length, 2);

    const filterBench = workouts.filter(w => w.exercise === 'Bench Press');
    assert.strictEqual(filterBench.length, 1);
  });

  it('4. Reload the page and verify all entries persist from localStorage simulation', () => {
    // Serialize to JSON (as localStorage does)
    const serialized = JSON.stringify(workouts);
    // Deserialize back
    const reloadedWorkouts = JSON.parse(serialized);

    assert.strictEqual(reloadedWorkouts.length, 3);
    assert.strictEqual(reloadedWorkouts[0].exercise, 'Leg Press, 45-degree');
    assert.strictEqual(reloadedWorkouts[1].weight, 170);
    assert.strictEqual(reloadedWorkouts[2].exercise, 'Bench Press');
  });

  it('5. Trigger CSV export and verify proper escaping of comma in "Leg Press, 45-degree"', () => {
    const csv = exportToCSV(workouts);
    const lines = csv.trim().split('\n');

    // Header line
    assert.strictEqual(lines[0], 'Date,Exercise,Sets,Reps,Weight (kg),1RM,Volume (kg),PR');

    // First entry line: exercise name should be quoted as "Leg Press, 45-degree"
    assert.ok(lines[1].includes('"Leg Press, 45-degree"'));
    // Splitting by CSV fields should produce exactly 8 columns
    // We can verify that commas inside quotes are preserved
    assert.ok(lines[1].startsWith('2026-12-01,"Leg Press, 45-degree",3,10,160,'));

    // Second entry line
    assert.ok(lines[2].includes('"Leg Press, 45-degree"'));

    // Third entry line: Bench Press does not contain comma, so no quotes needed
    assert.ok(lines[3].includes('Bench Press'));
  });
});
