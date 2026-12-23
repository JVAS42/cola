---
titulo: "Terraform"
descricao: "Fluxo, estado e arquivo básico."
icone: terraform
---

## Comandos

### Fluxo

```bash
~ terraform init                  # Baixa os provedores
~ terraform fmt && terraform validate   # Formata e confere
~ terraform plan -out plano       # Mostra e salva o que vai mudar
~ terraform apply plano           # Aplica o plano salvo
~ terraform destroy               # Apaga TUDO que ele gerencia
```

### Estado

```bash
~ terraform state list            # Lista os recursos gerenciados
~ terraform output                # Mostra as saídas
~ terraform import <RECURSO>.<NOME> <ID>   # Passa a gerenciar algo que já existe
```

### Arquivo básico

```hcl
provider "aws" { region = "sa-east-1" }
variable "nome" { type = string }
resource "aws_s3_bucket" "dados" { bucket = var.nome }
output "arn" { value = aws_s3_bucket.dados.arn }
```
