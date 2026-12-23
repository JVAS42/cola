import { getCollection, type CollectionEntry } from 'astro:content';
import { lerGuia, lerProgresso } from './cheatsheet';
import { paraHtml, type Pasta } from './markdown';

/** Endereço de base do site, sempre com barra no fim. */
export const RAIZ = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const html = (md: string, pasta: Pasta) => paraHtml(md, pasta, RAIZ);

const porOrdem = (a: { data: { ordem: number } }, b: { data: { ordem: number } }) => a.data.ordem - b.data.ordem;

export async function listarGuias() {
  const entradas = (await getCollection('cheatsheets')).sort(porOrdem);
  return entradas.map(({ id, data, body = '' }) => {
    const grupos = lerGuia(body);
    const cartoes = grupos.flatMap((g) => g.cartoes);
    const url = `${RAIZ}cheatsheets/${id}/`;
    const progresso = lerProgresso(body);
    const cartaoAtual = cartoes.find((c) => c.titulo === progresso?.atual);
    return { id, ...data, url, grupos, cartoes, progresso, urlAtual: cartaoAtual && `${url}#${cartaoAtual.id}` };
  });
}
export type Guia = Awaited<ReturnType<typeof listarGuias>>[number];

export async function listarPrompts() {
  const entradas = (await getCollection('prompts')).sort(porOrdem);
  return entradas.map((entrada: CollectionEntry<'prompts'>) => ({
    id: entrada.id,
    ...entrada.data,
    url: `${RAIZ}prompts/${entrada.id}/`,
    corpo: entrada.body ?? '',
  }));
}
export type Prompt = Awaited<ReturnType<typeof listarPrompts>>[number];

/** Categorias na ordem em que o primeiro guia de cada uma aparece. */
export function porCategoria(guias: Guia[]) {
  const mapa = new Map<string, Guia[]>();
  for (const guia of guias) mapa.set(guia.categoria, [...(mapa.get(guia.categoria) ?? []), guia]);
  return [...mapa];
}
