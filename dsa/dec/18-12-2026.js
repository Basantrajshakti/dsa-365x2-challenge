// 3500. Minimum Cost to Divide Array Into Subarrays
/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function (nums, cost, k) {
  const n = nums.length;
  const P = new Array(n + 1).fill(0);
  const C = new Array(n + 1).fill(0);

  for (let i = 0; i < n; i++) {
    P[i + 1] = P[i] + nums[i];
    C[i + 1] = C[i] + cost[i];
  }
  const dp = new Array(n + 1).fill(0);
  const M = new Array(n + 1).fill(0);
  const B = new Array(n + 1).fill(0);
  const q = new Array(n + 1).fill(0);
  let head = 0,
    tail = 0;
  q[tail++] = 0;

  for (let r = 1; r <= n; r++) {
    const x = P[r];
    while (tail - head >= 2 && M[q[head + 1]] * x + B[q[head + 1]] <= M[q[head]] * x + B[q[head]]) {
      head++;
    }

    const best = M[q[head]] * x + B[q[head]];
    dp[r] = x * C[r] + k * C[n] + best;
    M[r] = -C[r];
    B[r] = dp[r] - k * C[r];

    while (tail - head >= 2) {
      const l1 = q[tail - 2],
        l2 = q[tail - 1];
      const lhs = BigInt(B[r] - B[l1]) * BigInt(M[l1] - M[l2]);
      const rhs = BigInt(B[l2] - B[l1]) * BigInt(M[l1] - M[r]);
      if (lhs <= rhs) {
        tail--;
      } else {
        break;
      }
    }
    q[tail++] = r;
  }

  return dp[n];
};
