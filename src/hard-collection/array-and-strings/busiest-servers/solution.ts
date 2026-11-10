import { Heap } from "../../design/heap/heap";

export function busiestServers(k: number, arrival: number[], load: number[]): number[] {
  // min heap ordered by finish time
  const busy = new Heap<BusyServer>((left, right) => left.finishTime - right.finishTime);

  // 1 = available, 0 = busy
  const available = new FenwickTree(k);
  const handled = new Array<number>(k).fill(0);

  for (let server = 0; server < k; server++) {
    available.add(server, 1);
  }

  for (let i = 0; i < arrival.length; i++) {
    const time = arrival[i];

    // release servers that finished before this request
    while (!busy.isEmpty() && busy.top()!.finishTime <= time) {
      const finished = busy.pop()!;
      available.add(finished.server, 1);
    }

    const totalAvailable = available.sum(k - 1);

    if (totalAvailable === 0) {
      continue;
    }

    const preferred = i % k;

    // count available servers before preferred
    const availableBefore = preferred > 0 ? available.sum(preferred - 1) : 0;

    let server: number;

    if (totalAvailable > availableBefore) {
      // find first available server >= preferred
      server = available.lowerBound(availableBefore + 1);
    } else {
      // wrap around and find first available server
      server = available.lowerBound(1);
    }

    available.add(server, -1);
    handled[server]++;

    busy.push({
      finishTime: time + load[i],
      server,
    });
  }

  const maxHandled = Math.max(...handled);
  const result: number[] = [];

  for (let server = 0; server < k; server++) {
    if (handled[server] === maxHandled) {
      result.push(server);
    }
  }

  return result;
}

type BusyServer = {
  finishTime: number;
  server: number;
};

class FenwickTree {
  private tree: number[];

  constructor(size: number) {
    this.tree = new Array(size + 1).fill(0);
  }

  add(index: number, value: number): void {
    index++;
    while (index < this.tree.length) {
      this.tree[index] += value;
      index += index & -index;
    }
  }

  sum(index: number): number {
    let result = 0;
    index++;
    while (index > 0) {
      result += this.tree[index];
      index -= index & -index;
    }

    return result;
  }

  lowerBound(target: number): number {
    let index = 0;
    let bit = 1;

    while (bit * 2 < this.tree.length) {
      bit *= 2;
    }

    while (bit > 0) {
      const next = index + bit;

      if (next < this.tree.length && this.tree[next] < target) {
        index = next;
        target -= this.tree[next];
      }

      bit >>= 1;
    }

    return index;
  }
}
