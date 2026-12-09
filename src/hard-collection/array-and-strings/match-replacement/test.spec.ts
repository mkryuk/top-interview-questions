import { matchReplacement } from "./solution";

describe("2301. Match Substring After Replacement:", () => {
  it('matchReplacement should return true for s = "fool3e7bar", sub = "leet", mappings = [["e","3"],["t","7"],["t","8"]]', () => {
    const s = "fool3e7bar";
    const sub = "leet";
    const mappings = [
      ["e", "3"],
      ["t", "7"],
      ["t", "8"],
    ];
    const result = matchReplacement(s, sub, mappings);
    expect(result).toBe(true);
  });

  it('matchReplacement should return false for s = "fooleetbar", sub = "f00l", mappings = [["o","0"]]', () => {
    const s = "fooleetbar";
    const sub = "f00l";
    const mappings = [["o", "0"]];
    const result = matchReplacement(s, sub, mappings);
    expect(result).toBe(false);
  });

  it('matchReplacement should return true for s = "Fool33tbaR", sub = "leetd", mappings = [["e","3"],["t","7"],["t","8"],["d","b"],["p","b"]]', () => {
    const s = "Fool33tbaR";
    const sub = "leetd";
    const mappings = [
      ["e", "3"],
      ["t", "7"],
      ["t", "8"],
      ["d", "b"],
      ["p", "b"],
    ];
    const result = matchReplacement(s, sub, mappings);
    expect(result).toBe(true);
  });
});
