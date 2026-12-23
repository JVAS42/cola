---
titulo: "Claude Code"
descricao: "Instalação, login, comandos, atalhos e exemplos de uso."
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
