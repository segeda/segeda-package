import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as lib from './index.js';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

test('greet pozdraví zadané jméno a uvede název a verzi z package.json', () => {
  assert.equal(lib.greet('Segeda'), `Ahoj, Segeda! (${pkg.name} v${pkg.version})`);
});

test('greet bez jména pozdraví svět', () => {
  assert.equal(lib.greet(), `Ahoj, světe! (${pkg.name} v${pkg.version})`);
});

test('modul exportuje jen greet, žádnou ručně udržovanou verzi', () => {
  assert.deepEqual(Object.keys(lib), ['greet']);
});
