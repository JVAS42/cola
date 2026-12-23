import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { camposDe, comoTexto, lerPrompt, nomeDoArquivo, preencher } from './prompt.ts';

const bloco = (corpo: string, titulo = 'Mensagem') => lerPrompt(`## ${titulo}\n\n\`\`\`text\n${corpo}\n\`\`\`\n`);

test('nome em maiúsculas vira rótulo e o resto vira dica', () => {
  const [campo] = camposDe(bloco('Quero [TÓPICOS, ou "você decide"].'));
  assert.deepEqual(campo, { chave: 'topicos', rotulo: 'Tópicos', dica: 'ou "você decide"', opcoes: [], padrao: '' });
});

test('sem nome, usa o texto antes dos dois-pontos', () => {
  const campos = camposDe(bloco('MEU NÍVEL: [o que já fiz]\nObjetivo: [projeto | artigo/tese]\nIdiomas: [= português]'));
  assert.deepEqual(campos.map((c) => c.rotulo), ['Meu nível', 'Objetivo', 'Idiomas']);
  assert.deepEqual(campos[1].opcoes, ['projeto', 'artigo/tese']);
  assert.equal(campos[2].padrao, 'português');
});

test('campo repetido é preenchido em todos os lugares', () => {
  const trechos = bloco('[ASSUNTO] e [ASSUNTO], sobre [TEMA]');
  assert.equal(camposDe(trechos).length, 2);
  assert.match(comoTexto(preencher(trechos, { assunto: '$& Git' })), /\$& Git e \$& Git, sobre \[TEMA\]/);
});

test('instruções e links não viram campos', () => {
  assert.equal(camposDe(bloco('marque [AUTORAL]', 'Instruções (cole uma vez)')).length, 0);
  assert.equal(camposDe(bloco('veja [Git](git.md)')).length, 0);
});

const esperado: Record<string, string[]> = {
  '01-buscar-fontes.md': ['Assunto', 'Tópicos', 'Meu nível', 'Objetivo', 'Idiomas aceitos'],
  '02-estudo-ativo.md': ['Assunto', 'Tópicos', 'O que já sei', 'Revisão'],
  '03-video-ou-podcast.md': ['Assunto', 'Tópicos', 'Minha explicação'],
  '04-engenheiro-mentor.md': ['Projeto', 'Requisitos', 'Stack', 'Meu nível', 'Quero praticar'],
  '05-artigos-e-tese.md': ['Título do artigo', 'Recorte', 'Tema', 'Hipótese'],
  '06-concursos.md': ['Banca', 'Cargo', 'Data', 'Tempo', 'Meu último placar'],
};

for (const arquivo of readdirSync('prompts').filter((a) => !a.startsWith('_'))) {
  test(`prompts/${arquivo} é lido sem perder texto`, () => {
    const corpo = readFileSync(`prompts/${arquivo}`, 'utf8').replace(/^---[\s\S]*?\n---\r?\n/, '');
    const trechos = lerPrompt(corpo);
    const original = trechos.flatMap((t) => t.partes).map((p) => p.texto).join('');
    assert.equal(original.trim(), corpo.replace(/\r/g, '').trim());
    assert.ok(trechos.some((t) => t.titulo));
    if (esperado[arquivo]) assert.deepEqual(camposDe(trechos).map((c) => c.rotulo), esperado[arquivo]);
  });
}

test('nome do arquivo usa o primeiro campo preenchido', () => {
  const trechos = bloco('[ASSUNTO] [TEMA]');
  assert.equal(nomeDoArquivo('01-x', trechos, {}), '01-x.md');
  assert.equal(nomeDoArquivo('01-x', trechos, { tema: 'Álgebra: C++/Rust?' }), '01-x-algebra-c-rust.md');
});
