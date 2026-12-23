---
titulo: "Docker"
descricao: "Imagens, containers, Dockerfile e Compose."
icone: docker
---

## Containers

### Criar e rodar

```bash
🔴🟡🟢
~ docker build -t <IMAGEM> .                      # Cria a imagem a partir do Dockerfile
~ docker run -d -p 8000:8000 --name <NOME> <IMAGEM>   # Roda em segundo plano
~ docker ps -a                                    # Lista todos os containers
~ docker logs -f <NOME>                           # Acompanha os logs
~ docker exec -it <NOME> sh                       # Abre um terminal no container
~ docker stop <NOME>                              # Para o container
~ docker rm <NOME>                                # Remove o container
```

### Dockerfile para Python

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
# Camada reaproveitada enquanto o requirements não mudar
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
# Não rode como root
USER 1000
CMD ["python", "main.py"]
```

### Limpar e verificar

```bash
~ docker system df                                # Mostra o espaço usado
~ docker system prune                             # Remove containers parados, redes e imagens soltas
~ trivy image <IMAGEM>                            # Procura vulnerabilidades (precisa do Trivy)
```

## Compose

### Subir e derrubar

```bash
🔴🟡🟢
~ docker compose up -d                            # Sobe os serviços
~ docker compose logs -f                          # Acompanha os logs
~ docker compose down                             # Derruba (com -v apaga também os volumes)
```

### API com PostgreSQL

```yaml
services:
  api:
    build: .
    ports: ["8000:8000"]
    env_file: .env       # fora do Git e listado no .dockerignore
    depends_on: [db]     # ordem de início, não espera estar pronto
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes: ["pg:/var/lib/postgresql/data"]
volumes:
  pg: {}
```

### MySQL com docker-compose.yml

Senhas de exemplo, só para uso local.

```yaml
🔴🟡🟢
services:
  mysql_206:
    container_name: mysql_206
    hostname: mysql_206
    image: mysql:8
    restart: always
    command:
      - --authentication-policy=mysql_native_password
      - --character-set-server=utf8mb4
      - --collation-server=utf8mb4_unicode_ci
      - --innodb_force_recovery=0
    volumes:
      - ./mysql_206:/var/lib/mysql
    ports:
      - 3306:3306
    environment:
      MYSQL_ROOT_PASSWORD: senha
      MYSQL_DATABASE: base_de_dados
      MYSQL_USER: usuario
      MYSQL_PASSWORD: senha
```
