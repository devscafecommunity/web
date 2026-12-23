import { describe, expect, it } from 'vitest';
import {
  formatDate,
  isLang,
  langFromPath,
  otherLang,
  parsePostId,
  pick,
  postPath,
  route,
  ROUTES,
  t,
} from '@/i18n';
import { ui } from '@/i18n/ui';

describe('dicionário', () => {
  it('tem as mesmas chaves nas duas línguas, sem textos vazios', () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui.pt).sort());
    for (const lang of ['pt', 'en'] as const) {
      for (const [key, value] of Object.entries(ui[lang])) {
        expect(value.trim(), `${lang}:${key}`).not.toBe('');
      }
    }
  });

  it('traduz por língua', () => {
    expect(t('pt', 'nav.library')).toBe('biblioteca');
    expect(t('en', 'nav.library')).toBe('library');
  });
});

describe('rotas', () => {
  it('põe o inglês sob /en/ e o português na raiz', () => {
    for (const paths of Object.values(ROUTES)) {
      expect(paths.en.startsWith('/en/')).toBe(true);
      expect(paths.pt.startsWith('/en/')).toBe(false);
      expect(paths.pt.endsWith('/')).toBe(true);
      expect(paths.en.endsWith('/')).toBe(true);
    }
  });

  it('resolve rotas e publicações', () => {
    expect(route('projects', 'pt')).toBe('/projetos/');
    expect(route('projects', 'en')).toBe('/en/projects/');
    expect(postPath('site-novo', 'pt')).toBe('/blog/site-novo/');
    expect(postPath('site-novo', 'en')).toBe('/en/blog/site-novo/');
  });

  it('deduz a língua a partir do caminho', () => {
    expect(langFromPath('/')).toBe('pt');
    expect(langFromPath('/projetos/')).toBe('pt');
    expect(langFromPath('/en/')).toBe('en');
    expect(langFromPath('/en/blog/x/')).toBe('en');
    expect(langFromPath('/entrada/')).toBe('pt');
  });
});

describe('utilitários de língua', () => {
  it('valida e alterna línguas', () => {
    expect(isLang('pt')).toBe(true);
    expect(isLang('fr')).toBe(false);
    expect(isLang(undefined)).toBe(false);
    expect(otherLang('pt')).toBe('en');
    expect(otherLang('en')).toBe('pt');
  });

  it('escolhe o texto da língua pedida', () => {
    expect(pick({ pt: 'olá', en: 'hello' }, 'en')).toBe('hello');
  });

  it('formata datas em UTC', () => {
    const date = new Date('2026-12-23T00:00:00Z');
    expect(formatDate(date, 'pt')).toBe('23 de dezembro de 2026');
    expect(formatDate(date, 'en')).toBe('23 December 2026');
  });
});

describe('parsePostId', () => {
  it('separa língua e slug', () => {
    expect(parsePostId('pt/site-novo')).toEqual({ lang: 'pt', slug: 'site-novo' });
    expect(parsePostId('en/2026/site-novo.md')).toEqual({ lang: 'en', slug: '2026/site-novo' });
  });

  it('recusa publicações fora de uma pasta de língua', () => {
    expect(() => parsePostId('site-novo')).toThrow();
    expect(() => parsePostId('fr/site-novo')).toThrow();
  });
});
