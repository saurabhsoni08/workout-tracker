/**
 * Calculate 1-Rep Max using Epley formula
 * @param {number} weight - Weight lifted in kg
 * @param {number} reps - Number of repetitions
 * @returns {number} Estimated 1RM
 */
export function calculateOneRM(weight, reps) {
  if (reps === 1) {
    return weight;
  }
  return weight * (1 + reps / 30);
}

/**
 * Calculate total workout volume
 * @param {number} sets - Number of sets
 * @param {number} reps - Number of repetitions per set
 * @param {number} weight - Weight lifted in kg
 * @returns {number} Total volume (sets * reps * weight)
 */
export function calculateVolume(sets, reps, weight) {
  return sets * reps * weight;
}