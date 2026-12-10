import { arrayChange } from "./solution";

describe("2295. Replace Elements in an Array:", () => {
  it("arrayChange should return [3,2,7,1] for nums = [1,2,4,6], operations = [[1,3],[4,7],[6,1]]", () => {
    const nums = [1, 2, 4, 6];
    const operations = [
      [1, 3],
      [4, 7],
      [6, 1],
    ];
    const result = arrayChange(nums, operations);
    expect(result).toEqual([3, 2, 7, 1]);
  });

  it("arrayChange should return [2,1] for nums = [1,2], operations = [[1,3],[2,1],[3,2]]", () => {
    const nums = [1, 2];
    const operations = [
      [1, 3],
      [2, 1],
      [3, 2],
    ];
    const result = arrayChange(nums, operations);
    expect(result).toEqual([2, 1]);
  });
});
