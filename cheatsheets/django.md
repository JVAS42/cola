---
titulo: "Django"
descricao: "Instalação, projeto, servidor e aplicações."
categoria: Python
ordem: 40
---

## Instalação

### Preparar o ambiente

Mais detalhes no guia de [venv e pip](python-venv-pip.md).

```bash
🔴🟡🟢
~ python -m venv venv         # Cria um ambiente virtual chamado "venv"
~ venv\Scripts\activate       # Ativa o ambiente (Windows)
~ source venv/bin/activate    # Ativa o ambiente (Linux/Mac)
~ deactivate                  # Desativa o ambiente virtual
```

### Instalar o Django

```bash
🔴🟡🟢
~ pip install django          # Instala o Django no ambiente ativo
```

## Projeto

### Iniciar um projeto

```bash
🔴🟡🟢
~ django-admin startproject <NOME_PASTA> . # Cria a pasta de configuração na pasta atual
```

### Iniciar o servidor

Para encerrar, use `CTRL + C`.

```bash
🔴🟡🟢
~ python manage.py runserver # Inicia o servidor
```

### Criar uma aplicação

```bash
🔴🟡🟢
~ python manage.py startapp <NOME_PASTA> # Cria a pasta da aplicação (core, main ou web)
```

- Registre cada aplicação criada em `INSTALLED_APPS`, no `settings.py`.
- `models.py`: modelo do banco de dados.
- `views.py`: lógica das funcionalidades.
