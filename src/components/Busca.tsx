import { SearchIcon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Kbd } from '@/components/ui/kbd';
import { buscar, preparar, type Indice } from '@/lib/busca';

export default function Busca({ raiz }: { raiz: string }) {
  const [aberta, setAberta] = useState(false);
  const [consulta, setConsulta] = useState('');
  const [indice, setIndice] = useState<Indice>();
  const [falhou, setFalhou] = useState(false);
  const grupos = useMemo(() => (indice ? buscar(indice, consulta) : []), [indice, consulta]);

  useEffect(() => {
    const atalho = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'k' || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      setAberta((a) => !a);
    };
    document.addEventListener('keydown', atalho);
    return () => document.removeEventListener('keydown', atalho);
  }, []);

  // O índice só é baixado na primeira vez que a busca abre.
  useEffect(() => {
    if (!aberta || indice) return;
    setFalhou(false);
    fetch(`${raiz}busca.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((itens) => setIndice(preparar(itens)))
      .catch(() => setFalhou(true));
  }, [aberta, indice, raiz]);

  const mudarAbertura = (abrir: boolean) => {
    setAberta(abrir);
    if (!abrir) setConsulta('');
  };
  const ir = (url: string) => {
    mudarAbertura(false);
    location.assign(url);
  };

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setAberta(true)}
        aria-label="Buscar guias, comandos e prompts"
        aria-keyshortcuts="Control+K"
        className="size-11 border-transparent bg-transparent px-0 font-normal text-muted-foreground hover:border-border-hover md:h-9 md:w-full md:max-w-sm md:justify-start md:border-border md:bg-card md:px-3"
      >
        <SearchIcon aria-hidden="true" />
        <span className="hidden md:inline">Buscar…</span>
        <Kbd className="ml-auto hidden md:inline-flex">Ctrl+K</Kbd>
      </Button>
      <Dialog open={aberta} onOpenChange={mudarAbertura}>
        <DialogContent showCloseButton={false} className="gap-0 overflow-hidden rounded-[10px] bg-popover p-0 sm:max-w-[560px]">
          <DialogTitle className="sr-only">Buscar</DialogTitle>
          <DialogDescription className="sr-only">
            Digite para buscar. Use as setas para escolher e Enter para abrir.
          </DialogDescription>
          <Command shouldFilter={false} loop>
            <CommandInput value={consulta} onValueChange={setConsulta} placeholder="Buscar guias, comandos e prompts…" />
            <CommandList className="max-h-[min(420px,60dvh)] overscroll-contain">
              <CommandEmpty>
                {falhou
                  ? 'Não foi possível carregar a busca. Feche e abra de novo.'
                  : indice
                    ? `Nada encontrado para “${consulta}”. Tente uma palavra só.`
                    : 'Carregando…'}
              </CommandEmpty>
              {grupos.map(({ grupo, itens }) => (
                <CommandGroup key={grupo} heading={grupo}>
                  {itens.map((item, i) => (
                    <CommandItem key={i} value={`${grupo}-${i}-${item.url}`} onSelect={() => ir(item.url)}>
                      <span
                        className={`min-w-0 flex-1 truncate ${grupo === 'Comandos' ? 'font-mono [font-variant-ligatures:none]' : ''}`}
                      >
                        {item.titulo}
                      </span>
                      <span className="max-w-[45%] truncate text-descricao">{item.detalhe}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
