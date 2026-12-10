export function matchReplacement(s: string, sub: string, mappings: string[][]): boolean {
  const replacementMap = new Map<string, Set<string>>();

  for (const [oldChar, newChar] of mappings) {
    if (!replacementMap.has(oldChar)) {
      replacementMap.set(oldChar, new Set<string>());
    }

    replacementMap.get(oldChar)!.add(newChar);
  }

  for (let i = 0; i <= s.length - sub.length; i++) {
    if (isMatch(s, sub, i, replacementMap)) {
      return true;
    }
  }

  return false;
}

function isMatch(s: string, sub: string, start: number, replacementMap: Map<string, Set<string>>): boolean {
  for (let j = 0; j < sub.length; j++) {
    const source = sub[j];
    const target = s[start + j];

    if (source === target) {
      continue;
    }

    if (!replacementMap.get(source)?.has(target)) {
      return false;
    }
  }

  return true;
}
