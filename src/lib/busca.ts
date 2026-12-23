import { normalizar } from './slug.ts';

export const GRUPOS = ['Guias', 'Comandos', 'Prompts'] as const;
/** `texto` só ajuda a encontrar; não aparece no resultado. `inicial` aparece antes de digitar. */
export type ItemBusca = {
  grupo: (typeof GRUPOS)[number];
  titulo: string;
  detalhe: string;
  url: string;
  texto?: string;
  inicial?: boolean;
};

const POR_GRUPO = 8;

export function preparar(itens: ItemBusca[]) {
  return itens.map((item) => ({
    item,
    titulo: normalizar(item.titulo),
    detalhe: normalizar(item.detalhe),
    texto: normalizar(item.texto ?? ''),
  }));
}
export type Indice = ReturnType<typeof preparar>;

/** Todos os termos precisam aparecer; acerto no título vem antes de detalhe, que vem antes de texto. */
export function buscar(indice: Indice, consulta: string) {
  const q = normalizar(consulta).trim();
  const termos = q.split(/\s+/);
  const nota = (e: Indice[number]) => {
    if (!q) return e.item.inicial ? 0 : -1;
    if (e.titulo.startsWith(q)) return 0;
    if (e.titulo.includes(q)) return 1;
    if (termos.every((t) => e.titulo.includes(t))) return 2;
    if (termos.every((t) => `${e.titulo} ${e.detalhe}`.includes(t))) return 3;
    return termos.every((t) => `${e.titulo} ${e.detalhe} ${e.texto}`.includes(t)) ? 4 : -1;
  };
  const achados = indice
    .map((e) => ({ item: e.item, nota: nota(e) }))
    .filter((r) => r.nota >= 0)
    .sort((a, b) => a.nota - b.nota);
  return GRUPOS.map((grupo) => ({
    grupo,
    itens: achados.filter((r) => r.item.grupo === grupo).slice(0, q ? POR_GRUPO : undefined).map((r) => r.item),
  })).filter((g) => g.itens.length);
}
