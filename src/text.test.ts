import { expect, test } from 'vitest'
import { shout } from './text.ts'

test('shout upper-cases the text and appends an exclamation mark', () => {
  expect(shout('hi')).toBe('HI!')
})
