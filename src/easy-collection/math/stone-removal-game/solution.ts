export function canAliceWin(n: number): boolean {
  let stones = 10;
  let isAliceTurn = true;

  while (n >= stones) {
    n -= stones;
    stones--;
    isAliceTurn = !isAliceTurn;
  }

  return !isAliceTurn;
}
