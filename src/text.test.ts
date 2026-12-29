import { describe, expect, it } from 'vitest';
import { shout } from './text';

describe('shout', () => {
  it('returns the text in upper case with an exclamation mark', () => {
    expect(shout('hi')).toBe('HI!');
  });
});
