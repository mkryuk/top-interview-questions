export function minimumChanges(s: string, k: number): number {
  const n = s.length;
  const divisors: number[][] = Array.from({ length: n + 1 }, () => []);

  // precompute all valid divisors for each length
  for (let len = 2; len <= n; len++) {
    for (let d = 1; d < len; d++) {
      if (len % d === 0) {
        divisors[len].push(d);
      }
    }
  }

  // calculate the minimum cost to make a substring semi-palindromic
  function getCost(start: number, end: number): number {
    const len = end - start + 1;
    let minCost = Infinity;

    for (const d of divisors[len]) {
      let changes = 0;
      const groupSize = len / d;

      for (let offset = 0; offset < d; offset++) {
        for (let left = 0; left < Math.floor(groupSize / 2); left++) {
          const i = start + offset + left * d;
          const j = start + offset + (groupSize - 1 - left) * d;

          if (s[i] !== s[j]) {
            changes++;
          }
        }
      }

      minCost = Math.min(minCost, changes);
    }

    return minCost;
  }

  // cost[i][j] = minimum changes for substring s[i..j]
  const cost: number[][] = Array.from({ length: n }, () => Array(n).fill(Infinity));

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      cost[i][j] = getCost(i, j);
    }
  }

  // dp[p][i] = minimum changes to partition first i chars into p parts
  const dp: number[][] = Array.from({ length: k + 1 }, () => Array(n + 1).fill(Infinity));

  dp[0][0] = 0;

  for (let p = 1; p <= k; p++) {
    for (let i = p * 2; i <= n; i++) {
      for (let j = (p - 1) * 2; j <= i - 2; j++) {
        dp[p][i] = Math.min(dp[p][i], dp[p - 1][j] + cost[j][i - 1]);
      }
    }
  }

  return dp[k][n];
}
