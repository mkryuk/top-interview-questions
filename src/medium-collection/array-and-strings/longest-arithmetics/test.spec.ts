import { longestArithmetic } from "./solution";

describe("3872. Longest Arithmetic Sequence After Changing At Most One Element:", () => {
  it("longestArithmetic should return 5 for nums = [9,7,5,10,1]", () => {
    const nums = [9, 7, 5, 10, 1];
    const result = longestArithmetic(nums);
    expect(result).toEqual(5);
  });

  it("longestArithmetic should return 3 for nums = [1,2,6,7]", () => {
    const nums = [1, 2, 6, 7];
    const result = longestArithmetic(nums);
    expect(result).toEqual(3);
  });
});
