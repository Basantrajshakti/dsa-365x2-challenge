// 2262. Total Appeal of A String
/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function (s) {
  const last = new Map();
  let ans = 0;

  for (const [i, c] of [...s].entries()) {
    const starts = i - (last.get(c) ?? -1);
    const ends = s.length - i;
    ans += starts * ends;
    last.set(c, i);
  }

  return ans;
};

// With optimizations
/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function (s) {
  const last = new Array(26).fill(-1);
  let res = 0,
    cur = 0;

  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    cur += i - last[c];
    last[c] = i;
    res += cur;
  }

  return res;
};
