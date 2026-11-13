import { countNonDecreasingSubarrays } from "./solution";

describe("3420. Count Non-Decreasing Subarrays After K Operations:", () => {
  it("countNonDecreasingSubarrays should return 17 for nums = [6,3,1,2,4,4], k = 7", () => {
    const nums = [6, 3, 1, 2, 4, 4];
    const k = 7;
    const result = countNonDecreasingSubarrays(nums, k);
    expect(result).toEqual(17);
  });

  it("countNonDecreasingSubarrays should return 12 for nums = [6,3,1,3,6], k = 4", () => {
    const nums = [6, 3, 1, 3, 6];
    const k = 4;
    const result = countNonDecreasingSubarrays(nums, k);
    expect(result).toEqual(12);
  });
});
