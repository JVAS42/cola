---
titulo: "PostgreSQL"
descricao: "psql, consultas, junções, tabelas e transações."
icone: postgresql
---

## Terminal

### psql

```bash
~ psql -h <HOST> -U <USUARIO> -d <BANCO>   # Conecta
~ \l                              # Lista os bancos
~ \c <BANCO>                      # Troca de banco
~ \dt                             # Lista as tabelas
~ \d <TABELA>                     # Mostra colunas e índices
~ \q                              # Sai
```

### Backup

```bash
~ pg_dump -Fc -U <USUARIO> <BANCO> > <BANCO>.dump      # Exporta
~ pg_restore -U <USUARIO> -d <BANCO> <BANCO>.dump      # Importa
```

## Dados

### Consultar

```sql
~ SELECT * FROM <TABELA> LIMIT 10;                     # Espia a tabela
~ SELECT DISTINCT <COLUNA> FROM <TABELA>;              # Sem repetidos
~ SELECT * FROM <TABELA> WHERE <COLUNA> IS NULL;       # Para nulos use IS, nunca =
~ SELECT * FROM <TABELA> WHERE <COLUNA> ILIKE '%<TEXTO>%';   # Contém, sem diferenciar maiúsculas
~ SELECT * FROM <TABELA> WHERE <COLUNA> BETWEEN 10 AND 100 ORDER BY <COLUNA> DESC;   # Intervalo, do maior ao menor
```

### Alterar

```sql
~ INSERT INTO <TABELA> (<COLUNA>) VALUES ('<VALOR>') RETURNING id;   # Insere e devolve o id
~ UPDATE <TABELA> SET <COLUNA> = '<VALOR>' WHERE id = <ID>;   # Sem WHERE altera TUDO
~ DELETE FROM <TABELA> WHERE id = <ID>;                # Sem WHERE apaga TUDO
```

### Agrupar e juntar

```sql
SELECT u.email, COUNT(d.id) AS qtd, SUM(d.valor) AS total
FROM usuario u
LEFT JOIN despesa d ON d.usuario_id = u.id   -- mantém quem não tem despesa
GROUP BY u.email
HAVING SUM(d.valor) > 100;                   -- filtra o grupo
```

### CTE e janela

```sql
WITH total AS (
  SELECT usuario_id, SUM(valor) AS t FROM despesa GROUP BY usuario_id
)
SELECT usuario_id, t,
       RANK() OVER (ORDER BY t DESC) AS posicao   -- empate pula número
FROM total;
```

## Estrutura

### Criar tabela

```sql
CREATE TABLE despesa (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  usuario_id BIGINT NOT NULL REFERENCES usuario(id),
  valor      NUMERIC(12,2) NOT NULL CHECK (valor > 0)
);
```

### Alterar tabela

```sql
~ ALTER TABLE <TABELA> ADD COLUMN <COLUNA> TEXT;       # Nova coluna
~ ALTER TABLE <TABELA> RENAME COLUMN <COLUNA> TO <NOVA>;   # Renomeia
~ DROP TABLE <TABELA>;                                 # Apaga a tabela e os dados
```

### Desempenho

```sql
~ CREATE INDEX ON <TABELA> (<COLUNA>);                 # Lê mais rápido, escreve mais lento
~ EXPLAIN ANALYZE SELECT * FROM <TABELA> WHERE <COLUNA> = 1;   # Mostra o plano (EXECUTA a consulta)
```

### Transação

```sql
BEGIN;
  UPDATE conta SET saldo = saldo - 10 WHERE id = 1;
  UPDATE conta SET saldo = saldo + 10 WHERE id = 2;
COMMIT;   -- ou ROLLBACK;
```
