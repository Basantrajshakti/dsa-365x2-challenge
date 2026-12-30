// 2053. Kth Distinct String in an Array
/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
  const map = new Map();

  for (const str of arr) {
    map.set(str, (map.get(str) ?? 0) + 1);
  }

  let count = 0;

  for (const str of arr) {
    if (map.get(str) === 1 && ++count === k) {
      return str;
    }
  }

  return "";
};
