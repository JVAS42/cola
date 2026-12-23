<h1 align="center"> Módulo 7 · Deep Learning & IA Generativa 🧠 </h1>

<p align="center"> <a href="../README.md">⬅ Índice</a> · 📅 Semana 6/2029 a 22/2029 · 📚 Engenharia de IA </p>

✅ estudado · 📍 estou aqui · ⬜ a estudar

| ✔ | Semana | Assunto | Inglês |
|---|--------|---------|--------|
| ⬜ | 6–7/2029 | Redes Neurais do Zero | TOEFL |
| ⬜ | 8/2029 | PyTorch | TOEFL |
| ⬜ | 9/2029 | Treinamento de Redes Profundas | TOEFL |
| ⬜ | 10/2029 | CNNs & Visão | TOEFL |
| ⬜ | 11/2029 | RNN, LSTM & Sequências | TOEFL |
| ⬜ | 12–13/2029 | Atenção & Transformers | TOEFL |
| ⬜ | 14/2029 | NLP & Hugging Face | TOEFL |
| ⬜ | 15/2029 | LLMs via API & Prompt | TOEFL |
| ⬜ | 16–17/2029 | RAG | TOEFL |
| ⬜ | 18/2029 | Agentes, Avaliação & Segurança | TOEFL |
| ⬜ | 19–22/2029 | Projeto: LLM Zoomcamp | TOEFL |

---

<h2 align="center"> Parte 1: Deep Learning </h2>

<h3 align="center"> Redes Neurais do Zero </h3>

```python
🔴🟡🟢
relu = lambda z: np.maximum(0, z)
sig  = lambda z: 1 / (1 + np.exp(-z))

h = relu(X @ W1 + b1)               # forward
p = sig(h @ W2 + b2)
dz2 = (p - y) / len(X)              # backward (entropia cruzada + sigmoide)
dz1 = (dz2 @ W2.T) * (h > 0)        # regra da cadeia
W2 -= lr * h.T @ dz2; b2 -= lr * dz2.sum(0)
W1 -= lr * X.T @ dz1; b1 -= lr * dz1.sum(0)
# Perceptron: só separa linearmente · sem ativação, MLP vira uma reta
```

<h3 align="center"> PyTorch </h3>

```python
🔴🟡🟢
import torch, torch.nn as nn
from torch.utils.data import DataLoader
dev = "cuda" if torch.cuda.is_available() else "cpu"
model = nn.Sequential(nn.Linear(10, 32), nn.ReLU(), nn.Linear(32, 1)).to(dev)
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
loss_fn = nn.BCEWithLogitsLoss()

model.train()
for x, y in DataLoader(dataset, batch_size=32, shuffle=True):
    x, y = x.to(dev), y.to(dev)
    opt.zero_grad()
    loss = loss_fn(model(x), y)
    loss.backward()                  # autograd calcula os gradientes
    opt.step()

model.eval()
with torch.no_grad(): ...            # avaliação
```

<h3 align="center"> Treinamento de Redes Profundas </h3>

```python
🔴🟡🟢
opt = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.01)
sch = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=epocas)
nn.Dropout(0.2); nn.BatchNorm1d(32)
# SGD (+momentum) · Adam (taxa adaptativa)
# Inicialização: He (ReLU), Xavier (tanh)
# Diagnóstico: primeiro faça sobreajustar 1 lote; se não conseguir, há bug
# Loss NaN: lr alta ou entrada sem normalizar
```

<h3 align="center"> CNNs & Visão </h3>

```python
🔴🟡🟢
nn.Conv2d(3, 16, kernel_size=3, padding=1); nn.MaxPool2d(2)
# saída = (entrada + 2·padding - kernel) // stride + 1
# Convolução: o mesmo filtro percorre a imagem (poucos parâmetros)
# ResNet: atalho x + F(x) permite redes muito fundas
# Augmentation: girar, cortar, espelhar (só no treino)

from torchvision.models import resnet18, ResNet18_Weights
m = resnet18(weights=ResNet18_Weights.DEFAULT)      # transfer learning
for p in m.parameters(): p.requires_grad = False
m.fc = nn.Linear(m.fc.in_features, n_classes)
```

<h3 align="center"> RNN, LSTM & Sequências </h3>

```python
🔴🟡🟢
lstm = nn.LSTM(input_size=8, hidden_size=64, batch_first=True)
saida, (h, c) = lstm(x)             # x: (lote, tempo, features)
# RNN: estado passa de um passo ao outro
# Vanishing gradient: o sinal some em sequências longas
# LSTM/GRU: portas decidem o que lembrar e esquecer
# Seq2seq: encoder resume, decoder gera
```

<h3 align="center"> Atenção & Transformers </h3>

```python
🔴🟡🟢
def atencao(Q, K, V, mask=None):
    s = Q @ K.transpose(-2, -1) / K.size(-1) ** 0.5
    if mask is not None: s = s.masked_fill(mask == 0, float("-inf"))
    return s.softmax(-1) @ V
# Cada token pergunta (Q), compara com chaves (K) e soma valores (V)
# Multi-head: várias atenções em paralelo
# Positional encoding: informa a ordem
# Encoder (BERT, entende) · Decoder com máscara causal (GPT, gera)
```

<h2 align="center"> Parte 2: LLMs & Aplicações de IA </h2>

<h3 align="center"> NLP & Hugging Face </h3>

```python
🔴🟡🟢
from transformers import pipeline, AutoTokenizer
clf = pipeline("sentiment-analysis", model="<MODELO>")
tok = AutoTokenizer.from_pretrained("<MODELO>")
tok("Olá mundo")["input_ids"]          # texto -> tokens
# Embedding: vetor que representa significado
# Fine-tuning: ajusta o modelo aos seus dados
# LoRA/PEFT: treina só pequenas matrizes extras (barato)
# Ordem de tentativa: prompt -> RAG -> fine-tuning
```

<h3 align="center"> LLMs via API & Engenharia de Prompt </h3>

```bash
🔴🟡🟢
Prompt: papel + contexto + tarefa + formato de saída + exemplos
Few-shot = dar exemplos · Chain-of-thought = pedir raciocínio passo a passo
Saída estruturada: esquema JSON e VALIDE a resposta
Tool calling: o modelo pede a função; SEU código executa e devolve
Custo = tokens de entrada + saída · Latência: streaming, modelo menor, cache
Produção: timeout, retry com backoff, limite de tokens
Chave da API só no servidor, em variável de ambiente
```

<h3 align="center"> RAG </h3>

```sql
🔴🟡🟢
-- Ingestão: documento -> chunks (com sobreposição) -> embedding -> banco vetorial
-- Pergunta: embedding -> buscar top-k -> re-ranking -> contexto no prompt -> resposta
CREATE EXTENSION vector;
CREATE TABLE chunk (id BIGSERIAL PRIMARY KEY, texto TEXT, emb VECTOR(<DIMENSAO>));
SELECT texto FROM chunk ORDER BY emb <=> :pergunta LIMIT 5;   -- distância de cosseno
-- Híbrida: vetorial + palavra-chave (full-text/BM25)
-- Avaliar separado: recuperação (hit rate, MRR) e resposta (fidelidade às fontes)
```

<h3 align="center"> Agentes, Avaliação & Segurança </h3>

```bash
🔴🟡🟢
Agente = LLM em laço: decide, usa ferramenta, observa, repete (com limite)
Evals: conjunto fixo de casos, rodado a cada mudança
LLM-as-judge: um modelo dá nota por rubrica (confira amostras com humano)
Guardrails: validar entrada e saída
Prompt injection: texto de usuário/documento tenta virar instrução
Defesa: mínimo privilégio, aprovar ações perigosas, tratar saída como não confiável
Referência: OWASP Top 10 para aplicações com LLM
```

---

<h3 align="center"> 🛠️ Projetos </h3>

- **Prático:** ingestão e indexação de documentos, busca vetorial/híbrida (pgvector), avaliação de recuperação e respostas, interface web, monitoramento e defesa contra prompt injection.
- **Integrador:** projeto final do LLM Zoomcamp (DataTalks.Club).
