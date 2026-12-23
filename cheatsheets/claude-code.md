---
titulo: "Claude Code"
descricao: "Instalação, comandos, atalhos, escolha do modelo e Skills."
icone: claudecode
---

## Instalação

### Pré-requisitos

- **Conta:** plano Pro, Max, Ultra, Team ou Enterprise, ou conta no [Claude Console](https://platform.claude.com/), que cobra por uso. O plano gratuito não inclui o Claude Code. Veja os [preços](https://claude.com/pricing).
- **Sistema:** Windows 10 (1809) ou mais novo, macOS 13 ou mais novo, Ubuntu 20.04 ou Debian 10 em diante.
- **Computador:** 4 GB de memória e internet.
- **Git:** opcional. No Windows, o [Git for Windows](https://git-scm.com/downloads/win) é recomendado, para o Claude usar o Bash.

Não precisa instalar o Node.js.

### 1. Instalar no Windows

Abra o PowerShell. Não precisa ser como administrador.

```powershell
~ irm https://claude.ai/install.ps1 | iex   # Instala e mantém atualizado sozinho
~ winget install Anthropic.ClaudeCode       # Alternativa, sem atualização automática
```

### 1. Instalar no macOS, Linux ou WSL

```bash
~ curl -fsSL https://claude.ai/install.sh | bash   # Instala e mantém atualizado sozinho
~ brew install --cask claude-code           # Alternativa com Homebrew, sem atualização automática
```

### 2. Conferir

Feche e abra o terminal antes.

```bash
~ claude --version                # Mostra a versão instalada
~ claude doctor                   # Procura problemas na instalação e nas configurações
~ claude update                   # Atualiza agora
```

Se aparecer que `claude` não foi encontrado, veja a [solução de problemas](https://code.claude.com/docs/pt/troubleshoot-install).

## Primeiro acesso

### Fazer login

1. Entre na pasta do projeto e rode `claude`.
2. O navegador abre sozinho. Se não abrir, aperte `C` para copiar o endereço.
3. Entre na sua conta. Se o navegador mostrar um código, cole no terminal.

```bash
~ cd <PASTA_DO_PROJETO>           # Entra no projeto
~ claude                          # Abre o Claude Code e pede o login na primeira vez
~ claude auth status --text       # Mostra com qual conta estou
```

### Preparar o projeto

Dentro do Claude Code:

```text
~ /init                           # Lê o projeto e cria o CLAUDE.md, com instruções para o Claude
~ /memory                         # Abre o CLAUDE.md para editar
~ /config                         # Abre as preferências
~ /theme                          # Troca as cores
~ /terminal-setup                 # Ativa Shift+Enter para pular linha, se não funcionar
```

### Exemplo de CLAUDE.md

Fica na raiz do projeto e é lido em toda sessão. Prefira regras curtas e fáceis de conferir.

```markdown
# Projeto

- Instalar: `npm install`
- Testar antes de cada commit: `npm test`
- Usar 2 espaços de indentação
- As rotas ficam em `src/api/`
- Mensagens de commit em português
```

### Modos de permissão

Definem o que o Claude faz sem perguntar. `Shift+Tab` troca o modo.

| Modo | Sem perguntar |
|------|---------------|
| `default` | Só lê os arquivos do projeto |
| `acceptEdits` | Também edita arquivos |
| `plan` | Lê e propõe um plano antes de mexer |
| `auto` | Tudo, com verificação de segurança automática |

Nas versões atuais, a sessão começa em `auto`. Para aprovar cada passo enquanto aprende:

```bash
~ claude --permission-mode default   # Pergunta antes de editar ou executar
```

### Liberar e bloquear ações

Salve como `.claude/settings.json` no projeto, ou use `/permissions`.

```json
{
  "permissions": {
    "allow": ["Bash(npm test)"],
    "deny": ["Read(./.env)"]
  }
}
```

## Comandos de terminal

### Abrir e continuar

```bash
~ claude                          # Abre uma sessão nova
~ claude "explique este projeto"  # Abre já com um pedido
~ claude -c                       # Continua a última conversa desta pasta
~ claude -r                       # Escolhe uma conversa antiga
~ claude -n "<NOME>"              # Dá nome à sessão, para achar depois
~ claude --model sonnet           # Escolhe o modelo (opus, sonnet, haiku ou fable)
~ claude --permission-mode plan   # Começa planejando, sem editar
~ claude -w <NOME>                # Trabalha em uma cópia isolada do repositório (worktree)
```

### Usar em scripts

Com `-p`, ele responde e sai, sem abrir a sessão.

```bash
~ claude -p "explique o arquivo main.py"          # Responde no terminal
~ cat erro.log | claude -p "qual é a causa?"      # Analisa a saída de outro comando
~ git diff | claude -p "resuma estas mudanças"    # Resume o que mudou
~ claude -p "liste as rotas" --output-format json # Responde em JSON
```

### Conta e integrações

```bash
~ claude auth login               # Entra na conta
~ claude auth logout              # Sai da conta
~ claude mcp add --transport http <NOME> <URL>    # Conecta uma ferramenta externa (MCP)
~ claude mcp list                 # Lista as ferramentas conectadas
```

## Dentro da sessão

### Escrever o pedido

```text
~ explique @src/app.js            # @ aponta um arquivo
~ ! npm test                      # ! roda o comando e mostra o resultado ao Claude
~ /                               # Lista os comandos disponíveis
~ ?                               # Mostra os atalhos
```

### Conversa e sessões

```text
~ /clear                          # Começa outra conversa (use ao trocar de tarefa)
~ /compact                        # Resume a conversa para liberar espaço
~ /context                        # Mostra quanto espaço já foi usado
~ /resume                         # Volta a uma conversa antiga
~ /rename <NOME>                  # Dá nome à sessão
~ /rewind                         # Volta a conversa ou o código a um ponto anterior
~ /btw <PERGUNTA>                 # Pergunta rápida, sem entrar na conversa
~ /export <ARQUIVO>.txt           # Salva a conversa
~ /exit                           # Sai
```

### Configurações

```text
~ /model                          # Troca o modelo
~ /effort                         # Ajusta quanto ele pensa antes de responder
~ /permissions                    # Libera ou bloqueia ações
~ /mcp                            # Gerencia ferramentas externas
~ /usage                          # Mostra o consumo e os limites do plano
~ /status                         # Mostra versão, modelo e conta
~ /help                           # Mostra a ajuda
```

### Planejar e revisar

```text
~ /plan <TAREFA>                  # Pede um plano antes de mexer no código
~ /diff                           # Mostra o que mudou
~ /code-review                    # Procura erros nas mudanças
~ /security-review                # Procura falhas de segurança na branch
~ /simplify                       # Simplifica o código alterado
```

### Atalhos de teclado

| Tecla | O que faz |
|-------|-----------|
| `Esc` | Interrompe o Claude, sem perder o que já foi feito |
| `Esc` `Esc` | Com o campo vazio, abre as opções de voltar atrás |
| `Shift+Tab` | Troca o modo de permissão |
| `Ctrl+J` | Pula linha em qualquer terminal |
| `Ctrl+V` | Cola uma imagem (`Alt+V` no Windows) |
| `Ctrl+O` | Mostra os detalhes do que ele fez |
| `Ctrl+R` | Busca pedidos anteriores |
| `Ctrl+B` | Deixa a tarefa rodando em segundo plano |
| `Ctrl+C` | Interrompe ou limpa o campo; de novo, sai |

## Uso

| Atividade | Modelo | Esforço |
|-----------|--------|---------|
| Dia a dia | Sonnet | `medium` ou `high` |
| Código | Opus | `high` ou `xhigh` |
| Tarefa longa e complexa | Fable | Padrão |
| Lote de até 200 arquivos | Haiku ou Sonnet | `low` |

Esforço é quanto ele pensa antes de responder. Mais esforço demora mais e gasta mais do plano.

```text
~ /model                          # Escolhe o modelo e o esforço pelas setas
~ /model opus                     # Troca o modelo (sonnet, opus, fable ou haiku)
~ /effort high                    # Troca o esforço (low, medium, high, xhigh ou max)
```

A escolha fica salva para as próximas sessões. Para valer só na atual, aperte `s` no menu do `/model`.

```bash
~ claude --model opus --effort xhigh   # Abre já com o modelo e o esforço
```

### Explorar, planejar e implementar

Use quando a tarefa mexe em vários arquivos.

1. **Explorar:** aperte `Shift+Tab` até `plan`. Ele lê o projeto sem editar nada.
2. **Planejar:** peça o plano, leia e corrija antes de aprovar.
3. **Implementar:** aprove o plano e peça os testes no fim.

```text
~ explique como funciona o login em @src/auth/            # 1. Explorar
~ /plan adicione login com o Google, sem mudar o atual    # 2. Planejar
~ implemente o plano, rode os testes e corrija as falhas  # 3. Implementar
```

## Skills

### Antes de instalar uma Skill

Uma Skill é uma pasta com um arquivo `SKILL.md`, que ensina o Claude a fazer uma tarefa.

- Instale só de quem você confia: uma Skill pode rodar comandos no seu computador.
- Abra no GitHub o `SKILL.md` e a pasta `scripts/`, se houver, e leia antes.
- O repositório tem a pasta `.claude-plugin`? Instale pelo Claude Code. Se não tem, copie a pasta da Skill.
- Para começar, use as [Skills da Anthropic](https://github.com/anthropics/skills).

### Instalar Skills pelo Claude Code

Dentro da sessão. Para outro repositório, troque `anthropics/skills` por `<DONO>/<REPOSITORIO>`.

```text
~ /plugin marketplace add anthropics/skills               # 1. Cadastra o repositório do GitHub
~ /plugin                                                 # 2. Mostra os pacotes que ele oferece
~ /plugin install example-skills@anthropic-agent-skills   # 3. Instala um pacote
~ /reload-plugins                                         # 4. Carrega sem reiniciar
```

### Copiar uma Skill no Windows

No PowerShell, com o Git instalado. O exemplo usa a Skill `webapp-testing`.

```powershell
~ git clone --depth 1 https://github.com/anthropics/skills.git skills-temp        # 1. Baixa o repositório
~ mkdir -Force "$HOME\.claude\skills"                                             # 2. Cria a pasta das Skills
~ Copy-Item -Recurse skills-temp\skills\webapp-testing "$HOME\.claude\skills\"    # 3. Copia a Skill
~ Remove-Item -Recurse -Force skills-temp                                         # 4. Apaga o que foi baixado
```

Para valer só em um projeto, copie para `.claude\skills\` na raiz dele.

### Copiar uma Skill no macOS, Linux ou WSL

```bash
~ git clone --depth 1 https://github.com/anthropics/skills.git skills-temp   # 1. Baixa o repositório
~ mkdir -p ~/.claude/skills                                                  # 2. Cria a pasta das Skills
~ cp -r skills-temp/skills/webapp-testing ~/.claude/skills/                  # 3. Copia a Skill
~ rm -rf skills-temp                                                         # 4. Apaga o que foi baixado
```

Para valer só em um projeto, copie para `.claude/skills/` na raiz dele.

### Usar e remover Skills

O Claude usa a Skill sozinho quando o pedido combina com ela. Para chamar direto, digite `/` e o nome da pasta.

```text
~ /skills                                                  # Lista as Skills instaladas
~ /webapp-testing teste o login em localhost:3000          # Chama uma Skill copiada
~ /example-skills:webapp-testing teste o login             # Chama uma Skill de um pacote
~ /reload-skills                                           # Procura de novo, se ela não aparecer
~ /plugin uninstall example-skills@anthropic-agent-skills  # Remove um pacote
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
~ crie testes para @src/calculo.js, incluindo casos de borda       # Testes
~ rode os testes e corrija as falhas                               # Correção
~ refatore @src/utils.js sem mudar o comportamento e rode os testes   # Refatoração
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

- [Início rápido](https://code.claude.com/docs/pt/quickstart)
- [Instalação completa](https://code.claude.com/docs/pt/setup)
- [Problemas na instalação e no login](https://code.claude.com/docs/pt/troubleshoot-install)
- [Comandos da sessão](https://code.claude.com/docs/pt/commands)
- [Comandos de terminal](https://code.claude.com/docs/pt/cli-reference)
- [Modelos e esforço](https://code.claude.com/docs/pt/model-config)
- [Skills](https://code.claude.com/docs/pt/skills)
- [Instalar pacotes de Skills](https://code.claude.com/docs/pt/plugins/install)
- [Fluxos de trabalho comuns](https://code.claude.com/docs/pt/common-workflows)
- [Nunca usou um terminal?](https://code.claude.com/docs/pt/terminal-guide)
- [Curso gratuito Claude Code 101](https://academy.claude.com/courses/claude-code-101) (em inglês)
