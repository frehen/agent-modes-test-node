export const MAX_COUNT = 10

export function increment(count: number): number {
  return Math.min(count + 1, MAX_COUNT)
}
