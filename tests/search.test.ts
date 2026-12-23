import { describe, expect, it } from 'vitest';
import { filterIndexes, matches, normalize } from '@/lib/search';

describe('normalize', () => {
  it('tira acentos, maiúsculas e espaços a mais', () => {
    expect(normalize('  Computação   GRÁFICA ')).toBe('computacao grafica');
    expect(normalize('')).toBe('');
  });
});

describe('matches', () => {
  const text = 'Fundamentos de Computação Gráfica Pedro Jesus';

  it('aceita pesquisa vazia', () => {
    expect(matches(text, '')).toBe(true);
    expect(matches(text, '   ')).toBe(true);
  });

  it('ignora acentos e maiúsculas', () => {
    expect(matches(text, 'computacao')).toBe(true);
    expect(matches(text, 'GRÁFICA')).toBe(true);
  });

  it('exige todas as palavras, em qualquer ordem', () => {
    expect(matches(text, 'pedro grafica')).toBe(true);
    expect(matches(text, 'pedro compiladores')).toBe(false);
  });

  it('aceita partes de palavras', () => {
    expect(matches(text, 'fund comp')).toBe(true);
  });
});

describe('filterIndexes', () => {
  it('devolve os índices que correspondem', () => {
    const texts = ['Matemática para Leigos', 'Design de Compiladores', 'Matemática Discreta'];
    expect(filterIndexes(texts, 'matematica')).toEqual([0, 2]);
    expect(filterIndexes(texts, '')).toEqual([0, 1, 2]);
    expect(filterIndexes(texts, 'rust')).toEqual([]);
  });
});
