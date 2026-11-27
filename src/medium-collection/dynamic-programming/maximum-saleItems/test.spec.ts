import { maximumSaleItems } from "./solution";

describe("3946. Maximum Number of Items From Sale I:", () => {
  it("maximumSaleItems should return 4 for items = [[6,2],[2,6],[3,4]], budget = 9", () => {
    const items = [
      [6, 2],
      [2, 6],
      [3, 4],
    ];
    const budget = 9;
    const result = maximumSaleItems(items, budget);
    expect(result).toEqual(4);
  });

  it("maximumSaleItems should return 10 for items = [[2,4],[3,2],[4,1],[6,4],[12,4]], budget = 8", () => {
    const items = [
      [2, 4],
      [3, 2],
      [4, 1],
      [6, 4],
      [12, 4],
    ];
    const budget = 8;
    const result = maximumSaleItems(items, budget);
    expect(result).toEqual(10);
  });
});
