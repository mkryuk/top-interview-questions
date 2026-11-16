import { digitSum } from "./solution";

describe("2243. Calculate Digit Sum of a String:", () => {
  it('digitSum should return "135" for s = "11111222223", k = 3', () => {
    const s = "11111222223";
    const k = 3;
    const result = digitSum(s, k);
    expect(result).toEqual("135");
  });

  it('digitSum should return "000" for s = "00000000", k = 3', () => {
    const s = "00000000";
    const k = 3;
    const result = digitSum(s, k);
    expect(result).toEqual("000");
  });
});
