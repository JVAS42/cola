---
titulo: "Módulo 1: Fundamentos de Programação e Ferramentas"
descricao: "Python, Linux, shell e redes."
categoria: Roteiro de estudos
ordem: 101
---

## Parte 1: Lógica de Programação & Python

### Setup de Ambiente & Git

Guias completos: [venv e pip](python-venv-pip.md) · [Git e GitHub](git.md)

```bash
🔴🟡🟢
~ python -m venv .venv            # Cria o ambiente virtual
~ .venv\Scripts\activate          # Ativa (Windows)
~ source .venv/bin/activate       # Ativa (Linux/Mac)
~ pyenv install 3.12              # Instala uma versão do Python
~ pyenv local 3.12                # Fixa a versão na pasta
~ git init && git add . && git commit -m "feat: inicio"
~ git switch -c <BRANCH>          # Cria e entra na branch
~ git push -u origin <BRANCH>     # Primeiro push da branch
```

### Lógica, Variáveis & Tipos

```python
🔴🟡🟢
idade = int(input("Informe sua idade: "))   # input() SEMPRE devolve str
preco, nome, ativo, vazio = 9.9, "Ana", True, None   # float, str, bool, NoneType

7 / 2    # 3.5  divisão
7 // 2   # 3    divisão inteira
7 % 2    # 1    resto (par/ímpar)
2 ** 3   # 8    potência

maior = idade >= 18 and not vazio      # and, or, not
print(f"{nome} paga R$ {preco:.2f}")   # f-string com 2 casas

# Cuidado: bool("False") é True (string não vazia)
# Cuidado: == compara valor; "is" compara o objeto (use em "x is None")
```

### Controle de Fluxo & Repetição

```python
🔴🟡🟢
if nota >= 7:
    status = "aprovado"
elif nota >= 5:
    status = "recuperação"
else:
    status = "reprovado"

for i in range(1, 10, 2):              # 1,3,5,7,9 (o fim NÃO entra)
    ...

for i, item in enumerate(itens, start=1):
    print(i, item)

while tentativas < 3:
    tentativas += 1
    if acertou:
        break        # sai do laço
    continue         # pula para a próxima volta

breakpoint()         # depurar: n (próxima), s (entra), c (continua), p var, q
```

### Estruturas de Dados Embutidas

```python
🔴🟡🟢
lista = [3, 1, 2]       # ordenada, mutável
tupla = (1, 2)          # ordenada, imutável
conjunto = {1, 2}       # sem repetidos
dic = {"ana": 10}       # chave -> valor

lista.append(4); lista.pop(); lista.sort()
dic.get("bia", 0)                 # não quebra se faltar
for chave, valor in dic.items(): ...
{1, 2} & {2, 3}                   # interseção ( | união, - diferença )

b = lista                         # mesma lista (só outro nome)
c = lista.copy()                  # cópia rasa
import copy; d = copy.deepcopy(lista)   # cópia profunda
# Cuidado: [[0]*3]*3 repete a MESMA linha três vezes
```

### Funções, Escopo & Comprehensions

```python
🔴🟡🟢
def soma(a, b=0, *args, **kwargs):    # args = tupla, kwargs = dict
    return a + b + sum(args)

def add(item, lista=None):            # nunca use lista=[] como padrão
    lista = [] if lista is None else lista

dobro = lambda x: x * 2
# Escopo LEGB: Local -> Enclosing -> Global -> Built-in

pares = [x for x in range(10) if x % 2 == 0]
quadrados = {x: x**2 for x in range(5)}

def contar(n):                        # gerador: produz um por vez
    for i in range(n):
        yield i
```

### Arquivos, Exceções & Módulos

```python
🔴🟡🟢
from pathlib import Path
import json, csv

arq = Path("dados.json")
dados = json.loads(arq.read_text(encoding="utf-8")) if arq.exists() else []
arq.write_text(json.dumps(dados, indent=2), encoding="utf-8")

with open("g.csv", newline="", encoding="utf-8") as f:   # with fecha sozinho
    linhas = list(csv.DictReader(f))

class SaldoInsuficiente(Exception): ...

try:
    valor = float(texto)
except ValueError as e:
    raise SaldoInsuficiente("valor inválido") from e
else:
    print("deu certo")
finally:
    print("sempre roda")

if __name__ == "__main__":      # roda só quando executado direto
    main()
```

## Parte 2: Linux, Shell & Redes

### Linux & Linha de Comando

```bash
🔴🟡🟢
~ pwd                             # Mostra a pasta atual
~ ls -la                          # Lista tudo, inclusive ocultos
~ cd <PASTA>                      # Entra na pasta
~ cp -r <ORIGEM> <DESTINO>        # Copia
~ mv <ORIGEM> <DESTINO>           # Move ou renomeia
~ rm -r <PASTA>                   # Apaga (não há lixeira!)
~ cat <ARQUIVO>                   # Mostra o arquivo
~ less <ARQUIVO>                  # Lê por páginas (Q sai)
~ tail -f <ARQUIVO>               # Acompanha um log ao vivo
~ chmod +x script.sh              # Tornar executável
~ chmod 640 arq                   # dono rw, grupo r, outros nada (r=4 w=2 x=1)
~ chown usuario:grupo arq         # Trocar dono
~ ps aux                          # Lista os processos
~ top                             # Processos em tempo real
~ kill <PID>                      # Encerra (kill -9 só em último caso)
~ sudo apt update && sudo apt install <PACOTE>
~ export API_URL=<URL>            # Define variável de ambiente
~ echo $PATH                      # Mostra o valor
~ ssh-keygen -t ed25519           # Cria um par de chaves
~ ssh <USUARIO>@<HOST>            # Conecta
~ scp <ARQUIVO> <USUARIO>@<HOST>:/tmp   # Copia para o servidor
~ <COMANDO> > out.txt 2>&1        # Saída e erros no arquivo (sobrescreve)
~ <COMANDO> >> out.txt            # Acrescenta ao arquivo
~ <COMANDO_1> | <COMANDO_2>       # Passa a saída adiante
```

### Bash Scripting & Editores

```bash
🔴🟡🟢
#!/usr/bin/env bash
set -euo pipefail    # para no primeiro erro

if [[ -f "$1" ]]; then echo "existe"; else echo "não existe"; fi
for f in *.json; do cp "$f" backup/; done
```

```bash
🔴🟡🟢
~ grep -rn "erro" .                # Buscar texto
~ sed 's/velho/novo/g' arq         # Substituir
~ awk -F, '{print $1}' dados.csv   # Primeira coluna
~ crontab -e                       # 0 2 * * * /caminho/backup.sh  (todo dia às 2h)
~ vim arq                          # i edita, Esc, :wq salva, :q! sai sem salvar
```

PowerShell:

```powershell
🔴🟡🟢
~ Get-ChildItem                    # Lista arquivos
~ Get-Content <ARQUIVO>            # Mostra o arquivo
~ $env:PATH                        # Mostra a variável
```

### Fundamentos de Redes

- OSI: Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação
- TCP/IP: Enlace, Internet (IP), Transporte (TCP/UDP), Aplicação (HTTP, DNS)
- TCP = confiável e ordenado | UDP = rápido, sem garantia
- Portas: 22 SSH · 53 DNS · 80 HTTP · 443 HTTPS · 3306 MySQL · 5432 Postgres · 6379 Redis
- DNS: A (IPv4) · AAAA (IPv6) · CNAME (apelido) · MX (e-mail) · TXT
- TLS = criptografa e prova a identidade do servidor (certificado)
- Proxy atua pelo cliente; proxy reverso atua pelo servidor
- Firewall/ACL = regras de quem entra e sai

```bash
🔴🟡🟢
~ ping <HOST>                     # Testa se responde
~ nslookup <HOST>                 # Consulta o DNS
~ curl -I <URL>                   # Mostra só os cabeçalhos HTTP
~ ss -tulpn                       # Portas abertas na máquina
```

## Projetos

- **Prático:** CLI em Python para registrar, listar, filtrar e resumir despesas por mês/categoria; persistência em JSON/CSV; script Bash de backup; README e GitHub.
- **Integrador:** Expense Tracker (roadmap.sh, Backend Projects).

## Progresso

Semana 50/2026 a 8/2027. Livro: Entendendo Algoritmos.

✅ estudado, 📍 estou aqui, ⬜ a estudar.

| ✔ | Semana | Assunto | Inglês |
|---|--------|---------|--------|
| ✅ | 50/2026 | Setup de Ambiente & Git | CIMV 1 |
| ✅ | 51/2026 | Lógica, Variáveis & Tipos | CIMV 2 |
| 📍 | 52/2026 | Controle de Fluxo & Repetição | CIMV 3 |
| ⬜ | 1/2027 | Estruturas de Dados Embutidas | |
| ⬜ | 2/2027 | Funções, Escopo & Comprehensions | CIMV 4 |
| ⬜ | 3/2027 | Arquivos, Exceções & Módulos | |
| ⬜ | 4/2027 | Linux & Linha de Comando | CIMV 5 |
| ⬜ | 5/2027 | Bash Scripting & Editores | |
| ⬜ | 6/2027 | Fundamentos de Redes | CIMV 6 |
| ⬜ | 7–8/2027 | Projeto: Expense Tracker | |
