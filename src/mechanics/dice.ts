export function rollDice(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

export function rollD50(): number {
  return rollDice(50);
}
