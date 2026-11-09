import { busiestServers } from "./solution";

describe("1606. Find Servers That Handled Most Number of Requests:", () => {
  it("busiestServers should return [1] for k = 3, arrival = [1,2,3,4,5], load = [5,2,3,3,3]", () => {
    const k = 3;
    const arrival = [1, 2, 3, 4, 5];
    const load = [5, 2, 3, 3, 3];
    const result = busiestServers(k, arrival, load);
    expect(result).toEqual([1]);
  });

  it("busiestServers should return [0] for k = 3, arrival = [1,2,3,4], load = [1,2,1,2]", () => {
    const k = 3;
    const arrival = [1, 2, 3, 4];
    const load = [1, 2, 1, 2];
    const result = busiestServers(k, arrival, load);
    expect(result).toEqual([0]);
  });

  it("busiestServers should return [0,1,2] for k = 3, arrival = [1,2,3], load = [10,12,11]", () => {
    const k = 3;
    const arrival = [1, 2, 3];
    const load = [10, 12, 11];
    const result = busiestServers(k, arrival, load);
    expect(result).toEqual(jasmine.arrayWithExactContents([0, 1, 2]));
  });
});
