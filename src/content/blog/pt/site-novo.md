---
title: Um site novo para o Dev's Café
description: O Discord ficou cheio, por isso a biblioteca, os projetos e as novidades passam a viver aqui.
date: 2026-12-23
author: Pedro Kaleb
tags: [site, comunidade]
---

O servidor de Discord cresceu ao ponto de as coisas importantes se perderem entre canais. Uma mensagem com um livro, o link de um projeto ou um aviso acabam enterrados em poucos dias, e quem chega depois não os encontra.

Este site resolve isso. A conversa fica no Discord; o que é para durar passa para aqui.

## O que já podes ver

- **[Biblioteca](/biblioteca/)**: os livros, artigos e cursos que a comunidade escreve e publica no GitHub. Cada entrada aponta para o código-fonte, por isso podes ler, corrigir ou traduzir.
- **[Projetos](/projetos/)**: o que estamos a construir, do motor de jogos Caffeine às ferramentas mais pequenas, com filtro por categoria. Inclui a Dryad, a linguagem afiliada que o Caffeine usa para scripting.
- **Blog**: é aqui que vamos publicar as atualizações do site e da comunidade. Há um [feed RSS](/rss.xml) para quem preferir.

O site existe em português e em inglês.

## Como contribuir

O site é um repositório aberto: [devscafecommunity/web](https://github.com/devscafecommunity/web). Tudo o que lês está em ficheiros no repositório, e as alterações entram por pull request.

- Uma publicação do blog é um ficheiro Markdown em `src/content/blog/pt/` (e a tradução em `src/content/blog/en/`, com o mesmo nome).
- Os projetos estão em `src/data/projects.ts` e a biblioteca em `src/data/library.ts`.

Se encontrares um erro ou sentires falta de alguma coisa, abre uma issue ou fala connosco no Discord.
