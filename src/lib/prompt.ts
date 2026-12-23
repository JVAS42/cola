import { normalizar, slug } from './slug.ts';

export type Campo = { chave: string; rotulo: string; dica: string; opcoes: string[]; padrao: string };
export type Parte = { texto: string; campo?: Campo };
/** `titulo` só existe nos blocos de prompt; o resto é texto do arquivo. */
export type Trecho = { titulo?: string; id?: string; partes: Parte[] };
export type Valores = Record<string, string>;

const CAMPO = /\[([^\]\n]+)\](?!\()/g;
const SO_MAIUSCULAS = /^[\p{Lu}\d\s/-]+$/u;

const frase = (texto: string) => {
  const t = SO_MAIUSCULAS.test(texto) ? texto.toLowerCase() : texto;
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/** Rótulo: o próprio nome, se estiver em MAIÚSCULAS; senão, o que vem antes dos dois-pontos na linha. */
function lerCampo(conteudo: string, antes: string): Campo {
  const [nome, ...resto] = conteudo.split(',');
  const temNome = SO_MAIUSCULAS.test(nome.trim());
  const contexto = antes.match(/([^.:\]\n]+):\s*$/)?.[1].trim();
  const padrao = conteudo.startsWith('=') ? conteudo.slice(1).trim() : '';
  const opcoes = conteudo.includes(' | ') ? conteudo.split(' | ').map((o) => o.trim()) : [];
  const rotulo = frase(temNome ? nome.trim() : contexto || conteudo);
  const dica = padrao || opcoes.length ? '' : temNome ? resto.join(',').trim() : contexto ? conteudo : '';
  return { chave: slug(rotulo), rotulo, dica, opcoes, padrao };
}

function partir(texto: string): Parte[] {
  const partes: Parte[] = [];
  let fim = 0;
  for (const m of texto.matchAll(CAMPO)) {
    const antes = texto.slice(texto.lastIndexOf('\n', m.index - 1) + 1, m.index);
    if (m.index > fim) partes.push({ texto: texto.slice(fim, m.index) });
    partes.push({ texto: m[0], campo: lerCampo(m[1], antes) });
    fim = m.index + m[0].length;
  }
  if (fim < texto.length) partes.push({ texto: texto.slice(fim) });
  return partes;
}

/** Separa os blocos ``` do resto. Sob um título "Instruções", colchetes são texto para a IA, não campos. */
export function lerPrompt(md: string): Trecho[] {
  const trechos: Trecho[] = [];
  let titulo = '';
  let texto: string[] = [];
  let bloco: string[] | undefined;

  const guardar = () => {
    if (texto.length) trechos.push({ partes: [{ texto: texto.join('\n') + '\n' }] });
    texto = [];
  };
  for (const linha of md.trim().split(/\r?\n/)) {
    if (bloco) {
      if (linha.startsWith('```')) {
        const conteudo = bloco.join('\n');
        const nome = titulo.replace(/\s*\(.*\)$/, '');
        const repetido = trechos.filter((t) => t.titulo?.replace(/ \d+$/, '') === nome).length;
        const final = repetido ? `${nome} ${repetido + 1}` : nome;
        const fixo = normalizar(titulo).startsWith('instrucoes');
        trechos.push({ titulo: final, id: slug(final), partes: fixo ? [{ texto: conteudo }] : partir(conteudo) });
        texto.push('\n' + linha);
        bloco = undefined;
      } else bloco.push(linha);
      continue;
    }
    if (linha.startsWith('#')) titulo = linha.replace(/^#+\s*/, '');
    texto.push(linha);
    if (linha.startsWith('```')) {
      guardar();
      bloco = [];
    }
  }
  if (bloco) throw new Error('Bloco de prompt sem ``` de fechamento.');
  guardar();
  return trechos;
}

/** Campos sem repetição, na ordem em que aparecem. */
export function camposDe(trechos: Trecho[]): Campo[] {
  const campos = new Map<string, Campo>();
  for (const { campo } of trechos.flatMap((t) => t.partes)) {
    if (campo && !campos.has(campo.chave)) campos.set(campo.chave, campo);
  }
  return [...campos.values()];
}

/** Troca cada campo pelo valor; em branco, mantém o nome entre colchetes. */
export function preencher(trechos: Trecho[], valores: Valores): (Parte & { preenchido: boolean })[] {
  return trechos.flatMap((t) =>
    t.partes.map(({ texto, campo }) => {
      const valor = campo && valores[campo.chave]?.trim();
      if (valor) return { texto: valor, campo, preenchido: true };
      return { texto: campo?.padrao ? `[${campo.rotulo}]` : texto, campo, preenchido: false };
    }),
  );
}

export const comoTexto = (partes: Parte[]) => partes.map((p) => p.texto).join('');

/** `01-buscar-fontes-docker-compose.md`: o arquivo mais o primeiro campo preenchido. */
export function nomeDoArquivo(arquivo: string, trechos: Trecho[], valores: Valores) {
  const primeiro = camposDe(trechos).find((c) => !c.padrao && !c.opcoes.length && valores[c.chave]?.trim());
  const sufixo = primeiro ? slug(valores[primeiro.chave]).slice(0, 40).replace(/-$/, '') : '';
  return `${[arquivo, sufixo].filter(Boolean).join('-')}.md`;
}
