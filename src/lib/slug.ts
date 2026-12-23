/** Minúsculas e sem acentos, para comparar textos em português. */
export const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export const slug = (texto: string) =>
  normalizar(texto).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
