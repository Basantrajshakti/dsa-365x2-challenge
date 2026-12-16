// 3738. Longest Non-Decreasing Subarray After Replacing at Most One Element
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function (nums) {
  const n = nums.length;

  if (n <= 2) return n;

  let best = 2;
  let p = nums[0] <= nums[1] ? -1 : 0;
  let j = p + 1;

  for (let i = 2; i < n; i++) {
    if (nums[i - 1] > nums[i]) {
      best = Math.max(best, i - p);

      p = nums[i - 2] <= nums[i] || (i + 1 < n && nums[i - 1] <= nums[i + 1]) ? j : i - 1;

      j = i;
    }
  }

  return p < 0 ? n : Math.max(best, n - p);
};
