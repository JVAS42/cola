---
titulo: "Kubernetes"
descricao: "kubectl, deploy, diagnóstico e Helm."
icone: kubernetes
---

## kubectl

### Ver

```bash
~ kubectl get pods,svc,deploy     # Lista os principais recursos
~ kubectl get pods -A             # Em todos os namespaces
~ kubectl config use-context <CONTEXTO>   # Troca de cluster
~ kubectl config set-context --current --namespace <NAMESPACE>   # Troca o namespace padrão
```

### Diagnosticar

```bash
~ kubectl describe pod <POD>      # Detalhes e eventos
~ kubectl logs -f <POD>           # Acompanha os logs
~ kubectl exec -it <POD> -- sh    # Abre um terminal no pod
~ kubectl port-forward svc/<SERVICO> 8080:80   # Abre em localhost:8080
```

### Publicar

```bash
~ kubectl apply -f <ARQUIVO>.yaml # Cria ou atualiza
~ kubectl rollout status deployment/<NOME>    # Acompanha a atualização
~ kubectl rollout undo deployment/<NOME>      # Volta à versão anterior
~ kubectl scale deployment/<NOME> --replicas 3   # Muda o número de réplicas
~ kubectl delete -f <ARQUIVO>.yaml            # Remove
```

### Deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: api }
spec:
  replicas: 2
  selector: { matchLabels: { app: api } }
  template:
    metadata: { labels: { app: api } }
    spec:
      containers:
        - name: api
          image: <IMAGEM>:v1
          ports: [{ containerPort: 8000 }]
```

## Helm

### Pacotes

```bash
~ helm repo add <NOME> <URL>      # Adiciona um repositório
~ helm upgrade --install <RELEASE> <CHART>   # Instala ou atualiza
~ helm list                       # Lista o que está instalado
~ helm uninstall <RELEASE>        # Remove
```
