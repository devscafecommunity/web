import type { Localized } from '@/i18n';

const DEVBOOKS = 'https://github.com/devscafecommunity/devbooks';
const DEVPAPERS = 'https://github.com/devscafecommunity/devpapers';

export type BookStatus = 'complete' | 'wip';

export interface BookEdition {
  /** Variante da língua, tal como está no catálogo (PT-PT, PT-BR). */
  readonly locale: string;
  readonly href: string;
}

export interface Book {
  readonly title: string;
  readonly volume: number;
  readonly area: Localized;
  readonly status: BookStatus;
  readonly editions: readonly BookEdition[];
}

export interface Paper {
  readonly id: string;
  /** Endereço da página do artigo no site; o texto está em src/content/papers. */
  readonly slug: string;
  readonly title: string;
  readonly area: string;
  readonly author: string;
  readonly year: number;
  readonly href: string;
}

export interface Guide {
  readonly title: string;
  readonly summary: Localized;
  readonly href: string;
  readonly modules?: readonly string[];
}

function book(path: string): string {
  return `${DEVBOOKS}/tree/main/livros/${path}`;
}

export const books: readonly Book[] = [
  {
    title: 'Matemática para Leigos',
    volume: 1,
    area: { pt: 'Matemática', en: 'Mathematics' },
    status: 'complete',
    editions: [
      { locale: 'PT-PT', href: book('matematica/matematica-para-leigos-vol1/ptpt') },
      { locale: 'PT-BR', href: book('matematica/matematica-para-leigos-vol1/ptbr') },
    ],
  },
  {
    title: 'Design de Compiladores',
    volume: 1,
    area: { pt: 'Compiladores', en: 'Compilers' },
    status: 'wip',
    editions: [{ locale: 'PT-BR', href: book('compiladores/design-de-compiladores-vol1/ptbr') }],
  },
  {
    title: 'Fundamentos de Computação Gráfica',
    volume: 1,
    area: { pt: 'Computação gráfica', en: 'Computer graphics' },
    status: 'wip',
    editions: [
      { locale: 'PT-BR', href: book('computacao-grafica/fundamentos-de-computacao-grafica-vol1/ptbr') },
    ],
  },
  {
    title: 'Todas as Gambiarras do PHP',
    volume: 1,
    area: { pt: 'Programação', en: 'Programming' },
    status: 'wip',
    editions: [{ locale: 'PT-PT', href: book('programacao/php/todas-as-gambiarras-do-php-vol1/ptpt') }],
  },
];

export const papers: readonly Paper[] = [
  {
    id: '0000000001',
    slug: 'graph-based-cognitive-memory',
    title:
      'Graph-Based Cognitive Memory: Otimizando o Uso de Tokens em Agentes de IA via Neo4j, Redis e Mecanismos de Atenção Exógenos',
    area: 'IA · LLM · agentic',
    author: 'Pedro Jesus',
    year: 2026,
    href: `${DEVPAPERS}/tree/main/software/ia/llm/agentic/0000000001-graph-based-cognitive-memory-otimizando-o-uso-de-tokens-em-agentes-de-ia-via-neo4j-redis-e-mecanismos-de-atencao-exogenos`,
  },
  {
    id: '0000000003',
    slug: 's-grace',
    title:
      'S-GRACE: Sistema de Recomendação Vetorial Baseado em Grafos de Conhecimento Heterogêneos e Embeddings Latentes',
    area: 'IA · recommendation systems',
    author: 'Pedro Jesus',
    year: 2026,
    href: `${DEVPAPERS}/tree/main/software/ia/recomendation-systems/graphs-and-embeddings/s-grace/0000000003-s-grace-sistema-de-recomendacao-vetorial-baseado-em-grafos`,
  },
];

export const guides: readonly Guide[] = [
  {
    title: 'Café with Code',
    summary: {
      pt: 'Curso e roteiro para quem começa a programar, assente na linguagem C.',
      en: 'A course and roadmap for people starting to program, built on the C language. Written in Portuguese.',
    },
    href: 'https://github.com/devscafecommunity/CafeWithCode_Course',
    modules: [
      'Introdução à programação',
      'Estrutura de um programa em C',
      'Tipos fundamentais',
      'Estruturas de controlo',
      'Manipulação de arrays',
      'Funções',
      'Ponteiros',
      'Estruturas e enumerações',
      'Ficheiros e I/O',
      'Práticas e projetos',
    ],
  },
  {
    title: 'Padrões de Commit',
    summary: {
      pt: 'A convenção de mensagens de commit que seguimos nos repositórios da comunidade.',
      en: 'The commit message convention we follow across the community repositories.',
    },
    href: 'https://github.com/devscafecommunity/PadroesdeCommit',
  },
  {
    title: 'POO com C#',
    summary: {
      pt: 'Os princípios fundamentais da programação orientada a objetos, explicados com C#.',
      en: 'The core principles of object-oriented programming, explained with C#.',
    },
    href: 'https://github.com/devscafecommunity/poo_principles_with_csharp',
  },
  {
    title: 'CodeForge',
    summary: {
      pt: 'Arquivo dos desafios semanais de programação, para praticar ao teu ritmo.',
      en: 'The archive of weekly programming challenges, to practise at your own pace.',
    },
    href: 'https://github.com/devscafecommunity/codeforge',
  },
];

export const libraryRepos = { devbooks: DEVBOOKS, devpapers: DEVPAPERS } as const;
