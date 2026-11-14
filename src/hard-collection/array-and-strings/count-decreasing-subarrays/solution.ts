export function countNonDecreasingSubarrays(nums: number[], k: number): number {
  const n = nums.length;

  // deque stores indices of "levels" of the running maximum
  const deque: number[] = new Array(n);
  let head = 0;
  let tail = 0;
  let right = n - 1;
  let cost = 0;
  let result = 0;

  for (let left = n - 1; left >= 0; left--) {
    // nums[left] becomes a new maximum for all smaller levels after it
    while (head < tail && nums[deque[tail - 1]] < nums[left]) {
      const index = deque[--tail];
      const nextIndex = head < tail ? deque[tail - 1] : right + 1;
      cost += (nextIndex - index) * (nums[left] - nums[index]);
    }

    deque[tail++] = left;
    // shrink the window until its required number of operations <= k
    while (cost > k) {
      cost -= nums[deque[head]] - nums[right];
      if (deque[head] === right) {
        head++;
      }
      right--;
    }

    // every subarray [left..x], where x <= right, is valid
    result += right - left + 1;
  }

  return result;
}
