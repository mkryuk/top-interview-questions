import { minimumAverageDifference } from "./solution";

describe("2256. Minimum Average Difference:", () => {
  it("minimumAverageDifference should return 3 for nums = [2,5,3,9,5,3]", () => {
    const nums = [2, 5, 3, 9, 5, 3];
    const result = minimumAverageDifference(nums);
    expect(result).toEqual(3);
  });

  it("minimumAverageDifference should return 0 for nums = [0]", () => {
    const nums = [0];
    const result = minimumAverageDifference(nums);
    expect(result).toEqual(0);
  });
});
