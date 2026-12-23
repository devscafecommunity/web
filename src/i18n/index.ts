import { ui, type UiKey } from './ui';

export const LANGS = ['pt', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt';

/** Texto em ambas as línguas; usado nos ficheiros de dados. */
export type Localized = Readonly<Record<Lang, string>>;

export const ROUTES = {
  home: { pt: '/', en: '/en/' },
  projects: { pt: '/projetos/', en: '/en/projects/' },
  content: { pt: '/conteudos/', en: '/en/content/' },
  library: { pt: '/conteudos/biblioteca/', en: '/en/content/library/' },
  papers: { pt: '/conteudos/artigos/', en: '/en/content/papers/' },
  courses: { pt: '/conteudos/cursos/', en: '/en/content/courses/' },
  blog: { pt: '/blog/', en: '/en/blog/' },
} as const satisfies Record<string, Localized>;

export type RouteKey = keyof typeof ROUTES;

export const HTML_LANG: Readonly<Record<Lang, string>> = { pt: 'pt-PT', en: 'en' };

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && (LANGS as readonly string[]).includes(value);
}

/** Língua de um caminho: `/en/...` é inglês, tudo o resto é português. */
export function langFromPath(pathname: string): Lang {
  const first = pathname.split('/').filter(Boolean)[0];
  return first === 'en' ? 'en' : DEFAULT_LANG;
}

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key];
}

export function route(key: RouteKey, lang: Lang): string {
  return ROUTES[key][lang];
}

export function postPath(slug: string, lang: Lang): string {
  return `${ROUTES.blog[lang]}${slug}/`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'pt' ? 'en' : 'pt';
}

/** Separa o id de um post (`pt/novo-site`) em língua e slug. */
export function parsePostId(id: string): { lang: Lang; slug: string } {
  const [first, ...rest] = id.replace(/\.md$/, '').split('/');
  if (!isLang(first) || rest.length === 0) {
    throw new Error(`Post fora de uma pasta de língua (pt/ ou en/): ${id}`);
  }
  return { lang: first, slug: rest.join('/') };
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-PT' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function pick(text: Localized, lang: Lang): string {
  return text[lang];
}
