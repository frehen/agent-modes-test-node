import { expect, test } from 'vitest'
import { shout, whisper } from './text.ts'

test('shout returns the text in upper case with an exclamation mark', () => {
  expect(shout('hi')).toBe('HI!')
})

test('whisper returns the text in lower case with an ellipsis', () => {
  expect(whisper('Hi')).toBe('hi...')
})
