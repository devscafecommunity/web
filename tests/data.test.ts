import { describe, expect, it } from 'vitest';
import snapshot from '@/data/github.json';
import { books, guides, libraryRepos, papers } from '@/data/library';
import {
  allProjects,
  CATEGORIES,
  featuredProjects,
  projects,
  repoUrl,
  snapshotDate,
  sortProjects,
  toView,
  usedCategories,
  type Project,
  type RepoStats,
} from '@/data/projects';
import { avatarUrl, profileUrl, site, team } from '@/data/site';

const base: Project = {
  repo: 'org/demo',
  name: 'Demo',
  category: 'tools',
  summary: { pt: 'pt', en: 'en' },
  stack: ['TypeScript'],
};

describe('projetos', () => {
  it('não repete repositórios e tem texto nas duas línguas', () => {
    const repos = projects.map((project) => project.repo);
    expect(new Set(repos).size).toBe(repos.length);
    for (const project of projects) {
      expect(project.repo).toMatch(/^[\w.-]+\/[\w.-]+$/);
      expect(project.summary.pt.length, project.repo).toBeGreaterThan(20);
      expect(project.summary.en.length, project.repo).toBeGreaterThan(20);
      expect(project.stack.length, project.repo).toBeGreaterThan(0);
      expect(CATEGORIES).toContain(project.category);
    }
  });

  it('só lista repositórios públicos que existem no snapshot', () => {
    for (const project of projects) {
      expect(Object.keys(snapshot.repos), project.repo).toContain(project.repo);
    }
  });

  it('junta os dados do snapshot', () => {
    const stats: Record<string, RepoStats> = {
      'org/demo': { stars: 7, pushedAt: '2026-01-02T00:00:00Z', archived: true },
    };
    const view = toView(base, stats);
    expect(view.url).toBe('https://github.com/org/demo');
    expect(view.stars).toBe(7);
    expect(view.status).toBe('archived');
    expect(view.pushedAt?.toISOString()).toBe('2026-01-02T00:00:00.000Z');
  });

  it('respeita o estado definido à mão e tolera repositórios fora do snapshot', () => {
    expect(toView({ ...base, status: 'design' }, {}).status).toBe('design');
    const unknown = toView(base, {});
    expect(unknown.status).toBe('active');
    expect(unknown.stars).toBeNull();
    expect(unknown.pushedAt).toBeNull();
  });

  it('ordena destaques, depois estado, depois atividade', () => {
    const stats: Record<string, RepoStats> = {
      'org/old': { stars: 0, pushedAt: '2024-01-01T00:00:00Z', archived: false },
      'org/new': { stars: 0, pushedAt: '2026-01-01T00:00:00Z', archived: false },
      'org/dead': { stars: 9, pushedAt: '2026-06-01T00:00:00Z', archived: true },
      'org/star': { stars: 0, pushedAt: '2020-01-01T00:00:00Z', archived: false },
    };
    const list = [
      toView({ ...base, repo: 'org/dead' }, stats),
      toView({ ...base, repo: 'org/old' }, stats),
      toView({ ...base, repo: 'org/ghost' }, stats),
      toView({ ...base, repo: 'org/plan', status: 'design' }, stats),
      toView({ ...base, repo: 'org/new' }, stats),
      toView({ ...base, repo: 'org/star', featured: true }, stats),
    ];
    expect(sortProjects(list).map((project) => project.repo)).toEqual([
      'org/star',
      'org/new',
      'org/old',
      'org/ghost',
      'org/plan',
      'org/dead',
    ]);
    expect(list[0]?.repo).toBe('org/dead');
  });

  it('mantém os destaques na ordem declarada', () => {
    const stats: Record<string, RepoStats> = {
      'org/a': { stars: 0, pushedAt: '2020-01-01T00:00:00Z', archived: false },
      'org/b': { stars: 0, pushedAt: '2026-01-01T00:00:00Z', archived: false },
    };
    const list = [
      toView({ ...base, repo: 'org/a', featured: true }, stats),
      toView({ ...base, repo: 'org/b', featured: true }, stats),
    ];
    expect(sortProjects(list).map((project) => project.repo)).toEqual(['org/a', 'org/b']);
    expect(featuredProjects()[0]?.name).toBe('Caffeine');
  });

  it('expõe destaques e categorias usadas', () => {
    const all = allProjects();
    expect(all).toHaveLength(projects.length);
    expect(featuredProjects().map((project) => project.name)).toEqual(
      expect.arrayContaining(['Caffeine', 'Dryad']),
    );
    expect(usedCategories(all)).toEqual([...CATEGORIES]);
    expect(usedCategories([])).toEqual([]);
    expect(repoUrl('a/b')).toBe('https://github.com/a/b');
    expect(Number.isNaN(Date.parse(snapshotDate))).toBe(false);
  });
});

describe('biblioteca', () => {
  it('aponta para os repositórios da comunidade', () => {
    for (const book of books) {
      expect(book.editions.length).toBeGreaterThan(0);
      for (const edition of book.editions) expect(edition.href.startsWith(libraryRepos.devbooks)).toBe(true);
    }
    for (const paper of papers) {
      expect(paper.href.startsWith(libraryRepos.devpapers)).toBe(true);
      expect(paper.href).toContain(paper.id);
    }
    for (const guide of guides) {
      expect(guide.href.startsWith(site.github)).toBe(true);
    }
  });
});

describe('equipa', () => {
  it('não repete pessoas e gera ligações do GitHub', () => {
    const handles = team.map((member) => member.handle);
    expect(new Set(handles).size).toBe(handles.length);
    expect(avatarUrl('LyeZinho')).toBe('https://github.com/LyeZinho.png?size=160');
    expect(avatarUrl('LyeZinho', 40)).toBe('https://github.com/LyeZinho.png?size=40');
    expect(profileUrl('LyeZinho')).toBe('https://github.com/LyeZinho');
  });
});
