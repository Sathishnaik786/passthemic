import { describe, it, expect } from 'vitest';
import { slugify, estimateReadingTimeMinutes } from './index.js';

describe('shared utilities', () => {
  it('slugifies titles cleanly', () => {
    expect(slugify("Hyderabad's Emerging Startup Ecosystem!")).toBe('hyderabads-emerging-startup-ecosystem');
  });

  it('estimates reading time', () => {
    expect(estimateReadingTimeMinutes('word '.repeat(400))).toBe(2);
  });
});
