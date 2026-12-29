/** Variantes sazonais da arte da equipa. */

export const SEASONS = ['default', 'halloween', 'natal'] as const;
export type Season = (typeof SEASONS)[number];

/** Outubro veste-se de Halloween, dezembro de Natal; o resto do ano usa a arte base. */
export function seasonFor(date: Date): Season {
  const month = date.getMonth();
  if (month === 9) return 'halloween';
  if (month === 11) return 'natal';
  return 'default';
}

export function isSeason(value: string | undefined): value is Season {
  return value !== undefined && (SEASONS as readonly string[]).includes(value);
}
