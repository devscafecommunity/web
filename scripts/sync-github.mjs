#!/usr/bin/env node
// Atualiza src/data/github.json com estrelas, datas e estado de arquivo dos
// repositórios públicos. Usa a API pública; GITHUB_TOKEN é opcional e só
// serve para evitar o limite de pedidos anónimos.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const ORGS = ['devscafecommunity', 'dryadlang'];
const OUTPUT = fileURLToPath(new URL('../src/data/github.json', import.meta.url));

/** @param {string} org */
async function fetchRepos(org) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'devscafe-web' };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const repos = [];
  for (let page = 1; ; page++) {
    const url = `https://api.github.com/orgs/${org}/repos?type=public&per_page=100&page=${page}`;
    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error(`${org}: ${response.status} ${response.statusText}`);
    const batch = await response.json();
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos;
}

const repos = {};
for (const org of ORGS) {
  for (const repo of await fetchRepos(org)) {
    // Defesa extra: um token com acesso privado nunca deve expor repos privados.
    if (repo.private) continue;
    repos[repo.full_name] = {
      stars: repo.stargazers_count,
      pushedAt: repo.pushed_at,
      archived: repo.archived,
    };
  }
}

const sorted = Object.fromEntries(Object.entries(repos).sort(([a], [b]) => a.localeCompare(b)));
const data = { generatedAt: new Date().toISOString(), repos: sorted };
await writeFile(OUTPUT, `${JSON.stringify(data, null, 2)}\n`);
console.log(`${Object.keys(sorted).length} repositórios públicos → ${OUTPUT}`);
