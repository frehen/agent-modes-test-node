import { expect, test } from 'vitest'
import { shout, whisper } from './text.ts'

test('shout returns the text in upper case with ! appended', () => {
  expect(shout('hi')).toBe('HI!')
})

test('whisper returns the text in lower case with ... appended', () => {
  expect(whisper('Hi')).toBe('hi...')
})
