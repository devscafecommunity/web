---
title: Quatro projetos novos na comunidade
description: Realidade virtual em Linux, um sintetizador modular, japonês a escrever e apps do dia a dia.
date: 2026-12-29
author: Equipa Dev's Café
tags: [projetos, comunidade]
---

Entraram quatro projetos novos na [página de projetos](/projetos/). Todos são open source e estão no GitHub da comunidade.

## vinux

[vinux](https://github.com/devscafecommunity/vinux) põe headsets de realidade virtual a funcionar em Linux, incluindo os que já ninguém suporta. Cada headset é uma receita num ficheiro TOML, que diz como o reconhecer e o que a máquina precisa. A partir dessas receitas, o vinux:

- **diagnostica** o que falta (`vinux doctor`);
- **corrige** o que consegue, mostrando cada alteração antes e permitindo desfazê-la (`vinux fix`, `vinux revert`);
- **mostra** o tracking da sessão numa vista 3D da sala;
- **arranca** a sessão de VR e leva as janelas do ambiente de trabalho para dentro do headset.

Assenta no Monado e no Envision, sem os substituir. O primeiro headset suportado é o HP Windows Mixed Reality (VR1000), e adicionar outro é escrever uma receita.

## SynthLabz

[SynthLabz](https://github.com/devscafecommunity/synthlabz) é uma estação de síntese modular baseada em nós, escrita em Rust.

- **Áudio em tempo real**: o motor nunca aloca memória nem bloqueia dentro do callback de áudio.
- **Modulação em tudo**: qualquer parâmetro aceita um cabo de modulação, e os loops de feedback funcionam.
- **Eventos precisos à amostra**, com MIDI ligado a quente.

## KeyNihon

[KeyNihon](https://github.com/devscafecommunity/-KeyNihon-) ensina japonês pela escrita: em vez de escolher entre opções, escreves no teclado.

- **40 lições** do N5 ao N2.
- **Revisão espaçada** das palavras.
- **Correção que percebe o erro**: distingue um homófono trocado de uma gralha.

É uma app Flutter para Android.

## MeApps

[MeApps](https://github.com/devscafecommunity/meapps) é um conjunto de apps simples para o dia a dia, que guardam os dados no teu telemóvel:

- lembretes e notas (MeRemind);
- tarefas (MeTasks);
- orçamento mensal (MeBudget);
- hábitos (MeHabits).

Todas partilham o mesmo visual.

---

Queres ajudar num destes projetos? Abre uma issue no repositório ou fala connosco no Discord.
