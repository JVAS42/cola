---
titulo: "JavaScript"
descricao: "Listas, objetos, página e requisições."
icone: javascript
---

## Linguagem

### Listas

```javascript
~ lista.map((n) => n * 2)         # Transforma cada item
~ lista.filter((n) => n > 1)      # Filtra
~ lista.reduce((soma, n) => soma + n, 0)   # Resume em um valor
~ lista.find((i) => i.id === id)  # Primeiro que atende
~ lista.toSorted((a, b) => a.preco - b.preco)   # Ordena sem alterar a original
~ [...new Set(lista)]             # Sem repetidos
```

### Objetos e texto

```javascript
~ const { id, ...resto } = usuario;   # Separa campos
~ const novo = { ...usuario, ativo: true };   # Copia mudando um campo
~ usuario?.endereco?.cidade ?? "sem cidade"   # Não quebra se faltar
~ `Olá, ${nome}`                  # Texto com valores
~ JSON.stringify(dados, null, 2)  # Objeto para texto
~ a === b                         # Compara sem converter tipos (evite ==)
```

### Módulos

```javascript
~ export function soma(a, b) { return a + b; }   # Exporta
~ import { soma } from "./soma.js";              # Importa
```

## Navegador

### Página

```javascript
~ document.querySelector(".classe")   # Primeiro elemento
~ document.querySelectorAll("li")     # Todos os elementos
~ el.textContent = texto;         # Escreve texto com segurança (evita XSS)
~ el.classList.toggle("ativo");   # Liga ou desliga uma classe
~ el.addEventListener("click", () => {});   # Reage ao clique
~ localStorage.setItem("tema", "escuro");   # Guarda no navegador
```

### Requisição

```javascript
async function buscar(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Erro ${res.status}`);   // fetch não falha em 404 ou 500
  return res.json();
}

const [a, b] = await Promise.all([buscar("/a"), buscar("/b")]);   // em paralelo
```
