---
titulo: "FastAPI"
descricao: "Rotas, validação, banco, migrações e testes."
icone: fastapi
---

## Começar

### Instalar e rodar

```bash
~ pip install "fastapi[standard]" # Instala com servidor e terminal
~ fastapi dev main.py             # Desenvolvimento, com documentação em /docs
~ fastapi run main.py             # Produção
```

### Rotas e validação

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()
treinos = {}

class Treino(BaseModel):                  # valida o corpo sozinho
    nome: str
    series: int = Field(gt=0)

@app.get("/treinos/{id}")                 # id vem do caminho
def ler(id: int):
    if id not in treinos:
        raise HTTPException(404, "Treino não encontrado")
    return treinos[id]

@app.post("/treinos", status_code=201)
def criar(treino: Treino):
    treinos[len(treinos) + 1] = treino
    return treino
```

### Dependência

```python
from typing import Annotated
from fastapi import Depends

def paginacao(page: int = 1, limit: int = 20):
    return {"offset": (page - 1) * limit, "limit": limit}

@app.get("/treinos")
def listar(p: Annotated[dict, Depends(paginacao)]): ...
```

## Banco e testes

### SQLAlchemy

```python
from sqlalchemy import ForeignKey, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column

class Base(DeclarativeBase): ...

class Treino(Base):
    __tablename__ = "treino"
    id: Mapped[int] = mapped_column(primary_key=True)
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuario.id"), index=True)

with Session(engine) as s:
    s.scalars(select(Treino).where(Treino.usuario_id == uid)).all()
```

### Migrações com Alembic

```bash
~ alembic init migrations         # Prepara a pasta
~ alembic revision --autogenerate -m "<MENSAGEM>"   # Cria a migração (revise o arquivo)
~ alembic upgrade head            # Aplica
~ alembic downgrade -1            # Desfaz a última
```

### Testar a API

```python
from fastapi.testclient import TestClient

def test_cria():
    client = TestClient(app)
    r = client.post("/treinos", json={"nome": "A", "series": 3})
    assert r.status_code == 201
```
