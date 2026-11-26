export function formatAUD(amount: number): string {
  return `A$${amount % 1 === 0 ? amount : amount.toFixed(2)}`;
}
