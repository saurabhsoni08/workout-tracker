import { checkPR, checkNewPR, getExercisePRs } from '../utils/pr.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';

describe('PR Detection', () => {
  describe('checkPR', () => {
    it('returns true when heaviest weight is higher than previous PR', () => {
      const result = checkPR({ weight: 100, oneRM: 130, exercise: 'bench' }, [{ exercise: 'bench', bestOneRM: 120, bestWeight: 90 }]);
      assert.strictEqual(result, true);
    });

    it('returns true when no previous PR exists for exercise', () => {
      const result = checkPR({ weight: 100, oneRM: 120, exercise: 'squat' }, []);
      assert.strictEqual(result, true);
    });

    it('returns false when both weight and 1RM are not better', () => {
      const result = checkPR({ weight: 80, oneRM: 100, exercise: 'bench' }, [{ exercise: 'bench', bestOneRM: 120, bestWeight: 90 }]);
      assert.strictEqual(result, false);
    });

    it('returns true when weight PR is beaten even if 1RM same', () => {
      const result = checkPR({ weight: 100, oneRM: 120, exercise: 'bench' }, [{ exercise: 'bench', bestOneRM: 120, bestWeight: 90 }]);
      assert.strictEqual(result, true);
    });
  });

  describe('checkNewPR', () => {
    it('returns object with PR info and isPR flag', () => {
      const history = [{ exercise: 'bench', bestOneRM: 120, bestWeight: 110 }];
      const entry = { exercise: 'bench', weight: 100, oneRM: 130 };
      // Weight 100 is not above bestWeight 110, but oneRM 130 beats bestOneRM 120
      const result = checkNewPR(entry, history);
      assert.strictEqual(result.isPR, true);
      assert.strictEqual(result.type, 'oneRM');
    });

    it('identifies weight PR when heaviest single-set weight is beaten', () => {
      // Weight PR = heaviest weight used in a set, tracked separately from 1RM PR
      const history = [{ exercise: 'bench', bestOneRM: 125, bestWeight: 90 }];
      // User lifts 100kg (heavier) but with lower efficiency (1RM 120 < 125)
      // This is still a weight PR for progressive overload tracking
      const entry = { exercise: 'bench', weight: 100, oneRM: 120 };
      const result = checkNewPR(entry, history);
      assert.strictEqual(result.isPR, true);
      assert.strictEqual(result.type, 'weight');
    });
  });

  describe('getExercisePRs', () => {
    it('returns PR data for specific exercise', () => {
      const history = [
        { exercise: 'bench', bestOneRM: 120, bestWeight: 90 },
        { exercise: 'squat', bestOneRM: 180, bestWeight: 100 }
      ];
      const result = getExercisePRs(history, 'bench');
      assert.deepStrictEqual(result, { exercise: 'bench', bestOneRM: 120, bestWeight: 90 });
    });

    it('returns null when exercise not found', () => {
      const history = [
        { exercise: 'bench', bestOneRM: 120, bestWeight: 90 }
      ];
      const result = getExercisePRs(history, 'squat');
      assert.strictEqual(result, null);
    });
  });
});