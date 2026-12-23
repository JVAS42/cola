---
titulo: "GitHub Actions"
descricao: "Workflow de testes, gatilhos e segredos."
icone: githubactions
---

## Workflow

### Testes em Python

Salve em `.github/workflows/ci.yml`.

```yaml
name: ci
on: [push, pull_request]
permissions: { contents: read }
jobs:
  testes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v6
        with: { python-version: "3.12", cache: pip }
      - run: pip install -r requirements.txt
      - run: pytest
```

### Gatilhos

```yaml
on:
  push: { branches: [main] }
  pull_request:
  workflow_dispatch:          # botão na aba Actions
  schedule:
    - cron: "0 5 * * *"       # todo dia às 5h UTC
```

### Segredos e condições

```yaml
steps:
  - run: ./deploy.sh
    if: github.ref == 'refs/heads/main'
    env:
      TOKEN: ${{ secrets.TOKEN }}
```

## Terminal

### Acompanhar com o gh

```bash
~ gh run list                     # Lista as execuções
~ gh run watch                    # Acompanha ao vivo
~ gh run view --log-failed        # Mostra só o log do que falhou
~ gh secret set <NOME>            # Cria um segredo
```
