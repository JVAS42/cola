---
titulo: "Clojure"
descricao: "Instalação, comandos básicos, funções e execução de programas."
icone: clojure
---

## Instalação

### 1. Instalar o Java

O Clojure roda sobre o Java. No Windows:

```powershell
~ winget install EclipseAdoptium.Temurin.25.JDK   # Instala o Java 25
```

No Linux (Ubuntu/Debian):

```bash
~ sudo apt install default-jdk curl rlwrap   # Instala o Java e o que o instalador usa
```

### 2. Instalar o Clojure no Windows

1. Baixe o arquivo `.msi` da [versão mais recente](https://github.com/casselc/clj-msi/releases/latest).
2. Abra o arquivo e siga o instalador. Se o navegador avisar que o download é incomum, escolha manter.
3. Feche e abra o terminal, para ele encontrar o comando `clojure`.

### 2. Instalar o Clojure no Linux ou macOS

No Linux:

```bash
~ curl -L -O https://github.com/clojure/brew-install/releases/latest/download/linux-install.sh   # Baixa o instalador
~ chmod +x linux-install.sh && sudo ./linux-install.sh   # Instala
```

No macOS, com o [Homebrew](https://brew.sh):

```bash
~ brew install --cask temurin@25                 # Instala o Java
~ brew trust clojure/tools                       # Autoriza o repositório (só na primeira vez)
~ brew install clojure/tools/clojure             # Instala o Clojure
```

### 3. Conferir

```bash
~ java --version                  # Mostra a versão do Java
~ clojure --version               # Mostra a versão do Clojure
~ clojure -M -e "(+ 1 2)"         # Calcula sem criar arquivo: mostra 3
```

## Comandos básicos

### Contas e comparações

O operador vem primeiro, dentro dos parênteses.

```clojure
~ (+ 1 2 3)                       # Soma: 6
~ (* 2 (- 10 4))                  # 2 * (10 - 4): 12
~ (/ 7 2.0)                       # Divisão: 3.5 (com 7 e 2, dá a fração 7/2)
~ (quot 7 2)                      # Divisão inteira: 3
~ (rem 7 2)                       # Resto: 1
~ (= 5 5)                         # Igual: true
~ (and (> 5 3) (< 5 10))          # E lógico: true (também há or e not)
```

### Nomes e texto

```clojure
~ (def nome "Ana")                # Dá nome a um valor
~ (println "Olá," nome)           # Mostra na tela, com espaço entre os itens
~ (str "Olá, " nome "!")          # Junta em um texto só
~ (count nome)                    # Tamanho: 3
~ (format "R$ %.2f" 9.5)          # Com 2 casas: R$ 9,50 (vírgula ou ponto conforme o idioma do sistema)
~ (parse-long "42")               # Texto para número (nil se não for)
~ (print "Nome: ") (flush) (read-line)   # Pergunta e lê do teclado
```

### Vetores

Nada é alterado: cada função devolve uma coleção nova.

```clojure
~ (def notas [7 9 5])             # Cria um vetor
~ (first notas)                   # Primeiro: 7
~ (rest notas)                    # Todos menos o primeiro: (9 5)
~ (get notas 1)                   # Pela posição: 9
~ (conj notas 10)                 # Com mais um no fim: [7 9 5 10]
~ (sort notas)                    # Ordenados: (5 7 9)
~ (range 1 5)                     # Sequência: (1 2 3 4)
```

### Mapas

```clojure
~ (def pessoa {:nome "Ana" :idade 20})   # Como o dicionário do Python
~ (:nome pessoa)                  # Lê um campo: "Ana"
~ (get pessoa :email "sem email") # Valor padrão se faltar
~ (assoc pessoa :cidade "Recife") # Com um campo novo ou trocado
~ (update pessoa :idade inc)      # Aplica uma função ao campo: 21
~ (dissoc pessoa :idade)          # Sem o campo
```

### Função

```clojure
; a função devolve a última expressão, sem return
(defn dobro [x]
  (* 2 x))

; let cria nomes que só valem dentro dele
(defn media [notas]
  (let [total (reduce + notas)
        qtd   (count notas)]
    (/ total qtd)))

(println (dobro 11))        ; 22
(println (media [7 9 5]))   ; 7
```

### Condição

```clojure
(defn situacao [nota]
  (cond
    (>= nota 7) "aprovado"
    (>= nota 4) "recuperação"
    :else       "reprovado"))

(println (situacao 5))                   ; recuperação
(println (if (even? 4) "par" "ímpar"))   ; par
```

### Repetição com map, filter e reduce

```clojure
~ (map inc [1 2 3])               # Transforma cada item: (2 3 4)
~ (map #(* % %) [1 2 3])          # Com função curta, % é o item: (1 4 9)
~ (filter even? [1 2 3 4])        # Só os que passam: (2 4)
~ (reduce + [1 2 3 4])            # Resume em um valor: 10
~ (doseq [n [1 2 3]] (println n)) # Só executa, um item por linha
```

## Executar um programa

### Criar e executar um arquivo

Salve como `ola.clj`:

```clojure
(defn saudacao [nome]
  (str "Olá, " nome "!"))

(println (saudacao "mundo"))
```

Na mesma pasta do arquivo, execute:

```bash
~ clojure -M ola.clj              # Mostra: Olá, mundo!
```

O formato é sempre `clojure -M <nome-do-programa>`, com o `.clj` no fim. Na primeira vez, ele baixa o que falta e demora mais.

### Receber valores do terminal

Salve como `soma.clj`:

```clojure
(def numeros (map parse-long *command-line-args*))

(println "Soma:" (reduce + numeros))
```

```bash
~ clojure -M soma.clj 10 20 30    # Mostra: Soma: 60
```

### Testar no REPL

```bash
~ clj                             # Abre o terminal interativo
~ (load-file "ola.clj")           # Carrega o arquivo no REPL
~ (doc map)                       # Explica uma função
~ (System/exit 0)                 # Sai
```

## Exemplo de código

### Programa completo

Salve como `gastos.clj`:

```clojure
(def gastos
  [{:item "mercado" :tipo :casa  :valor 250.0}
   {:item "cinema"  :tipo :lazer :valor 40.0}
   {:item "luz"     :tipo :casa  :valor 120.0}
   {:item "jogo"    :tipo :lazer :valor 90.0}])

(defn total [lista]
  (reduce + (map :valor lista)))

(defn do-tipo [lista tipo]
  (filter #(= (:tipo %) tipo) lista))

(defn acima-de [lista limite]
  (map :item (filter #(> (:valor %) limite) lista)))

(println "Total:" (total gastos))
(println "Casa:" (total (do-tipo gastos :casa)))
(println "Acima de 100:" (acima-de gastos 100))
```

```bash
~ clojure -M gastos.clj           # Executa o programa
```

Resultado:

```text
Total: 500.0
Casa: 370.0
Acima de 100: (mercado luz)
```
