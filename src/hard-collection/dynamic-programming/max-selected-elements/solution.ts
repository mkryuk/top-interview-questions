export function maxSelectedElements(nums: number[]): number {
  nums.sort((a, b) => a - b);

  const dp = new Map<number, number>();
  let result = 0;

  for (const num of nums) {
    // use num + 1 by modifying the current element
    dp.set(num + 1, (dp.get(num) ?? 0) + 1);

    // use num without modification
    dp.set(num, (dp.get(num - 1) ?? 0) + 1);

    result = Math.max(result, dp.get(num)!, dp.get(num + 1)!);
  }

  return result;
}
