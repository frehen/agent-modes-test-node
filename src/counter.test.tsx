import { expect, test } from 'vitest'
import { MAX_COUNT, increment } from './counter.ts'

test('increments below the maximum', () => {
  expect(increment(0)).toBe(1)
  expect(increment(MAX_COUNT - 1)).toBe(MAX_COUNT)
})

test('leaves the count unchanged at the maximum', () => {
  expect(increment(MAX_COUNT)).toBe(MAX_COUNT)
})
