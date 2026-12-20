import { calculateOneRM, calculateVolume } from '../utils/math.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';

describe('Math Utilities', () => {
  describe('calculateOneRM', () => {
    it('calculates 1RM using Epley formula: weight * (1 + reps/30)', () => {
      // 100kg x 5 reps: 100 * (1 + 5/30) = 100 * 1.167 = 116.67
      const result = calculateOneRM(100, 5);
      assert.strictEqual(result, 116.66666666666667);
    });

    it('returns weight directly when reps is 1', () => {
      const result = calculateOneRM(150, 1);
      assert.strictEqual(result, 150);
    });

    it('handles lighter weights with higher reps', () => {
      // 50kg x 15 reps: 50 * (1 + 15/30) = 50 * 1.5 = 75
      const result = calculateOneRM(50, 15);
      assert.strictEqual(result, 75);
    });

    it('handles low rep counts', () => {
      // 80kg x 3 reps: 80 * (1 + 3/30) = 80 * 1.1 = 88
      const result = calculateOneRM(80, 3);
      assert.strictEqual(result, 88);
    });
  });

  describe('calculateVolume', () => {
    it('calculates total volume: sets * reps * weight', () => {
      const result = calculateVolume(3, 10, 50);
      assert.strictEqual(result, 1500); // 3 * 10 * 50
    });

    it('returns 0 when any input is 0', () => {
      assert.strictEqual(calculateVolume(0, 10, 50), 0);
      assert.strictEqual(calculateVolume(3, 0, 50), 0);
      assert.strictEqual(calculateVolume(3, 10, 0), 0);
    });
  });
});