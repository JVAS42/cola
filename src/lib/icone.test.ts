import assert from 'node:assert/strict';
import { test } from 'node:test';
import { miniatura } from './icone.ts';

test('usa a cor da marca com desenho legível por cima', () => {
  assert.match(miniatura('Python', 'python'), /<rect[^>]+fill="#3776AB"/);
  assert.match(miniatura('NumPy', 'numpy'), /<path[^>]+fill="#ffffff"/);
  assert.match(miniatura('JavaScript', 'javascript'), /<path[^>]+fill="#111216"/);
});

test('usa os logos que o simpleicons.org não tem', () => {
  assert.match(miniatura('Google Antigravity', 'antigravity'), /fill="#4285F4"[^]*<path/);
});

test('sem ícone, mostra as maiúsculas do título', () => {
  assert.match(miniatura('PowerShell'), />PS<\/text>/);
  assert.match(miniatura('AWS CLI'), />AWS<\/text>/);
  assert.match(miniatura('venv'), />V<\/text>/);
});

test('ícone inexistente explica o que fazer', () => {
  assert.throws(() => miniatura('X', 'nao-existe'), /simpleicons\.org/);
});
