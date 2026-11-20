import { maxSelectedElements } from "./solution";

describe("3041. Maximize Consecutive Elements in an Array After Modification:", () => {
  it("maxSelectedElements should return 3 for nums = [2,1,5,1,1]", () => {
    const nums = [2, 1, 5, 1, 1];
    const result = maxSelectedElements(nums);
    expect(result).toEqual(3);
  });

  it("maxSelectedElements should return 1 for nums = [1,4,7,10]", () => {
    const nums = [1, 4, 7, 10];
    const result = maxSelectedElements(nums);
    expect(result).toEqual(1);
  });
});
