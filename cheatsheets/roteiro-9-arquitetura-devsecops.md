---
titulo: "Módulo 9: Arquitetura de Software e DevSecOps Avançado"
descricao: "Estilos de arquitetura, Kubernetes, ameaças e governança."
categoria: Roteiro de estudos
ordem: 109
---

## Parte 1: Arquitetura de Software

### Papel do Arquiteto & Documentação

- Aplicação (um sistema) · Solução (vários, para um problema) · Enterprise (a empresa)
- Requisito funcional = o que faz · Atributo de qualidade = como (desempenho, segurança, disponibilidade, manutenção)
- "Tudo é trade-off"
- ADR: Título · Status · Contexto · Decisão · Consequências
- C4: Contexto > Contêineres > Componentes > Código
- UML mais usados: sequência, classes, componentes

### Estilos & Padrões

- Camadas: apresentação > negócio > dados
- Cliente-servidor: quem pede e quem responde
- MVC / MVP / MVVM: separam tela da lógica
- Hexagonal (portas e adaptadores) e Clean: dependências apontam para o DOMÍNIO
- Monólito modular: um deploy, módulos bem separados (bom ponto de partida)

### DDD, CQRS & Eventos

- Linguagem ubíqua: mesmos termos no negócio e no código
- Bounded context: fronteira onde um termo tem um só significado
- Agregado: conjunto alterado junto, por uma raiz
- CQRS: modelo de escrita separado do de leitura
- Event sourcing: guarda os eventos, não só o estado final
- Consistência eventual: as partes convergem depois
- Saga: passos locais + compensação se algo falhar
- Outbox: grava dado e evento na mesma transação

### Microsserviços, SOA & Service Mesh

- Decompor quando: times, escala ou ritmo de deploy realmente diferem
- Custo: rede falha, dados distribuídos, operação complexa
- Cada serviço é dono do seu banco
- Síncrono (REST, gRPC): simples, acopla · Assíncrono (fila, evento): resiliente
- API Gateway: porta única (auth, rate limit, rota)
- Service mesh: proxy ao lado de cada serviço (mTLS, retry, métricas)
- SOA: serviços corporativos, em geral com barramento central · Microfrontend: o mesmo na tela

### Sistemas Distribuídos & System Design

- CAP: na partição, Consistência ou Disponibilidade
- Replicação: líder-seguidor (leitura escala) · Particionamento/sharding (escrita escala)
- Hash consistente: move poucas chaves ao adicionar nó
- Consenso (Raft, Paxos): maioria decide; 2f+1 nós toleram f falhas
- Rate limit: token bucket
- Roteiro de entrevista: requisitos > estimativas > API > dados > desenho > gargalos > trade-offs

### Kubernetes

- Pod (menor unidade) · Deployment (réplicas e atualização) · Service (endereço estável)
- Ingress (HTTP de fora) · ConfigMap / Secret (base64 não é criptografia) · HPA (autoescala)

```bash
🔴🟡🟢
~ kubectl apply -f app.yaml
~ kubectl get pods,svc,deploy
~ kubectl describe pod <NOME>
~ kubectl logs -f <NOME>
~ kubectl rollout undo deployment/<NOME>
~ helm install <RELEASE> <CHART>
```

- Segurança: RBAC, NetworkPolicy, não-root, limites de CPU e memória

### Cloud Design Patterns & Multi-Região

- Circuit breaker: para de chamar quem está falhando
- Retry: com backoff exponencial + jitter, só em operação idempotente
- Bulkhead: isola recursos para uma falha não derrubar tudo
- Strangler fig: substitui o legado aos poucos
- RTO = tempo para voltar · RPO = quanto dado pode perder
- DR (barato -> caro): backup > pilot light > warm standby > ativo-ativo

## Parte 2: DevSecOps Avançado

### Modelagem de Ameaças

- Perguntas: o que construímos? o que pode dar errado? o que faremos? ficou bom?

| STRIDE | Fere |
|--------|------|
| Spoofing (se passar por outro) | autenticação |
| Tampering (adulterar) | integridade |
| Repudiation (negar o que fez) | não repúdio |
| Information disclosure (vazar) | confidencialidade |
| Denial of service (derrubar) | disponibilidade |
| Elevation of privilege (ganhar acesso) | autorização |

- PASTA: 7 etapas guiadas por risco de negócio
- Superfície de ataque: toda entrada (portas, APIs, uploads, dependências)

### Arquitetura Segura

- Defense in depth: várias camadas
- Zero trust: nunca confie pela rede; verifique cada acesso
- API: authn, authz por objeto, validação, rate limit, TLS
- IDS detecta · IPS bloqueia
- DDoS: CDN, WAF, rate limit, AWS Shield
- Zonas: pública (DMZ) / aplicação / dados
- PKI: autoridades que emitem e revogam certificados

### Varredura de Vulnerabilidades

- ⚠️ Só em sistemas seus ou com autorização por escrito

```bash
🔴🟡🟢
~ nmap -sV <HOST>          # Portas e versões
```

- Wireshark: inspeciona pacotes · Burp Suite: proxy para testar web
- OpenVAS / Nessus: procuram falhas conhecidas · CSPM: má configuração na nuvem
- Priorize: gravidade (CVSS) + exploração real (lista KEV) + exposição
- Patching automatizado, com teste antes

### Resposta a Incidentes

- Preparação > Detecção e análise > Contenção, erradicação e recuperação > Pós-incidente
- SIEM: centraliza logs e alerta · SOAR: automatiza a resposta
- Contenção: isolar, revogar credenciais
- Forense: preserve evidências antes de limpar (snapshot, logs)
- RCA: 5 porquês · Postmortem sem culpa

### Governança, Risco & Compliance

- LGPD: base legal, finalidade, mínimo necessário, direitos do titular
- ISO 27001: gestão de segurança (certificação)
- SOC 2: relatório de auditoria sobre controles
- NIST CSF 2.0: Govern, Identify, Protect, Detect, Respond, Recover
- Auditoria: controle -> evidência
- Risco = probabilidade x impacto · ALE = perda por evento x vezes por ano

## Parte 3: Gestão, Comunicação & Liderança

### Agile & Comunicação Técnica

- Scrum: sprints; PO, Scrum Master, Developers
- Kanban: fluxo contínuo, limite de WIP
- XP: TDD, pair programming, integração contínua
- Estimativa: relativa (story points), quebre o que for grande
- Comunicar decisão: problema > opções > trade-offs > recomendação
- Mentoria: pergunte antes de responder

## Projetos

- **Prático:** microsserviços (usuários, catálogo, carrinho, pedidos, pagamentos, notificações), API gateway, mensageria, Kubernetes, observabilidade, ADRs, diagramas C4 e threat model STRIDE.
- **Integrador:** Scalable E-Commerce Platform (roadmap.sh, Backend Projects).

## Progresso

Semana 35/2029 a 53/2029. Livro: Arquitetura de software: as partes difíceis.

✅ estudado, 📍 estou aqui, ⬜ a estudar.

| ✔ | Semana | Assunto | Inglês |
|---|--------|---------|--------|
| ⬜ | 35/2029 | Papel do Arquiteto & Documentação | TOEFL |
| ⬜ | 36/2029 | Estilos & Padrões | TOEFL |
| ⬜ | 37/2029 | DDD, CQRS & Eventos | TOEFL |
| ⬜ | 38/2029 | Microsserviços, SOA & Service Mesh | TOEFL |
| ⬜ | 39–40/2029 | Sistemas Distribuídos & System Design | TOEFL |
| ⬜ | 41–42/2029 | Kubernetes | TOEFL |
| ⬜ | 43/2029 | Cloud Design Patterns & Multi-Região | TOEFL |
| ⬜ | 44/2029 | Modelagem de Ameaças | TOEFL |
| ⬜ | 45/2029 | Arquitetura Segura | TOEFL |
| ⬜ | 46/2029 | Varredura de Vulnerabilidades | TOEFL |
| ⬜ | 47/2029 | Resposta a Incidentes | TOEFL |
| ⬜ | 48/2029 | Governança, Risco & Compliance | TOEFL |
| ⬜ | 49/2029 | Agile & Comunicação Técnica | TOEFL |
| ⬜ | 50–53/2029 | Projeto: E-Commerce Escalável | TOEFL |
