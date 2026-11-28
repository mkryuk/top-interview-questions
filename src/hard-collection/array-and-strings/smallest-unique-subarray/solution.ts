export function smallestUniqueSubarray(nums: number[]): number {
  const n = nums.length;
  const sa = buildSuffixArray(nums);
  const lcp = buildLCP(nums, sa);

  let answer = n;

  for (let i = 0; i < n; i++) {
    const left = lcp[i];
    const right = i + 1 < n ? lcp[i + 1] : 0;

    const length = Math.max(left, right) + 1;
    const suffixLength = n - sa[i];

    if (length <= suffixLength) {
      answer = Math.min(answer, length);
    }
  }

  return answer;
}

export function countingSort(
  source: Int32Array,
  target: Int32Array,
  ranks: Int32Array,
  offset: number,
  classes: number,
): void {
  const n = source.length;
  const count = new Int32Array(classes + 1);

  for (let i = 0; i < n; i++) {
    const index = source[i] + offset;
    const key = index < n ? ranks[index] : 0;

    count[key]++;
  }

  for (let i = 1; i <= classes; i++) {
    count[i] += count[i - 1];
  }

  for (let i = n - 1; i >= 0; i--) {
    const index = source[i] + offset;
    const key = index < n ? ranks[index] : 0;

    target[--count[key]] = source[i];
  }
}

function buildSuffixArray(nums: number[]): Int32Array {
  const n = nums.length;

  const sa = Int32Array.from({ length: n }, (_, i) => i);

  const temp = new Int32Array(n);
  let ranks = new Int32Array(n);
  let nextRanks = new Int32Array(n);

  // sort suffixes by their first element
  sa.sort((a, b) => nums[a] - nums[b]);

  let classes = 1;
  ranks[sa[0]] = classes;

  for (let i = 1; i < n; i++) {
    if (nums[sa[i]] !== nums[sa[i - 1]]) {
      classes++;
    }

    ranks[sa[i]] = classes;
  }

  // double the compared prefix length at each iteration
  for (let len = 1; len < n && classes < n; len *= 2) {
    // radix sort by the second and first ranks
    countingSort(sa, temp, ranks, len, classes);
    countingSort(temp, sa, ranks, 0, classes);

    let nextClasses = 1;
    nextRanks[sa[0]] = nextClasses;

    for (let i = 1; i < n; i++) {
      const a = sa[i - 1];
      const b = sa[i];

      const aSecond = a + len < n ? ranks[a + len] : 0;

      const bSecond = b + len < n ? ranks[b + len] : 0;

      if (ranks[a] !== ranks[b] || aSecond !== bSecond) {
        nextClasses++;
      }

      nextRanks[b] = nextClasses;
    }

    [ranks, nextRanks] = [nextRanks, ranks];
    classes = nextClasses;
  }

  return sa;
}

function buildLCP(nums: number[], sa: Int32Array): Int32Array {
  const n = nums.length;
  const position = new Int32Array(n);
  const lcp = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    position[sa[i]] = i;
  }

  let matched = 0;

  // kasai's algorithm
  for (let i = 0; i < n; i++) {
    const rank = position[i];

    if (rank === 0) {
      matched = 0;
      continue;
    }

    const j = sa[rank - 1];

    while (i + matched < n && j + matched < n && nums[i + matched] === nums[j + matched]) {
      matched++;
    }

    lcp[rank] = matched;

    if (matched > 0) {
      matched--;
    }
  }

  return lcp;
}
