import { CheckIcon, CopyIcon, DownloadIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { anunciar, CONFIRMACAO_MS, copiar } from '@/lib/copiar';
import { camposDe, comoTexto, nomeDoArquivo, preencher, type Campo, type Trecho, type Valores } from '@/lib/prompt';

type Props = { arquivo: string; titulo: string; trechos: Trecho[] };
const COMPLETO = 'arquivo-completo';

export default function Gerador({ arquivo, titulo, trechos }: Props) {
  const blocos = useMemo(() => trechos.filter((t) => t.titulo), [trechos]);
  const [aba, setAba] = useState(() => (blocos.find((b) => camposDe([b]).length) ?? blocos[0])?.id ?? COMPLETO);
  const [valores, setValores] = useState<Valores>(() =>
    Object.fromEntries(camposDe(trechos).map((c) => [c.chave, c.padrao])),
  );
  const [copiado, setCopiado] = useState(false);
  const prazo = useRef<number>(undefined);

  // A aba fica no endereço, para recarregar ou guardar o link no mesmo ponto.
  useEffect(() => {
    const pedida = location.hash.slice(1);
    if (pedida === COMPLETO || blocos.some((b) => b.id === pedida)) setAba(pedida);
  }, [blocos]);
  const trocarAba = (nova: string) => {
    setAba(nova);
    history.replaceState(null, '', `#${nova}`);
  };

  const visiveis = aba === COMPLETO ? trechos : blocos.filter((b) => b.id === aba);
  const campos = camposDe(visiveis);
  const partes = preencher(visiveis, valores);
  const vazios = campos.filter((c) => !valores[c.chave]?.trim()).length;

  const aoCopiar = async () => {
    if (!(await copiar(comoTexto(partes).trim()))) return;
    setCopiado(true);
    clearTimeout(prazo.current);
    prazo.current = window.setTimeout(() => setCopiado(false), CONFIRMACAO_MS);
  };
  const aoBaixar = () => {
    const md = `# ${titulo}\n\n${comoTexto(preencher(trechos, valores)).trim()}\n`;
    const url = URL.createObjectURL(new Blob([md], { type: 'text/markdown;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = nomeDoArquivo(arquivo, trechos, valores);
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    anunciar('Arquivo baixado');
  };

  return (
    <Tabs value={aba} onValueChange={trocarAba} className="mt-6 gap-4">
      <div className="overflow-x-auto overflow-y-hidden border-b">
        <TabsList variant="line" aria-label="Partes do prompt" className="gap-4 p-0">
          {[...blocos.map((b) => [b.id!, b.titulo!]), [COMPLETO, 'Arquivo completo']].map(([id, nome]) => (
            <TabsTrigger key={id} value={id} aria-controls="previa" className="px-0 text-[13px]">
              {nome}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]">
        <form className="flex flex-col gap-4" autoComplete="off" onSubmit={(e) => e.preventDefault()}>
          {campos.map((campo) => (
            <CampoDoPrompt
              key={campo.chave}
              campo={campo}
              valor={valores[campo.chave] ?? ''}
              aoMudar={(valor) => setValores((v) => ({ ...v, [campo.chave]: valor }))}
            />
          ))}
          <p className="text-[13px] text-descricao">
            {campos.length
              ? 'O que você digita fica só nesta página e some ao recarregar.'
              : 'Esta parte não tem campos. É só copiar.'}
          </p>
        </form>
        <section id="previa" role="tabpanel" aria-label="Prévia" className="card md:sticky md:top-[72px]">
          <header className="flex flex-wrap items-center gap-2 border-b px-3.5 py-2.5">
            <h2 className="titulo-card">Prévia</h2>
            {vazios > 0 && (
              <span className="text-[13px] text-descricao tabular-nums">
                {vazios === 1 ? '1 campo vazio' : `${vazios} campos vazios`}
              </span>
            )}
            <div className="ml-auto flex gap-2">
              <Button variant="secondary" size="sm" onClick={aoCopiar} className={copiado ? 'bg-success-soft' : ''}>
                {copiado ? <CheckIcon aria-hidden="true" className="text-success" /> : <CopyIcon aria-hidden="true" />}
                Copiar
              </Button>
              <Button size="sm" onClick={aoBaixar}>
                <DownloadIcon aria-hidden="true" />
                Baixar .md
              </Button>
            </div>
          </header>
          <pre
            tabIndex={0}
            className="overflow-y-auto p-3.5 text-[13px] leading-normal break-words whitespace-pre-wrap focus-visible:-outline-offset-2 md:max-h-[calc(100dvh-160px)]"
          >
            {partes.map(({ texto, campo, preenchido }, i) =>
              campo ? (
                <mark key={i} className={preenchido ? 'rounded-sm bg-selecao text-foreground' : 'bg-transparent text-muted-foreground'}>
                  {texto}
                </mark>
              ) : (
                texto
              ),
            )}
          </pre>
        </section>
      </div>
    </Tabs>
  );
}

type CampoProps = { campo: Campo; valor: string; aoMudar: (valor: string) => void };

function CampoDoPrompt({ campo, valor, aoMudar }: CampoProps) {
  const id = `campo-${campo.chave}`;
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-[13px]">
        {campo.rotulo}
      </Label>
      {campo.opcoes.length ? (
        <NativeSelect id={id} name={campo.chave} value={valor} onChange={(e) => aoMudar(e.target.value)}>
          <NativeSelectOption value="">Escolha…</NativeSelectOption>
          {campo.opcoes.map((opcao) => (
            <NativeSelectOption key={opcao} value={opcao}>
              {opcao}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      ) : (
        <Textarea
          id={id}
          name={campo.chave}
          rows={1}
          value={valor}
          placeholder={campo.dica && `${campo.dica}…`}
          onChange={(e) => aoMudar(e.target.value)}
        />
      )}
    </div>
  );
}
