// 3964. Minimum Lights to Illuminate a Road
/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function (lights) {
  const n = lights.length;
  const d = new Int32Array(n + 1);

  for (let i = 0; i < n; i++) {
    const v = lights[i];
    if (v > 0) {
      d[Math.max(0, i - v)]++;
      d[Math.min(n - 1, i + v) + 1]--;
    }
  }

  let c = 0,
    ans = 0;
  for (let i = 0; i < n; i++) {
    c += d[i];
    d[i] = c; // d[i] is how many bulbs light position i
  }

  for (let i = 0; i < n; ) {
    if (d[i] === 0) {
      ans++;
      i += 3; // new bulb at i+1 lights i..i+2
    } else {
      i++;
    }
  }

  return ans;
};
