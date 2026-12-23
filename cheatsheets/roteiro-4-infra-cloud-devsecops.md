---
titulo: "Módulo 4: Infraestrutura, Cloud e DevSecOps"
descricao: "Docker, CI/CD, AWS, Terraform e observabilidade."
categoria: Roteiro de estudos
ordem: 104
---

## Parte 1: Containers & CI/CD

### Docker I

Fontes: Docker Docs (Get Started) · Descomplicando o Docker (LINUXtips)

```dockerfile
🔴🟡🟢
# Dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
# Camada cacheada enquanto o requirements não mudar
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
# Não rode como root
USER 1000
CMD ["python", "main.py"]
```

```bash
🔴🟡🟢
~ docker build -t app .
~ docker run -d -p 8000:8000 --name api app
~ docker ps -a
~ docker logs -f api
~ docker exec -it api sh
~ docker stop api && docker rm api
```

- Imagem = molde · Container = imagem rodando · Volume = dado que sobrevive

### Docker II: Compose & Segurança

Guia rápido: [Docker](docker.md). Fontes: Docker Docs, Trivy.

```yaml
🔴🟡🟢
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

```bash
🔴🟡🟢
~ docker compose up -d --build
~ docker compose logs -f
~ docker compose down             # com -v apaga os volumes (dados!)
~ trivy image app                 # Vulnerabilidades
```

- Seguro: imagem slim, multi-stage, usuário não-root, sem segredo na imagem

### CI/CD com GitHub Actions

```yaml
🔴🟡🟢
# .github/workflows/ci.yml
name: ci
on: [push, pull_request]
permissions: { contents: read }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: pip install -r requirements.txt
      - run: pytest
# CI = integrar e testar sempre · CD = entregar automaticamente
# Segredos: ${{ secrets.NOME }}
```

### Segurança da Cadeia de Suprimentos

- Risco: dependência, imagem ou action comprometida
- Fixar versões (lockfile) e actions por SHA do commit
- Dependabot (atualizações) · CodeQL (análise estática) · secret scanning
- SBOM = lista de tudo que o software contém
- Token do CI com o mínimo de permissão; preferir OIDC a chave fixa
- Fontes: OWASP DevSecOps Guideline, GitHub Advanced Security

```bash
🔴🟡🟢
~ pip-audit
~ trivy fs .
```

## Parte 2: AWS & Computação em Nuvem

### Fundamentos de Cloud & AWS

- IaaS você cuida do SO (EC2) · PaaS só do código · SaaS só usa
- Região = área geográfica · AZ = data center(s) isolado(s) dentro dela
- Responsabilidade compartilhada: AWS protege A nuvem; você o que está NA nuvem
- Well-Architected: Excelência operacional, Segurança, Confiabilidade, Desempenho, Custos, Sustentabilidade
- PRIMEIRO PASSO: MFA na conta root e um Budget com alerta

### AWS IAM

- Usuário (pessoa) · Grupo (conjunto) · Role (identidade temporária) · Policy (permissões)
- Least privilege: só o necessário
- Deny explícito vence qualquer Allow
- Pessoas: IAM Identity Center · Serviços: Roles (nunca chave no código)

```json
🔴🟡🟢
{ "Effect": "Allow", "Action": "s3:GetObject", "Resource": "arn:aws:s3:::<BUCKET>/*" }
```

```bash
🔴🟡🟢
~ aws configure sso
~ aws sts get-caller-identity     # Quem sou eu agora
```

### Redes na AWS

- VPC (ex.: 10.0.0.0/16) = sua rede privada
- Subnet pública: rota para o Internet Gateway
- Subnet privada: sai pela NAT Gateway (cobra por hora!), não recebe de fora
- Security Group: na instância, stateful, só regras de ALLOW
- NACL: na subnet, stateless, ALLOW e DENY
- Padrão: ALB na pública; app e banco na privada

### EC2, ELB & Auto Scaling

- AMI = imagem da máquina · User data = script do primeiro boot
- Famílias: t (burst) · m (geral) · c (CPU) · r (memória) · g/p (GPU)
- ALB (HTTP, camada 7) · NLB (TCP/UDP, camada 4)
- Auto Scaling: mínimo, desejado, máximo; escala por métrica
- Horizontal (mais máquinas) > vertical (máquina maior); app sem estado

```bash
🔴🟡🟢
~ aws ec2 describe-instances
~ aws ec2 stop-instances --instance-ids <ID>
```

### Armazenamento & Bancos Gerenciados

- S3: objetos · classes Standard > Infrequent Access > Glacier (mais barato, mais lento); bloqueie o acesso público e ligue o versionamento
- RDS/Aurora: SQL gerenciado (backup, Multi-AZ para alta disponibilidade)
- DynamoDB: chave-valor serverless; modele pelas consultas
- Backup só vale se a restauração foi testada

```bash
🔴🟡🟢
~ aws s3 ls
~ aws s3 cp arq s3://bucket/
~ aws s3 sync ./pasta s3://bucket/
```

### Containers na AWS: ECR & ECS/Fargate

- ECR = registro de imagens · Task Definition = receita do container
- Service = mantém N tasks vivas atrás do ALB · Fargate = sem gerenciar servidor
- Rolling: troca aos poucos · Blue/Green: sobe a nova ao lado e vira o tráfego

```bash
🔴🟡🟢
~ aws ecr get-login-password --region <REGIAO> | docker login --username AWS --password-stdin <CONTA>.dkr.ecr.<REGIAO>.amazonaws.com
~ docker tag app <CONTA>.dkr.ecr.<REGIAO>.amazonaws.com/app:v1
~ docker push <CONTA>.dkr.ecr.<REGIAO>.amazonaws.com/app:v1
```

### Serverless: Lambda, API Gateway & Eventos

```python
🔴🟡🟢
def handler(event, context):          # ponto de entrada da Lambda
    return {"statusCode": 200, "body": "ok"}

# Gatilhos: API Gateway (HTTP), S3, SQS, SNS, EventBridge (agenda/eventos)
# SQS = fila (um consome) · SNS = publica para vários
# Cold start = atraso na primeira execução
# Bom: tarefas curtas e irregulares · Ruim: longas (limite 15 min) ou carga constante
# Entrega pode repetir: faça a função idempotente
```

### Terraform

```hcl
🔴🟡🟢
provider "aws" { region = "sa-east-1" }
variable "nome" { type = string }
resource "aws_s3_bucket" "dados" { bucket = var.nome }
```

```bash
🔴🟡🟢
~ terraform init
~ terraform fmt && terraform validate
~ terraform plan                  # Mostra o que vai mudar
~ terraform apply
~ terraform destroy               # Apaga TUDO que ele gerencia
```

- State remoto (S3 com trava), fora do Git · módulos reutilizam · plan no CI

### Criptografia, Segredos & KMS

- Simétrica (AES): mesma chave, rápida
- Assimétrica (RSA/ECC): pública criptografa/verifica; privada abre/assina
- Hash (SHA-256): mão única, para integridade
- Senha: bcrypt/argon2 (lentos e com salt), nunca SHA puro
- TLS/PKI: certificado assinado por uma autoridade confiável
- KMS guarda chaves · Secrets Manager guarda e rotaciona segredos

```bash
🔴🟡🟢
~ aws secretsmanager get-secret-value --secret-id <NOME>
```

## Parte 3: Observabilidade, Escala & Operação

### Logs, Métricas & Traces

- Log = o que aconteceu (estruturado em JSON, com id da requisição)
- Métrica = número no tempo · Trace = caminho da requisição entre serviços
- Ferramentas: CloudWatch · Prometheus (coleta) · Grafana (painel) · OpenTelemetry (padrão)
- 4 sinais de ouro: latência, tráfego, erros, saturação
- Alerta bom: sintoma que o usuário sente e que exige ação
- Nunca logue senha, token ou dado pessoal

### Escalabilidade & Confiabilidade

- Cache (memória) · CDN/CloudFront (perto do usuário) · Load balancer · Fila (absorve pico)
- SLI = o que mede · SLO = meta interna · SLA = contrato com cliente
- Error budget = 100% - SLO  (99,9% ≈ 43 min fora por mês)
- Runbook = passo a passo do alerta
- Postmortem sem culpa: linha do tempo, causa raiz, ações

## Projetos

- **Prático:** Workout Tracker em Docker Compose (API, banco, Nginx) → AWS (ECS/Fargate + RDS) com Terraform, GitHub Actions com scans de segurança, HTTPS, logs, métricas e alertas.
- **Integrador:** Multi-Container Application (roadmap.sh, DevOps Projects).

## Progresso

Semana 1/2028 a 21/2028. Livro: Manual de DevOps, 2ª ed.

✅ estudado, 📍 estou aqui, ⬜ a estudar.

| ✔ | Semana | Assunto | Inglês |
|---|--------|---------|--------|
| ⬜ | 1/2028 | Docker I | |
| ⬜ | 2/2028 | Docker II: Compose & Segurança | |
| ⬜ | 3/2028 | CI/CD com GitHub Actions | |
| ⬜ | 4/2028 | Cadeia de Suprimentos | CIMV 21 |
| ⬜ | 5/2028 | Fundamentos de Cloud & AWS | |
| ⬜ | 6/2028 | AWS IAM | |
| ⬜ | 7–8/2028 | Redes na AWS | |
| ⬜ | 9/2028 | EC2, ELB & Auto Scaling | CIMV 22 |
| ⬜ | 10/2028 | Armazenamento & Bancos | |
| ⬜ | 11/2028 | ECR & ECS/Fargate | |
| ⬜ | 12/2028 | Serverless | |
| ⬜ | 13–14/2028 | Terraform | CIMV 23 (sem. 14) |
| ⬜ | 15/2028 | Criptografia, Segredos & KMS | |
| ⬜ | 16/2028 | Logs, Métricas & Traces | |
| ⬜ | 17/2028 | Escalabilidade & Confiabilidade | |
| ⬜ | 18–21/2028 | Projeto: Multi-Container | CIMV 24 (sem. 18) |
