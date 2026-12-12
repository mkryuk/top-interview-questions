import { canMakeSubsequence } from "./solution";

describe("3983. Subsequence After One Replacement:", () => {
  it('canMakeSubsequence should return true for s = "cat", t = "chat"', () => {
    const s = "cat";
    const t = "chat";
    const result = canMakeSubsequence(s, t);
    expect(result).toBeTrue();
  });

  it('canMakeSubsequence should return false for s = "plane", t = "apple"', () => {
    const s = "plane";
    const t = "apple";
    const result = canMakeSubsequence(s, t);
    expect(result).toBeFalse();
  });
});
