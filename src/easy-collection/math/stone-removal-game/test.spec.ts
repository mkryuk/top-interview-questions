import { canAliceWin } from "./solution";

describe("3360. Stone Removal Game:", () => {
  it("canAliceWin should return true for n = 12", () => {
    const n = 12;
    const result = canAliceWin(n);
    expect(result).toBeTrue();
  });

  it("canAliceWin should return false for n = 1", () => {
    const n = 1;
    const result = canAliceWin(n);
    expect(result).toBeFalse();
  });
});
