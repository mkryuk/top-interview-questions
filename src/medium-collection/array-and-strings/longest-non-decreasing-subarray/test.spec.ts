import { longestSubarray } from "./solution";

describe("3738. Longest Non-Decreasing Subarray After Replacing at Most One Element:", () => {
  it("longestSubarray should return 4 for nums = [1,2,3,1,2]", () => {
    const nums = [1, 2, 3, 1, 2];
    const result = longestSubarray(nums);
    expect(result).toEqual(4);
  });

  it("longestSubarray should return 5 for nums = [2,2,2,2,2]", () => {
    const nums = [2, 2, 2, 2, 2];
    const result = longestSubarray(nums);
    expect(result).toEqual(5);
  });
});
