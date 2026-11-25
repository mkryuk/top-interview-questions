import { smallestUniqueSubarray } from "./solution";

describe("3934. Smallest Unique Subarray:", () => {
  it("smallestUniqueSubarray should return 3 for nums = [3,3,3]", () => {
    const nums = [3, 3, 3];
    const result = smallestUniqueSubarray(nums);
    expect(result).toEqual(3);
  });

  it("smallestUniqueSubarray should return 1 for nums = [2,1,2,3,3]", () => {
    const nums = [2, 1, 2, 3, 3];
    const result = smallestUniqueSubarray(nums);
    expect(result).toEqual(1);
  });

  it("smallestUniqueSubarray should return 2 for nums = [1,1,2,2,1]", () => {
    const nums = [1, 1, 2, 2, 1];
    const result = smallestUniqueSubarray(nums);
    expect(result).toEqual(2);
  });
});
