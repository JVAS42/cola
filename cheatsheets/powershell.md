---
titulo: "PowerShell"
descricao: "Arquivos, processos e variáveis no Windows."
---

## Uso diário

### Arquivos

```powershell
~ Get-ChildItem -Force            # Lista tudo, inclusive ocultos
~ Get-Content <ARQUIVO>           # Mostra o arquivo
~ Get-Content <ARQUIVO> -Wait -Tail 20   # Acompanha um log ao vivo
~ Copy-Item <ORIGEM> <DESTINO> -Recurse  # Copia
~ Move-Item <ORIGEM> <DESTINO>    # Move ou renomeia
~ Remove-Item <PASTA> -Recurse    # Apaga (não vai para a lixeira!)
~ Get-ChildItem -Recurse | Select-String "<TEXTO>"   # Busca texto nos arquivos
```

### Processos e portas

```powershell
~ Get-Process                     # Lista os processos
~ Stop-Process -Id <PID>          # Encerra
~ Get-NetTCPConnection -LocalPort <PORTA>   # Quem usa a porta (coluna OwningProcess)
~ Test-NetConnection <HOST> -Port <PORTA>   # Testa a conexão
```

### Variáveis e scripts

```powershell
~ $env:PATH                       # Mostra a variável
~ $env:<NOME> = "<VALOR>"         # Define até fechar o terminal
~ Set-ExecutionPolicy -Scope CurrentUser RemoteSigned   # Permite rodar scripts locais
```
