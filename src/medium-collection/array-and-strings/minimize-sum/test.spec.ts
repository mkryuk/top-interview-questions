import { minimizeSum } from "./solution";

describe("2567. Minimum Score by Changing Two Elements:", () => {
  it("minimizeSum should return 3 for nums = [1,4,7,8,5]", () => {
    const nums = [1, 4, 7, 8, 5];
    const result = minimizeSum(nums);
    expect(result).toEqual(3);
  });

  it("minimizeSum should return 0 for nums = [1,4,3]", () => {
    const nums = [1, 4, 3];
    const result = minimizeSum(nums);
    expect(result).toEqual(0);
  });
});
