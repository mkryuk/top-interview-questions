import { maxProduct } from "./solution";

describe("3732. Maximum Product of Three Elements After One Replacement:", () => {
  it("maxProduct should return 3500000 for nums = [-5,7,0]", () => {
    const nums = [-5, 7, 0];
    const result = maxProduct(nums);
    expect(result).toEqual(3500000);
  });

  it("maxProduct should return 1200000 for nums = [-4,-2,-1,-3]", () => {
    const nums = [-4, -2, -1, -3];
    const result = maxProduct(nums);
    expect(result).toEqual(1200000);
  });

  it("maxProduct should return 0 for nums = [0,10,0]", () => {
    const nums = [0, 10, 0];
    const result = maxProduct(nums);
    expect(result).toEqual(0);
  });
});
