import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { paraHtml, resolverLink } from './markdown.ts';

test('links entre arquivos viram endereços do site', () => {
  assert.equal(resolverLink('git.md#log', 'cheatsheets', '/cola/'), '/cola/cheatsheets/git/#log');
  assert.equal(resolverLink('../prompts/04-x.md', 'cheatsheets', '/'), '/prompts/04-x/');
  assert.equal(resolverLink('https://a.dev/b.md', 'prompts', '/'), 'https://a.dev/b.md');
});

test('placeholders entre < > continuam visíveis', () => {
  assert.match(paraHtml('Use <BRANCH> aqui', 'cheatsheets', '/'), /&lt;BRANCH&gt;/);
});

for (const pasta of ['cheatsheets', 'prompts']) {
  test(`links relativos de ${pasta}/ apontam para arquivos que existem`, () => {
    for (const arquivo of readdirSync(pasta)) {
      const md = readFileSync(join(pasta, arquivo), 'utf8');
      for (const [, href] of md.matchAll(/\]\(((?!https?:|#)[^)\s]+)\)/g)) {
        assert.ok(existsSync(join(pasta, href.split('#')[0])), `${arquivo}: ${href}`);
      }
    }
  });
}
