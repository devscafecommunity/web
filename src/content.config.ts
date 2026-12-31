import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Um ficheiro por língua: src/content/blog/pt/<slug>.md e .../en/<slug>.md.
// O mesmo slug nas duas pastas liga as traduções entre si.
const blog = defineCollection({
  loader: glob({ pattern: '{pt,en}/**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Publicação que mostra o leitor do estudo (línguas e versões) em vez do corpo.
    study: z.boolean().default(false),
  }),
});

// Textos do estudo de autonomia cognitiva: src/content/study/<língua>/<versão>.md
const study = defineCollection({
  loader: glob({ pattern: '{pt-br,pt-pt,en}/*.md', base: './src/content/study' }),
  schema: z.object({
    title: z.string(),
    toc: z.array(z.object({ id: z.string(), level: z.number(), text: z.string() })).default([]),
  }),
});

export const collections = { blog, study };
