<h1 align="center"> Módulo 6 · Machine Learning 🤖 </h1>

<p align="center"> <a href="../README.md">⬅ Índice</a> · 📅 Semana 44/2028 a 5/2029 · 📚 Mãos à Obra: ML com Scikit-Learn, Keras & TensorFlow </p>

✅ estudado · 📍 estou aqui · ⬜ a estudar

| ✔ | Semana | Assunto | Inglês |
|---|--------|---------|--------|
| ⬜ | 44/2028 | Fundamentos & Workflow sklearn | TOEFL |
| ⬜ | 45/2028 | Regressão Linear & Regularização | TOEFL |
| ⬜ | 46/2028 | Logística & KNN | TOEFL |
| ⬜ | 47/2028 | Métricas & Validação Cruzada | TOEFL |
| ⬜ | 48/2028 | Features & Pipelines | TOEFL |
| ⬜ | 49/2028 | Árvores & Random Forest | TOEFL |
| ⬜ | 50–51/2028 | Boosting & Hiperparâmetros | TOEFL |
| ⬜ | 52/2028 | Não Supervisionado | TOEFL |
| ⬜ | 1/2029 | SVM, Desbalanceamento & Interpretabilidade | TOEFL |
| ⬜ | 2/2029 | Séries Temporais com ML | TOEFL |
| ⬜ | 3–5/2029 | Projeto: House Prices | TOEFL |

---

<h2 align="center"> Parte 1: Supervisionado & Não Supervisionado </h2>

<h3 align="center"> Fundamentos & Workflow </h3>

```python
🔴🟡🟢
from sklearn.model_selection import train_test_split
from sklearn.dummy import DummyRegressor

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
base = DummyRegressor().fit(X_tr, y_tr)      # baseline: todo modelo deve vencer
modelo.fit(X_tr, y_tr); pred = modelo.predict(X_te)

# Supervisionado (tem rótulo) · Não supervisionado (não tem)
# Viés alto = subajuste · Variância alta = sobreajuste
# Treino ajusta · validação escolhe · teste só no final
# Vazamento: informação do teste ou do futuro entrando no treino
```

<h3 align="center"> Regressão Linear & Regularização </h3>

```python
🔴🟡🟢
from sklearn.linear_model import LinearRegression, Ridge, Lasso, ElasticNet
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.pipeline import make_pipeline
m = make_pipeline(PolynomialFeatures(2), StandardScaler(), Ridge(alpha=1.0))
# Ridge (L2) encolhe · Lasso (L1) zera coeficientes · ElasticNet mistura
# MAE (robusto) · MSE (pune erro grande) · RMSE (na unidade do alvo)
```

<h3 align="center"> Classificação: Logística & KNN </h3>

```python
🔴🟡🟢
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
clf = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_tr, y_tr)
p = clf.predict_proba(X_te)[:, 1]
pred = (p >= 0.3).astype(int)        # o limiar é decisão de negócio
# Sigmoide: 1 / (1 + e^-z), leva a (0, 1) · Perda: log-loss
# KNN: vota pelos k vizinhos; exige escala
# Multiclasse: softmax ou um-contra-todos
```

<h3 align="center"> Métricas & Validação Cruzada </h3>

```python
🔴🟡🟢
from sklearn.metrics import confusion_matrix, classification_report, roc_auc_score
from sklearn.model_selection import cross_val_score, StratifiedKFold, TimeSeriesSplit

# Precisão = VP/(VP+FP)  "quando digo sim, acerto?"
# Recall   = VP/(VP+FN)  "dos sim, quantos achei?"
# F1 = média harmônica
# ROC-AUC: ordenação geral · PR-AUC: melhor com classe rara
cross_val_score(clf, X_tr, y_tr, cv=StratifiedKFold(5, shuffle=True), scoring="f1")
# Dados no tempo: TimeSeriesSplit
```

<h3 align="center"> Engenharia de Features & Pipelines </h3>

```python
🔴🟡🟢
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder

num = make_pipeline(SimpleImputer(strategy="median"), StandardScaler())
cat = make_pipeline(SimpleImputer(strategy="most_frequent"),
                    OneHotEncoder(handle_unknown="ignore"))
pre = ColumnTransformer([("n", num, cols_num), ("c", cat, cols_cat)])
modelo = make_pipeline(pre, LogisticRegression())
# Tudo dentro do Pipeline = sem vazamento na validação cruzada
# Seleção: filtro (correlação), wrapper (RFE), embutida (Lasso, árvores)
```

<h3 align="center"> Árvores & Random Forest </h3>

```python
🔴🟡🟢
from sklearn.ensemble import RandomForestClassifier
from sklearn.inspection import permutation_importance
rf = RandomForestClassifier(n_estimators=300, max_depth=None, min_samples_leaf=5)
# Divisão: escolhe a que mais reduz Gini ou entropia
# Poda / max_depth: evita sobreajuste
# Bagging: muitas árvores em amostras diferentes, depois vota (reduz variância)
# Árvore não precisa de escala
# feature_importances_ favorece alta cardinalidade; use permutation_importance
```

<h3 align="center"> Boosting & Hiperparâmetros </h3>

```python
🔴🟡🟢
from xgboost import XGBClassifier
m = XGBClassifier(n_estimators=1000, learning_rate=0.05, early_stopping_rounds=50)
m.fit(X_tr, y_tr, eval_set=[(X_val, y_val)], verbose=False)
# Boosting: árvores em sequência, cada uma corrige o erro (reduz viés)
# LightGBM (rápido) · CatBoost (categóricas)
# GridSearchCV (tudo) · RandomizedSearchCV (sorteio) · Optuna (guiado)

import optuna
def objetivo(trial):
    d = trial.suggest_int("max_depth", 3, 10)
    return cross_val_score(XGBClassifier(max_depth=d), X_tr, y_tr).mean()
optuna.create_study(direction="maximize").optimize(objetivo, n_trials=30)
```

<h3 align="center"> Não Supervisionado </h3>

```python
🔴🟡🟢
from sklearn.cluster import KMeans, DBSCAN, AgglomerativeClustering
from sklearn.decomposition import PCA
from sklearn.ensemble import IsolationForest
KMeans(n_clusters=3, n_init=10).fit_predict(Xs)   # escolha k: cotovelo, silhueta
DBSCAN(eps=0.5, min_samples=5).fit_predict(Xs)    # formas livres; -1 = ruído
PCA(n_components=0.95).fit_transform(Xs)          # mantém 95% da variância
IsolationForest().fit_predict(Xs)                 # anomalias: -1
# Hierárquico: dendrograma · t-SNE/UMAP: só para visualizar
```

<h3 align="center"> SVM, Desbalanceamento & Interpretabilidade </h3>

```python
🔴🟡🟢
from sklearn.svm import SVC
from sklearn.naive_bayes import GaussianNB
from sklearn.calibration import CalibratedClassifierCV
SVC(kernel="rbf", C=1, class_weight="balanced")   # maior margem; kernel = não linear
# Naive Bayes: assume features independentes (rápido, bom em texto)
# Desbalanceado: class_weight, reamostragem SÓ no treino, limiar, PR-AUC
# Calibração: "70%" deve acontecer 7 em 10 vezes
import shap
shap.plots.beeswarm(shap.TreeExplainer(rf_reg)(X_te))   # ex.: modelo de regressão
# SHAP: contribuição de cada feature · LIME: aproximação local
```

<h3 align="center"> Séries Temporais com ML </h3>

```python
🔴🟡🟢
df["lag_1"] = df["y"].shift(1)
df["media_7"] = df["y"].shift(1).rolling(7).mean()   # shift antes: sem vazar o futuro
df["dow"] = df["data"].dt.dayofweek
# Walk-forward: treina até t, prevê t+1, avança
# Árvores não extrapolam tendência: preveja a diferença
from prophet import Prophet        # colunas obrigatórias: ds, y
m = Prophet().fit(hist); m.predict(m.make_future_dataframe(periods=30))
```

---

<h3 align="center"> 🛠️ Projetos </h3>

- **Prático:** competição House Prices: EDA, feature engineering, pipeline sklearn, comparação de modelos (Ridge, RF, XGBoost), interpretação com SHAP e modelo servido em FastAPI + Docker.
- **Integrador:** House Prices, Advanced Regression Techniques (Kaggle).
