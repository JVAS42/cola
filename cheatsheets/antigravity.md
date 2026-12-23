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
