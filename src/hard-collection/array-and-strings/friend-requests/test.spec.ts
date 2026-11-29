import { friendRequests } from "./solution";

describe("2076. Process Restricted Friend Requests:", () => {
  it("friendRequests should return [true,false] for n = 3, restrictions = [[0,1]], requests = [[0,2],[2,1]]", () => {
    const n = 3;
    const restrictions = [[0, 1]];
    const requests = [
      [0, 2],
      [2, 1],
    ];
    const result = friendRequests(n, restrictions, requests);
    expect(result).toEqual([true, false]);
  });

  it("friendRequests should return [true,false] for n = 3, restrictions = [[0,1]], requests = [[1,2],[0,2]]", () => {
    const n = 3;
    const restrictions = [[0, 1]];
    const requests = [
      [1, 2],
      [0, 2],
    ];
    const result = friendRequests(n, restrictions, requests);
    expect(result).toEqual([true, false]);
  });

  it("friendRequests should return [true,false,true,false] for n = 5, restrictions = [[0,1],[1,2],[2,3]], requests = [[0,4],[1,2],[3,1],[3,4]]", () => {
    const n = 5;
    const restrictions = [
      [0, 1],
      [1, 2],
      [2, 3],
    ];
    const requests = [
      [0, 4],
      [1, 2],
      [3, 1],
      [3, 4],
    ];
    const result = friendRequests(n, restrictions, requests);
    expect(result).toEqual([true, false, true, false]);
  });
});
