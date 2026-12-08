import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const context = { window: {}, console };
vm.createContext(context);
vm.runInContext(fs.readFileSync(new URL('../algebraEngine.js', import.meta.url), 'utf8'), context);
const engine = context.window.AlgebraEngine;

test('normalizes unicode operators and powers', () => {
  assert.equal(engine.normalizeRaw('  2x − 3 × y + 4² '), '2x-3*y+4^2');
});

test('accepts equivalent expressions', () => {
  const result = engine.checkAnswer('2x + 3x', { acceptedAnswers: ['5x'] });
  assert.equal(result.status, 'correct');
});

test('rejects invalid expression characters', () => {
  const result = engine.checkAnswer('x; alert(1)', { acceptedAnswers: ['x'] });
  assert.equal(result.status, 'invalid');
});

test('returns empty state for blank answer', () => {
  assert.equal(engine.checkAnswer('   ', { acceptedAnswers: ['x'] }).status, 'empty');
});
