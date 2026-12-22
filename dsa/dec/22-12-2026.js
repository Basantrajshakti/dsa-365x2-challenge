// 3545. Minimum Deletions for At Most K Distinct Characters
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function (s, k) {
  const freqMap = new Map();

  for (const char of s) {
    freqMap.set(char, (freqMap.get(char) ?? 0) + 1);
  }

  if (freqMap.size <= k) {
    return 0;
  }

  const sorted = Array.from(freqMap).sort((a, b) => a[1] - b[1]);

  let deletions = 0;
  for (let i = 0; i < sorted.length - k; i++) {
    deletions += sorted[i][1];
  }

  return deletions;
};
