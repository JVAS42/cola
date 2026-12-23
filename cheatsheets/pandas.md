---
titulo: "Pandas"
descricao: "Ler, filtrar, limpar, agrupar e juntar dados."
icone: pandas
---

## Dados

### Ler e gravar

```python
~ import pandas as pd
~ df = pd.read_csv("<ARQUIVO>.csv", parse_dates=["data"])   # Já lê a coluna como data
~ df = pd.read_excel("<ARQUIVO>.xlsx", sheet_name="<ABA>")  # Precisa do openpyxl
~ df.to_csv("<ARQUIVO>.csv", index=False)   # Grava sem a coluna de índice
~ df.to_parquet("<ARQUIVO>.parquet")        # Menor e mais rápido (precisa do pyarrow)
```

### Conhecer

```python
~ df.head()                       # Primeiras linhas
~ df.info()                       # Tipos e nulos
~ df.describe()                   # Resumo estatístico
~ df["<COLUNA>"].value_counts()   # Conta cada valor
~ df.isna().sum()                 # Nulos por coluna
```

### Selecionar e ordenar

```python
~ df[["<A>", "<B>"]]              # Algumas colunas
~ df.loc[df["valor"] > 10, ["nome", "valor"]]   # Linhas por condição
~ df.iloc[0:5, 0:2]               # Por posição
~ df[df["uf"].isin(["SP", "RJ"])] # Valores em uma lista
~ df.sort_values("valor", ascending=False)      # Do maior ao menor
```

## Tratamento

### Limpar

```python
~ df = df.drop_duplicates()       # Remove linhas repetidas
~ df = df.dropna(subset=["id"])   # Remove linhas sem id
~ df["valor"] = df["valor"].fillna(0)   # Preenche nulos
~ df["nome"] = df["nome"].str.strip().str.lower()   # Padroniza texto
~ df["valor"] = pd.to_numeric(df["valor"], errors="coerce")   # O que não for número vira nulo
~ df["data"] = pd.to_datetime(df["data"], errors="coerce")    # O que não for data vira nulo
~ df = df.rename(columns={"<VELHO>": "<NOVO>"})   # Renomeia colunas
```

### Agrupar

```python
~ df.groupby("cat", as_index=False).agg(total=("valor", "sum"), n=("id", "count"))   # Soma e conta por grupo
~ df.pivot_table(index="mes", columns="cat", values="valor", aggfunc="sum")   # Tabela dinâmica
~ df.melt(id_vars="mes")          # Colunas viram linhas
~ df.resample("MS", on="data")["valor"].sum()   # Total por mês
~ df["valor"].rolling(7).mean()   # Média móvel de 7 linhas
```

### Juntar

```python
~ a.merge(b, on="id", how="left") # Como o LEFT JOIN do SQL
~ pd.concat([a, b], ignore_index=True)   # Empilha
```
