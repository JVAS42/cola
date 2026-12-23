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
