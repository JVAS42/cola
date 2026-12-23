import { getCollection, type CollectionEntry } from 'astro:content';
import { lerGuia } from './cheatsheet';
import { paraHtml, type Pasta } from './markdown';

/** Endereço de base do site, sempre com barra no fim. */
export const RAIZ = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const html = (md: string, pasta: Pasta) => paraHtml(md, pasta, RAIZ);

/** Ferramentas em ordem alfabética. */
export async function listarGuias() {
  const entradas = (await getCollection('cheatsheets')).sort((a, b) => a.data.titulo.localeCompare(b.data.titulo, 'pt'));
  return entradas.map(({ id, data, body = '' }) => {
    const grupos = lerGuia(body);
    const cartoes = grupos.flatMap((g) => g.cartoes);
    return { id, ...data, url: `${RAIZ}cheatsheets/${id}/`, imagem: `${RAIZ}icones/${id}.svg`, grupos, cartoes };
  });
}
export type Guia = Awaited<ReturnType<typeof listarGuias>>[number];

export async function listarPrompts() {
  const entradas = (await getCollection('prompts')).sort((a, b) => a.data.ordem - b.data.ordem);
  return entradas.map((entrada: CollectionEntry<'prompts'>) => ({
    id: entrada.id,
    ...entrada.data,
    url: `${RAIZ}prompts/${entrada.id}/`,
    corpo: entrada.body ?? '',
  }));
}
export type Prompt = Awaited<ReturnType<typeof listarPrompts>>[number];
