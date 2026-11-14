import { minimumSumSubarray } from "./solution";

describe("3364. Minimum Positive Sum Subarray:", () => {
  it("minimumSumSubarray should return 1 for nums = [3,-2,1,4], l = 2, r = 3", () => {
    const nums = [3, -2, 1, 4];
    const l = 2;
    const r = 3;
    const result = minimumSumSubarray(nums, l, r);
    expect(result).toEqual(1);
  });

  it("minimumSumSubarray should return -1 for nums = [-2,2,-3,1], l = 2, r = 3", () => {
    const nums = [-2, 2, -3, 1];
    const l = 2;
    const r = 3;
    const result = minimumSumSubarray(nums, l, r);
    expect(result).toEqual(-1);
  });

  it("minimumSumSubarray should return 3 for nums = [1,2,3,4], l = 2, r = 4", () => {
    const nums = [1, 2, 3, 4];
    const l = 2;
    const r = 4;
    const result = minimumSumSubarray(nums, l, r);
    expect(result).toEqual(3);
  });
});
