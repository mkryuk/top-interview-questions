import { minimumCost } from "./solution";

describe("3789. Minimum Cost to Acquire Required Items:", () => {
  it("minimumCost should return 3 for cost1 = 3, cost2 = 2, costBoth = 1, need1 = 3, need2 = 2", () => {
    const cost1 = 3;
    const cost2 = 2;
    const costBoth = 1;
    const need1 = 3;
    const need2 = 2;
    const result = minimumCost(cost1, cost2, costBoth, need1, need2);
    expect(result).toEqual(3);
  });

  it("minimumCost should return 22 for cost1 = 5, cost2 = 4, costBoth = 15, need1 = 2, need2 = 3", () => {
    const cost1 = 5;
    const cost2 = 4;
    const costBoth = 15;
    const need1 = 2;
    const need2 = 3;
    const result = minimumCost(cost1, cost2, costBoth, need1, need2);
    expect(result).toEqual(22);
  });

  it("minimumCost should return 0 for cost1 = 5, cost2 = 4, costBoth = 15, need1 = 0, need2 = 0", () => {
    const cost1 = 5;
    const cost2 = 4;
    const costBoth = 15;
    const need1 = 0;
    const need2 = 0;
    const result = minimumCost(cost1, cost2, costBoth, need1, need2);
    expect(result).toEqual(0);
  });
});
