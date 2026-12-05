import { resultingString } from "./solution";

describe("3561. Resulting String After Adjacent Removals:", () => {
  it('resultingString should return "c" for s = "abc"', () => {
    const s = "abc";
    const result = resultingString(s);
    expect(result).toEqual("c");
  });

  it('resultingString should return "" for s = "adcb"', () => {
    const s = "adcb";
    const result = resultingString(s);
    expect(result).toEqual("");
  });

  it('resultingString should return "db" for s = "zadb"', () => {
    const s = "zadb";
    const result = resultingString(s);
    expect(result).toEqual("db");
  });
});
