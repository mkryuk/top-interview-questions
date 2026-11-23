import { checkString } from "./solution";

describe("2124. Check if All A's Appears Before All B's:", () => {
  it('checkString should return true for s = "aaabbb"', () => {
    const s = "aaabbb";
    const result = checkString(s);
    expect(result).toEqual(true);
  });

  it('checkString should return false for s = "abab"', () => {
    const s = "abab";
    const result = checkString(s);
    expect(result).toEqual(false);
  });

  it('checkString should return true for s = "bbb"', () => {
    const s = "bbb";
    const result = checkString(s);
    expect(result).toEqual(true);
  });
});
