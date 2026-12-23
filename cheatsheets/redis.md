---
titulo: "Redis"
descricao: "Chaves, expiração, contadores e listas."
icone: redis
---

## Comandos

### Conectar

```bash
~ redis-cli -h <HOST> -p 6379     # Abre o terminal do Redis
~ redis-cli PING                  # Responde PONG se estiver no ar
```

### Chaves

```bash
~ SET <CHAVE> <VALOR>             # Grava
~ SET <CHAVE> <VALOR> EX 60       # Grava e expira em 60 segundos
~ GET <CHAVE>                     # Lê
~ DEL <CHAVE>                     # Apaga
~ TTL <CHAVE>                     # Segundos até expirar (-1 nunca, -2 não existe)
~ EXPIRE <CHAVE> 60               # Define a expiração
~ SCAN 0 MATCH <PREFIXO>:* COUNT 100   # Busca chaves sem travar (evite KEYS)
```

### Contador, hash e lista

```bash
~ INCR <CHAVE>                    # Soma 1 (base de um rate limit)
~ HSET <CHAVE> <CAMPO> <VALOR>    # Grava um campo do hash
~ HGETALL <CHAVE>                 # Lê o hash inteiro
~ LPUSH <LISTA> <VALOR>           # Põe na fila
~ BRPOP <LISTA> 0                 # Tira da fila, esperando se estiver vazia
```

### Limpar

```bash
~ FLUSHDB                         # Apaga TODAS as chaves do banco atual
```
