export function nthUglyNumber(n: number, a: number, b: number, c: number): number {
  let left = 1;
  let right = 2 * 10 ** 9;

  const ab = lcm(a, b, right);
  const ac = lcm(a, c, right);
  const bc = lcm(b, c, right);
  const abc = lcm(ab, c, right);

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    // count ugly numbers using inclusion-exclusion
    const count =
      Math.floor(mid / a) +
      Math.floor(mid / b) +
      Math.floor(mid / c) -
      Math.floor(mid / ab) -
      Math.floor(mid / ac) -
      Math.floor(mid / bc) +
      Math.floor(mid / abc);

    if (count < n) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}

function gcd(a: number, b: number): number {
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }

  return a;
}

function lcm(a: number, b: number, limit: number): number {
  const reduced = a / gcd(a, b);

  // prevent exceeding the required search range
  if (reduced > Math.floor(limit / b)) {
    return limit + 1;
  }

  return reduced * b;
}
