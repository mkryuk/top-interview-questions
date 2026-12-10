export function minimumAverageDifference(nums: number[]): number {
  const n = nums.length;

  let leftSum = 0;
  let rightSum = nums.reduce((sum, num) => sum + num, 0);

  let minDiff = Infinity;
  let minIndex = 0;

  for (let i = 0; i < n; i++) {
    leftSum += nums[i];
    rightSum -= nums[i];

    const leftAvg = Math.floor(leftSum / (i + 1));
    const rightAvg = i === n - 1 ? 0 : Math.floor(rightSum / (n - i - 1));

    const diff = Math.abs(leftAvg - rightAvg);

    if (diff < minDiff) {
      minDiff = diff;
      minIndex = i;
    }

    // zero is the smallest possible difference
    if (minDiff === 0) {
      break;
    }
  }

  return minIndex;
}
