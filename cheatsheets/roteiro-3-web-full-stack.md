<h1 align="center"> Módulo 3 · Desenvolvimento Web Full Stack 🌐 </h1>

<p align="center"> <a href="../README.md">⬅ Índice</a> · 📅 Semana 27/2027 a 52/2027 · 📚 Arquitetura Limpa </p>

✅ estudado · 📍 estou aqui · ⬜ a estudar

| ✔ | Semana | Assunto | Inglês |
|---|--------|---------|--------|
| ⬜ | 27/2027 | Web & HTML Semântico | CIMV 13 |
| ⬜ | 28/2027 | CSS & Layout Responsivo | |
| ⬜ | 29/2027 | JavaScript I | |
| ⬜ | 30–31/2027 | JavaScript II: DOM & Assíncrono | CIMV 14 |
| ⬜ | 32/2027 | TypeScript | |
| ⬜ | 33–34/2027 | React I | CIMV 15 |
| ⬜ | 35–36/2027 | React II | CIMV 16 (sem. 36) |
| ⬜ | 37/2027 | SPA, SSR, SSG & Next.js | |
| ⬜ | 38/2027 | Design de APIs REST | |
| ⬜ | 39/2027 | FastAPI I | |
| ⬜ | 40–41/2027 | FastAPI II: ORM & PostgreSQL | CIMV 17 |
| ⬜ | 42–43/2027 | Autenticação & Autorização | |
| ⬜ | 44/2027 | Código Seguro & OWASP | CIMV 18 |
| ⬜ | 45/2027 | Testes de API & E2E | |
| ⬜ | 46/2027 | Django & DRF | |
| ⬜ | 47/2027 | NoSQL & Cache | |
| ⬜ | 48/2027 | GraphQL, gRPC & WebSockets | CIMV 19 |
| ⬜ | 49–52/2027 | Projeto: Workout Tracker | CIMV 20 (sem. 52) |

---

<h2 align="center"> Parte 1: Front-end </h2>

<h3 align="center"> Web & HTML Semântico </h3>

```html
🔴🟡🟢
<!-- Fluxo: URL > DNS > TCP/TLS > requisição HTTP > resposta > DOM > tela -->
<!-- WHATWG mantém o HTML; W3C mantém CSS e acessibilidade (WCAG) -->
<header><nav>...</nav></header>
<main><article><section><h1>Título</h1></section></article></main>
<footer>...</footer>

<form action="/entrar" method="post">
  <label for="email">E-mail</label>
  <input id="email" name="email" type="email" required>
  <button type="submit">Entrar</button>
</form>
<!-- Acessibilidade: alt nas imagens, label nos campos, contraste, teclado -->
<!-- DevTools: F12 (Elements, Console, Network) -->
```

<h3 align="center"> CSS & Layout Responsivo </h3>

```css
🔴🟡🟢
*, *::before, *::after { box-sizing: border-box; }  /* largura inclui padding e borda */
/* Box model: content > padding > border > margin */
/* Especificidade: inline > #id > .classe > elemento */

:root { --cor: #2563eb; }
.linha { display: flex; justify-content: space-between; align-items: center; gap: 1rem; } /* 1 eixo */
.grade { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }  /* 2 eixos */

.card { width: 100%; color: var(--cor); }        /* mobile-first */
@media (min-width: 768px) { .card { width: 50%; } }
/* Tailwind: class="flex gap-4 md:w-1/2" */
```

<h3 align="center"> JavaScript I </h3>

```javascript
🔴🟡🟢
const nome = "Ana";            // não reatribui
let total = 0;                 // reatribui (evite var)
const soma = (a, b) => a + b;  // arrow function

const nums = [1, 2, 3];
nums.map(n => n * 2); nums.filter(n => n > 1); nums.reduce((s, n) => s + n, 0);

const { id, ...resto } = usuario;      // desestruturação
const novo = { ...usuario, ativo: true };
export function f() {}                 // em outro arquivo: import { f } from "./m.js"

// Use === (== converte tipos)
```

<h3 align="center"> JavaScript II: DOM & Assíncrono </h3>

```javascript
🔴🟡🟢
document.querySelector("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("/api/itens");
    if (!res.ok) throw new Error(res.status);   // fetch NÃO falha em 404/500
    const itens = await res.json();
    lista.textContent = itens.length;           // textContent evita XSS
  } catch (erro) {
    console.error(erro);
  }
});
// Event loop: código síncrono > microtasks (Promises) > tasks (setTimeout)
// Em paralelo: await Promise.all([a(), b()])
```

<h3 align="center"> TypeScript </h3>

```typescript
🔴🟡🟢
interface Usuario { id: number; nome: string; email?: string }
type Resposta<T> = { dados: T } | { erro: string };   // generic + union

function ler(r: Resposta<Usuario>) {
  if ("erro" in r) return r.erro;      // narrowing
  return r.dados.nome;
}
// tsconfig.json: "strict": true
// unknown obriga a checar; any desliga a checagem
// Dados de API: o tipo não valida em tempo de execução (use zod)
```

<h3 align="center"> React I </h3>

<p align="center"> Instalação: <a href="../React/react-estrutura-basica.md">React com Vite</a> </p>

```jsx
🔴🟡🟢
function Lista({ titulo }) {                  // props: entrada do componente
  const [itens, setItens] = useState([]);     // estado: mudou, re-renderiza

  useEffect(() => {                           // efeito: sincronizar com o externo
    const ctrl = new AbortController();
    fetch("/api/itens", { signal: ctrl.signal })
      .then(r => r.json()).then(setItens)
      .catch(e => { if (e.name !== "AbortError") console.error(e); });
    return () => ctrl.abort();                // limpeza
  }, []);                                     // [] = só na montagem

  return <ul>{itens.map(i => <li key={i.id}>{i.nome}</li>)}</ul>;
}
// Não mute o estado: setItens([...itens, novo])
```

<h3 align="center"> React II: Rotas, Dados & Formulários </h3>

```jsx
🔴🟡🟢
// React Router: <Route path="/treinos/:id" element={<Treino />} />  + useParams()
const { data, isLoading, error } = useQuery({          // TanStack Query
  queryKey: ["treinos"],
  queryFn: () => fetch("/api/treinos").then(r => r.json()),
});

const Schema = z.object({ email: z.string().email() }); // zod valida o formulário
// Context: valor global pequeno (tema, usuário) sem passar props em cadeia
// Testes: Vitest + Testing Library (npx vitest)
```

<h3 align="center"> SPA, SSR, SSG & Next.js </h3>

```bash
🔴🟡🟢
SPA  o navegador monta a tela (apps logados)
SSR  o servidor monta o HTML a cada requisição (dado fresco + SEO)
SSG  HTML gerado no build (blog, documentação)
App Router: app/page.tsx = rota; layout.tsx = moldura
Server Component é o padrão; "use client" só para estado e eventos
Core Web Vitals: LCP (carregar) · INP (responder) · CLS (não pular)

~ npx create-next-app@latest
```

<h2 align="center"> Parte 2: Back-end, APIs & Segurança </h2>

<h3 align="center"> Design de APIs REST </h3>

```bash
🔴🟡🟢
GET /treinos          lista (paginar: ?page=2&limit=20)
POST /treinos         cria -> 201
GET /treinos/{id}     lê
PUT /treinos/{id}     substitui
PATCH /treinos/{id}   altera parte
DELETE /treinos/{id}  apaga -> 204
Idempotentes: GET, PUT, DELETE (repetir dá o mesmo resultado); POST não
200 ok · 400 ruim · 401 quem é você? · 403 sem permissão · 404 não existe
409 conflito · 422 validação · 429 muitas requisições · 500 erro do servidor
Versão: /v1/...   Contrato: OpenAPI (Swagger)
```

<h3 align="center"> FastAPI I </h3>

```python
🔴🟡🟢
from fastapi import FastAPI, Depends
from pydantic import BaseModel, Field

app = FastAPI()

class Treino(BaseModel):                       # valida o corpo sozinho
    nome: str
    series: int = Field(gt=0)

def paginacao(limit: int = 20): return limit   # dependência reutilizável

@app.get("/treinos/{id}")                      # id = path; limit = query
async def ler(id: int, limit: int = Depends(paginacao)): ...

@app.post("/treinos", status_code=201)
def criar(t: Treino): return t
# fastapi dev main.py   -> documentação em /docs
# Não chame código bloqueante dentro de "async def"
```

<h3 align="center"> FastAPI II: ORM, Migrações & PostgreSQL </h3>

```python
🔴🟡🟢
from sqlalchemy import select, ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session

class Base(DeclarativeBase): ...
class Treino(Base):
    __tablename__ = "treino"
    id: Mapped[int] = mapped_column(primary_key=True)
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuario.id"), index=True)

with Session(engine) as s:
    s.scalars(select(Treino).where(Treino.usuario_id == uid)).all()

# alembic init migrations
# alembic revision --autogenerate -m "cria treino"   (revise o arquivo)
# alembic upgrade head
# Repository: o acesso a dados fica numa classe; URL do banco vem do ambiente
# N+1: carregue relações com selectinload()
```

<h3 align="center"> Autenticação & Autorização </h3>

```bash
🔴🟡🟢
Autenticação = quem é · Autorização = o que pode
Sessão: estado no servidor, fácil de revogar
JWT: assinado, NÃO criptografado (não ponha segredo dentro)
access token curto + refresh token longo (guardado com cuidado, revogável)
Cookie HttpOnly + Secure + SameSite protege contra roubo por script
OAuth2 = delegar acesso · OIDC = OAuth2 + identidade (login social)
Senha: nunca em texto puro; bcrypt ou argon2
RBAC = permissão por papel; confira também o DONO do recurso (IDOR)
CORS: o navegador só libera origens que o servidor permite
```

<h3 align="center"> Código Seguro & OWASP </h3>

```python
🔴🟡🟢
# Tríade CIA: Confidencialidade, Integridade, Disponibilidade
cur.execute("SELECT * FROM u WHERE email = %s", (email,))   # CERTO
cur.execute(f"SELECT * FROM u WHERE email = '{email}'")     # SQL injection

# XSS: escape a saída; não injete HTML do usuário
# CSRF: token anti-CSRF + SameSite (quando a autenticação é por cookie)
# Valide toda entrada no servidor
# Segredos em variável de ambiente ou cofre; nunca no Git
# Cabeçalhos: Content-Security-Policy, Strict-Transport-Security,
#             X-Content-Type-Options: nosniff
```

<h3 align="center"> Testes de API & E2E </h3>

```python
🔴🟡🟢
from fastapi.testclient import TestClient     # usa httpx por baixo

def test_cria():
    client = TestClient(app)
    r = client.post("/treinos", json={"nome": "A", "series": 3})
    assert r.status_code == 201

# Banco de testes separado; factories criam os dados
# Contrato: a resposta obedece ao OpenAPI
# E2E: playwright codegen <URL> grava o teste; pytest roda
```

<h3 align="center"> Django & DRF </h3>

<p align="center"> Instalação: <a href="../Python/django-estrutura-basica.md">Django com venv</a> </p>

```python
🔴🟡🟢
# MVT: Model (dados) · View (lógica) · Template (tela)
class Treino(models.Model):
    dono = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    nome = models.CharField(max_length=80)

class TreinoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Treino
        fields = ["id", "nome"]

class TreinoViewSet(viewsets.ModelViewSet):
    serializer_class = TreinoSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return Treino.objects.filter(dono=self.request.user)   # isolamento
    def perform_create(self, s):
        s.save(dono=self.request.user)

# python manage.py makemigrations && python manage.py migrate
# Django: tudo incluso (ORM, admin, auth) · FastAPI: leve, async, você monta
```

<h3 align="center"> NoSQL & Cache </h3>

```bash
🔴🟡🟢
Documento (MongoDB)     dados flexíveis, aninhados
Chave-valor (Redis)     cache, sessão, fila, rate limit
Colunar (Cassandra)     escrita em volume enorme
Grafo (Neo4j)           relações são o principal
Cache-aside: procura no cache > se faltar, lê do banco e grava com TTL
Difícil: invalidar o cache quando o dado muda

~ redis-cli SET chave valor EX 60
~ redis-cli GET chave
~ redis-cli INCR hits:ip        # base de um rate limit
```

<h3 align="center"> GraphQL, gRPC & WebSockets </h3>

```graphql
🔴🟡🟢
# REST: simples e cacheável (APIs públicas)
# GraphQL: o cliente escolhe os campos (várias telas, um endpoint)
# gRPC: Protocol Buffers sobre HTTP/2, rápido (serviço a serviço), com streaming
# WebSocket: conexão aberta, mão dupla (chat, tempo real)
type Query { treino(id: ID!): Treino }
type Treino { id: ID! nome: String! }
# Resolver = função que busca cada campo (cuidado com N+1: DataLoader)
```

---

<h3 align="center"> 🛠️ Projetos </h3>

- **Prático:** API FastAPI + PostgreSQL com cadastro/login JWT, CRUD de treinos, agendamento e relatórios de progresso; front-end React + TypeScript; testes e OpenAPI.
- **Integrador:** Workout Tracker (roadmap.sh, Backend Projects).
