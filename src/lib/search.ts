/** Pesquisa simples no cliente: sem acentos, sem maiúsculas, por palavras. */

/** Minúsculas, sem diacríticos e com espaços colapsados. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Verdadeiro se todas as palavras da pesquisa aparecem no texto. */
export function matches(haystack: string, query: string): boolean {
  const words = normalize(query).split(' ').filter(Boolean);
  if (words.length === 0) return true;
  const text = normalize(haystack);
  return words.every((word) => text.includes(word));
}

/** Índices dos textos que correspondem à pesquisa. */
export function filterIndexes(texts: readonly string[], query: string): number[] {
  const result: number[] = [];
  texts.forEach((text, index) => {
    if (matches(text, query)) result.push(index);
  });
  return result;
}
