---
titulo: "Google Antigravity"
descricao: "Instalação, comandos, atalhos, escolha do modelo e Skills."
icone: antigravity
---

## Instalação

### Pré-requisitos

- **Conta:** uma conta Google. O plano gratuito já funciona, com limite semanal e menos modelos. Veja os [planos](https://antigravity.google/docs/plans).
- **Sistema:** Windows 10 (64 bits) ou mais novo, macOS 13 ou mais novo, ou Linux atual.
- **Git:** opcional, mas necessário para baixar Skills do GitHub.

O Antigravity tem aplicativo, extensão para editores e linha de comando, chamada `agy`. Esta cola usa a linha de comando.

### 1. Instalar no Windows

Abra o PowerShell.

```powershell
~ irm https://antigravity.google/cli/install.ps1 | iex   # Instala o agy
```

### 1. Instalar no macOS, Linux ou WSL

```bash
~ curl -fsSL https://antigravity.google/cli/install.sh | bash   # Instala o agy
```

### 1. Instalar o aplicativo ou a extensão

- **Aplicativo:** baixe em [antigravity.google/download](https://antigravity.google/download).
- **VS Code:** abra as extensões (`Ctrl+Shift+X`), procure por Google Antigravity e instale.
- **Outros editores:** JetBrains, Android Studio, Visual Studio, Zed, Xcode e Eclipse. Veja o [passo a passo](https://antigravity.google/docs/getting-started).

### 2. Conferir

Feche e abra o terminal antes.

```bash
~ agy --version                   # Mostra a versão instalada
~ agy update                      # Atualiza agora
~ agy changelog                   # Mostra o que mudou nas versões
```

Se algo falhar, veja a [solução de problemas](https://antigravity.google/docs/cli/troubleshooting).

## Primeiro acesso

### Fazer login

1. Entre na pasta do projeto e rode `agy`.
2. Escolha **Continue with Google** e entre na sua conta pelo navegador.
3. Escolha as cores e confirme que confia na pasta.

```bash
~ cd <PASTA_DO_PROJETO>           # Entra no projeto
~ agy                             # Abre o Antigravity e pede o login na primeira vez
~ agy login --status              # Mostra se estou conectado
```

### Preparar o projeto

Dentro do Antigravity:

```text
~ leia o projeto e crie um AGENTS.md curto, com comandos e padrões   # Cria as instruções do projeto
~ /config                         # Abre as preferências
~ /theme                          # Troca as cores
~ /keybindings                    # Troca os atalhos
~ /migrate-agent-settings         # Traz Skills e configurações do Claude Code, Codex ou Cursor
```

### Exemplo de AGENTS.md

Fica na raiz do projeto e é lido em toda sessão. `GEMINI.md` também funciona. O `CLAUDE.md` do projeto não é lido.

```markdown
# Projeto

- Instalar: `npm install`
- Testar antes de cada commit: `npm test`
- Usar 2 espaços de indentação
- As rotas ficam em `src/api/`
- Mensagens de commit em português
```

### Modos de permissão

Definem o que o Antigravity faz sem perguntar. `Shift+Tab` troca o modo.

| Modo | Sem perguntar |
|------|---------------|
| `default` | Só lê os arquivos do projeto |
| `accept-edits` | Também edita arquivos |
| `plan` | Lê e propõe um plano antes de mexer |
| `auto` | Edita e roda comandos, com verificação de segurança automática |

Quando disponível no seu computador, a sessão começa em `auto`. Para aprovar cada passo enquanto aprende, aperte `Shift+Tab` até o nome do modo sumir do canto da tela.

```bash
~ agy --mode accept-edits         # Edita sozinho, mas pergunta antes de rodar comandos
```

### Liberar e bloquear ações

Edite `~/.gemini/antigravity-cli/settings.json`, ou use `/permissions`. Vale para todos os projetos.

```json
{
  "permissions": {
    "allow": ["command(npm test)"],
    "deny": ["command(regex:git push( .*)?)"]
  }
}
```

## Comandos de terminal

### Abrir e continuar

```bash
~ agy                             # Abre uma sessão nova
~ agy -i "explique este projeto"  # Abre já com um pedido
~ agy -c                          # Continua a última conversa
~ agy --conversation <ID>         # Abre uma conversa pelo código dela
~ agy models                      # Lista os modelos da sua conta
~ agy --model <MODELO>            # Escolhe o modelo
~ agy --mode plan                 # Começa planejando, sem editar
~ agy --add-dir <PASTA>           # Inclui outra pasta na sessão
```

### Usar em scripts

Com `-p`, ele responde e sai, sem abrir a sessão.

```bash
~ agy -p "explique o arquivo main.py"           # Responde no terminal
~ agy -p "resuma o que mudou no git diff"       # Resume o que mudou
~ agy -p "liste as rotas" --output-format json  # Responde em JSON
~ agy -p "agora detalhe mais" --continue        # Continua a última conversa
```

### Conta e integrações

```bash
~ agy login                       # Entra na conta
~ agy logout                      # Sai da conta
~ agy mcp add <NOME> <URL>        # Conecta uma ferramenta externa (MCP)
~ agy mcp list                    # Lista as ferramentas conectadas
```

## Dentro da sessão

### Escrever o pedido

```text
~ explique @src/app.js            # @ aponta um arquivo
~ ! npm test                      # ! no campo vazio roda o comando e mostra o resultado
~ /                               # Lista os comandos e as Skills
~ ?                               # Mostra os atalhos
```

### Conversa e sessões

```text
~ /clear                          # Começa outra conversa (use ao trocar de tarefa)
~ /compact                        # Resume a conversa para liberar espaço
~ /context                        # Mostra quanto espaço já foi usado
~ /resume                         # Volta a uma conversa antiga
~ /rename <NOME>                  # Dá nome à sessão
~ /rewind                         # Volta a conversa a um ponto anterior
~ /btw <PERGUNTA>                 # Pergunta rápida, sem entrar na conversa
~ /copy                           # Copia a última resposta
~ /exit                           # Sai
```

### Configurações

```text
~ /model                          # Troca o modelo
~ /effort                         # Ajusta quanto ele pensa antes de responder
~ /permissions                    # Libera ou bloqueia ações
~ /mcp                            # Gerencia ferramentas externas
~ /usage                          # Mostra o consumo do plano
~ /antigravity-guide <PERGUNTA>   # Tira dúvidas pela documentação oficial
~ /help                           # Mostra a ajuda
```

### Planejar e revisar

```text
~ /plan <TAREFA>                  # Pede um plano antes de mexer no código
~ /grill-me <TAREFA>              # Ele faz perguntas até entender o que você quer
~ /artifact                       # Abre os planos e relatórios que ele criou
~ /diff                           # Mostra o que mudou
```

### Atalhos de teclado

| Tecla | O que faz |
|-------|-----------|
| `Esc` | Interrompe o Antigravity |
| `Esc` `Esc` | Limpa o campo; vazio, abre a conversa para voltar atrás |
| `Shift+Tab` | Troca o modo de permissão |
| `Ctrl+J` | Pula linha |
| `Ctrl+V` | Cola uma imagem ou um vídeo |
| `Ctrl+O` | Mostra os detalhes do que ele fez |
| `Ctrl+R` | Abre o plano para revisar |
| `Ctrl+B` `Ctrl+B` | Deixa o comando rodando em segundo plano |
| `Ctrl+C` | Interrompe; parado, duas vezes sai |

### Atalhos do aplicativo

No macOS, use `Cmd` no lugar de `Ctrl`.

| Tecla | O que faz |
|-------|-----------|
| `Ctrl+N` | Começa outra conversa |
| `Ctrl+K` | Busca conversas |
| `Ctrl+P` | Busca arquivos |
| `Ctrl+L` | Vai para o campo de mensagem |
| `Ctrl+/` | Escolhe o modelo |
| `Ctrl+J` | Mostra ou esconde o terminal |

## Uso

| Atividade | Modelo | Esforço |
|-----------|--------|---------|
| Dia a dia | Gemini Helium | `medium` ou `high` |
| Código | Gemini Neon | `high` ou `xhigh` |
| Tarefa longa e complexa | Gemini Carbon | `high` |
| Lote de até 200 arquivos | Gemini Helium | `low` |

Esforço é quanto ele pensa antes de responder. Mais esforço demora mais e gasta mais do plano.

- **Plano gratuito:** tem o Gemini Helium e o Gemini Hydrogen. Para código, use o Helium em `high` ou `xhigh`.
- **Planos pagos:** têm também o Orchestrator, em que um modelo planeja e outro mais rápido executa. A documentação o recomenda para a maior parte do desenvolvimento.

```text
~ /model                          # Escolhe o modelo e o esforço pelas setas
~ /effort high                    # Troca o esforço (low, medium, high ou xhigh)
~ /model <MODELO> <PEDIDO>        # Usa outro modelo só neste pedido
```

A escolha fica salva para as próximas sessões.

```bash
~ agy --model gemini-4-neon-xhigh   # Abre já com o modelo e o esforço
```

### Explorar, planejar e implementar

Use quando a tarefa mexe em vários arquivos.

1. **Explorar:** aperte `Shift+Tab` até `plan`. Ele lê o projeto antes de editar.
2. **Planejar:** peça o plano, abra com `Ctrl+R` e corrija antes de aprovar.
3. **Implementar:** aprove o plano e peça os testes no fim.

```text
~ explique como funciona o login em @src/auth/            # 1. Explorar
~ /plan adicione login com o Google, sem mudar o atual    # 2. Planejar
~ implemente o plano, rode os testes e corrija as falhas  # 3. Implementar
```

## Skills

### Antes de instalar uma Skill

Uma Skill é uma pasta com um arquivo `SKILL.md`, que ensina o Antigravity a fazer uma tarefa. O formato é o mesmo do Claude Code.

- Instale só de quem você confia: uma Skill pode rodar comandos no seu computador.
- Abra no GitHub o `SKILL.md` e a pasta `scripts/`, se houver, e leia antes.
- O repositório tem um arquivo `plugin.json`? Instale pelo Antigravity. Se não tem, copie a pasta da Skill.
- Para começar, use as [Skills da Anthropic](https://github.com/anthropics/skills). Elas não têm `plugin.json`, então copie a pasta.

### Instalar Skills pelo Antigravity

No terminal, fora da sessão. Um repositório que segue esse formato é o [obra/superpowers](https://github.com/obra/superpowers).

```bash
~ agy plugin install https://github.com/<DONO>/<REPOSITORIO>   # 1. Baixa e instala do GitHub
~ agy plugin list                                              # 2. Confere o que foi instalado
```

Se aparecer `could not detect plugin structure`, o repositório não tem `plugin.json`: copie a pasta da Skill.

### Copiar uma Skill no Windows

No PowerShell, com o Git instalado. O exemplo usa a Skill `webapp-testing`.

```powershell
~ git clone --depth 1 https://github.com/anthropics/skills.git skills-temp               # 1. Baixa o repositório
~ mkdir -Force "$HOME\.gemini\config\skills"                                             # 2. Cria a pasta das Skills
~ Copy-Item -Recurse skills-temp\skills\webapp-testing "$HOME\.gemini\config\skills\"    # 3. Copia a Skill
~ Remove-Item -Recurse -Force skills-temp                                                # 4. Apaga o que foi baixado
```

Para valer só em um projeto, copie para `.agents\skills\` na raiz dele.

### Copiar uma Skill no macOS, Linux ou WSL

```bash
~ git clone --depth 1 https://github.com/anthropics/skills.git skills-temp   # 1. Baixa o repositório
~ mkdir -p ~/.gemini/config/skills                                           # 2. Cria a pasta das Skills
~ cp -r skills-temp/skills/webapp-testing ~/.gemini/config/skills/           # 3. Copia a Skill
~ rm -rf skills-temp                                                         # 4. Apaga o que foi baixado
```

Para valer só em um projeto, copie para `.agents/skills/` na raiz dele.

### Usar e remover Skills

O Antigravity usa a Skill sozinho quando o pedido combina com ela. Para chamar direto, digite `/` e o nome da pasta.

```text
~ /skills                                          # Lista as Skills instaladas
~ /webapp-testing teste o login em localhost:3000  # Chama uma Skill
~ /skills reload                                   # Procura de novo, se ela não aparecer
~ /plugin uninstall <PACOTE>                       # Remove um pacote
```

Para remover uma Skill copiada, apague a pasta dela.

## Exemplos de uso

### Entender um projeto

```text
~ me dê uma visão geral deste projeto             # Comece amplo
~ onde fica a autenticação e como ela funciona?   # Depois aprofunde
~ siga o caminho do login, da tela até o banco    # Entenda um fluxo
```

### Corrigir um erro

Diga o que acontece, como repetir e como conferir.

```text
Ao errar a senha, a tela de login fica em branco.
Para repetir: abra /login e envie uma senha errada.
Encontre a causa e corrija.
Crie um teste que falhe sem a correção.
```

### Criar uma funcionalidade

Use com `/plan`, para aprovar o caminho antes.

```text
Adicione um filtro por data na lista de pedidos.
- Siga o padrão do filtro por status em @src/pedidos/
- Não adicione bibliotecas
- Rode os testes no fim e mostre o resultado
```

### Testes e refatoração

```text
~ crie testes para @src/calculo.js, incluindo casos de borda          # Testes
~ rode os testes e corrija as falhas                                  # Correção
~ refatore @src/utils.js sem mudar o comportamento e rode os testes   # Refatoração
~ /browser abra localhost:3000 e teste o cadastro                     # Teste no navegador
```

### Git

```text
~ o que eu mudei desde o último commit?           # Resumo
~ faça commits atômicos com mensagens descritivas # Commits
~ crie um pull request explicando as mudanças     # Pull request (precisa do gh)
~ me ajude a resolver os conflitos do merge       # Conflitos
```

### Boas práticas

- Seja específico: diga o arquivo, o resultado esperado e o que não mudar.
- Peça uma forma de conferir: testes, build ou captura de tela.
- Use `/clear` entre tarefas diferentes.
- Se ele errar duas vezes no mesmo ponto, use `/clear` e escreva um pedido melhor.
- Leia as mudanças com `/diff` antes de fazer commit.
- Não cole senhas nem chaves na conversa.

## Links oficiais

### Documentação

Em inglês.

- [Início rápido](https://antigravity.google/docs/getting-started)
- [Login](https://antigravity.google/docs/install)
- [Problemas na linha de comando](https://antigravity.google/docs/cli/troubleshooting)
- [Comandos da sessão e do terminal](https://antigravity.google/docs/cli/reference)
- [Atalhos](https://antigravity.google/docs/cheatsheet)
- [Modelos](https://antigravity.google/docs/models)
- [Skills](https://antigravity.google/docs/skills)
- [Pacotes de Skills](https://antigravity.google/docs/plugins)
- [Boas práticas](https://antigravity.google/docs/cli/best-practices)
- [Vindo do Claude Code](https://antigravity.google/docs/migration/claude-code)
