import { describe, expect, it } from 'vitest';
import { shout, whisper } from './text';

describe('shout', () => {
  it('returns the text in upper case with an exclamation mark', () => {
    expect(shout('hi')).toBe('HI!');
  });
});

describe('whisper', () => {
  it('returns the text in lower case with an ellipsis', () => {
    expect(whisper('Hi')).toBe('hi...');
  });
});
