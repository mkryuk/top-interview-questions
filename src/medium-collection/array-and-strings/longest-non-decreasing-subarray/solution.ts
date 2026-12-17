export function longestSubarray(nums: number[]): number {
  const n = nums.length;
  const left = new Array<number>(n).fill(1);
  const right = new Array<number>(n).fill(1);

  let result = 1;

  // calculate non-decreasing lengths from left to right
  for (let i = 1; i < n; i++) {
    if (nums[i - 1] <= nums[i]) {
      left[i] = left[i - 1] + 1;
    }

    result = Math.max(result, left[i]);
  }

  // calculate non-decreasing lengths from right to left
  for (let i = n - 2; i >= 0; i--) {
    if (nums[i] <= nums[i + 1]) {
      right[i] = right[i + 1] + 1;
    }
  }

  // consider replacing each element
  for (let i = 0; i < n; i++) {
    const l = i > 0 ? left[i - 1] : 0;
    const r = i < n - 1 ? right[i + 1] : 0;

    // extend either the left or the right subarray
    result = Math.max(result, l + 1, r + 1);

    // connect both subarrays through the replaced element
    if (i > 0 && i < n - 1 && nums[i - 1] <= nums[i + 1]) {
      result = Math.max(result, l + 1 + r);
    }
  }

  return result;
}
