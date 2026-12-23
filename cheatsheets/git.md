---
titulo: "Git e GitHub"
descricao: "Commits, branches, histórico e entregas."
icone: git
---

## Comandos Básicos

### Sincronizar Repositórios (Local e Remoto)

```bash
🔴🟡🟢
~ git init
~ git add . # Adicionar todos os arquivos modificados
~ git add <NOME_ARQUIVO> # Adicionar o arquivo modificado
~ git commit -m "<MENSAGEM>" # O push exige ao menos um commit
~ git branch -M main
~ git remote add origin <HTTPS> || ~ git remote add origin <SSH>
~ git push -u origin main # Primeiro envio: vincula a branch ao remoto
```

### Clonar um Repositório

```bash
🔴🟡🟢
~ git clone <HTTPS> || ~ git clone <SSH> 
```

### Realizar um commit

```bash
🔴🟡🟢
~ git status # (OPCIONAL) Mostrar arquivos modificados
~ git add . # Adicionar todos os arquivos modificados
~ git add <NOME_ARQUIVO> # Adicionar o arquivo modificado
~ git commit -m "<BREVE COMENTÁRIO SOBRE A MODIFICAÇÃO>"
~ git remote # (OPCIONAL) Verificar o repositório
~ git push origin main
```

### Baixar commit(s)

```bash
🔴🟡🟢
~ git pull origin main
~ git log # (OPCIONAL) Mostra o histórico de commits
```

## Conta

### Trocar de conta no Windows (HTTPS)

1. Apagar credenciais salvas
2. Abra o `Gerenciador de Credenciais` do Windows.
3. Vá em `Credenciais do Windows`.
4. Procure por entradas do tipo: `git:https://github.com` OU `git:https://gitlab.com`
5. No terminal, defina:

```bash
🔴🟡🟢
~ git config --global user.name "SeuNovoNome"
~ git config --global user.email "seuemail@novo.com"
```

6. Agora, quando você fizer `git pull` OU `git push` o Git vai pedir usuário e senha

## Comandos Avançados

### Criando e atualizando Branchs

```bash
🔴🟡🟢
~ git branch <NOME_BRANCH> # Cria a branch
~ git checkout <NOME_BRANCH> # Alterar para a branch
~ git switch -c <NOME_BRANCH> # Cria e altera para a branch

~ git push origin <NOME_BRANCH> # Subir alterações dessa branch

~ git merge main # Traz para a branch atual as mudanças da main
```

### Excluir uma branch

```bash
🔴🟡🟢
~ git branch -d <NOME_BRANCH> # Excluir uma branch
```

### Unir Branchs

```bash
🔴🟡🟢
~ git merge <NOME_BRANCH> # Unir a nova branch com a main
```

### Atualizar a branch com rebase

Não use em branch que outra pessoa também usa.

```bash
~ git fetch origin && git rebase origin/main # Põe seus commits por cima da main atual
~ git add <NOME_ARQUIVO> && git rebase --continue # Segue depois de resolver um conflito
~ git rebase --abort # Desiste e volta ao estado anterior
```

### Histórico de commits (log)

```bash
🔴🟡🟢
~ git log --oneline #Mostra todos os commits
~ git log -p # Mostra commit com mais detalhes
~ git log --graph # Mostra a linha do tempo dos commits
~ git log --format="%h %an %s" # Escolhe o que mostrar (hash, autor, título)
~ git log --help # Ajuda sobre os comandos
```

- SAIR DO LOG: tecla `Q`

### Diferenças (diff)

```bash
🔴🟡🟢
~ git diff # Mudanças ainda não adicionadas
~ git diff --staged # Mudanças prontas para o commit
~ git diff <BRANCH_A> <BRANCH_B> # Diferença entre duas branches
```

### Guardar mudanças (stash)

```bash
🔴🟡🟢
~ git stash # Guarda estado
~ git stash pop # Recupera o último estado e o remove da lista
~ git stash list # Lista estados
~ git stash clear # Limpa estado
~ git stash push -m "<MENSAGEM>" # Guarda estado com uma mensagem
```

### Restaurar arquivos (restore)

```bash
🔴🟡🟢
~ git restore . || ~ git restore <NOME_ARQUIVO> # Restaurar código
```

### Gerando entregas

```bash
🔴🟡🟢
~ git tag -a <NOME_VERSAO> -m "<COMMIT>" # Criar um tag da versão

~ git tag -d <NOME_VERSAO> # Remover a tag da versão

~ git push origin <NOME_VERSAO> # Subir uma tag
~ git push origin --tags # Subir todas as tags
```

### Pull request pelo terminal

Precisa do [GitHub CLI](https://cli.github.com).

```bash
~ gh auth login # Entra na sua conta
~ gh pr create # Abre um pull request da branch atual
~ gh pr checkout <NUMERO> # Baixa a branch de um pull request
```
