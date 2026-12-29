---
title: "Caffeine: uma floresta inteira e uma luz nova"
description: O motor e o Doppio passaram a gerar florestas no GPU e ganharam area lights, reflexos, raios de luz na névoa e color grading.
date: 2026-12-29
author: Equipa Dev's Café
tags: [caffeine, doppio, gráficos]
---

As últimas duas semanas do [Caffeine](https://github.com/devscafecommunity/caffeine) foram dedicadas à natureza e à luz. São mais de cinquenta commits e três pull requests grandes: vegetação no terreno, projetos de exemplo e iluminação.

## Vegetação no GPU

- **Plantas no terreno desenhadas pela placa gráfica**: o culling corre num compute shader, as plantas são desenhadas com draws indiretos e têm níveis de detalhe e sombras.
- **Ao longe ficam mais leves**: folhas soltas, galhos e relva vão rareando com a distância, e o detalhe das plantas ao longe é uma opção da cena no separador Performance.
- **O caminho não pára**: já não há engasgos quando entram plantas novas no campo de visão, e as sombras do sol ao longe mantêm-se enquanto só a câmara se mexe.

Guia: [vegetação do terreno no GPU](https://caffeine.devscafe.org/pt/docs/doppio/terrain-vegetation-gpu/).

## Nature Generator

O gerador de natureza do Doppio constrói árvores por etapas (madeira, rebentos e folhas), cada uma com o seu material.

- **Árvores e arbustos**: carvalhos com o tronco à vista debaixo da copa, bétulas mais cheias, abetos com ramos cobertos de agulhas.
- **Cascas e folhas**: cascas com sulcos e placas partidas, e folhas com três níveis de nervuras, relevo, espessura e verso.
- **Rocha**: rocha que parte pelas juntas, com os nós Strata e Fracture e os presets Layered Cliff e Fractured Granite.
- **Materiais editáveis**: casca, folhas e materiais da biblioteca são nós que qualquer pessoa pode abrir e alterar.

Guia: [Nature Generator](https://caffeine.devscafe.org/pt/docs/doppio/nature-generator-guide/).

## Projetos de exemplo

O Project Manager tem agora um separador **Example Projects**, que constrói projetos completos com as ferramentas do próprio editor, passo a passo, à tua frente:

- **Forest**: 256 m de colinas, um trilho, uma clareira, treze espécies, um sol, um céu e quatro câmaras. Serve de benchmark e já encontrou três falhas no motor.
- **Light Room**: duas salas fechadas iluminadas só por area lights e luz refletida.
- **Sun Hall**: uma sala com janelas estreitas, sol baixo e névoa, para avaliar raios de luz e sombras.

Guia: [projetos de exemplo](https://caffeine.devscafe.org/pt/docs/doppio/example-projects/).

## Luz

- **Area lights**: retângulos de luz com sombras suaves (Create Entity > Area Light).
- **Photon**: materiais que brilham iluminam a cena, e as superfícies refletem a cena iluminada, dentro e fora do ecrã. Guia: [Photon](https://caffeine.devscafe.org/pt/docs/doppio/photon-guide/).
- **Raios de luz na névoa**, e a luz do céu deixa de entrar em salas fechadas. Guia: [iluminação volumétrica](https://caffeine.devscafe.org/pt/docs/rendering/volumetric-lighting/).
- **Color grading**: sombras, meios-tons, altas luzes e tabelas .cube, num separador próprio. Guia: [color grading](https://caffeine.devscafe.org/pt/docs/doppio/color-grading-guide/).
- **Sombras mais sólidas**: a luz já não atravessa paredes grandes.

Toda a documentação está em [caffeine.devscafe.org](https://caffeine.devscafe.org/pt/). O Caffeine é desenvolvido pelo [Cappello Studio](https://capellostudio.devscafe.org/), o estúdio de jogos da comunidade.
