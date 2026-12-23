# Dev's Café — web

Site da comunidade [Dev's Café](https://devscafe.org): landing page, conteúdos open source (biblioteca, artigos e cursos, com pesquisa), showcase de projetos e blog. Estático, em português e inglês.

## Começar

Requer Node 22+ e pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:4321
```

| Comando | O que faz |
|---|---|
| `pnpm dev` | Servidor de desenvolvimento |
| `pnpm build` | Gera o site em `dist/` |
| `pnpm check` | Verificação de tipos (TypeScript estrito) |
| `pnpm test` | Testes com cobertura (mínimo 80%) |
| `pnpm validate` | `check` + `test` + `build`; corre antes de abrir um PR |
| `pnpm sync:github` | Atualiza estrelas e datas em `src/data/github.json` |

## Onde está cada coisa

| Conteúdo | Ficheiro |
|---|---|
| Publicações do blog | `src/content/blog/pt/*.md` e `src/content/blog/en/*.md` |
| Projetos | `src/data/projects.ts` |
| Conteúdos (biblioteca, artigos, cursos) | `src/data/library.ts` |
| Equipa e ligações (Discord, GitHub) | `src/data/site.ts` |
| Textos da interface | `src/i18n/ui.ts` |
| Animações em dithering | `src/lib/shader.ts`, `src/lib/dither-runtime.ts` |

### Escrever uma publicação

Cria `src/content/blog/pt/<slug>.md` e, para a tradução, `src/content/blog/en/<slug>.md` com o mesmo nome de ficheiro:

```md
---
title: Título
description: Uma frase que resume a publicação.
date: 2026-12-23
author: O teu nome
tags: [comunidade]
---

Texto em Markdown.
```

`draft: true` esconde a publicação do site publicado.

### Acrescentar um projeto

Junta uma entrada a `projects` em `src/data/projects.ts`, com o resumo nas duas línguas, e corre `pnpm sync:github`. Só entram repositórios públicos: os testes falham se o repositório não estiver no snapshot.

## Línguas

O português fica na raiz (`/projetos/`) e o inglês em `/en/` (`/en/projects/`). As rotas estão em `src/i18n/index.ts`; cada página em `src/pages/` só escolhe a língua e delega numa vista de `src/views/`.

## Licença

[MIT](LICENSE)
