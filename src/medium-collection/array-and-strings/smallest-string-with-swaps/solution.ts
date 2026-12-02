export function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  const n = s.length;
  const uf = new UnionFind(n);
  const groups = new Map<number, string[]>();

  // build connected components
  for (const [a, b] of pairs) {
    uf.union(a, b);
  }

  // collect characters by component
  for (let i = 0; i < n; i++) {
    const root = uf.find(i);

    if (!groups.has(root)) {
      groups.set(root, []);
    }

    groups.get(root)!.push(s[i]);
  }

  // sort in descending order for efficient pop operations
  for (const chars of groups.values()) {
    chars.sort((a, b) => b.charCodeAt(0) - a.charCodeAt(0));
  }

  // reconstruct the lexicographically smallest string
  const result: string[] = [];

  for (let i = 0; i < n; i++) {
    const root = uf.find(i);
    result.push(groups.get(root)!.pop()!);
  }

  return result.join("");
}

class UnionFind {
  private readonly parent: number[];
  private readonly size: number[];

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
  }

  find(x: number): number {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }

    return this.parent[x];
  }

  union(a: number, b: number): void {
    let rootA = this.find(a);
    let rootB = this.find(b);

    if (rootA === rootB) {
      return;
    }

    // attach the smaller component to the larger one
    if (this.size[rootA] < this.size[rootB]) {
      [rootA, rootB] = [rootB, rootA];
    }

    this.parent[rootB] = rootA;
    this.size[rootA] += this.size[rootB];
  }
}
