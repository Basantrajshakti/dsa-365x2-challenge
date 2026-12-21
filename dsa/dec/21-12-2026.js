// 2060. Check if an Original String Exists Given Two Encoded Strings
/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function (s1, s2) {
  const visited = new Set();

  const isDigit = (c) => c >= "0" && c <= "9";

  function match(i, j, difference) {
    if (i === s1.length && j === s2.length) {
      return difference === 0;
    }

    const state = `${i},${j},${difference}`;

    if (visited.has(state)) {
      return false;
    }

    visited.add(state);

    if (difference <= 0 && i < s1.length && isDigit(s1[i])) {
      let count = 0;

      for (let end = i; end < s1.length && isDigit(s1[end]); end++) {
        count = count * 10 + Number(s1[end]);

        if (match(end + 1, j, difference + count)) {
          return true;
        }
      }
    }

    if (difference >= 0 && j < s2.length && isDigit(s2[j])) {
      let count = 0;

      for (let end = j; end < s2.length && isDigit(s2[end]); end++) {
        count = count * 10 + Number(s2[end]);

        if (match(i, end + 1, difference - count)) {
          return true;
        }
      }
    }

    if (difference < 0 && i < s1.length && !isDigit(s1[i])) {
      return match(i + 1, j, difference + 1);
    }

    if (difference > 0 && j < s2.length && !isDigit(s2[j])) {
      return match(i, j + 1, difference - 1);
    }

    return difference === 0 && i < s1.length && j < s2.length && !isDigit(s1[i]) && s1[i] === s2[j] && match(i + 1, j + 1, 0);
  }

  return match(0, 0, 0);
};
