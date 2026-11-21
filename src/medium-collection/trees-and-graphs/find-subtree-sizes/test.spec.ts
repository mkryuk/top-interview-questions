import { findSubtreeSizes } from "./solution";

describe("3331. Find Subtree Sizes After Changes:", () => {
  it('findSubtreeSizes should return [6,3,1,1,1,1] for parent = [-1,0,0,1,1,1], s = "abaabc"', () => {
    const parent = [-1, 0, 0, 1, 1, 1];
    const s = "abaabc";
    const result = findSubtreeSizes(parent, s);
    expect(result).toEqual([6, 3, 1, 1, 1, 1]);
  });

  it('findSubtreeSizes should return [5,2,1,1,1] for parent = [-1,0,4,0,1], s = "abbba"', () => {
    const parent = [-1, 0, 4, 0, 1];
    const s = "abbba";
    const result = findSubtreeSizes(parent, s);
    expect(result).toEqual([5, 2, 1, 1, 1]);
  });
});
