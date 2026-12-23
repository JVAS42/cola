---
titulo: "venv, pip e requirements.txt"
descricao: "Ambientes virtuais e pacotes do Python."
categoria: Python
ordem: 30
---

## venv: ambientes virtuais

### Criar e Ativar Ambiente Virtual

```bash
🔴🟡🟢
~ python -m venv venv         # Cria um ambiente virtual chamado "venv"
~ venv\Scripts\activate       # Ativa o ambiente (Windows)
~ source venv/bin/activate    # Ativa o ambiente (Linux/Mac)
```

### Desativar Ambiente

```bash
🔴🟡🟢
~ deactivate                  # Desativa o ambiente virtual
```

## pip: gerenciador de pacotes

### Instalar Pacotes

```bash
🔴🟡🟢
~ pip install <PACOTE>        # Instala o pacote desejado
~ pip install --upgrade pip   # Atualiza o pip
```

### Desinstalar Pacotes

```bash
🔴🟡🟢
~ pip uninstall <PACOTE>      # Remove o pacote
```

### Listar Pacotes Instalados

```bash
🔴🟡🟢
~ pip freeze                  # Mostra todos os pacotes instalados
```

## requirements.txt: dependências

### Criar requirements.txt

```bash
🔴🟡🟢
~ pip freeze > requirements.txt    # Cria o arquivo com todos os pacotes instalados
```

### Instalar a partir do requirements.txt

```bash
🔴🟡🟢
~ pip install -r requirements.txt  # Instala todos os pacotes listados no arquivo
```

## Dicas extras

### Versões e caminhos

```bash
🔴🟡🟢
~ python --version            # Verifica a versão do Python
~ pip --version               # Verifica a versão do pip
~ where python                # Mostra o caminho do Python (Windows)
~ which python                # Mostra o caminho do Python (Linux/Mac)
```
