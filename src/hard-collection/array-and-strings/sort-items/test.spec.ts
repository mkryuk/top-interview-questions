import { sortItems } from "./solution";

describe("1203. Sort Items by Groups Respecting Dependencies:", () => {
  it("sortItems should return [6,3,4,5,2,0,7,1] for example 1", () => {
    const n = 8;
    const m = 2;
    const group = [-1, -1, 1, 0, 0, 1, 0, -1];
    const beforeItems = [[], [6], [5], [6], [3, 6], [], [], []];
    const result = sortItems(n, m, group, beforeItems);
    expect(result).toEqual([6, 3, 4, 5, 2, 0, 7, 1]);
  });

  it("sortItems should return [] for example 2 with cyclic dependencies", () => {
    const n = 8;
    const m = 2;
    const group = [-1, -1, 1, 0, 0, 1, 0, -1];
    const beforeItems = [[], [6], [5], [6], [3], [], [4], []];
    const result = sortItems(n, m, group, beforeItems);
    expect(result).toEqual([]);
  });
});
