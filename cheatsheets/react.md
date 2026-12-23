---
titulo: "React"
descricao: "Projeto com Vite, estado e dados."
icone: react
---

## Instalação

### Instalar o Node.js

[Download oficial](https://nodejs.org/pt-br/download)

```bash
🔴🟡🟢
~ node -v   # Verifica a versão do Node.js
~ npm -v    # Verifica a versão do npm
```

## Projeto

### Criar um projeto com Vite

```bash
🔴🟡🟢
~ npm create vite@latest           # Cria o projeto em uma nova pasta
~ npm create vite@latest .         # Cria o projeto no diretório atual
```

### Instalar dependências

```bash
🔴🟡🟢
~ npm install                      # Instala tudo do package.json (atalho: npm i)
```

### Rodar o projeto

Para encerrar, use `CTRL + C`.

```bash
🔴🟡🟢
~ npm run dev                      # Inicia o servidor de desenvolvimento
```

## Componentes

### Estado

```jsx
~ const [itens, setItens] = useState([]);   # Cria o estado
~ setItens([...itens, novo]);               # Adiciona sem alterar o original
~ setItens(itens.filter((i) => i.id !== id));   # Remove
~ {itens.map((i) => <li key={i.id}>{i.nome}</li>)}   # Mostra a lista
~ {aberto && <Painel />}                    # Mostra só se for verdadeiro
```

### Buscar dados

```jsx
import { useEffect, useState } from "react";

function Lista() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/itens", { signal: ctrl.signal })
      .then((r) => r.json())
      .then(setItens)
      .catch((e) => { if (e.name !== "AbortError") console.error(e); });
    return () => ctrl.abort();   // limpeza ao sair da tela
  }, []);                        // [] = só ao entrar

  return <ul>{itens.map((i) => <li key={i.id}>{i.nome}</li>)}</ul>;
}
```
