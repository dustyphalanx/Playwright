const { test, expect } = require('@playwright/test');
const { parseDate } = require('../utils');

test.describe('parseDate', () => {
  test('parses a valid ISO date string', () => {
    const result = parseDate('2026-07-23');
    expect(result.getUTCFullYear()).toBe(2026);
    expect(result.getUTCMonth()).toBe(6);
    expect(result.getUTCDate()).toBe(23);
  });

  test('throws on an invalid date string', () => {
    expect(() => parseDate('not-a-date')).toThrow('Invalid date string: not-a-date');
  });
});
