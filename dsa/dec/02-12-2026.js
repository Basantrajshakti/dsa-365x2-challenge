// 1202. Smallest String With Swaps
/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
var smallestStringWithSwaps = function (s, pairs) {
  const n = s.length;
  const roots = Array.from({ length: n }, (_, i) => i);

  const find = (i) => {
    while (roots[i] !== i) {
      roots[i] = roots[roots[i]];
      i = roots[i];
    }

    return i;
  };

  const union = (a, b) => {
    const pa = find(a);
    const pb = find(b);

    if (pa !== pb) {
      roots[pb] = pa;
    }
  };

  for (const [a, b] of pairs) {
    union(a, b);
  }

  const word_map = new Map();

  for (let i = 0; i < n; i++) {
    const key = find(i);

    if (!word_map.has(key)) {
      word_map.set(key, []);
    }

    word_map.get(key).push(s[i]);
  }

  for (const chars of word_map.values()) {
    chars.sort((a, b) => b.charCodeAt(0) - a.charCodeAt(0));
  }

  const res = [];

  for (let i = 0; i < n; i++) {
    const key = find(i);
    res.push(word_map.get(key).pop());
  }

  return res.join("");
};
