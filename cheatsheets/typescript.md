---
titulo: "TypeScript"
descricao: "Tipos, generics, utilitários e terminal."
icone: typescript
---

## Tipos

### Definir

```typescript
~ interface Usuario { id: number; nome: string; email?: string }   # Objeto, com campo opcional
~ type Status = "aberto" | "fechado";   # Só estes valores
~ type Resposta<T> = { dados: T } | { erro: string };   # Genérico
~ const rotas = { inicio: "/" } as const;   # Valores fixos, não só string
~ type Rota = keyof typeof rotas; # Nomes dos campos de um objeto
```

### Utilitários

```typescript
~ Partial<Usuario>                # Tudo opcional
~ Pick<Usuario, "id" | "nome">    # Só alguns campos
~ Omit<Usuario, "id">             # Todos menos alguns
~ Record<string, number>          # Dicionário
~ Awaited<ReturnType<typeof buscar>>   # O que a função assíncrona devolve
```

### Conferir antes de usar

```typescript
function ler(r: Resposta<Usuario>) {
  if ("erro" in r) return r.erro;   // aqui r só pode ser o erro
  return r.dados.nome;
}
```

## Terminal

### Compilador

```bash
~ npm install -D typescript       # Instala no projeto
~ npx tsc --init                  # Cria o tsconfig.json
~ npx tsc --noEmit                # Só confere os tipos
```
