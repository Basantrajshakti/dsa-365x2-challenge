// 2088. Count Fertile Pyramids in a Land
/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function (grid) {
  const m = grid.length,
    n = grid[0].length;
  let total = 0;

  for (let dir = 0; dir < 2; dir++) {
    let prev = new Int32Array(n + 2),
      cur = new Int32Array(n + 2);

    for (let i = 0; i < m; i++) {
      const row = grid[dir ? m - 1 - i : i];

      for (let j = 1; j <= n; j++) {
        cur[j] = row[j - 1] ? Math.min(prev[j - 1], prev[j], prev[j + 1]) + 1 : 0;

        if (cur[j] > 1) total += cur[j] - 1;
      }

      [prev, cur] = [cur, prev];
    }
  }

  return total;
};
