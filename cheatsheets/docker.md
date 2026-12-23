---
titulo: "Docker"
descricao: "Imagens, containers e Compose com MySQL."
categoria: Ferramentas
ordem: 20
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

## Compose

### Subir e derrubar

```bash
🔴🟡🟢
~ docker compose up -d                            # Sobe os serviços
~ docker compose logs -f                          # Acompanha os logs
~ docker compose down                             # Derruba (com -v apaga também os volumes)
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
