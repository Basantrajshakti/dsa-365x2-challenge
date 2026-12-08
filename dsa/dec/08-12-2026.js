// 2256. Minimum Average Difference
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function (nums) {
  let p_cur = 0;
  const n = nums.length;
  const total = nums.reduce((sum, num) => sum + num, 0);
  let res = Infinity;
  let idx = -1;

  for (let i = 0; i < n; i++) {
    p_cur += nums[i];

    const rest = i === n - 1 ? 0 : Math.floor((total - p_cur) / (n - i - 1));

    const avg_diff = Math.abs(Math.floor(p_cur / (i + 1)) - rest);

    if (avg_diff < res) {
      res = avg_diff;
      idx = i;
    }

    if (res === 0) {
      return idx;
    }
  }

  return idx;
};
