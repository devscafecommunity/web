import type { Localized } from '@/i18n';

export const site = {
  name: "Dev's Café",
  url: 'https://devscafe.org',
  github: 'https://github.com/devscafecommunity',
  repo: 'https://github.com/devscafecommunity/web',
  // Convite do README da organização. Trocar aqui quando houver um convite novo.
  discord: 'https://discord.gg/skwJuprZAP',
  studio: { name: 'Cappello Studio', url: 'https://capellostudio.devscafe.org/' },
  youtube: 'https://youtube.com/@devscafecom',
  twitter: 'https://twitter.com/devscafecom',
} as const;

export interface TeamMember {
  readonly name: string;
  readonly handle: string;
  readonly role: Localized;
}

export const team: readonly TeamMember[] = [
  { name: 'Pedro Kaleb', handle: 'LyeZinho', role: { pt: 'Fundador · backend e compiladores', en: 'Founder · backend and compilers' } },
  { name: 'Thiago Santos', handle: 'ThiagoSantosOFC', role: { pt: 'Design e engenharia', en: 'Design and engineering' } },
  { name: 'Octavio Ietsugu', handle: 'octavio-oi', role: { pt: 'Full-stack', en: 'Full-stack' } },
  { name: 'Luander De Faria', handle: 'LuanderFarias', role: { pt: 'Core team', en: 'Core team' } },
  { name: 'Yulu Gu', handle: 'yulo-sudo22', role: { pt: 'IA e machine learning', en: 'AI and machine learning' } },
  { name: 'Matheus Evangelista', handle: 'Tardis2001', role: { pt: 'Jogos e sistemas', en: 'Games and systems' } },
  { name: 'Matheus Garcias', handle: '0xdeadbad', role: { pt: 'Redes e segurança', en: 'Networking and security' } },
  { name: 'Denner6', handle: 'Denner6', role: { pt: 'Full-stack', en: 'Full-stack' } },
  { name: 'Ryder Z.', handle: 'artur-ryder', role: { pt: 'Cibersegurança', en: 'Cyber security' } },
];

export function avatarUrl(handle: string, size = 160): string {
  return `https://github.com/${handle}.png?size=${size}`;
}

export function profileUrl(handle: string): string {
  return `https://github.com/${handle}`;
}
