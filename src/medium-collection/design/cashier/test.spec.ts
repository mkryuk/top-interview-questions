import { Cashier } from "./solution";

describe("1357. Apply Discount Every n Orders:", () => {
  it("Cashier should pass example 1", () => {
    const cashier = new Cashier(3, 50, [1, 2, 3, 4, 5, 6, 7], [100, 200, 300, 400, 300, 200, 100]);

    let result = cashier.getBill([1, 2], [1, 2]);
    expect(result).toEqual(500.0);

    result = cashier.getBill([3, 7], [10, 10]);
    expect(result).toEqual(4000.0);

    result = cashier.getBill([1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1]);
    expect(result).toEqual(800.0);

    result = cashier.getBill([4], [10]);
    expect(result).toEqual(4000.0);

    result = cashier.getBill([7, 3], [10, 10]);
    expect(result).toEqual(4000.0);

    result = cashier.getBill([7, 5, 3, 1, 6, 4, 2], [10, 10, 10, 9, 9, 9, 7]);
    expect(result).toEqual(7350.0);

    result = cashier.getBill([2, 3, 5], [5, 3, 2]);
    expect(result).toEqual(2500.0);
  });
});
