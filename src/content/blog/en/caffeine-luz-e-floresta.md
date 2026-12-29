---
title: "Caffeine: a whole forest and new light"
description: The engine and Doppio now grow forests on the GPU and gained area lights, reflections, light rays in fog and color grading.
date: 2026-12-29
author: Dev's Café team
tags: [caffeine, doppio, graphics]
---

The last two weeks of [Caffeine](https://github.com/devscafecommunity/caffeine) went into nature and light: more than fifty commits and three large pull requests covering terrain vegetation, example projects and lighting.

## Vegetation on the GPU

- **Terrain plants drawn by the graphics card**: culling runs in a compute shader, plants are drawn with indirect draws and have levels of detail and shadows.
- **Lighter in the distance**: loose leaves, twigs and grass thin out with distance, and distant plant detail is a scene setting in the Performance tab.
- **No more stutter**: new plants coming into view no longer cause hitches, and distant sun shadows are kept while only the camera moves.

Guide: [terrain vegetation on the GPU](https://caffeine.devscafe.org/en/docs/doppio/terrain-vegetation-gpu/).

## Nature Generator

Doppio's nature generator builds trees in stages (wood, shoots and leaves), each with its own material.

- **Trees and shrubs**: oaks with the trunk showing under the crown, fuller birches, spruces with limbs covered in needles.
- **Bark and leaves**: bark with furrows and broken plates, and leaves with three levels of veins, relief, thickness and an underside.
- **Rock**: rock that splits along joints, with the Strata and Fracture nodes and the Layered Cliff and Fractured Granite presets.
- **Editable materials**: bark, leaves and library materials are nodes anyone can open and change.

Guide: [Nature Generator](https://caffeine.devscafe.org/en/docs/doppio/nature-generator-guide/).

## Example projects

The Project Manager now has an **Example Projects** tab that builds complete projects with the editor's own tools, step by step, in front of you:

- **Forest**: 256 m of hills, a trail, a clearing, thirteen species, a sun, a sky and four cameras. It doubles as a benchmark and has already found three engine faults.
- **Light Room**: two closed rooms lit only by area lights and bounced light.
- **Sun Hall**: a room with narrow windows, a low sun and fog, for judging light rays and shadows.

Guide: [example projects](https://caffeine.devscafe.org/en/docs/doppio/example-projects/).

## Light

- **Area lights**: light rectangles with soft shadows (Create Entity > Area Light).
- **Photon**: glowing materials light the scene, and surfaces reflect the lit scene, on screen and off it. Guide: [Photon](https://caffeine.devscafe.org/en/docs/doppio/photon-guide/).
- **Light rays in fog**, and sky light no longer gets into closed rooms. Guide: [volumetric lighting](https://caffeine.devscafe.org/en/docs/rendering/volumetric-lighting/).
- **Color grading**: shadows, midtones, highlights and .cube tables, in a tab of its own. Guide: [color grading](https://caffeine.devscafe.org/en/docs/doppio/color-grading-guide/).
- **Solid shadows**: light no longer leaks through large walls.

All the documentation is at [caffeine.devscafe.org](https://caffeine.devscafe.org/en/). Caffeine is developed by [Cappello Studio](https://capellostudio.devscafe.org/), the community's game studio.
