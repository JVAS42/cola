import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buscar, preparar } from './busca.ts';

const indice = preparar([
  { grupo: 'Guias', titulo: 'Git', detalhe: 'Commits', url: '/git', inicial: true },
  { grupo: 'Guias', titulo: 'Testes A/B', detalhe: 'Módulo 5', url: '/ab', texto: 'CUPED reduz variância' },
  { grupo: 'Comandos', titulo: 'git stash pop', detalhe: 'Recupera o último estado', url: '/git#stash' },
  { grupo: 'Comandos', titulo: 'npm run dev', detalhe: 'usa git? não', url: '/react' },
]);
const titulos = (q: string) => buscar(indice, q).flatMap((g) => g.itens.map((i) => i.titulo));

test('ignora acentos e acha pelo texto do card', () => {
  assert.deepEqual(titulos('variancia'), ['Testes A/B']);
  assert.deepEqual(titulos('ULTIMO stash'), ['git stash pop']);
});
test('acerto no título vem primeiro', () => assert.deepEqual(titulos('git'), ['Git', 'git stash pop', 'npm run dev']));
test('sem consulta mostra só os iniciais', () => assert.deepEqual(titulos(' '), ['Git']));
test('sem resultado devolve vazio', () => assert.deepEqual(titulos('xyz'), []));
