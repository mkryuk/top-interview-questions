import { firstMatchingIndex } from "./solution";

describe("3884. First Matching Character From Both Ends:", () => {
  it('firstMatchingIndex should return 1 for s = "abcacbd"', () => {
    const s = "abcacbd";
    const result = firstMatchingIndex(s);
    expect(result).toEqual(1);
  });

  it('firstMatchingIndex should return 1 for s = "abc"', () => {
    const s = "abc";
    const result = firstMatchingIndex(s);
    expect(result).toEqual(1);
  });

  it('firstMatchingIndex should return -1 for s = "abcdab"', () => {
    const s = "abcdab";
    const result = firstMatchingIndex(s);
    expect(result).toEqual(-1);
  });
});
