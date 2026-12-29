import type { Localized } from '@/i18n';
import snapshot from './github.json';

export const CATEGORIES = ['engines', 'tools', 'web', 'apps', 'community', 'affiliated'] as const;
export type Category = (typeof CATEGORIES)[number];
export type ProjectStatus = 'active' | 'archived' | 'design';

export interface ProjectLink {
  readonly label: Localized;
  readonly href: string;
}

export interface Project {
  /** `organização/repositório` no GitHub. */
  readonly repo: string;
  readonly name: string;
  readonly category: Category;
  readonly summary: Localized;
  readonly stack: readonly string[];
  readonly featured?: boolean;
  readonly status?: ProjectStatus;
  readonly links?: readonly ProjectLink[];
}

export interface RepoStats {
  readonly stars: number;
  readonly pushedAt: string;
  readonly archived: boolean;
}

export interface ProjectView extends Project {
  readonly url: string;
  readonly status: ProjectStatus;
  readonly stars: number | null;
  readonly pushedAt: Date | null;
}

const docs: Localized = { pt: 'Documentação', en: 'Documentation' };
const website: Localized = { pt: 'Site', en: 'Website' };

export const projects: readonly Project[] = [
  {
    repo: 'devscafecommunity/caffeine',
    name: 'Caffeine',
    category: 'engines',
    featured: true,
    summary: {
      pt: 'Motor de jogos em C++20 sobre SDL3 GPU, com núcleo ECS e scripting em Lua e Dryad. O Doppio, o editor, gera materiais, terreno, água e florestas inteiras, e a luz já tem area lights, reflexos, raios na névoa e color grading.',
      en: 'A C++20 game engine on SDL3 GPU with an ECS core and Lua and Dryad scripting. Doppio, its editor, generates materials, terrain, water and whole forests, and lighting now has area lights, reflections, light rays in fog and color grading.',
    },
    stack: ['C++20', 'SDL3', 'Rust', 'Lua'],
    links: [
      { label: docs, href: 'https://caffeine.devscafe.org/' },
      { label: { pt: 'Cappello Studio', en: 'Cappello Studio' }, href: 'https://capellostudio.devscafe.org/' },
    ],
  },
  {
    repo: 'dryadlang/source',
    name: 'Dryad',
    category: 'affiliated',
    featured: true,
    summary: {
      pt: 'Linguagem de programação dinâmica e multi-paradigma, com sintaxe próxima de JavaScript, três motores de execução e uma biblioteca padrão escrita na própria linguagem. É a segunda linguagem de scripting do Caffeine.',
      en: 'A dynamic, multi-paradigm programming language with JavaScript-like syntax, three execution engines and a standard library written in the language itself. It is the second scripting language of Caffeine.',
    },
    stack: ['C++', 'Dryad'],
    links: [{ label: website, href: 'https://www.dryadlang.org/' }],
  },
  {
    repo: 'devscafecommunity/caf-pack',
    name: 'caf-pack',
    category: 'engines',
    summary: {
      pt: 'Pipeline de assets do Caffeine: converte PNG, OBJ, JSON e WAV em ficheiros binários .caf e agrupa-os num pacote .cap pronto para memory mapping.',
      en: 'The Caffeine asset pipeline: turns PNG, OBJ, JSON and WAV into binary .caf files and bundles them into a .cap package ready for memory mapping.',
    },
    stack: ['C++'],
  },
  {
    repo: 'devscafecommunity/doppio-plugins',
    name: 'Doppio Plugins',
    category: 'engines',
    summary: {
      pt: 'Coleção de plugins para o Doppio, o editor do Caffeine.',
      en: 'Plugin collection for Doppio, the Caffeine editor.',
    },
    stack: ['C++'],
  },
  {
    repo: 'devscafecommunity/city-must-grow',
    name: 'City Must Grow',
    category: 'engines',
    summary: {
      pt: 'Mod de Minecraft (NeoForge e Fabric) que transforma as vilas em organismos autónomos: economia própria, guardas com tática, expansão urbana procedural e vilas ligadas entre si.',
      en: 'A Minecraft mod (NeoForge and Fabric) that turns villages into autonomous organisms: their own economy, tactical guards, procedural urban growth and villages linked to each other.',
    },
    stack: ['Java', 'NeoForge', 'Fabric'],
  },
  {
    repo: 'devscafecommunity/Convoy',
    name: 'Convoy',
    category: 'engines',
    summary: {
      pt: 'Editor de arte pensado para o Caffeine: cada asset nasce ligado aos requisitos técnicos do motor.',
      en: 'An art editor designed for Caffeine: every asset is created against the technical requirements of the engine.',
    },
    stack: ['C++'],
  },
  {
    repo: 'devscafecommunity/WaveShaper',
    name: 'WaveShaper',
    category: 'engines',
    summary: {
      pt: 'DAW minimalista em C++17 para criar, processar e exportar áudio de jogos, com síntese subtrativa.',
      en: 'A minimalist C++17 DAW for creating, processing and exporting game audio, with subtractive synthesis.',
    },
    stack: ['C++17'],
  },
  {
    repo: 'devscafecommunity/passterm',
    name: 'PassTerm',
    category: 'tools',
    summary: {
      pt: 'Gestor de palavras-passe para o terminal, com cofre cifrado e injeção de variáveis de ambiente.',
      en: 'A terminal password manager with an encrypted vault and environment variable injection.',
    },
    stack: ['Rust'],
  },
  {
    repo: 'devscafecommunity/ScriptPilot',
    name: 'ScriptPilot',
    category: 'tools',
    summary: {
      pt: 'Orquestrador local para agendar e executar scripts em dispositivos da rede, com interface web self-hosted.',
      en: 'A local orchestrator to schedule and run scripts on devices in your network, with a self-hosted web interface.',
    },
    stack: ['TypeScript'],
  },
  {
    repo: 'devscafecommunity/vox',
    name: 'vox',
    category: 'tools',
    summary: {
      pt: 'Chat de terminal com cifra de ponta a ponta.',
      en: 'An end-to-end encrypted terminal chat.',
    },
    stack: ['C++'],
  },
  {
    repo: 'devscafecommunity/vinux',
    name: 'vinux',
    category: 'tools',
    summary: {
      pt: 'Põe headsets de realidade virtual a funcionar em Linux, incluindo os que já ninguém suporta: uma receita por headset e ferramentas para diagnosticar, corrigir, acompanhar o tracking e arrancar a sessão.',
      en: 'Gets virtual reality headsets running on Linux, including the ones nobody supports any more: one recipe per headset and tools to diagnose, fix, watch tracking and start a session.',
    },
    stack: ['Rust'],
  },
  {
    repo: 'devscafecommunity/synthlabz',
    name: 'SynthLabz',
    category: 'tools',
    summary: {
      pt: 'Estação de síntese modular baseada em nós: motor de áudio sem locks, qualquer parâmetro aceita um cabo de modulação e o MIDI liga-se a quente.',
      en: 'A node-based modular synthesis workstation: a lock-free audio engine, any parameter takes a modulation cable and MIDI devices plug in hot.',
    },
    stack: ['Rust', 'iced'],
  },
  {
    repo: 'devscafecommunity/mimi',
    name: 'MiMi',
    category: 'tools',
    summary: {
      pt: 'Sistema operativo cognitivo para agentes autónomos, com núcleo em Rust e C++ e microagentes num message bus. Corre localmente, com modelos locais, memórias, REPL e app de computador.',
      en: 'A cognitive operating system for autonomous agents, with a Rust and C++ core and micro-agents on a message bus. It runs locally, with local models, memories, a REPL and a desktop app.',
    },
    stack: ['Rust', 'C++'],
  },
  {
    repo: 'devscafecommunity/changelog-reports',
    name: 'changelog-reports',
    category: 'tools',
    summary: {
      pt: 'Gera relatórios de alterações a partir dos ficheiros staged do Git, com resumo opcional por um modelo local.',
      en: 'Generates change reports from staged Git files, with optional summaries from a local model.',
    },
    stack: ['Python'],
  },
  {
    repo: 'devscafecommunity/gitscore',
    name: 'GitScore',
    category: 'web',
    summary: {
      pt: 'Avalia perfis do GitHub a partir de dados públicos e gera pontuação, badges e rankings.',
      en: 'Scores GitHub profiles from public data and produces a score, badges and rankings.',
    },
    stack: ['TypeScript'],
  },
  {
    repo: 'devscafecommunity/SciTok',
    name: 'SciTok',
    category: 'web',
    summary: {
      pt: 'Um feed vertical de artigos científicos: cada scroll mostra um paper novo vindo do Semantic Scholar e do OpenAlex. Sem servidor nem login.',
      en: 'A vertical feed of scientific papers: every scroll shows a new paper from Semantic Scholar and OpenAlex. No server, no login.',
    },
    stack: ['TypeScript'],
  },
  {
    repo: 'devscafecommunity/regex-ide',
    name: 'Regex IDE',
    category: 'web',
    summary: {
      pt: 'IDE para criar, testar e perceber expressões regulares, com explicações automáticas e construção visual.',
      en: 'An IDE to write, test and understand regular expressions, with automatic explanations and a visual builder.',
    },
    stack: ['TypeScript'],
  },
  {
    repo: 'devscafecommunity/GitOverview',
    name: 'GitOverview',
    category: 'web',
    summary: {
      pt: 'Analisa repositórios Git de forma visual e gera os comandos de que precisas em poucos cliques.',
      en: 'Analyses Git repositories visually and generates the commands you need in a few clicks.',
    },
    stack: ['TypeScript'],
  },
  {
    repo: 'devscafecommunity/featManga',
    name: 'featManga',
    category: 'web',
    summary: {
      pt: 'Procura mangás na API da MangaDex com filtros por género, estado e conteúdo, e recomenda títulos.',
      en: 'Searches manga on the MangaDex API with genre, status and content filters, and recommends titles.',
    },
    stack: ['TypeScript'],
  },
  {
    repo: 'devscafecommunity/sprintly',
    name: 'Sprintly',
    category: 'web',
    summary: {
      pt: 'Plataforma para definir objetivos e transformá-los em planos de ação acompanháveis.',
      en: 'A platform to set goals and turn them into action plans you can track.',
    },
    stack: ['TypeScript'],
  },
  {
    repo: 'devscafecommunity/-KeyNihon-',
    name: 'KeyNihon',
    category: 'apps',
    summary: {
      pt: 'Aprende japonês a escrever: pratica hiragana, katakana e kanji a digitar no teu teclado, com 40 lições do N5 ao N2 e revisão espaçada.',
      en: 'Learn Japanese by typing: practise hiragana, katakana and kanji on your own keyboard, with 40 lessons from N5 to N2 and spaced review.',
    },
    stack: ['Dart', 'Flutter'],
  },
  {
    repo: 'devscafecommunity/meapps',
    name: 'MeApps',
    category: 'apps',
    summary: {
      pt: 'Apps do dia a dia que guardam tudo no teu telemóvel: lembretes, tarefas, orçamento e hábitos, com o mesmo visual.',
      en: 'Everyday apps that keep everything on your phone: reminders, tasks, budget and habits, all with the same look.',
    },
    stack: ['Dart', 'Flutter'],
  },
  {
    repo: 'devscafecommunity/codeforge',
    name: 'CodeForge',
    category: 'community',
    summary: {
      pt: 'Desafios semanais de programação da comunidade, com as soluções guardadas no repositório.',
      en: 'Weekly community programming challenges, with solutions kept in the repository.',
    },
    stack: ['Python'],
  },
  {
    repo: 'devscafecommunity/lucy',
    name: 'Lucy',
    category: 'community',
    summary: {
      pt: 'O bot do servidor de Discord da comunidade.',
      en: 'The bot of the community Discord server.',
    },
    stack: ['JavaScript'],
  },
  {
    repo: 'devscafecommunity/devradio-desktop',
    name: 'DevRadio Desktop',
    category: 'community',
    summary: {
      pt: 'Versão para computador da DevRadio, para ouvir música enquanto programas.',
      en: 'The desktop version of DevRadio, for listening to music while you code.',
    },
    stack: ['C#'],
  },
  {
    repo: 'dryadlang/oak',
    name: 'Oak',
    category: 'affiliated',
    summary: {
      pt: 'Gestor de pacotes da Dryad: os pacotes são repositórios git e o oak.lock fixa commits e hashes.',
      en: 'The Dryad package manager: packages are git repositories and oak.lock pins commits and hashes.',
    },
    stack: ['Rust'],
  },
  {
    repo: 'dryadlang/fern',
    name: 'Fern',
    category: 'affiliated',
    status: 'design',
    summary: {
      pt: 'Biblioteca web nativa da Dryad, com renderização no servidor e componentes ao estilo React.',
      en: 'The native web library for Dryad, with server-side rendering and React-style components.',
    },
    stack: ['Dryad'],
  },
];

const stats: Readonly<Record<string, RepoStats>> = snapshot.repos;

export function repoUrl(repo: string): string {
  return `https://github.com/${repo}`;
}

/** Junta os dados escritos à mão com o snapshot do GitHub (estrelas, datas, arquivo). */
export function toView(project: Project, source: Readonly<Record<string, RepoStats>> = stats): ProjectView {
  const repo = source[project.repo];
  const status: ProjectStatus = project.status ?? (repo?.archived ? 'archived' : 'active');
  return {
    ...project,
    url: repoUrl(project.repo),
    status,
    stars: repo ? repo.stars : null,
    pushedAt: repo ? new Date(repo.pushedAt) : null,
  };
}

const STATUS_ORDER: Readonly<Record<ProjectStatus, number>> = { active: 0, design: 1, archived: 2 };

/** Destaques primeiro (na ordem declarada), depois ativos antes de arquivados, e por atividade recente. */
export function sortProjects(list: readonly ProjectView[]): ProjectView[] {
  return [...list].sort((a, b) => {
    const featured = Number(b.featured ?? false) - Number(a.featured ?? false);
    if (featured !== 0) return featured;
    // Os destaques mantêm a ordem em que foram escritos.
    if (a.featured && b.featured) return 0;
    const status = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
    if (status !== 0) return status;
    return (b.pushedAt?.getTime() ?? 0) - (a.pushedAt?.getTime() ?? 0);
  });
}

export function allProjects(): ProjectView[] {
  return sortProjects(projects.map((project) => toView(project)));
}

export function featuredProjects(): ProjectView[] {
  return allProjects().filter((project) => project.featured);
}

export function usedCategories(list: readonly ProjectView[]): Category[] {
  return CATEGORIES.filter((category) => list.some((project) => project.category === category));
}

export const snapshotDate: string = snapshot.generatedAt;
