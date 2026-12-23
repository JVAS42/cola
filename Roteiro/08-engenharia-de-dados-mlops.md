<h1 align="center"> Módulo 8 · Engenharia de Dados & MLOps 🔄 </h1>

<p align="center"> <a href="../README.md">⬅ Índice</a> · 📅 Semana 23/2029 a 34/2029 · 📚 Projetando Sistemas de Machine Learning </p>

✅ estudado · 📍 estou aqui · ⬜ a estudar

| ✔ | Semana | Assunto | Inglês |
|---|--------|---------|--------|
| ⬜ | 23/2029 | Data Warehouse & Modelagem Dimensional | TOEFL |
| ⬜ | 24/2029 | Airflow & dbt | TOEFL |
| ⬜ | 25–26/2029 | Spark & Hadoop | TOEFL |
| ⬜ | 27/2029 | Streaming & Mensageria | TOEFL |
| ⬜ | 28/2029 | MLOps: Ciclo de Vida & Rastreamento | TOEFL |
| ⬜ | 29/2029 | Deploy & CI/CD para ML | TOEFL |
| ⬜ | 30/2029 | Monitoramento de Modelos | TOEFL |
| ⬜ | 31–34/2029 | Projeto: MLOps Zoomcamp | TOEFL |

---

<h2 align="center"> Parte 1: Engenharia de Dados </h2>

<h3 align="center"> Data Warehouse & Modelagem Dimensional </h3>

```sql
🔴🟡🟢
-- OLTP: muitas transações pequenas · OLAP: consultas analíticas grandes
-- Star: fato no centro + dimensões · Snowflake: dimensões normalizadas
-- ETL transforma antes de carregar · ELT carrega e transforma no destino
-- Lake: arquivos brutos · Warehouse: modelado · Lakehouse: os dois
SELECT d.mes, p.categoria, SUM(f.valor)
FROM fato_venda f
JOIN dim_data d    USING (data_id)
JOIN dim_produto p USING (produto_id)
GROUP BY d.mes, p.categoria;
```

<h3 align="center"> Orquestração: Airflow & dbt </h3>

```python
🔴🟡🟢
from airflow.sdk import dag, task          # Airflow 3

@dag(schedule="@daily", catchup=False)
def pipeline():
    @task(retries=2)
    def extrair(): return "caminho"
    @task
    def carregar(caminho): ...
    carregar(extrair())                    # dependência = DAG
pipeline()

# Idempotente: rodar de novo o mesmo período não duplica dados
# dbt: SELECT em arquivos .sql; {{ ref('stg_vendas') }} cria a dependência
# dbt run · dbt test (unique, not_null, relationships) · dbt build
```

<h3 align="center"> Big Data: Spark & Hadoop </h3>

```python
🔴🟡🟢
# HDFS: arquivos em blocos replicados · MapReduce: map -> shuffle -> reduce
from pyspark.sql import SparkSession, functions as F
spark = SparkSession.builder.appName("x").getOrCreate()
df = spark.read.parquet("vendas/")
(df.filter(F.col("valor") > 0)
   .groupBy("uf").agg(F.sum("valor").alias("total"))
   .write.mode("overwrite").partitionBy("uf").parquet("saida/"))
# Lazy: só executa na ação (show, write, count)
# Shuffle é caro; evite collect() em dado grande
```

<h3 align="center"> Streaming & Mensageria </h3>

```bash
🔴🟡🟢
Fila (SQS, RabbitMQ): mensagem consumida sai
Log (Kafka): fica guardada; cada consumidor tem seu offset e pode reler
SNS: publica para vários
Kafka: tópico > partições (ordem só dentro da partição) · consumer group divide
Entrega: no máximo 1x · pelo menos 1x (comum: consumidor idempotente) · exatamente 1x
DLQ: fila das mensagens que falharam
```

<h2 align="center"> Parte 2: MLOps </h2>

<h3 align="center"> Ciclo de Vida & Rastreamento </h3>

```python
🔴🟡🟢
import mlflow
mlflow.set_experiment("precos")
with mlflow.start_run():
    mlflow.log_param("alpha", 1.0)
    mlflow.log_metric("rmse", rmse)
    mlflow.sklearn.log_model(modelo, name="model")

# mlflow ui          (compara execuções; registry versiona modelos)
# dvc init · dvc add data/treino.csv · git add data/treino.csv.dvc · dvc push
# Maturidade: manual -> pipeline automatizado -> CI/CD/CT
```

<h3 align="center"> Deploy & CI/CD para ML </h3>

```bash
🔴🟡🟢
Batch: prevê em lote e grava · Online: API responde na hora
Serving: FastAPI, BentoML, SageMaker
Canary: pequena parte do tráfego · Shadow: roda em paralelo sem responder
CI testa código e dados · CD publica · CT retreina
Carregue o modelo uma vez, na subida; versione modelo junto com o código
Tenha rollback; não carregue pickle de origem desconhecida (executa código)
```

<h3 align="center"> Monitoramento de Modelos </h3>

```bash
🔴🟡🟢
Data drift: a entrada mudou · Concept drift: a relação entrada->saída mudou
Detectar: PSI (> 0,2 costuma indicar mudança forte), teste KS, métricas com rótulo
Monitore: latência, erros, distribuição das previsões, métrica de negócio
Retreino: por agenda ou por gatilho, sempre validando antes de publicar
Feature store: mesma feature no treino e na produção (evita skew)
LLM: custo, latência, feedback, alucinação
```

---

<h3 align="center"> 🛠️ Projetos </h3>

- **Prático:** ingestão e orquestração de dados, rastreamento de experimentos e registry (MLflow), deploy do modelo, CI/CD, monitoramento de drift com dashboards e IaC.
- **Integrador:** projeto final do MLOps Zoomcamp (DataTalks.Club).
