import * as marcas from 'simple-icons';

type Marca = { hex: string; path: string };

/** Logos que o simpleicons.org não tem. Desenho de um traço só, em 24 x 24. */
const extras: Record<string, Marca> = {
  // Fonte: github.com/lobehub/lobe-icons (MIT).
  siAntigravity: {
    hex: '4285F4',
    path: 'M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z',
  },
};

/** Branco sobre cor escura, quase preto sobre cor clara. */
function corDoDesenho(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.35 ? '#111216' : '#ffffff';
}

/** Miniatura da ferramenta: o logo do simpleicons.org ou, sem `slug`, as maiúsculas do título. */
export function miniatura(titulo: string, slug?: string) {
  let hex = '52525b';
  let desenho: string;
  if (slug) {
    const nome = `si${slug[0].toUpperCase()}${slug.slice(1)}`;
    const marca = extras[nome] ?? (marcas as Record<string, Marca>)[nome];
    if (!marca) throw new Error(`Ícone "${slug}" não existe. Procure o nome em simpleicons.org ou apague a linha "icone".`);
    hex = marca.hex;
    desenho = `<path transform="translate(6 6) scale(.6667)" fill="${corDoDesenho(hex)}" d="${marca.path}"/>`;
  } else {
    const sigla = (titulo.match(/\p{Lu}/gu) ?? [titulo[0].toUpperCase()]).slice(0, 3).join('');
    desenho = `<text x="14" y="18" text-anchor="middle" font-family="system-ui,sans-serif" font-size="${sigla.length > 2 ? 10 : 12}" font-weight="700" fill="#ffffff">${sigla}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><rect x=".5" y=".5" width="27" height="27" rx="6" fill="#${hex}" stroke="#808795" stroke-opacity=".4"/>${desenho}</svg>`;
}
