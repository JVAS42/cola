<h1 align="center"> Módulo 2 · Engenharia de Software & Bases de Dados 🧱 </h1>

<p align="center"> <a href="../README.md">⬅ Índice</a> · 📅 Semana 9/2027 a 26/2027 · 📚 Código Limpo </p>

✅ estudado · 📍 estou aqui · ⬜ a estudar

| ✔ | Semana | Assunto | Inglês |
|---|--------|---------|--------|
| ⬜ | 9/2027 | POO I | CIMV 7 |
| ⬜ | 10/2027 | POO II | |
| ⬜ | 11/2027 | Design & Código Limpo | |
| ⬜ | 12/2027 | Testes & TDD | CIMV 8 |
| ⬜ | 13/2027 | Git Avançado & Colaboração | |
| ⬜ | 14/2027 | Complexidade, Busca & Ordenação | |
| ⬜ | 15/2027 | Pilhas, Filas, Listas & Hash | CIMV 9 |
| ⬜ | 16/2027 | Recursão, Árvores & Heaps | |
| ⬜ | 17/2027 | Grafos & Programação Dinâmica | |
| ⬜ | 18/2027 | Buffer: prática de algoritmos | CIMV 10 |
| ⬜ | 19/2027 | Modelagem & Normalização | |
| ⬜ | 20/2027 | DML & Consultas | |
| ⬜ | 21/2027 | Agregações & JOINs | CIMV 11 |
| ⬜ | 22/2027 | Subqueries, CTEs & Window Functions | |
| ⬜ | 23/2027 | Índices, Transações, ACID & CAP | |
| ⬜ | 24–26/2027 | Projeto: SQL & Python | CIMV 12 (sem. 24) |

---

<h2 align="center"> Parte 1: POO, Código Limpo & Testes </h2>

<h3 align="center"> POO I </h3>

```python
🔴🟡🟢
class Conta:
    banco = "X"                      # atributo de classe (compartilhado)

    def __init__(self, saldo=0):
        self._saldo = saldo          # de instância ( _ = interno )

    @property
    def saldo(self):                 # lê como atributo: conta.saldo
        return self._saldo

    def depositar(self, valor):
        if valor <= 0:
            raise ValueError("valor deve ser positivo")
        self._saldo += valor
```

<h3 align="center"> POO II </h3>

```python
🔴🟡🟢
class Poupanca(Conta):                 # herança: "é um"
    def __init__(self):
        super().__init__(0)

class Cliente:                         # composição: "tem um" (prefira)
    def __init__(self, conta): self.conta = conta

from dataclasses import dataclass
@dataclass
class Item:                            # gera __init__, __repr__, __eq__
    nome: str
    preco: float = 0.0

from abc import ABC, abstractmethod
class Forma(ABC):
    @abstractmethod
    def area(self) -> float: ...       # filhas são obrigadas a implementar

from typing import Protocol
class Voa(Protocol):                   # "tipagem pato" verificável
    def voar(self) -> None: ...
# Polimorfismo: mesma chamada, comportamentos diferentes
```

<h3 align="center"> Design & Código Limpo </h3>

```bash
🔴🟡🟢
S  Uma classe, um motivo para mudar
O  Aberto para extensão, fechado para modificação
L  A filha substitui a mãe sem quebrar nada
I  Interfaces pequenas e específicas
D  Dependa de abstrações, não de implementações
DRY não repita · KISS mantenha simples · YAGNI não faça antes de precisar
Cheiros: função longa, muitos parâmetros, código duplicado, número mágico

~ ruff check . --fix    # Linter
~ ruff format .         # Formatador
```

<h3 align="center"> Testes & TDD </h3>

```python
🔴🟡🟢
import pytest

@pytest.fixture
def conta():
    return Conta(100)

@pytest.mark.parametrize("valor", [0, -1])
def test_deposito_invalido(conta, valor):
    with pytest.raises(ValueError):
        conta.depositar(valor)

# TDD: vermelho (teste falha) -> verde (mínimo para passar) -> refatorar
# Pirâmide: muitos unitários, alguns de integração, poucos E2E
# Mock: substitui o que é externo (rede, e-mail, relógio)
# pytest -q          (roda)     pytest --cov=.   (cobertura, plugin pytest-cov)
```

<h3 align="center"> Git Avançado & Colaboração </h3>

```bash
🔴🟡🟢
~ git switch -c feat/login           # GitHub Flow: branch curta a partir da main
~ git fetch origin && git rebase origin/main   # Histórico linear
~ git merge <BRANCH>                 # Preserva o histórico (cria merge commit)
~ git add <ARQ> && git rebase --continue       # Depois de resolver conflito
~ git rebase --abort                 # Desistir
~ gh pr create                       # Abrir Pull Request
Commits: feat: · fix: · docs: · refactor: · test: · chore:
Regra: não faça rebase em branch que outra pessoa usa
```

<h2 align="center"> Parte 2: Estruturas de Dados & Algoritmos </h2>

<h3 align="center"> Complexidade, Busca & Ordenação </h3>

```python
🔴🟡🟢
# O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n)
# Bubble O(n²) · Merge O(n log n) sempre · Quick O(n log n) médio, O(n²) pior

def busca_binaria(v, alvo):          # exige lista ORDENADA, O(log n)
    ini, fim = 0, len(v) - 1
    while ini <= fim:
        meio = (ini + fim) // 2
        if v[meio] == alvo: return meio
        if v[meio] < alvo: ini = meio + 1
        else: fim = meio - 1
    return -1

# Dois ponteiros: um em cada ponta (ou rápido/lento) evita laço dentro de laço
```

<h3 align="center"> Pilhas, Filas, Listas Ligadas & Hash </h3>

```python
🔴🟡🟢
pilha = []; pilha.append(1); pilha.pop()          # LIFO
from collections import deque
fila = deque(); fila.append(1); fila.popleft()    # FIFO em O(1)

class No:                                         # lista ligada
    def __init__(self, valor, prox=None):
        self.valor, self.prox = valor, prox

vistos = {}                                       # hash map: busca O(1) em média
for i, x in enumerate(nums):                      # ex.: two sum
    if alvo - x in vistos: return vistos[alvo - x], i
    vistos[x] = i
```

<h3 align="center"> Recursão, Árvores & Heaps </h3>

```python
🔴🟡🟢
def fatorial(n):                  # toda recursão precisa de caso base
    return 1 if n <= 1 else n * fatorial(n - 1)

def em_ordem(no):                 # em BST devolve os valores ordenados
    if no:
        em_ordem(no.esq); print(no.valor); em_ordem(no.dir)
# pré-ordem: raiz, esq, dir · pós-ordem: esq, dir, raiz
# Backtracking: escolhe, explora, desfaz

import heapq                      # min-heap (fila de prioridade)
h = []; heapq.heappush(h, 3); heapq.heappop(h)    # O(log n)
```

<h3 align="center"> Grafos & Programação Dinâmica </h3>

```python
🔴🟡🟢
from collections import deque
g = {"A": ["B", "C"], "B": [], "C": []}     # lista de adjacência

def bfs(g, inicio):                         # menor caminho sem pesos
    visto, fila = {inicio}, deque([inicio])
    while fila:
        u = fila.popleft()
        for v in g[u]:
            if v not in visto:
                visto.add(v); fila.append(v)
    return visto
# DFS: mesma ideia com pilha/recursão
# Dijkstra: menor caminho com pesos >= 0 (usa heapq)
# Ordenação topológica: ordem de dependências, só em grafo sem ciclo

from functools import cache
@cache                                      # memoização (top-down)
def fib(n): return n if n < 2 else fib(n-1) + fib(n-2)
# Tabulação (bottom-up): preenche do menor para o maior
```

<h3 align="center"> Buffer: prática de algoritmos </h3>

```bash
🔴🟡🟢
Meta: 15 a 20 desafios (LeetCode / HackerRank), agrupados por padrão
Hash map · Dois ponteiros · Janela deslizante · Pilha · Busca binária
BFS/DFS · Backtracking · Heap · Programação dinâmica
Método: entender -> exemplo à mão -> força bruta -> otimizar -> testar bordas
```

<h2 align="center"> Parte 3: Bancos Relacionais & SQL </h2>

<h3 align="center"> Modelagem & Normalização </h3>

```sql
🔴🟡🟢
-- 1:N -> FK no lado N · N:N -> tabela intermediária
-- 1FN valores atômicos · 2FN depende da chave inteira · 3FN não depende de não-chave
CREATE TABLE usuario (
  id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);
CREATE TABLE despesa (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  usuario_id BIGINT NOT NULL REFERENCES usuario(id),
  valor      NUMERIC(12,2) NOT NULL CHECK (valor > 0)
);
ALTER TABLE despesa ADD COLUMN categoria TEXT;
DROP TABLE despesa;   -- apaga a tabela e os dados
```

<h3 align="center"> DML & Consultas </h3>

```sql
🔴🟡🟢
INSERT INTO despesa (usuario_id, valor) VALUES (1, 30.50);
UPDATE despesa SET valor = 40 WHERE id = 1;   -- sem WHERE altera TUDO
DELETE FROM despesa WHERE id = 1;             -- sem WHERE apaga TUDO

SELECT id, valor FROM despesa
WHERE valor BETWEEN 10 AND 100
  AND categoria IS NOT NULL                   -- NULL: use IS, nunca =
ORDER BY valor DESC
LIMIT 10;
-- LIKE 'a%' · IN (1,2) · AND/OR/NOT · DISTINCT
```

<h3 align="center"> Agregações & JOINs </h3>

```sql
🔴🟡🟢
-- Ordem lógica: FROM > WHERE > GROUP BY > HAVING > SELECT > ORDER BY > LIMIT
SELECT u.email, COUNT(d.id) AS qtd, SUM(d.valor) AS total
FROM usuario u
LEFT JOIN despesa d ON d.usuario_id = u.id     -- mantém quem não tem despesa
GROUP BY u.email
HAVING SUM(d.valor) > 100;                     -- filtra o grupo

-- INNER só pares · LEFT tudo da esquerda · RIGHT da direita · FULL dos dois
-- Self join: a tabela com ela mesma (funcionário x gerente)
```

<h3 align="center"> Subqueries, CTEs, Views & Window Functions </h3>

```sql
🔴🟡🟢
WITH total AS (
  SELECT usuario_id, SUM(valor) AS t FROM despesa GROUP BY usuario_id
)
SELECT usuario_id, t,
       RANK() OVER (ORDER BY t DESC) AS posicao   -- empate pula número
FROM total;
-- ROW_NUMBER sem empate · DENSE_RANK não pula
-- LAG/LEAD: linha anterior/próxima
-- Média móvel: AVG(x) OVER (ORDER BY dia ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)

CREATE VIEW v_total AS SELECT usuario_id, SUM(valor) FROM despesa GROUP BY 1;
-- Subconsulta correlacionada: usa a linha de fora (roda por linha)
```

<h3 align="center"> Índices, Transações, ACID & CAP </h3>

```sql
🔴🟡🟢
CREATE INDEX idx_despesa_usuario ON despesa (usuario_id);  -- B-tree: lê rápido, escreve mais lento
EXPLAIN ANALYZE SELECT * FROM despesa WHERE usuario_id = 1; -- EXECUTA a consulta

BEGIN;
  UPDATE conta SET saldo = saldo - 10 WHERE id = 1;
  UPDATE conta SET saldo = saldo + 10 WHERE id = 2;
COMMIT;   -- ou ROLLBACK;

-- ACID: Atomicidade, Consistência, Isolamento, Durabilidade
-- Isolamento: Read Committed < Repeatable Read < Serializable
-- BASE: disponível, consistência eventual
-- CAP: durante uma partição de rede, escolha Consistência ou Disponibilidade
```

---

<h3 align="center"> 🛠️ Projetos </h3>

- **Prático:** banco Chinook: mapear o modelo relacional, 20 consultas (JOIN, CTE, window functions), camada de acesso orientada a objetos (Repository), testes com pytest e relatório em CLI.
- **Integrador:** Querying with SQL & Python (roadmap.sh, adaptado).
