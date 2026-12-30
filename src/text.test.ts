import { expect, test } from 'vitest'
import { shout } from './text.ts'

test('shout returns the text in upper case with an exclamation mark', () => {
  expect(shout('hi')).toBe('HI!')
})
