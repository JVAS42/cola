---
titulo: "pytest"
descricao: "Rodar, preparar e parametrizar testes."
icone: pytest
---

## Terminal

### Rodar

```bash
~ pytest -q                       # Roda tudo, com saída curta
~ pytest <ARQUIVO>::<TESTE>       # Roda um teste só
~ pytest -k "<PALAVRA>"           # Roda os que têm a palavra no nome
~ pytest -x --lf                  # Só os que falharam, parando no primeiro erro
~ pytest -s                       # Mostra os prints
~ pytest --cov=.                  # Cobertura (plugin pytest-cov)
```

## Código

### Teste e erro esperado

```python
import pytest

def test_soma():
    assert 1 + 1 == 2

def test_erro():
    with pytest.raises(ValueError):
        int("a")
```

### Fixture

```python
import pytest

@pytest.fixture
def conta():
    return {"saldo": 100}         # o que vem depois de um yield limpa no fim

def test_saldo(conta):
    assert conta["saldo"] == 100
```

### Vários casos

```python
import pytest

@pytest.mark.parametrize("entrada, esperado", [(1, 2), (2, 4)])
def test_dobro(entrada, esperado):
    assert entrada * 2 == esperado
```

### Trocar uma dependência

```python
def test_variavel(monkeypatch):
    monkeypatch.setenv("API_URL", "http://teste")
```
