// 2097. Valid Arrangement of Pairs
/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function (pairs) {
  const adj = new Map();
  const deg = new Map();

  for (const [u, v] of pairs) {
    if (!adj.has(u)) adj.set(u, []);
    adj.get(u).push(v);
    deg.set(u, (deg.get(u) || 0) + 1);
    deg.set(v, (deg.get(v) || 0) - 1);
  }

  let start = pairs[0][0];

  for (const [node, d] of deg) {
    if (d === 1) {
      start = node;
      break;
    }
  }

  const stack = [start];
  const path = [];

  while (stack.length) {
    const u = stack[stack.length - 1];
    const list = adj.get(u);
    if (list && list.length) {
      stack.push(list.pop());
    } else {
      path.push(stack.pop());
    }
  }

  path.reverse();
  const res = [];

  for (let i = 0; i + 1 < path.length; i++) {
    res.push([path[i], path[i + 1]]);
  }

  return res;
};
