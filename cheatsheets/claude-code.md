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
