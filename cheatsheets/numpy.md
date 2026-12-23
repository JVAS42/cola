---
titulo: "NumPy"
descricao: "Criar, indexar, resumir e multiplicar matrizes."
icone: numpy
---

## Matrizes

### Criar

```python
~ import numpy as np
~ a = np.array([[1, 2], [3, 4]])  # A partir de uma lista
~ np.zeros((3, 4))                # Só zeros
~ np.arange(12).reshape(3, 4)     # 0 a 11 em 3 linhas e 4 colunas
~ np.linspace(0, 1, 5)            # 5 valores igualmente espaçados
~ np.random.default_rng(42).normal(0, 1, 100)   # Aleatórios que se repetem com a mesma semente
```

### Selecionar

```python
~ a.shape                         # Linhas e colunas
~ a[0, :]                         # Primeira linha
~ a[:, 0]                         # Primeira coluna
~ a[a > 2]                        # Só os que passam na condição
~ np.where(a > 2, a, 0)           # Troca os outros por zero
~ b = a[:1].copy()                # Sem copy(), mudar b muda a
```

### Calcular

```python
~ a.mean(axis=0)                  # Média de cada coluna
~ a.sum(axis=1)                   # Soma de cada linha
~ a * 2                           # Em todos os elementos
~ a @ a                           # Produto de matrizes (a * a é elemento a elemento)
~ a.T                             # Transposta
~ np.linalg.solve(a, [1, 2])      # Resolve o sistema a·x = b
```
