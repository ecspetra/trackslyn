import { formatTime } from './formatTime';

describe('formatTime', () => {
  it.each([
    [0, '0:00'],
    [5.9, '0:05'],
    [30, '0:30'],
    [65, '1:05'],
    [3600, '60:00'],
  ])('formats %p seconds as %p', (input, expected) => {
    expect(formatTime(input)).toBe(expected);
  });

  it.each([NaN, Infinity, -1])('falls back to 0:00 for %p', (input) => {
    expect(formatTime(input)).toBe('0:00');
  });
});
