// 3872. Longest Arithmetic Sequence After Changing At Most One Element
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function (nums) {
  const n = nums.length;
  const left = new Array(n).fill(2);
  const right = new Array(n).fill(2);
  left[0] = 1;
  right[n - 1] = 1;

  for (let i = 2; i < n; i++) {
    if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) left[i] = left[i - 1] + 1;
  }

  for (let i = n - 3; i >= 0; i--) {
    if (nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1]) right[i] = right[i + 1] + 1;
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (i > 0) ans = Math.max(ans, left[i - 1] + 1);
    if (i < n - 1) ans = Math.max(ans, right[i + 1] + 1);
    if (i === 0 || i === n - 1) continue;

    const gap = nums[i + 1] - nums[i - 1];
    if (gap % 2 !== 0) continue;

    const d = gap / 2;
    let len = 3;
    if (i > 1 && nums[i - 1] - nums[i - 2] === d) len += left[i - 1] - 1;
    if (i < n - 2 && nums[i + 2] - nums[i + 1] === d) len += right[i + 1] - 1;
    ans = Math.max(ans, len);
  }

  return ans;
};

// With optimizations
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function (nums) {
  const n = nums.length;
  if (n <= 2) return n;

  const diff = new Int32Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    diff[i] = nums[i + 1] - nums[i];
  }

  const leftRun = new Int32Array(n - 1);
  leftRun[0] = 1;
  for (let i = 1; i < n - 1; i++) {
    leftRun[i] = diff[i] === diff[i - 1] ? leftRun[i - 1] + 1 : 1;
  }

  const rightRun = new Int32Array(n - 1);
  rightRun[n - 2] = 1;
  for (let i = n - 3; i >= 0; i--) {
    rightRun[i] = diff[i] === diff[i + 1] ? rightRun[i + 1] + 1 : 1;
  }

  let maxRun = 0;
  for (let i = 0; i < n - 1; i++) {
    if (leftRun[i] > maxRun) maxRun = leftRun[i];
  }

  let ans = Math.min(n, maxRun + 2);

  for (let k = 1; k < n - 1; k++) {
    const s = nums[k + 1] - nums[k - 1];
    if (s % 2 === 0) {
      const d = s / 2;
      const l = k - 2 >= 0 && diff[k - 2] === d ? leftRun[k - 2] : 0;
      const r = k + 1 < n - 1 && diff[k + 1] === d ? rightRun[k + 1] : 0;
      const len = l + r + 3;
      if (len > ans) ans = len;
    }
  }

  return ans;
};
