---
title: A new site for Dev's Café
description: Discord got crowded, so the library, the projects and the news now live here.
date: 2026-12-23
author: Pedro Kaleb
tags: [site, community]
---

The Discord server grew to the point where important things got lost between channels. A message with a book, a link to a project or an announcement is buried within days, and people who arrive later never find it.

This site fixes that. The conversation stays on Discord; what is meant to last moves here.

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
