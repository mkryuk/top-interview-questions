export function resultingString(s: string): string {
  const stack: string[] = [];

  for (const char of s) {
    if (stack.length > 0 && areConsecutive(stack[stack.length - 1], char)) {
      stack.pop();
    } else {
      stack.push(char);
    }
  }

  return stack.join("");
}

function areConsecutive(a: string, b: string): boolean {
  const diff = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));

  return diff === 1 || diff === 25;
}
