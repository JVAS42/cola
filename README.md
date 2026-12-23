# Cola

Colas das ferramentas que uso, com cópia em um clique, e prompts de estudo prontos para preencher.

Tudo vem dos arquivos `.md` deste repositório. Um push na `main` publica o site no GitHub Pages.

## Adicionar uma ferramenta

Crie `cheatsheets/nome-da-ferramenta.md`. O nome do arquivo vira o endereço da página.

````md
---
titulo: "SQLite"
descricao: "Comandos do dia a dia."
icone: sqlite
---

## Básico

### Abrir e consultar

```bash
~ sqlite3 <ARQUIVO>.db    # Abre o banco
~ .tables                 # Lista as tabelas
```
````

- `##` é um grupo e `###` é um card.
- Cada linha com `~ ` em um bloco de código vira um comando copiável. O texto depois de ` # ` vira a descrição e não é copiado.
- Blocos sem `~ ` são copiados inteiros.
- Listas, tabelas e textos aparecem normalmente no card.
- `icone` é o nome da ferramenta em [simpleicons.org](https://simpleicons.org), em minúsculas e sem espaços. Se o logo não existir lá, acrescente o desenho em `src/lib/icone.ts`. Sem essa linha, a miniatura mostra as iniciais.
- As ferramentas aparecem em ordem alfabética.

## Adicionar um prompt

Crie `prompts/nome-do-prompt.md`:

````md
---
titulo: "Revisar código"
descricao: "Encontrar problemas antes do commit."
onde: Claude
ordem: 7
---

**Como:** envie a mensagem com o código no fim.

## Mensagem

```text
Revise este código em [LINGUAGEM], com foco em [FOCO, ex.: segurança].
Nível de detalhe: [resumido | completo]
Idioma: [= português]
```
````

| No arquivo | No site |
|------------|---------|
| `[LINGUAGEM]` | Campo "Linguagem" |
| `[FOCO, dica]` | Campo "Foco", com a dica dentro |
| `Nível: [a \| b]` | Lista de opções chamada "Nível" |
| `Idioma: [= português]` | Campo "Idioma" já preenchido |

O mesmo nome em vários lugares é um campo só. Em blocos sob um título que começa com "Instruções", os colchetes ficam como texto.

Arquivos que começam com `_` não entram nas listas. O `prompts/_como-usar.md` é o texto da página de prompts.

## Rodar no computador

Precisa do Node.js 22.23.4 ou mais novo.

```bash
npm install
npm run dev       # abre em http://localhost:4321
npm test          # confere a leitura dos .md e os links entre eles
npm run check     # confere os tipos
```

## Publicar

Em **Settings → Pages → Source**, escolha **GitHub Actions** (só na primeira vez). O endereço acompanha o nome do repositório, mesmo se ele mudar: rode o workflow de novo depois de renomear.

Feito com Astro, React, Tailwind CSS e shadcn/ui.
