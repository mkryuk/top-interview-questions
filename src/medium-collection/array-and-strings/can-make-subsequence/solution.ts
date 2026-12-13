export function canMakeSubsequence(s: string, t: string): boolean {
  const n = s.length;
  const m = t.length;

  if (n > m) {
    return false;
  }

  let withoutReplacement = 0;
  let withReplacement = 0;

  for (let i = 0; i < m; i++) {
    // match without spending another replacement
    if (s[withReplacement] === t[i]) {
      withReplacement++;
    }

    // use the replacement at the next unmatched position
    withReplacement = Math.max(withReplacement, withoutReplacement + 1);

    // match without using any replacement
    if (s[withoutReplacement] === t[i]) {
      withoutReplacement++;
    }

    // check if the entire string has been matched
    if (withReplacement === n) {
      return true;
    }
  }

  return false;
}
