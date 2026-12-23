---
titulo: "AWS CLI"
descricao: "Conta, S3, EC2, ECR, logs e segredos."
---

## Conta

### Entrar

```bash
~ aws configure sso               # Configura o acesso por SSO
~ aws sso login --profile <PERFIL>   # Renova o acesso
~ aws sts get-caller-identity     # Mostra com qual conta estou
```

## Serviços

### S3

```bash
~ aws s3 ls                       # Lista os buckets
~ aws s3 cp <ARQUIVO> s3://<BUCKET>/     # Envia um arquivo
~ aws s3 sync <PASTA> s3://<BUCKET>/     # Envia só o que mudou
```

### EC2

```bash
~ aws ec2 describe-instances --output table     # Lista as instâncias
~ aws ec2 start-instances --instance-ids <ID>   # Liga
~ aws ec2 stop-instances --instance-ids <ID>    # Desliga
```

### ECR

```bash
~ aws ecr get-login-password --region <REGIAO> | docker login --username AWS --password-stdin <CONTA>.dkr.ecr.<REGIAO>.amazonaws.com   # Autentica o Docker
~ docker tag <IMAGEM> <CONTA>.dkr.ecr.<REGIAO>.amazonaws.com/<IMAGEM>:v1   # Marca com o endereço do ECR
~ docker push <CONTA>.dkr.ecr.<REGIAO>.amazonaws.com/<IMAGEM>:v1           # Envia
```

### Logs e segredos

```bash
~ aws logs tail <GRUPO> --follow   # Acompanha os logs ao vivo
~ aws secretsmanager get-secret-value --secret-id <NOME>   # Lê um segredo
```

### Política IAM mínima

```json
{
  "Version": "2012-10-17",
  "Statement": [
    { "Effect": "Allow", "Action": "s3:GetObject", "Resource": "arn:aws:s3:::<BUCKET>/*" }
  ]
}
```
