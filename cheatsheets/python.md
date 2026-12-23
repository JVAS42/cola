---
titulo: "Python"
descricao: "Texto, listas, dicionários, arquivos, erros e classes."
icone: python
---

## Básico

### Texto e números

```python
~ print(f"{nome} paga R$ {preco:.2f}")   # Texto com valores, 2 casas
~ idade = int(input("Idade: "))   # input() sempre devolve texto
~ texto.strip().lower()           # Tira espaços das pontas e põe em minúsculas
~ texto.split(",")                # Texto para lista
~ ", ".join(lista)                # Lista para texto
~ 7 // 2, 7 % 2, 2 ** 3           # Divisão inteira, resto e potência
```

### Listas

```python
~ lista.append(item)              # Põe no fim
~ lista.pop()                     # Tira do fim
~ sorted(lista, key=lambda x: x["nome"])   # Nova lista ordenada por um campo
~ lista[::-1]                     # Invertida
~ [x * 2 for x in lista if x > 0] # Transforma e filtra
~ copia = lista.copy()            # b = lista não copia, só dá outro nome
```

### Dicionários e conjuntos

```python
~ dic.get("chave", 0)             # Não quebra se faltar
~ for chave, valor in dic.items(): ...   # Percorre
~ {x: x ** 2 for x in range(5)}   # Cria por compreensão
~ {1, 2} & {2, 3}                 # Interseção (| união, - diferença)
```

### Repetição

```python
for i, item in enumerate(itens, start=1):
    print(i, item)

for a, b in zip(nomes, notas):
    print(a, b)

while tentativas < 3:
    tentativas += 1
    if acertou:
        break        # sai do laço
```

## Funções e classes

### Função

```python
def soma(a, b=0, *args, **kwargs):    # args = tupla, kwargs = dicionário
    return a + b + sum(args)

def add(item, lista=None):            # nunca use lista=[] como padrão
    lista = [] if lista is None else lista
    lista.append(item)
    return lista
```

### Classe

```python
from dataclasses import dataclass

@dataclass
class Item:                      # gera __init__, __repr__ e __eq__
    nome: str
    preco: float = 0.0

    @property
    def rotulo(self) -> str:     # lê como atributo: item.rotulo
        return f"{self.nome}: {self.preco:.2f}"
```

## Arquivos e erros

### JSON e CSV

```python
import csv, json
from pathlib import Path

arq = Path("dados.json")
dados = json.loads(arq.read_text(encoding="utf-8")) if arq.exists() else []
arq.write_text(json.dumps(dados, indent=2, ensure_ascii=False), encoding="utf-8")

with open("dados.csv", newline="", encoding="utf-8") as f:
    linhas = list(csv.DictReader(f))
```

### Tratar erros

```python
try:
    valor = float(texto)
except ValueError as e:
    raise SystemExit("Valor inválido") from e
else:
    print("deu certo")
finally:
    print("sempre roda")
```

### Rodar e depurar

```python
~ breakpoint()                    # Pausa: n próxima, s entra, c continua, q sai
~ if __name__ == "__main__": main()   # Roda só quando executado direto
```

### Ruff

```bash
~ ruff check . --fix              # Aponta e corrige problemas
~ ruff format .                   # Formata
```
