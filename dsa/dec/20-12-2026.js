// 2104. Sum of Subarray Ranges
/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function (nums) {
  const n = nums.length;
  const highs = [],
    lows = [];
  let ans = 0;

  for (let r = 0; r <= n; r++) {
    while (highs.length && (r === n || nums[highs[highs.length - 1]] <= nums[r])) {
      const i = highs.pop();
      const left = highs.length ? highs[highs.length - 1] : -1;
      ans += nums[i] * (i - left) * (r - i);
    }

    while (lows.length && (r === n || nums[lows[lows.length - 1]] >= nums[r])) {
      const i = lows.pop();
      const left = lows.length ? lows[lows.length - 1] : -1;
      ans -= nums[i] * (i - left) * (r - i);
    }

    if (r < n) {
      highs.push(r);
      lows.push(r);
    }
  }

  return ans;
};
