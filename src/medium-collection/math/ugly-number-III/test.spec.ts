import { nthUglyNumber } from "./solution";

describe("1201. Ugly Number III:", () => {
  it("nthUglyNumber should return 4 for n = 3, a = 2, b = 3, c = 5", () => {
    const n = 3;
    const a = 2;
    const b = 3;
    const c = 5;
    const result = nthUglyNumber(n, a, b, c);
    expect(result).toEqual(4);
  });

  it("nthUglyNumber should return 6 for n = 4, a = 2, b = 3, c = 4", () => {
    const n = 4;
    const a = 2;
    const b = 3;
    const c = 4;
    const result = nthUglyNumber(n, a, b, c);
    expect(result).toEqual(6);
  });

  it("nthUglyNumber should return 10 for n = 5, a = 2, b = 11, c = 13", () => {
    const n = 5;
    const a = 2;
    const b = 11;
    const c = 13;
    const result = nthUglyNumber(n, a, b, c);
    expect(result).toEqual(10);
  });
});
