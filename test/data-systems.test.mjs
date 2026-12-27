import assert from 'node:assert/strict';
import { test } from 'node:test';
import { activeAt, formatMonth, lineage, monthIndex, neighbors, parseDateRange, parseMarketCommand, shortHash } from '../src/variants/data-systems.ts';

test('date ranges read month, present and year-only forms', () => {
  const present = monthIndex(2026, 11);
  assert.deepEqual(parseDateRange('June 2023 - August 2023', present), { start: monthIndex(2023, 5), end: monthIndex(2023, 7), approximate: false });
  assert.equal(parseDateRange('September 2025 - Present', present).end, present);
  assert.deepEqual(parseDateRange('January 2021', present), { start: monthIndex(2021, 0), end: monthIndex(2021, 0), approximate: false });
  assert.deepEqual(parseDateRange('2019 - 2023', present), { start: monthIndex(2019, 8), end: monthIndex(2023, 5), approximate: true });
  assert.equal(formatMonth(monthIndex(2025, 8)), 'Sep 2025');
});

test('active spans include both endpoints', () => {
  const spans = [{ start: 1, end: 3 }, { start: 3, end: 5 }];
  assert.equal(activeAt(spans, 3).length, 2);
  assert.equal(activeAt(spans, 4).length, 1);
  assert.equal(activeAt(spans, 6).length, 0);
});

test('lineage follows direction both ways without picking up siblings', () => {
  const edges = [['python', 'uliza'], ['react', 'uliza'], ['uliza', 'models'], ['react', 'flowcode']];
  assert.deepEqual([...lineage(edges, 'uliza')].sort(), ['models', 'python', 'react', 'uliza']);
  assert.deepEqual([...lineage(edges, 'python')].sort(), ['models', 'python', 'uliza']);
  assert.deepEqual(neighbors(edges, 'react'), ['uliza', 'flowcode']);
  assert.deepEqual(neighbors(edges, 'missing'), []);
});

test('market commands accept functions and tickers with an optional GO', () => {
  assert.deepEqual(parseMarketCommand(' exp <go> ', []), { kind: 'function', fn: 'EXP' });
  assert.deepEqual(parseMarketCommand('lirr GO', ['LIRR']), { kind: 'ticker', ticker: 'LIRR' });
  assert.deepEqual(parseMarketCommand('nope', ['LIRR']), { kind: 'unknown', word: 'NOPE' });
});

test('commit hashes are stable seven-digit hex', () => {
  assert.match(shortHash('Moved to Long Island'), /^[0-9a-f]{7}$/);
  assert.equal(shortHash('a'), shortHash('a'));
  assert.notEqual(shortHash('a'), shortHash('b'));
});
