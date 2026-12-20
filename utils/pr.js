/**
 * Check if workout entry breaks a PR
 * @param {Object} entry - Workout entry with oneRM, weight, exercise
 * @param {Array} history - Array of {exercise, bestOneRM, bestWeight}
 * @returns {boolean} true if PR broken
 */
export function checkPR(entry, history) {
  const existingPR = getExercisePRs(history, entry.exercise);

  if (!existingPR) return true;

  // Weight PR: heavier weight lifted (for progressive overload)
  if (existingPR.bestWeight == null || entry.weight > existingPR.bestWeight) return true;

  // 1RM PR: higher estimated max
  if (entry.oneRM > existingPR.bestOneRM) return true;

  return false;
}

/**
 * Check new PR and return result object
 * @param {Object} entry - Workout entry with oneRM, weight, exercise
 * @param {Array} history - Array of previous PRs/exercises
 * @returns {Object} { isPR: boolean, type: 'oneRM' | 'weight' | null }
 */
export function checkNewPR(entry, history) {
  const existingPR = getExercisePRs(history, entry.exercise);

  if (!existingPR) {
    return { isPR: true, type: 'oneRM' };
  }

  // Weight PR takes priority when heaviest single-set weight beats previous
  if (existingPR.bestWeight == null || entry.weight > existingPR.bestWeight) {
    return { isPR: true, type: 'weight' };
  }

  // 1RM PR: higher estimated max
  if (entry.oneRM > existingPR.bestOneRM) {
    return { isPR: true, type: 'oneRM' };
  }

  return { isPR: false, type: null };
}

/**
 * Get PR data for a specific exercise from history
 * @param {Array} history - Array of {exercise, bestOneRM, bestWeight}
 * @param {string} exercise - Exercise name to find
 * @returns {Object|null} PR data or null if not found
 */
export function getExercisePRs(history, exercise) {
  return history.find(h => h.exercise === exercise) || null;
}