export class Cashier {
  private readonly prices: Map<number, number>;
  private readonly n: number;
  private readonly discountMultiplier: number;
  private customerCount: number = 0;

  constructor(n: number, discount: number, products: number[], prices: number[]) {
    this.n = n;
    this.discountMultiplier = (100 - discount) / 100;
    this.prices = new Map<number, number>();

    for (let i = 0; i < products.length; i++) {
      this.prices.set(products[i], prices[i]);
    }
  }

  getBill(product: number[], amount: number[]): number {
    let bill = 0;

    for (let i = 0; i < product.length; i++) {
      bill += this.prices.get(product[i])! * amount[i];
    }

    this.customerCount++;

    if (this.customerCount % this.n === 0) {
      bill *= this.discountMultiplier;
    }

    return bill;
  }
}
