export function sortItems(n: number, m: number, group: number[], beforeItems: number[][]): number[] {
  const groups = [...group];
  let groupCount = m;

  // assign a unique group to every ungrouped item
  for (let i = 0; i < n; i++) {
    if (groups[i] === -1) {
      groups[i] = groupCount++;
    }
  }

  const itemGraph: number[][] = Array.from({ length: n }, () => []);

  const groupGraph: number[][] = Array.from({ length: groupCount }, () => []);

  const itemInDegree = new Array<number>(n).fill(0);
  const groupInDegree = new Array<number>(groupCount).fill(0);

  // build item and group dependency graphs
  for (let i = 0; i < n; i++) {
    for (const prev of beforeItems[i]) {
      itemGraph[prev].push(i);
      itemInDegree[i]++;

      const prevGroup = groups[prev];
      const currentGroup = groups[i];

      // add a group dependency only between different groups
      if (prevGroup !== currentGroup) {
        groupGraph[prevGroup].push(currentGroup);
        groupInDegree[currentGroup]++;
      }
    }
  }

  const itemOrder = topologicalSort(itemGraph, itemInDegree);
  const groupOrder = topologicalSort(groupGraph, groupInDegree);

  // detect cycles in either graph
  if (itemOrder.length !== n || groupOrder.length !== groupCount) {
    return [];
  }

  const groupedItems: number[][] = Array.from({ length: groupCount }, () => []);

  // preserve the topological order within each group
  for (const item of itemOrder) {
    groupedItems[groups[item]].push(item);
  }

  const result: number[] = [];

  // append groups in their topological order
  for (const groupId of groupOrder) {
    for (const item of groupedItems[groupId]) {
      result.push(item);
    }
  }

  return result;
}

function topologicalSort(graph: number[][], inDegree: number[]): number[] {
  const queue: number[] = [];
  const result: number[] = [];

  // enqueue nodes without dependencies
  for (let i = 0; i < inDegree.length; i++) {
    if (inDegree[i] === 0) {
      queue.push(i);
    }
  }

  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];
    result.push(node);

    for (const next of graph[node]) {
      inDegree[next]--;

      if (inDegree[next] === 0) {
        queue.push(next);
      }
    }
  }

  return result;
}
