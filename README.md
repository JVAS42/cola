# Cola

Site pessoal de consulta rápida: comandos que copio com um clique, o roteiro de estudos para AI/MLOps Architect e prompts com campos para preencher.

Tudo vem dos arquivos `.md` deste repositório. Um push na `main` publica o site no GitHub Pages.

## Adicionar um cheatsheet

Crie `cheatsheets/nome-do-guia.md`. O nome do arquivo vira o endereço da página.

````md
---
titulo: "Redis"
descricao: "Comandos do dia a dia."
categoria: Ferramentas
ordem: 25
---

## Básico

### Conectar e consultar

```bash
~ redis-cli               # Abre o terminal do Redis
~ redis-cli get <CHAVE>   # Lê uma chave
```
````

- `##` é um grupo e `###` é um card.
- Cada linha com `~ ` em um bloco `bash` ou `powershell` vira um comando copiável. O texto depois de ` # ` vira a descrição e não é copiado.
- Blocos de outras linguagens, ou `bash` sem `~ `, são copiados inteiros.
- Listas, tabelas e textos aparecem normalmente no card.
- Uma `categoria` nova cria uma seção nova. `ordem` define a posição.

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

## Marcar o progresso

Na tabela "Progresso" do módulo, troque 📍 por ✅ e marque 📍 na semana seguinte. O "Estou em" e a contagem do site se atualizam sozinhos.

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
