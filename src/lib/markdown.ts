import { Marked } from 'marked';

export type Pasta = 'cheatsheets' | 'prompts';
const LINK_MD = /^(?:\.\.\/(cheatsheets|prompts)\/|\.\/)?([\w-]+)\.md(#.*)?$/;

/** Troca links entre arquivos (`git.md`, `../prompts/x.md`) pelos endereços do site. */
export function resolverLink(href: string, pasta: Pasta, raiz: string) {
  const m = href.match(LINK_MD);
  return m ? `${raiz}${m[1] ?? pasta}/${m[2]}/${m[3] ?? ''}` : href;
}

const escapar = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Markdown para HTML. Tags cruas aparecem como texto, para `<BRANCH>` não sumir da página. */
export function paraHtml(md: string, pasta: Pasta, raiz: string) {
  const marked = new Marked({
    renderer: { html: ({ text }) => escapar(text) },
    walkTokens(token) {
      if (token.type === 'link') token.href = resolverLink(token.href, pasta, raiz);
    },
  });
  return (marked.parse(md, { async: false }) as string)
    .replaceAll('<table>', '<div class="rolagem" role="region" aria-label="Tabela" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>');
}
