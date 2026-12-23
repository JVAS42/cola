---
titulo: "Vídeo ou podcast"
descricao: "Ter o primeiro contato com um assunto novo."
onde: NotebookLM
ordem: 3
---

**Onde:** NotebookLM → Estúdio → Resumo em vídeo ou em áudio → *Personalizar*.

**Quando:** antes do [estudo ativo](02-estudo-ativo.md), se você ainda não conhece o assunto.

**Qual escolher:** **vídeo** para código, arquitetura e fluxos (precisa de tela). **Podcast** para conceitos e história, ou para ouvir longe do computador.

Antes de gerar, marque só as fontes do assunto e escolha o idioma **Português (Brasil)**.

## Vídeo (formato: Explicativo / Explainer)

```text
Aula em português sobre [ASSUNTO], focada em [TÓPICOS], para quem nunca viu o tema. Ordem: 1) o problema real que isso resolve; 2) conceitos na ordem de pré-requisito, cada um com definição curta na tela; 3) diagramas de causa e efeito em vez de parágrafos; 4) em código, a estrutura geral e depois um caso concreto do mundo real; 5) o erro mais comum de iniciante. Termine com 3 perguntas para eu responder sem olhar.
```

## Podcast (formato: Análise detalhada / Deep Dive)

```text
Em português, explique [ASSUNTO], focando em [TÓPICOS], para quem nunca viu o tema. Um apresentador é iniciante e faz as perguntas que eu faria; o outro responde com analogias do cotidiano. Comece pelo problema que isso resolve, defina cada termo na primeira vez, não leia código em voz alta (descreva a ideia) e mostre o erro mais comum. Termine com um recapitulado e 3 perguntas, com pausa antes das respostas.
```

## Depois de assistir ou ouvir

Sem rever, escreva 3 linhas explicando o assunto. Cole no chat do caderno, já configurado com o [prompt 02](02-estudo-ativo.md):

```text
Esta é minha explicação de [ASSUNTO] depois do primeiro contato: [MINHA EXPLICAÇÃO, em 3 linhas]. Aponte o que está errado ou faltando e comece a me perguntar por aí.
```
