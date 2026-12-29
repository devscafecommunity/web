---
title: Four new community projects
description: Virtual reality on Linux, a modular synthesizer, Japanese by typing and everyday apps.
date: 2026-12-29
author: Dev's Café team
tags: [projects, community]
---

Four new projects joined the [projects page](/en/projects/). All of them are open source and live on the community GitHub.

## vinux

[vinux](https://github.com/devscafecommunity/vinux) gets virtual reality headsets running on Linux, including the ones nobody supports any more. Each headset is a recipe in a TOML file that says how to recognise it and what the machine needs. From those recipes, vinux:

- **diagnoses** what is missing (`vinux doctor`);
- **fixes** what it can, showing every change first and letting you undo it (`vinux fix`, `vinux revert`);
- **shows** session tracking in a 3D view of the room;
- **starts** the VR session and carries your desktop windows into the headset.

It sits on top of Monado and Envision instead of replacing them. The first supported headset is the HP Windows Mixed Reality (VR1000), and adding another means writing a recipe.

## SynthLabz

[SynthLabz](https://github.com/devscafecommunity/synthlabz) is a node-based modular synthesis workstation written in Rust.

- **Real-time audio**: the engine never allocates or locks inside the audio callback.
- **Modulate anything**: any parameter takes a modulation cable, and feedback loops work.
- **Sample-accurate events**, with hot-plug MIDI.

## KeyNihon

[KeyNihon](https://github.com/devscafecommunity/-KeyNihon-) teaches Japanese through typing: instead of picking from options, you type on your keyboard.

- **40 lessons** from N5 to N2.
- **Spaced review** of the words.
- **Corrections that understand the mistake**: it tells a swapped homophone from a typo.

It is a Flutter app for Android. The lessons are in Portuguese.

## MeApps

[MeApps](https://github.com/devscafecommunity/meapps) is a set of simple everyday apps that keep their data on your phone:

- reminders and notes (MeRemind);
- tasks (MeTasks);
- monthly budget (MeBudget);
- habits (MeHabits).

They all share the same look.

---

Want to help with one of these projects? Open an issue in its repository or talk to us on Discord.
