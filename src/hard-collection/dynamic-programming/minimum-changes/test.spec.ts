import { minimumChanges } from "./solution";

describe("2911. Minimum Changes to Make K Semi-palindromes:", () => {
  it('minimumChanges should return 1 for s = "abcac", k = 2', () => {
    const s = "abcac";
    const k = 2;
    const result = minimumChanges(s, k);
    expect(result).toEqual(1);
  });

  it('minimumChanges should return 2 for s = "abcdef", k = 2', () => {
    const s = "abcdef";
    const k = 2;
    const result = minimumChanges(s, k);
    expect(result).toEqual(2);
  });

  it('minimumChanges should return 0 for s = "aabbaa", k = 3', () => {
    const s = "aabbaa";
    const k = 3;
    const result = minimumChanges(s, k);
    expect(result).toEqual(0);
  });
});
