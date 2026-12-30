import { expect, test } from 'vitest'
import { greet } from './greet.ts'

test('greets by name', () => {
  expect(greet('Ada')).toBe('Hello, Ada!')
})
