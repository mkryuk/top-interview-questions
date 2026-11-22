export function findSubtreeSizes(parent: number[], s: string): number[] {
  const n = parent.length;
  const children: number[][] = Array.from({ length: n }, () => []);

  for (let i = 1; i < n; i++) {
    children[parent[i]].push(i);
  }

  const lastSeen = new Array<number>(26).fill(-1);
  const newParent = [...parent];

  updateParents(0, children, s, lastSeen, newParent);

  const newChildren: number[][] = Array.from({ length: n }, () => []);

  for (let i = 1; i < n; i++) {
    newChildren[newParent[i]].push(i);
  }

  const answer = new Array<number>(n).fill(1);
  calculateSizes(0, newChildren, answer);

  return answer;
}

function updateParents(node: number, children: number[][], s: string, lastSeen: number[], newParent: number[]): void {
  const char = s.charCodeAt(node) - 97;
  const previous = lastSeen[char];

  if (previous !== -1) {
    newParent[node] = previous;
  }

  lastSeen[char] = node;

  for (const child of children[node]) {
    updateParents(child, children, s, lastSeen, newParent);
  }

  // restore the previous ancestor
  lastSeen[char] = previous;
}

function calculateSizes(node: number, children: number[][], answer: number[]): number {
  for (const child of children[node]) {
    answer[node] += calculateSizes(child, children, answer);
  }

  return answer[node];
}
