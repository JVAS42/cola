import { MenuIcon } from 'lucide-react';
import { useState, type MouseEvent, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export default function MenuMovel({ children }: { children?: ReactNode }) {
  const [aberto, setAberto] = useState(false);
  // Links para um tópico não trocam de página, então o clique precisa fechar o menu.
  const fecharNoLink = (e: MouseEvent) => (e.target as Element).closest('a') && setAberto(false);

  return (
    <Sheet open={aberto} onOpenChange={setAberto}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Abrir menu" className="size-11 lg:hidden">
          <MenuIcon aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" aria-describedby={undefined} className="w-72 gap-0 bg-card">
        <SheetTitle className="titulo-card border-b px-4 py-4">Menu</SheetTitle>
        <nav aria-label="Guias e prompts" className="overflow-y-auto overscroll-contain p-3" onClick={fecharNoLink}>
          {children}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
