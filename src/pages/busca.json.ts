import type { ItemBusca } from '@/lib/busca';
import type { Bloco } from '@/lib/cheatsheet';
import { listarGuias, listarPrompts } from '@/lib/site';

const textoDe = (b: Bloco) =>
  b.tipo === 'texto' ? b.md : b.tipo === 'codigo' ? b.codigo : b.linhas.map((l) => `${l.comando} ${l.descricao}`).join(' ');

export async function GET() {
  const itens: ItemBusca[] = [];
  for (const guia of await listarGuias()) {
    itens.push({ grupo: 'Guias', titulo: guia.titulo, detalhe: guia.descricao, url: guia.url, inicial: true });
    for (const c of guia.cartoes) {
      const url = `${guia.url}#${c.id}`;
      const texto = c.blocos.map(textoDe).join(' ').replace(/\s+/g, ' ');
      itens.push({ grupo: 'Guias', titulo: c.titulo, detalhe: guia.titulo, url, texto });
      for (const b of c.blocos) {
        if (b.tipo !== 'comandos') continue;
        for (const l of b.linhas) {
          if (l.comando) itens.push({ grupo: 'Comandos', titulo: l.comando, detalhe: l.descricao || c.titulo, url });
        }
      }
    }
  }
  for (const p of await listarPrompts()) {
    itens.push({ grupo: 'Prompts', titulo: p.titulo, detalhe: p.descricao, url: p.url, texto: p.corpo, inicial: true });
  }
  return new Response(JSON.stringify(itens), { headers: { 'Content-Type': 'application/json' } });
}
