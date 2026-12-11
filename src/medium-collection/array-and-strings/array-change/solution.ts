export function arrayChange(nums: number[], operations: number[][]): number[] {
  const indices = new Map<number, number>();

  // map each number to its index
  for (let i = 0; i < nums.length; i++) {
    indices.set(nums[i], i);
  }

  // apply replacement operations
  for (const [oldValue, newValue] of operations) {
    const index = indices.get(oldValue)!;

    nums[index] = newValue;

    indices.delete(oldValue);
    indices.set(newValue, index);
  }

  return nums;
}
