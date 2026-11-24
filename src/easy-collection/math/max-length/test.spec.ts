import { maxLength } from "./solution";

describe("3411. Maximum Subarray With Equal Products:", () => {
  it("maxLength should return 5 for nums = [1,2,1,2,1,1,1]", () => {
    const nums = [1, 2, 1, 2, 1, 1, 1];
    const result = maxLength(nums);
    expect(result).toEqual(5);
  });

  it("maxLength should return 3 for nums = [2,3,4,5,6]", () => {
    const nums = [2, 3, 4, 5, 6];
    const result = maxLength(nums);
    expect(result).toEqual(3);
  });

  it("maxLength should return 5 for nums = [1,2,3,1,4,5,1]", () => {
    const nums = [1, 2, 3, 1, 4, 5, 1];
    const result = maxLength(nums);
    expect(result).toEqual(5);
  });
});
