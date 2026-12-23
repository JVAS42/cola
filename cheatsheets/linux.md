---
titulo: "Linux"
descricao: "Arquivos, busca, processos, rede e SSH."
icone: linux
---

## Arquivos

### Navegar e organizar

```bash
~ pwd                             # Mostra a pasta atual
~ ls -la                          # Lista tudo, inclusive ocultos
~ cd <PASTA>                      # Entra na pasta
~ mkdir -p <PASTA>/<SUBPASTA>     # Cria pastas aninhadas
~ cp -r <ORIGEM> <DESTINO>        # Copia
~ mv <ORIGEM> <DESTINO>           # Move ou renomeia
~ rm -r <PASTA>                   # Apaga (não há lixeira!)
```

### Ler e buscar

```bash
~ less <ARQUIVO>                  # Lê por páginas (Q sai)
~ tail -f <ARQUIVO>               # Acompanha um log ao vivo
~ grep -rn "<TEXTO>" .            # Busca texto nos arquivos
~ find . -name "*.log"            # Busca arquivos pelo nome
~ sed -i 's/<VELHO>/<NOVO>/g' <ARQUIVO>   # Substitui no arquivo
~ awk -F, '{print $1}' <ARQUIVO>.csv      # Mostra a primeira coluna
```

### Permissões

```bash
~ chmod +x <SCRIPT>.sh            # Torna executável
~ chmod 640 <ARQUIVO>             # Dono lê e grava, grupo lê, outros nada
~ chown <USUARIO>:<GRUPO> <ARQUIVO>   # Troca o dono
```

### Compactar

```bash
~ tar -czf <ARQUIVO>.tar.gz <PASTA>   # Compacta
~ tar -xzf <ARQUIVO>.tar.gz           # Extrai
```

## Sistema

### Processos e espaço

```bash
~ ps aux                          # Lista os processos
~ top                             # Processos em tempo real
~ kill <PID>                      # Encerra (kill -9 só em último caso)
~ df -h                           # Espaço livre em disco
~ du -sh *                        # Tamanho de cada item da pasta
```

### Pacotes, variáveis e agenda

```bash
~ sudo apt update && sudo apt install <PACOTE>   # Instala (Debian/Ubuntu)
~ export <NOME>=<VALOR>           # Define variável de ambiente
~ echo $PATH                      # Mostra o valor
~ crontab -e                      # Agenda: 0 2 * * * /caminho/backup.sh roda às 2h
```

### Entrada e saída

```bash
~ <COMANDO> > saida.txt 2>&1      # Grava saída e erros (sobrescreve)
~ <COMANDO> >> saida.txt          # Acrescenta ao arquivo
~ <COMANDO_1> | <COMANDO_2>       # Passa a saída adiante
```

### Script Bash

```bash
#!/usr/bin/env bash
set -euo pipefail    # para no primeiro erro

if [[ -f "$1" ]]; then echo "existe"; else echo "não existe"; fi
for f in *.json; do cp "$f" backup/; done
```

## Rede

### Testar conexão

```bash
~ ping <HOST>                     # Testa se responde
~ nslookup <HOST>                 # Consulta o DNS
~ curl -I <URL>                   # Mostra só os cabeçalhos HTTP
~ ss -tulpn                       # Portas abertas na máquina
```

### SSH

```bash
~ ssh-keygen -t ed25519           # Cria um par de chaves
~ ssh-copy-id <USUARIO>@<HOST>    # Autoriza sua chave no servidor
~ ssh <USUARIO>@<HOST>            # Conecta
~ scp <ARQUIVO> <USUARIO>@<HOST>:/tmp   # Copia para o servidor
```
