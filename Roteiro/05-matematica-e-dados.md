<h1 align="center"> Módulo 5 · Matemática, Estatística & Análise de Dados 📊 </h1>

<p align="center"> <a href="../README.md">⬅ Índice</a> · 📅 Semana 22/2028 a 43/2028 · 📚 Estatística Prática para Cientistas de Dados </p>

✅ estudado · 📍 estou aqui · ⬜ a estudar

| ✔ | Semana | Assunto | Inglês |
|---|--------|---------|--------|
| ⬜ | 22/2028 | Álgebra Linear I | |
| ⬜ | 23–24/2028 | Álgebra Linear II | TOEFL |
| ⬜ | 25/2028 | Cálculo Diferencial | TOEFL |
| ⬜ | 26/2028 | Otimização | TOEFL |
| ⬜ | 27/2028 | Estatística Descritiva | TOEFL |
| ⬜ | 28/2028 | Probabilidade, Amostragem & TCL | TOEFL |
| ⬜ | 29/2028 | Testes de Hipótese & IC | TOEFL |
| ⬜ | 30–31/2028 | Testes A/B | TOEFL |
| ⬜ | 32/2028 | Regressão & Econometria | TOEFL |
| ⬜ | 33/2028 | Séries Temporais | TOEFL |
| ⬜ | 34/2028 | NumPy | TOEFL |
| ⬜ | 35/2028 | Pandas I | TOEFL |
| ⬜ | 36/2028 | Pandas II | TOEFL |
| ⬜ | 37/2028 | Pandas III | TOEFL |
| ⬜ | 38/2028 | Visualização | TOEFL |
| ⬜ | 39/2028 | EDA completa | TOEFL |
| ⬜ | 40/2028 | Data Apps & Dashboards | TOEFL |
| ⬜ | 41–43/2028 | Projeto: Olist | TOEFL |

---

<h2 align="center"> Parte 1: Matemática para ML </h2>

<h3 align="center"> Álgebra Linear I </h3>

```python
🔴🟡🟢
import numpy as np
u, v = np.array([1, 2]), np.array([3, 4])
u @ v                       # produto escalar: 11 (mede alinhamento)
np.linalg.norm(u)           # norma L2 = raiz da soma dos quadrados
A = np.array([[1, 2], [3, 4]])
A @ A                       # (m x n)(n x p) = (m x p)
A * A                       # elemento a elemento (NÃO é produto matricial)
A.T                         # transposta
# Matriz = transformação linear (girar, esticar, projetar)
```

<h3 align="center"> Álgebra Linear II </h3>

```python
🔴🟡🟢
x = np.linalg.solve(A, b)          # sistema Ax = b (melhor que inverter)
np.linalg.inv(A)                   # só existe se det != 0
val, vec = np.linalg.eig(A)        # A v = λ v (direção que não gira)
U, S, Vt = np.linalg.svd(X, full_matrices=False)
# PCA: centralize X; Vt = direções de maior variância; S² ∝ variância explicada
```

<h3 align="center"> Cálculo Diferencial </h3>

```bash
🔴🟡🟢
Derivada = taxa de variação (inclinação)
(x^n)' = n·x^(n-1) · (e^x)' = e^x · (ln x)' = 1/x
Cadeia: f(g(x))' = f'(g(x)) · g'(x)      <- base do backpropagation
Derivada parcial: deriva em uma variável, as outras fixas
Gradiente ∇f = vetor das parciais; aponta para onde f mais CRESCE
```

<h3 align="center"> Otimização </h3>

```python
🔴🟡🟢
for _ in range(epocas):                 # gradiente descendente (MSE)
    grad = 2 / len(X) * X.T @ (X @ w - y)
    w -= lr * grad                      # anda contra o gradiente
# lr alta: diverge · lr baixa: lenta
# Convexa: todo mínimo local é global
# Batch (tudo) · SGD (1 exemplo) · mini-batch (mais usado)
```

<h2 align="center"> Parte 2: Estatística & Experimentação </h2>

<h3 align="center"> Estatística Descritiva & Distribuições </h3>

```bash
🔴🟡🟢
Centro: média (sensível a outlier) · mediana (robusta) · moda
Dispersão: variância · desvio padrão · IQR = Q3 - Q1
Assimetria à direita: média > mediana (em geral: salários)
Normal: 68% / 95% / 99,7% em 1 / 2 / 3 desvios
Binomial: nº de sucessos em n tentativas · Poisson: nº de eventos por intervalo
```

<h3 align="center"> Probabilidade, Amostragem & TCL </h3>

```bash
🔴🟡🟢
Condicional: P(A|B) = P(A e B) / P(B)
Bayes: P(A|B) = P(B|A)·P(A) / P(B)     (não ignore a taxa base)
TCL: a média de amostras grandes tende à normal, mesmo se os dados não forem
Erro padrão = s / √n     (4x mais dados = metade do erro)
Bootstrap: reamostrar com reposição para estimar a incerteza
Amostra enviesada não se corrige aumentando o n
```

<h3 align="center"> Testes de Hipótese & Intervalos de Confiança </h3>

```python
🔴🟡🟢
from scipy import stats
stats.ttest_ind(a, b, equal_var=False)     # médias (Welch)
stats.chi2_contingency(tabela)             # categorias
# H0 = não há efeito · H1 = há efeito
# p-valor: chance de dado tão ou mais extremo SE H0 for verdade (não é P(H0))
# Erro tipo I (α): falso positivo · tipo II (β): falso negativo · Poder = 1 - β
# IC 95%: o método acerta o valor real em 95% das repetições
# Significativo não é o mesmo que relevante
```

<h3 align="center"> Testes A/B & Desenho de Experimentos </h3>

```bash
🔴🟡🟢
Antes: hipótese, métrica principal, MDE, tamanho da amostra e duração
MDE = menor efeito que vale detectar
n por grupo ≈ 16·σ²/δ²        (α = 5% bilateral, poder 80%)
Aleatorize; não pare ao ver p < 0,05 (peeking)
Cheque SRM: os grupos saíram na proporção planejada?
CUPED: Y' = Y - θ(X - média X), θ = cov(X,Y)/var(X)   (X = dado anterior ao teste)
CUPAC: o X é a previsão de um modelo
Estratificação: equilibra grupos · Ratio metric: variância pelo delta method
```

<h2 align="center"> Parte 3: Econometria & Séries Temporais </h2>

<h3 align="center"> Regressão & Econometria </h3>

```python
🔴🟡🟢
import statsmodels.formula.api as smf
m = smf.ols("preco ~ area + quartos", data=df).fit(cov_type="HC3")  # robusto
print(m.summary())
# MQO: minimiza a soma dos erros ao quadrado
# Pressupostos: linearidade, erros independentes, variância constante,
#               sem colinearidade perfeita, X não correlacionado com o erro
# Multicolinearidade: VIF alto · Heterocedasticidade: variância do erro muda
# Coeficiente = efeito mantendo o resto fixo (não prova causa)
```

<h3 align="center"> Séries Temporais </h3>

```python
🔴🟡🟢
from statsmodels.tsa.stattools import adfuller
from statsmodels.tsa.arima.model import ARIMA
adfuller(y)[1]                  # p < 0,05 sugere estacionária
ARIMA(y, order=(1, 1, 1)).fit().forecast(12)    # (p AR, d diferenças, q MA)
# Componentes: tendência + sazonalidade + ruído
# Autocorrelação: relação com o próprio passado (ACF/PACF)
# Valide no tempo: treino no passado, teste no futuro (nunca embaralhe)
```

<h2 align="center"> Parte 4: Análise Exploratória com Python </h2>

<h3 align="center"> NumPy </h3>

```python
🔴🟡🟢
a = np.arange(12).reshape(3, 4)
a[1, :]; a[:, 0]; a[a > 5]                 # indexação e máscara
a * 2                                      # vetorizado (sem for)
a - a.mean(axis=0)                         # broadcasting; axis=0 = por coluna
rng = np.random.default_rng(42); rng.normal(0, 1, 100)
# Fatia é uma view: alterar muda o original (.copy() evita)
```

<h3 align="center"> Pandas I: Estruturas & Ingestão </h3>

```python
🔴🟡🟢
import pandas as pd
df = pd.read_csv("a.csv", parse_dates=["data"])
# read_excel · read_parquet · read_json · read_sql
df.head(); df.info(); df.describe()
df["col"]                      # Series
df[["a", "b"]]                 # DataFrame
df.loc[df["valor"] > 10, ["a"]]    # por rótulo/condição
df.iloc[0:5, 0:2]                  # por posição
df["id"] = df["id"].astype("string")
```

<h3 align="center"> Pandas II: Limpeza & Tratamento </h3>

```python
🔴🟡🟢
df.isna().sum()
df = df.dropna(subset=["id"]).fillna({"valor": 0})   # justifique o preenchimento
df = df.drop_duplicates()
df["nome"] = df["nome"].str.strip().str.lower()
df["valor"] = pd.to_numeric(df["valor"], errors="coerce")
df["data"] = pd.to_datetime(df["data"], errors="coerce")
assert df["id"].is_unique and (df["valor"] >= 0).all()   # qualidade
```

<h3 align="center"> Pandas III: Agregação & Junções </h3>

```python
🔴🟡🟢
df.groupby("cat", as_index=False).agg(total=("valor", "sum"), n=("id", "count"))
df.pivot_table(index="mes", columns="cat", values="valor", aggfunc="sum")
df.melt(id_vars="mes")                       # largo -> longo
a.merge(b, on="id", how="left", validate="m:1")   # como JOIN
pd.concat([a, b], ignore_index=True)         # empilha
df.resample("MS", on="data")["valor"].sum()  # por mês
df["valor"].rolling(7).mean()                # janela móvel
```

<h3 align="center"> Visualização de Dados </h3>

```python
🔴🟡🟢
import matplotlib.pyplot as plt, seaborn as sns
sns.histplot(df, x="valor"); plt.show()
# Distribuição: histograma, boxplot · Comparação: barras
# Tempo: linha · Relação: dispersão · Plotly: interativo
# Barras começam no zero; um gráfico = uma mensagem; título diz a conclusão
```

<h3 align="center"> EDA Completa </h3>

```python
🔴🟡🟢
# 1. Pergunta de negócio   2. Qualidade dos dados
# 3. Uma variável  4. Duas  5. Várias   6. Insights e limitações
df.corr(numeric_only=True)                 # correlação não é causa
q1, q3 = df["v"].quantile([.25, .75]); iqr = q3 - q1
out = df[(df["v"] < q1 - 1.5*iqr) | (df["v"] > q3 + 1.5*iqr)]
z = (df["v"] - df["v"].mean()) / df["v"].std()     # |z| > 3 suspeito
```

<h3 align="center"> Data Apps & Dashboards </h3>

```python
🔴🟡🟢
import streamlit as st, pandas as pd

@st.cache_data                       # não recarrega a cada interação
def carregar(): return pd.read_csv("a.csv")

df = carregar()
cat = st.selectbox("Categoria", df["cat"].unique())
st.bar_chart(df[df["cat"] == cat], x="mes", y="valor")
# streamlit run app.py
# Power BI: Power Query trata os dados; DAX calcula: Total = SUM(vendas[valor])
```

---

<h3 align="center"> 🛠️ Projetos </h3>

- **Prático:** limpeza e EDA dos dados reais da Olist (pedidos, entregas, avaliações), testes de hipótese sobre atraso × nota, análise de coorte e dashboard Streamlit publicado.
- **Integrador:** Brazilian E-Commerce Public Dataset by Olist (Kaggle).
