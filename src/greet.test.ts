import { expect, test } from 'vitest'
import { greet } from './greet.ts'

test('greets the name it is given', () => {
  expect(greet('Ada')).toBe('Hello, Ada!')
})
