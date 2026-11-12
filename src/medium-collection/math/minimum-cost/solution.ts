export function minimumCost(cost1: number, cost2: number, costBoth: number, need1: number, need2: number): number {
  const common = Math.min(need1, need2);
  const maximum = Math.max(need1, need2);

  // buy everything separately
  const separateCost = need1 * cost1 + need2 * cost2;

  // use type 3 for the common requirement
  const commonCost = common * costBoth + (need1 - common) * cost1 + (need2 - common) * cost2;

  // satisfy both requirements entirely with type 3
  const bothCost = maximum * costBoth;

  return Math.min(separateCost, commonCost, bothCost);
}
