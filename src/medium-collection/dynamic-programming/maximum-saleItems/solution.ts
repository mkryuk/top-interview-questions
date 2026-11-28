export function maximumSaleItems(items: number[][], budget: number): number {
  const n = items.length;
  const dp = new Array<number>(budget + 1).fill(-Infinity);

  dp[0] = 0;

  let minPrice = Infinity;

  for (const [factor, price] of items) {
    minPrice = Math.min(minPrice, price);

    // calculate purchased and free copies
    let value = 0;

    for (const [otherFactor] of items) {
      if (otherFactor % factor === 0) {
        value++;
      }
    }

    // process the first purchase using 0/1 knapsack
    for (let b = budget; b >= price; b--) {
      dp[b] = Math.max(dp[b], dp[b - price] + value);
    }
  }

  let result = 0;

  // spend the remaining budget on the cheapest item
  for (let b = 0; b <= budget; b++) {
    const extra = Math.floor((budget - b) / minPrice);

    result = Math.max(result, dp[b] + extra);
  }

  return result;
}
