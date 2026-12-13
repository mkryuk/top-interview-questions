import { replaceDigits } from "./solution";

describe("1844. Replace All Digits with Characters:", () => {
  it('replaceDigits should return "abcdef" for s = "a1c1e1"', () => {
    const s = "a1c1e1";
    const result = replaceDigits(s);
    expect(result).toEqual("abcdef");
  });

  it('replaceDigits should return "abbdcfdhe" for s = "a1b2c3d4e"', () => {
    const s = "a1b2c3d4e";
    const result = replaceDigits(s);
    expect(result).toEqual("abbdcfdhe");
  });
});
