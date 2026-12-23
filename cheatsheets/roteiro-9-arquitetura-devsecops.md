<h1 align="center"> Módulo 9 · Arquitetura de Software & DevSecOps Avançado 🏛️ </h1>

<p align="center"> <a href="../README.md">⬅ Índice</a> · 📅 Semana 35/2029 a 53/2029 · 📚 Arquitetura de software: as partes difíceis </p>

✅ estudado · 📍 estou aqui · ⬜ a estudar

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

---

<h2 align="center"> Parte 1: Arquitetura de Software </h2>

<h3 align="center"> Papel do Arquiteto & Documentação </h3>

```bash
🔴🟡🟢
Aplicação (um sistema) · Solução (vários, para um problema) · Enterprise (a empresa)
Requisito funcional = o que faz · Atributo de qualidade = como (desempenho,
segurança, disponibilidade, manutenção)
"Tudo é trade-off"
ADR: Título · Status · Contexto · Decisão · Consequências
C4: Contexto > Contêineres > Componentes > Código
UML mais usados: sequência, classes, componentes
```

<h3 align="center"> Estilos & Padrões </h3>

```bash
🔴🟡🟢
Camadas: apresentação > negócio > dados
Cliente-servidor: quem pede e quem responde
MVC / MVP / MVVM: separam tela da lógica
Hexagonal (portas e adaptadores) e Clean: dependências apontam para o DOMÍNIO
Monólito modular: um deploy, módulos bem separados (bom ponto de partida)
```

<h3 align="center"> DDD, CQRS & Eventos </h3>

```bash
🔴🟡🟢
Linguagem ubíqua: mesmos termos no negócio e no código
Bounded context: fronteira onde um termo tem um só significado
Agregado: conjunto alterado junto, por uma raiz
CQRS: modelo de escrita separado do de leitura
Event sourcing: guarda os eventos, não só o estado final
Consistência eventual: as partes convergem depois
Saga: passos locais + compensação se algo falhar
Outbox: grava dado e evento na mesma transação
```

<h3 align="center"> Microsserviços, SOA & Service Mesh </h3>

```bash
🔴🟡🟢
Decompor quando: times, escala ou ritmo de deploy realmente diferem
Custo: rede falha, dados distribuídos, operação complexa
Cada serviço é dono do seu banco
Síncrono (REST, gRPC): simples, acopla · Assíncrono (fila, evento): resiliente
API Gateway: porta única (auth, rate limit, rota)
Service mesh: proxy ao lado de cada serviço (mTLS, retry, métricas)
SOA: serviços corporativos, em geral com barramento central · Microfrontend: o mesmo na tela
```

<h3 align="center"> Sistemas Distribuídos & System Design </h3>

```bash
🔴🟡🟢
CAP: na partição, Consistência ou Disponibilidade
Replicação: líder-seguidor (leitura escala) · Particionamento/sharding (escrita escala)
Hash consistente: move poucas chaves ao adicionar nó
Consenso (Raft, Paxos): maioria decide; 2f+1 nós toleram f falhas
Rate limit: token bucket
Roteiro de entrevista: requisitos > estimativas > API > dados > desenho >
gargalos > trade-offs
```

<h3 align="center"> Kubernetes </h3>

```bash
🔴🟡🟢
Pod (menor unidade) · Deployment (réplicas e atualização) · Service (endereço estável)
Ingress (HTTP de fora) · ConfigMap / Secret (base64 não é criptografia) · HPA (autoescala)

~ kubectl apply -f app.yaml
~ kubectl get pods,svc,deploy
~ kubectl describe pod <NOME>; kubectl logs -f <NOME>
~ kubectl rollout undo deployment/<NOME>
~ helm install <RELEASE> <CHART>
Segurança: RBAC, NetworkPolicy, não-root, limites de CPU e memória
```

<h3 align="center"> Cloud Design Patterns & Multi-Região </h3>

```bash
🔴🟡🟢
Circuit breaker: para de chamar quem está falhando
Retry: com backoff exponencial + jitter, só em operação idempotente
Bulkhead: isola recursos para uma falha não derrubar tudo
Strangler fig: substitui o legado aos poucos
RTO = tempo para voltar · RPO = quanto dado pode perder
DR (barato -> caro): backup > pilot light > warm standby > ativo-ativo
```

<h2 align="center"> Parte 2: DevSecOps Avançado </h2>

<h3 align="center"> Modelagem de Ameaças </h3>

```bash
🔴🟡🟢
Perguntas: o que construímos? o que pode dar errado? o que faremos? ficou bom?
STRIDE                              fere
Spoofing (se passar por outro)      autenticação
Tampering (adulterar)               integridade
Repudiation (negar o que fez)       não repúdio
Information disclosure (vazar)      confidencialidade
Denial of service                   disponibilidade
Elevation of privilege              autorização
PASTA: 7 etapas guiadas por risco de negócio
Superfície de ataque: toda entrada (portas, APIs, uploads, dependências)
```

<h3 align="center"> Arquitetura Segura </h3>

```bash
🔴🟡🟢
Defense in depth: várias camadas
Zero trust: nunca confie pela rede; verifique cada acesso
API: authn, authz por objeto, validação, rate limit, TLS
IDS detecta · IPS bloqueia
DDoS: CDN, WAF, rate limit, AWS Shield
Zonas: pública (DMZ) / aplicação / dados
PKI: autoridades que emitem e revogam certificados
```

<h3 align="center"> Varredura de Vulnerabilidades </h3>

```bash
🔴🟡🟢
⚠️ Só em sistemas seus ou com autorização por escrito

~ nmap -sV <HOST>          # Portas e versões
Wireshark: inspeciona pacotes · Burp Suite: proxy para testar web
OpenVAS / Nessus: procuram falhas conhecidas · CSPM: má configuração na nuvem
Priorize: gravidade (CVSS) + exploração real (lista KEV) + exposição
Patching automatizado, com teste antes
```

<h3 align="center"> Resposta a Incidentes </h3>

```bash
🔴🟡🟢
Preparação > Detecção e análise > Contenção, erradicação e recuperação > Pós-incidente
SIEM: centraliza logs e alerta · SOAR: automatiza a resposta
Contenção: isolar, revogar credenciais
Forense: preserve evidências antes de limpar (snapshot, logs)
RCA: 5 porquês · Postmortem sem culpa
```

<h3 align="center"> Governança, Risco & Compliance </h3>

```bash
🔴🟡🟢
LGPD: base legal, finalidade, mínimo necessário, direitos do titular
ISO 27001: gestão de segurança (certificação)
SOC 2: relatório de auditoria sobre controles
NIST CSF 2.0: Govern, Identify, Protect, Detect, Respond, Recover
Auditoria: controle -> evidência
Risco = probabilidade x impacto · ALE = perda por evento x vezes por ano
```

<h2 align="center"> Parte 3: Gestão, Comunicação & Liderança </h2>

<h3 align="center"> Agile & Comunicação Técnica </h3>

```bash
🔴🟡🟢
Scrum: sprints; PO, Scrum Master, Developers
Kanban: fluxo contínuo, limite de WIP
XP: TDD, pair programming, integração contínua
Estimativa: relativa (story points), quebre o que for grande
Comunicar decisão: problema > opções > trade-offs > recomendação
Mentoria: pergunte antes de responder
```

---

<h3 align="center"> 🛠️ Projetos </h3>

- **Prático:** microsserviços (usuários, catálogo, carrinho, pedidos, pagamentos, notificações), API gateway, mensageria, Kubernetes, observabilidade, ADRs, diagramas C4 e threat model STRIDE.
- **Integrador:** Scalable E-Commerce Platform (roadmap.sh, Backend Projects).
