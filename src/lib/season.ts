/** Variantes sazonais da arte da equipa, escolhidas pela data. */

export const SEASONS = ['default', 'halloween', 'natal'] as const;
export type Season = (typeof SEASONS)[number];

interface SeasonRange {
  readonly season: Exclude<Season, 'default'>;
  /** Mês (1–12) e dia em que começa, inclusive. */
  readonly from: readonly [number, number];
  /** Mês (1–12) e dia em que acaba, inclusive. Pode atravessar o ano novo. */
  readonly to: readonly [number, number];
}

/** Halloween de 15 de outubro a 2 de novembro; Natal de 1 de dezembro ao Dia de Reis. */
export const SEASON_RANGES: readonly SeasonRange[] = [
  { season: 'halloween', from: [10, 15], to: [11, 2] },
  { season: 'natal', from: [12, 1], to: [1, 6] },
];

function key(month: number, day: number): number {
  return month * 100 + day;
}

export function seasonFor(date: Date, ranges: readonly SeasonRange[] = SEASON_RANGES): Season {
  const today = key(date.getMonth() + 1, date.getDate());
  for (const range of ranges) {
    const from = key(...range.from);
    const to = key(...range.to);
    const inside = from <= to ? today >= from && today <= to : today >= from || today <= to;
    if (inside) return range.season;
  }
  return 'default';
}
