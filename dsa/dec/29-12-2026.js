// 3530. Maximum Profit from Valid Topological Order in DAG
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function (n, edges, score) {
  const pre = new Array(n).fill(0);

  for (const [u, v] of edges) {
    pre[v] |= 1 << u;
  }

  const size = 1 << n;
  const dp = new Int32Array(size);

  dp.fill(-1);
  dp[0] = 0;

  for (let mask = 0; mask < size; mask++) {
    if (dp[mask] === -1) {
      continue;
    }

    let bits = mask;
    let pos = 1;

    while (bits !== 0) {
      bits &= bits - 1;
      pos++;
    }

    for (let v = 0; v < n; v++) {
      if ((mask & (1 << v)) !== 0) {
        continue;
      }

      if ((mask & pre[v]) !== pre[v]) {
        continue;
      }

      const nextMask = mask | (1 << v);

      const profit = dp[mask] + score[v] * pos;

      dp[nextMask] = Math.max(dp[nextMask], profit);
    }
  }

  return dp[size - 1];
};
