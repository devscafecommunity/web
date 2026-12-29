import { describe, expect, it } from 'vitest';
import { isSeason, seasonFor, SEASONS } from '@/lib/season';

describe('seasonFor', () => {
  it('usa o Halloween em outubro e o Natal em dezembro', () => {
    expect(seasonFor(new Date(2026, 9, 1))).toBe('halloween');
    expect(seasonFor(new Date(2026, 9, 31))).toBe('halloween');
    expect(seasonFor(new Date(2026, 11, 29))).toBe('natal');
  });

  it('usa a arte base no resto do ano', () => {
    for (const month of [0, 1, 2, 3, 4, 5, 6, 7, 8, 10]) {
      expect(seasonFor(new Date(2026, month, 15)), String(month)).toBe('default');
    }
  });
});

describe('isSeason', () => {
  it('reconhece só as variantes conhecidas', () => {
    for (const season of SEASONS) expect(isSeason(season)).toBe(true);
    expect(isSeason('pascoa')).toBe(false);
    expect(isSeason(undefined)).toBe(false);
  });
});
