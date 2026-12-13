export function replaceDigits(s: string): string {
  const chars = s.split("");
  for (let i = 1; i < chars.length; i += 2) {
    chars[i] = shift(chars[i - 1], Number(chars[i]));
  }
  return chars.join("");
}

function shift(c: string, x: number): string {
  return String.fromCharCode(c.charCodeAt(0) + x);
}
