import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CATEGORIES, CONCEPTS } from '../src/data/concepts.ts';
import { trackGoal } from '../src/lib/analytics.ts';
import { parseTerminalCommand, TERMINAL_FILES } from '../src/lib/terminal.ts';
import { filterConcepts, findConcept, formatId, pickVariant, variantPath } from '../src/lib/variants.ts';

test('catalog assigns 100 unique, consecutive versions to ten batches', () => {
  assert.equal(new Set(CATEGORIES).size, 10);
  assert.equal(CONCEPTS.length, 100);
  assert.equal(new Set(CONCEPTS.map(({ slug }) => slug)).size, 100);
  for (const [index, concept] of CONCEPTS.entries()) {
    assert.equal(concept.id, index + 1);
    assert.equal(concept.category, CATEGORIES[Math.floor(index / 10)]);
    assert.equal(concept.batch, Math.floor(index / 10) + 1);
    assert.match(concept.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(concept.title && concept.tagline && concept.aesthetic);
  }
});

test('variant routes use unpadded IDs and reject missing or invalid values', () => {
  assert.equal(variantPath(1), '/v/1');
  assert.equal(formatId(1), '001');
  assert.equal(findConcept('1')?.title, 'The Farooq Times Broadsheet');
  assert.equal(findConcept('100')?.title, 'Interactive Fit Quiz');
  for (const value of [undefined, '', '0', '01', '101', '1.5', '1x', ' 11', '-1']) {
    assert.equal(findConcept(value), undefined);
  }
});

test('gallery combines status, category, and case-insensitive search', () => {
  const built = new Set([1, 11, 69]);
  assert.equal(filterConcepts('All', 'All', '', built).length, 100);
  assert.equal(filterConcepts('All', 'Planned', '', built).length, 97);
  assert.deepEqual(filterConcepts('All', 'Live', '', built).map(({ id }) => id), [1, 11, 69]);
  assert.deepEqual(filterConcepts('OS & Desktop Interfaces', 'Live', '  BaSh ', built).map(({ id }) => id), [11]);
  assert.deepEqual(filterConcepts('OS & Desktop Interfaces', 'Planned', 'Bash', built), []);
  assert.deepEqual(filterConcepts('Editorial & Print', 'Live', '', new Set()), []);
  assert.deepEqual(filterConcepts('All', 'All', 'no such design', built), []);
});

test('random selection excludes the current variant and handles an empty pool', () => {
  assert.equal(pickVariant(new Set([11, 69]), 11), 69);
  assert.equal(pickVariant([11], 11), undefined);
  assert.equal(pickVariant([]), undefined);
});

test('terminal parses only local profile commands and files', () => {
  for (const kind of ['help', 'whoami', 'ls', 'projects', 'resume', 'contact', 'clear']) {
    assert.deepEqual(parseTerminalCommand(kind), { kind });
  }
  for (const file of TERMINAL_FILES) {
    assert.deepEqual(parseTerminalCommand(` CAT   ${file.toUpperCase()} `), { kind: 'file', file });
  }
  assert.deepEqual(parseTerminalCommand('   '), { kind: 'empty' });
  for (const input of ['cat', 'cat nope.txt', 'cat about.txt resume.pdf', 'projects 1', 'unknown', 'ls; whoami']) {
    assert.equal(parseTerminalCommand(input).kind, 'error');
  }
});

test('goal counts are separate by variant, goal, and optional label', (t) => {
  const items = new Map();
  mockStorage(t, { getItem: (key) => items.get(key) ?? null, setItem: (key, value) => items.set(key, value) });
  trackGoal(1, 'project', 'LIRR Live');
  trackGoal(1, 'project', 'LIRR Live');
  trackGoal(1, 'project', 'Reading Shelf');
  trackGoal(11, 'project');
  trackGoal(1, 'resume');
  trackGoal(1, 'contact');
  assert.deepEqual(Object.fromEntries(items), {
    'website-lab:v1:1:project': '3',
    'website-lab:v1:1:project:LIRR Live': '2',
    'website-lab:v1:1:project:Reading Shelf': '1',
    'website-lab:v1:11:project': '1',
    'website-lab:v1:1:resume': '1',
    'website-lab:v1:1:contact': '1',
  });
});

test('goal tracking recovers from a malformed count and tolerates blocked storage', (t) => {
  let value = 'corrupted';
  mockStorage(t, { getItem: () => value, setItem: (_, next) => { value = next; } });
  trackGoal(69, 'resume');
  assert.equal(value, '1');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get: () => { throw new Error('Storage blocked'); } });
  assert.doesNotThrow(() => trackGoal(69, 'contact'));
});

function mockStorage(t, storage) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  });
}
