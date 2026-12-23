/** Lê a mensagem em leitores de tela, sem mostrar nada na página. */
export function anunciar(mensagem: string) {
  const aviso = document.getElementById('aviso');
  if (!aviso) return;
  aviso.textContent = '';
  requestAnimationFrame(() => (aviso.textContent = mensagem));
}

export async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    anunciar('Copiado');
    return true;
  } catch {
    anunciar('O navegador bloqueou a cópia. Selecione o texto e use Ctrl+C.');
    return false;
  }
}

/** Quanto tempo a confirmação verde fica na tela. */
export const CONFIRMACAO_MS = 1500;
