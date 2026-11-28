import { maximumSaleItems } from "./solution";

describe("3947. Maximum Number of Items From Sale II:", () => {
  it("maximumSaleItems should return 5 for items = [[1,6],[2,4],[3,5]] and budget = 19", () => {
    const items = [
      [1, 6],
      [2, 4],
      [3, 5],
    ];
    const budget = 19;
    const result = maximumSaleItems(items, budget);
    expect(result).toEqual(5);
  });

  it("maximumSaleItems should return 7 for items = [[2,8],[1,10],[6,6],[4,12],[5,20],[5,17]] and budget = 35", () => {
    const items = [
      [2, 8],
      [1, 10],
      [6, 6],
      [4, 12],
      [5, 20],
      [5, 17],
    ];
    const budget = 35;
    const result = maximumSaleItems(items, budget);
    expect(result).toEqual(7);
  });
});
