---
titulo: "Django"
descricao: "Projeto, aplicações, modelos, migrações e consultas."
icone: django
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

## Banco de dados

### Modelo

```python
from django.conf import settings
from django.db import models

class Treino(models.Model):
    dono = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    nome = models.CharField(max_length=80)
```

### Migrações e admin

```bash
~ python manage.py makemigrations   # Cria as migrações a partir dos modelos
~ python manage.py migrate          # Aplica no banco
~ python manage.py createsuperuser  # Cria o usuário do /admin
~ python manage.py shell            # Abre o Python com o projeto carregado
```

### Consultas

```python
~ Treino.objects.filter(dono=usuario).order_by("-id")   # Filtra e ordena do mais novo
~ Treino.objects.get(pk=1)          # Um registro (erro se não existir)
~ Treino.objects.create(nome="A", dono=usuario)         # Cria
~ Treino.objects.select_related("dono")                 # Traz a relação junto (evita N+1)
```
