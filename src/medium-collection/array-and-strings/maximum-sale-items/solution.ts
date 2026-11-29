export function maximumSaleItems(items: number[][], budget: number): number {
  const n = items.length;
  const frequency = new Array<number>(n + 1).fill(0);
  const freeCount = new Array<number>(n + 1).fill(0);

  let minPrice = Infinity;
  let result = 0;

  // count items by factor and find the cheapest item
  for (const [factor, price] of items) {
    frequency[factor]++;
    minPrice = Math.min(minPrice, price);
  }

  // calculate the number of available free items for each factor
  for (let factor = 1; factor <= n; factor++) {
    if (frequency[factor] === 0) {
      continue;
    }

    for (let multiple = factor; multiple <= n; multiple += factor) {
      freeCount[factor] += frequency[multiple];
    }

    // an item cannot give itself for free
    freeCount[factor]--;
  }

  // process bonus purchases in ascending price order
  const sortedItems = [...items].sort((a, b) => a[1] - b[1]);

  for (const [factor, price] of sortedItems) {
    if (price >= 2 * minPrice || price > budget) {
      break;
    }

    const count = Math.min(freeCount[factor], Math.floor(budget / price));

    result += count * 2;
    budget -= count * price;
  }

  // spend the remaining budget on the cheapest item
  result += Math.floor(budget / minPrice);

  return result;
}
