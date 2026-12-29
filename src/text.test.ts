import { expect, test } from 'vitest'
import { shout } from './text.ts'

test('shout returns the text in upper case with ! appended', () => {
  expect(shout('hi')).toBe('HI!')
})
