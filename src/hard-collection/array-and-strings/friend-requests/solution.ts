export function friendRequests(n: number, restrictions: number[][], requests: number[][]): boolean[] {
  const uf = new UnionFind(n);
  const result: boolean[] = [];

  for (const [u, v] of requests) {
    const rootU = uf.find(u);
    const rootV = uf.find(v);

    // already belong to the same component
    if (rootU === rootV) {
      result.push(true);
      continue;
    }

    let allowed = true;

    for (const [x, y] of restrictions) {
      const rootX = uf.find(x);
      const rootY = uf.find(y);

      // check whether merging violates a restriction
      if ((rootX === rootU && rootY === rootV) || (rootX === rootV && rootY === rootU)) {
        allowed = false;
        break;
      }
    }

    if (allowed) {
      uf.union(rootU, rootV);
    }

    result.push(allowed);
  }

  return result;
}

class UnionFind {
  private parent: number[];
  private size: number[];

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

  union(x: number, y: number): void {
    let rootX = this.find(x);
    let rootY = this.find(y);

    if (rootX === rootY) {
      return;
    }

    // attach the smaller component to the larger one
    if (this.size[rootX] < this.size[rootY]) {
      [rootX, rootY] = [rootY, rootX];
    }

    this.parent[rootY] = rootX;
    this.size[rootX] += this.size[rootY];
  }
}
