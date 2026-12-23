import { slug } from './slug.ts';

/** Sem `comando`, a linha é só uma observação dentro do bloco. */
export type Linha = { comando: string; descricao: string };
export type Bloco =
  | { tipo: 'comandos'; linhas: Linha[] }
  | { tipo: 'codigo'; lang: string; codigo: string }
  | { tipo: 'texto'; md: string };
export type Cartao = { id: string; titulo: string; blocos: Bloco[]; largo: boolean };
export type Grupo = { titulo: string; cartoes: Cartao[] };

const MARCADOR = '🔴🟡🟢';
const SHELL = new Set(['bash', 'sh', 'shell', 'powershell', 'console']);
const TABELA_LARGA = /^\|(?:[^|\n]*\|){4,}\s*$/m;

/** `~ a || ~ b # descrição` vira uma linha por alternativa; quem não tem descrição herda a última. */
function lerComando(linha: string): Linha[] {
  const partes = linha.slice(2).split(/\s*\|\|\s*~\s+/).map((parte) => {
    const [, comando, descricao = ''] = parte.match(/^(.*?)(?:\s+#\s*(.*))?$/)!;
    return { comando: comando.trim(), descricao: descricao.trim() };
  });
  const ultima = partes[partes.length - 1].descricao;
  return partes.map((p) => ({ ...p, descricao: p.descricao || ultima }));
}

function lerCodigo(lang: string, linhas: string[]): Bloco {
  const uteis = linhas.filter((l) => l.trim() !== MARCADOR);
  if (!SHELL.has(lang) || !uteis.some((l) => l.startsWith('~ '))) {
    return { tipo: 'codigo', lang, codigo: uteis.join('\n').trimEnd() };
  }
  const saida: Linha[] = [];
  for (const linha of uteis) {
    const anterior = saida[saida.length - 1];
    if (linha.startsWith('~ ')) saida.push(...lerComando(linha));
    else if (anterior?.comando.endsWith('\\')) anterior.comando += '\n' + linha;
    else if (linha.trim()) saida.push({ comando: '', descricao: linha.trim() });
  }
  return { tipo: 'comandos', linhas: saida };
}

/** `##` vira grupo e `###` vira card. Conteúdo direto sob um `##` vira um card com o título do grupo. */
export function lerGuia(md: string): Grupo[] {
  const grupos: Grupo[] = [];
  const usados = new Map<string, number>();
  let cartao: Cartao | undefined;
  let texto: string[] = [];
  let codigo: { lang: string; linhas: string[] } | undefined;

  const abrir = (titulo: string) => {
    const base = slug(titulo) || 'secao';
    const vezes = (usados.get(base) ?? 0) + 1;
    usados.set(base, vezes);
    cartao = { id: vezes > 1 ? `${base}-${vezes}` : base, titulo, blocos: [], largo: false };
    grupos[grupos.length - 1].cartoes.push(cartao);
    return cartao;
  };
  const atual = () => {
    if (!grupos.length) throw new Error('Há conteúdo antes do primeiro título "##".');
    return cartao ?? abrir(grupos[grupos.length - 1].titulo);
  };
  const fecharTexto = () => {
    const trecho = texto.join('\n').trim();
    texto = [];
    if (!trecho) return;
    const alvo = atual();
    alvo.blocos.push({ tipo: 'texto', md: trecho });
    alvo.largo ||= TABELA_LARGA.test(trecho);
  };

  for (const linha of md.split(/\r?\n/)) {
    const cerca = linha.match(/^```(\w*)/);
    if (codigo) {
      if (cerca) {
        atual().blocos.push(lerCodigo(codigo.lang, codigo.linhas));
        codigo = undefined;
      } else codigo.linhas.push(linha);
    } else if (cerca) {
      fecharTexto();
      codigo = { lang: cerca[1], linhas: [] };
    } else if (linha.startsWith('## ')) {
      fecharTexto();
      cartao = undefined;
      grupos.push({ titulo: linha.slice(3).trim(), cartoes: [] });
    } else if (linha.startsWith('### ')) {
      fecharTexto();
      if (!grupos.length) grupos.push({ titulo: linha.slice(4).trim(), cartoes: [] });
      abrir(linha.slice(4).trim());
    } else texto.push(linha);
  }
  if (codigo) throw new Error('Bloco de código sem ``` de fechamento.');
  fecharTexto();
  return grupos.filter((g) => g.cartoes.length);
}

/** Lê a tabela de progresso (✅, 📍, ⬜) dos módulos do roteiro. */
export function lerProgresso(md: string) {
  const linhas = [...md.matchAll(/^\| (✅|📍|⬜) \|[^|]*\| ([^|]+) \|/gmu)];
  if (!linhas.length) return undefined;
  return {
    total: linhas.length,
    feitos: linhas.filter((l) => l[1] === '✅').length,
    atual: linhas.find((l) => l[1] === '📍')?.[2].trim(),
  };
}
