export function maxLength(nums: number[]): number {
  let result = 2;

  for (let i = 0; i < nums.length; i++) {
    let product = 1;
    let currentGcd = nums[i];
    let currentLcm = 1;

    for (let j = i; j < nums.length; j++) {
      const num = nums[j];
      product *= num;
      currentGcd = gcd(currentGcd, num);
      currentLcm = lcm(currentLcm, num);

      if (product === currentLcm * currentGcd) {
        result = Math.max(result, j - i + 1);
      }

      if (product > 25200) {
        break;
      }
    }
  }

  return result;
}

function gcd(a: number, b: number): number {
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }

  return a;
}

function lcm(a: number, b: number): number {
  return (a / gcd(a, b)) * b;
}
