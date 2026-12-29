import { describe, expect, it } from 'vitest';
import { seasonFor } from '@/lib/season';

const on = (month: number, day: number): Date => new Date(2026, month - 1, day);

describe('seasonFor', () => {
  it('usa o Halloween de 15 de outubro a 2 de novembro', () => {
    expect(seasonFor(on(10, 14))).toBe('default');
    expect(seasonFor(on(10, 15))).toBe('halloween');
    expect(seasonFor(on(10, 31))).toBe('halloween');
    expect(seasonFor(on(11, 2))).toBe('halloween');
    expect(seasonFor(on(11, 3))).toBe('default');
  });

  it('usa o Natal de 1 de dezembro ao Dia de Reis, atravessando o ano novo', () => {
    expect(seasonFor(on(11, 30))).toBe('default');
    expect(seasonFor(on(12, 1))).toBe('natal');
    expect(seasonFor(on(12, 31))).toBe('natal');
    expect(seasonFor(on(1, 1))).toBe('natal');
    expect(seasonFor(on(1, 6))).toBe('natal');
    expect(seasonFor(on(1, 7))).toBe('default');
  });

  it('usa a arte base no resto do ano', () => {
    for (const [month, day] of [[3, 1], [6, 15], [9, 30]] as const) {
      expect(seasonFor(on(month, day))).toBe('default');
    }
  });

  it('aceita outros períodos', () => {
    expect(seasonFor(on(4, 5), [{ season: 'halloween', from: [4, 1], to: [4, 10] }])).toBe('halloween');
    expect(seasonFor(on(4, 5), [])).toBe('default');
  });
});
