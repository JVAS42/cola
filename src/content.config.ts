import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Arquivos que começam com "_" ficam fora das listas.
const base = { titulo: z.string(), descricao: z.string(), ordem: z.number() };

export const collections = {
  cheatsheets: defineCollection({
    loader: glob({ base: './cheatsheets', pattern: '[^_]*.md' }),
    schema: z.object({ ...base, categoria: z.string() }),
  }),
  prompts: defineCollection({
    loader: glob({ base: './prompts', pattern: '[^_]*.md' }),
    schema: z.object({ ...base, onde: z.string() }),
  }),
};
