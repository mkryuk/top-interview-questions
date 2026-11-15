export function minimumSumSubarray(nums: number[], l: number, r: number): number {
  let result = Infinity;

  for (let start = 0; start < nums.length; start++) {
    let sum = 0;
    for (let end = start; end < nums.length && end - start + 1 <= r; end++) {
      sum += nums[end];
      const length = end - start + 1;
      if (length >= l && sum > 0) {
        result = Math.min(result, sum);
      }
    }
  }

  return result === Infinity ? -1 : result;
}
