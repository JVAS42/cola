import { miniatura } from '@/lib/icone';
import { listarGuias, type Guia } from '@/lib/site';

export async function getStaticPaths() {
  return (await listarGuias()).map((guia) => ({ params: { id: guia.id }, props: { guia } }));
}

export const GET = ({ props: { guia } }: { props: { guia: Guia } }) =>
  new Response(miniatura(guia.titulo, guia.icone), { headers: { 'Content-Type': 'image/svg+xml' } });
