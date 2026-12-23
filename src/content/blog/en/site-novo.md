---
title: A new site for Dev's Café
description: The library, the projects and community news now have a home of their own.
date: 2026-12-23
author: Pedro Kaleb
tags: [site, community]
---

Dev's Café has a new site. The conversation stays on Discord; this is where we keep what is meant to last and should be easy to find, even if you have just arrived.

## What you can see today

- **[Library](/en/library/)**: the books, papers and courses the community writes and publishes on GitHub. Every entry links to its source, so you can read it, fix it or translate it. Most of it is written in Portuguese.
- **[Projects](/en/projects/)**: what we are building, from the Caffeine game engine to the smaller tools, with a category filter. It includes Dryad, the affiliated language Caffeine uses for scripting.
- **Blog**: this is where we will post updates about the site and the community. There is an [RSS feed](/en/rss.xml) if you prefer.

The site is available in Portuguese and English.

## How to contribute

The site is an open repository: [devscafecommunity/web](https://github.com/devscafecommunity/web). Everything you read lives in files in that repository, and changes come in through pull requests.

- A blog post is a Markdown file in `src/content/blog/en/` (with the Portuguese version in `src/content/blog/pt/`, under the same file name).
- Projects live in `src/data/projects.ts` and the library in `src/data/library.ts`.

If you find a mistake or something is missing, open an issue or talk to us on Discord.
