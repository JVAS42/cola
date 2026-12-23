import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { lerGuia } from './cheatsheet.ts';

const comandos = (corpo: string) => {
  const bloco = lerGuia(`## G\n\n\`\`\`bash\n${corpo}\n\`\`\``)[0].cartoes[0].blocos[0];
  assert.equal(bloco.tipo, 'comandos');
  return bloco.tipo === 'comandos' ? bloco.linhas : [];
};

test('limpa marcador, til e comentário', () => {
  assert.deepEqual(comandos('🔴🟡🟢\n~ git log --oneline #Mostra tudo'), [
    { comando: 'git log --oneline', descricao: 'Mostra tudo' },
  ]);
});

test('separa alternativas, mas preserva o || do shell', () => {
  assert.deepEqual(comandos('~ git add . || ~ git add <ARQ> # Adiciona'), [
    { comando: 'git add .', descricao: 'Adiciona' },
    { comando: 'git add <ARQ>', descricao: 'Adiciona' },
  ]);
  assert.equal(comandos('~ test -f a || echo b')[0].comando, 'test -f a || echo b');
});

test('junta linhas continuadas com barra invertida e aceita CRLF', () => {
  assert.equal(comandos('~ docker run \\\r\n  -d app\r')[0].comando, 'docker run \\\n  -d app');
});

test('linhas com til são copiáveis em qualquer linguagem', () => {
  const [bloco] = lerGuia('## G\n```python\n~ df.head()  # Primeiras linhas\n```')[0].cartoes[0].blocos;
  assert.deepEqual(bloco, { tipo: 'comandos', linhas: [{ comando: 'df.head()', descricao: 'Primeiras linhas' }] });
});

test('#( do Clojure faz parte do comando', () => {
  const [bloco] = lerGuia('## G\n```clojure\n~ (map #(* % %) [1 2])  # Quadrados\n```')[0].cartoes[0].blocos;
  assert.deepEqual(bloco, { tipo: 'comandos', linhas: [{ comando: '(map #(* % %) [1 2])', descricao: 'Quadrados' }] });
});

test('código que não é comando fica inteiro', () => {
  const [grupo] = lerGuia('## G\n### C\n```python\n🔴🟡🟢\n# oi\nx = 1\n```');
  assert.deepEqual(grupo.cartoes[0].blocos, [{ tipo: 'codigo', lang: 'python', codigo: '# oi\nx = 1' }]);
});

test('títulos repetidos recebem ids diferentes', () => {
  const ids = lerGuia('## A\n### Criação\na\n### Criação\nb')[0].cartoes.map((c) => c.id);
  assert.deepEqual(ids, ['criacao', 'criacao-2']);
});

for (const arquivo of readdirSync('cheatsheets')) {
  test(`cheatsheets/${arquivo} vira cards com conteúdo`, () => {
    const corpo = readFileSync(`cheatsheets/${arquivo}`, 'utf8').replace(/^---[\s\S]*?\n---\r?\n/, '');
    const cartoes = lerGuia(corpo).flatMap((g) => g.cartoes);
    assert.ok(cartoes.length);
    for (const c of cartoes) {
      assert.ok(c.blocos.length, `card vazio: ${c.titulo}`);
      for (const b of c.blocos) {
        if (b.tipo === 'comandos') for (const l of b.linhas) assert.ok(!/^~|🔴/u.test(l.comando), l.comando);
      }
    }
  });
}
