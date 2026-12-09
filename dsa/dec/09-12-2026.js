// 2301. Match Substring After Replacement
/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function (s, sub, mappings) {
  const m = sub.length;
  const words = Math.ceil(m / 32);
  const base = Array.from({ length: 128 }, () => new Uint32Array(words));

  for (let j = 0; j < m; j++) {
    base[sub.charCodeAt(j)][j >>> 5] |= 1 << (j & 31);
  }

  const mask = base.map((row) => row.slice());
  for (const [oldChar, newChar] of mappings) {
    const from = base[oldChar.charCodeAt(0)];
    const to = mask[newChar.charCodeAt(0)];
    for (let w = 0; w < words; w++) {
      to[w] |= from[w];
    }
  }

  const state = new Uint32Array(words);
  for (let i = 0; i < s.length; i++) {
    const row = mask[s.charCodeAt(i)];
    let carry = 1;

    for (let w = 0; w < words; w++) {
      const nextCarry = state[w] >>> 31;
      state[w] = ((state[w] << 1) | carry) & row[w];
      carry = nextCarry;
    }
    if ((state[(m - 1) >>> 5] >>> ((m - 1) & 31)) & 1) {
      return true;
    }
  }

  return false;
};
