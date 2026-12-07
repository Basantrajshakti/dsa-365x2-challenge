// 2086. Minimum Number of Food Buckets to Feed the Hamsters
/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function (hamsters) {
  const n = hamsters.length;
  let i = 0,
    ans = 0;

  while (i < n) {
    if (hamsters[i] === "H") {
      if (i + 1 < n && hamsters[i + 1] === ".") {
        ans++;
        i += 2;
      } else if (i - 1 >= 0 && hamsters[i - 1] === ".") {
        ans++;
      } else {
        return -1;
      }
    }

    i++;
  }

  return ans;
};
