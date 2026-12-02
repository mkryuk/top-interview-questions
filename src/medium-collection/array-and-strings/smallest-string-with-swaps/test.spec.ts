import { smallestStringWithSwaps } from "./solution";

describe("1202. Smallest String With Swaps:", () => {
  it('smallestStringWithSwaps should return "bacd" for s = "dcab", pairs = [[0,3],[1,2]]', () => {
    const s = "dcab";
    const pairs = [
      [0, 3],
      [1, 2],
    ];
    const result = smallestStringWithSwaps(s, pairs);
    expect(result).toEqual("bacd");
  });

  it('smallestStringWithSwaps should return "abcd" for s = "dcab", pairs = [[0,3],[1,2],[0,2]]', () => {
    const s = "dcab";
    const pairs = [
      [0, 3],
      [1, 2],
      [0, 2],
    ];
    const result = smallestStringWithSwaps(s, pairs);
    expect(result).toEqual("abcd");
  });

  it('smallestStringWithSwaps should return "abc" for s = "cba", pairs = [[0,1],[1,2]]', () => {
    const s = "cba";
    const pairs = [
      [0, 1],
      [1, 2],
    ];
    const result = smallestStringWithSwaps(s, pairs);
    expect(result).toEqual("abc");
  });
});
