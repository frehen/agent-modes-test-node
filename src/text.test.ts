import { expect, test } from 'vitest'
import { shout, whisper } from './text.ts'

test('shout upper-cases the text and appends an exclamation mark', () => {
  expect(shout('hi')).toBe('HI!')
})

test('whisper lower-cases the text and appends an ellipsis', () => {
  expect(whisper('Hi')).toBe('hi...')
})
