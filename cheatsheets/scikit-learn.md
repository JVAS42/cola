---
titulo: "scikit-learn"
descricao: "Separar dados, treinar, avaliar e ajustar modelos."
icone: scikitlearn
---

## Fluxo

### Separar e treinar

```python
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
modelo = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_tr, y_tr)
pred = modelo.predict(X_te)
```

### Números e categorias juntos

```python
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

num = make_pipeline(SimpleImputer(strategy="median"), StandardScaler())
cat = make_pipeline(SimpleImputer(strategy="most_frequent"), OneHotEncoder(handle_unknown="ignore"))
pre = ColumnTransformer([("num", num, colunas_num), ("cat", cat, colunas_cat)])
```

### Avaliar

```python
~ from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score, root_mean_squared_error
~ print(classification_report(y_te, pred))   # Precisão, recall e F1
~ confusion_matrix(y_te, pred)    # Acertos e erros por classe
~ roc_auc_score(y_te, modelo.predict_proba(X_te)[:, 1])   # Qualidade da ordenação
~ root_mean_squared_error(y_te, pred)   # Erro em regressão, na unidade do alvo
```

### Validação cruzada e ajuste

```python
from sklearn.model_selection import RandomizedSearchCV, cross_val_score

cross_val_score(modelo, X_tr, y_tr, cv=5, scoring="f1").mean()

busca = RandomizedSearchCV(modelo, {"logisticregression__C": [0.01, 0.1, 1, 10]}, n_iter=4, cv=5)
busca.fit(X_tr, y_tr)
print(busca.best_params_, busca.best_score_)
```

## Modelos

### Prontos para usar

```python
~ from sklearn.ensemble import RandomForestClassifier
~ RandomForestClassifier(n_estimators=300, min_samples_leaf=5)   # Bom ponto de partida, sem escala
~ from sklearn.linear_model import Ridge
~ Ridge(alpha=1.0)                # Regressão linear com regularização
~ from sklearn.cluster import KMeans
~ KMeans(n_clusters=3, n_init=10).fit_predict(X)   # Agrupa sem rótulo
~ from sklearn.decomposition import PCA
~ PCA(n_components=0.95).fit_transform(X)   # Reduz colunas mantendo 95% da variância
```

### Salvar

```python
~ import joblib
~ joblib.dump(modelo, "modelo.joblib")    # Salva
~ modelo = joblib.load("modelo.joblib")   # Carrega (só de origem confiável: executa código)
```
