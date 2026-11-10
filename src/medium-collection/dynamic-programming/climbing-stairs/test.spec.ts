import { climbStairs } from "./solution";

describe("3693. Climbing Stairs II:", () => {
  it("climbStairs should return 13 for n = 4, costs = [1,2,3,4]", () => {
    const n = 4;
    const costs = [1, 2, 3, 4];
    const result = climbStairs(n, costs);
    expect(result).toEqual(13);
  });

  it("climbStairs should return 11 for n = 4, costs = [5,1,6,2]", () => {
    const n = 4;
    const costs = [5, 1, 6, 2];
    const result = climbStairs(n, costs);
    expect(result).toEqual(11);
  });

  it("climbStairs should return 12 for n = 3, costs = [9,8,3]", () => {
    const n = 3;
    const costs = [9, 8, 3];
    const result = climbStairs(n, costs);
    expect(result).toEqual(12);
  });
});
