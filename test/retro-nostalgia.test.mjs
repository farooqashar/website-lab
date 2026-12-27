import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';
import { addSignature, loadGuestbook, readGuestbook } from '../src/variants/v021-guestbook.ts';
import { broadcastPages, tuneBroadcast } from '../src/variants/v022-pages.ts';
import { cartridgeMenu, moveCursor } from '../src/variants/v024-cartridge.ts';
import { departureFilters, filterDepartures } from '../src/variants/v030-board.ts';

test('GeoCities signatures are trimmed, newest first, and retained in a bounded guestbook', () => {
  const old = [{ name: 'Webmaster', message: 'Welcome!' }];
  const next = addSignature(old, ' Visitor ', ' Nice site! ');
  assert.deepEqual(next, [{ name: 'Visitor', message: 'Nice site!' }, ...old]);
  assert.deepEqual(readGuestbook(JSON.stringify(next)), next);
  assert.equal(addSignature(Array(20).fill(old[0]), 'New visitor', 'Hello!').length, 20);
  assert.equal(addSignature(old, ' ', 'Hello!'), null);
  assert.equal(addSignature(old, 'Visitor', ''), null);
  for (const raw of [null, '', '{', 'null', '{"name":"not a list"}', '[null,{"name":"no message"}]']) {
    assert.deepEqual(readGuestbook(raw), []);
  }
});

test('GeoCities reloads other tabs’ signatures and falls back when storage is blocked', () => {
  const local = [{ name: 'Local', message: 'Cached in this tab' }];
  const saved = [{ name: 'Other tab', message: 'Just signed' }, ...local];
  const load = () => loadGuestbook(() => JSON.stringify(saved), local);
  assert.deepEqual(addSignature(load(), 'New visitor', 'Hello!'), [{ name: 'New visitor', message: 'Hello!' }, ...saved]);
  assert.deepEqual(loadGuestbook(() => null, local), []);
  assert.deepEqual(loadGuestbook(() => { throw new Error('Storage blocked'); }, local), local);
});

test('Ceefax tunes only assigned three-digit numbers', () => {
  for (const page of Object.keys(broadcastPages)) assert.equal(tuneBroadcast(page), page);
  for (const page of ['', '20', '000', '999', '2e2', 'toString', '2000']) assert.equal(tuneBroadcast(page), null);
});

test('Game Boy cursor advances and wraps in both directions', () => {
  const last = cartridgeMenu.length - 1;
  assert.equal(moveCursor(0, 1), 1);
  assert.equal(moveCursor(1, -1), 0);
  assert.equal(moveCursor(0, -1), last);
  assert.equal(moveCursor(last, 1), 0);
});

test('airport filters preserve board order and return no rows for a missing service', () => {
  const rows = [{ category: 'Travel', gate: 'T01' }, { category: 'Work', gate: 'W01' }, { category: 'Travel', gate: 'T02' }];
  assert.deepEqual(departureFilters, ['All', 'Work', 'Education', 'Projects', 'Travel']);
  assert.deepEqual(filterDepartures(rows, 'All'), rows);
  assert.deepEqual(filterDepartures(rows, 'Travel').map(({ gate }) => gate), ['T01', 'T02']);
  assert.deepEqual(filterDepartures(rows, 'Education'), []);
  assert.deepEqual(filterDepartures([], 'All'), []);
});

test('each retro variant starts with its own interface and direct portfolio links', async (t) => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' });
  t.after(() => server.close());
  const { profile, projectById, recentProjects, experience, earlierProjects, lifeHappenings } = await server.ssrLoadModule('/src/data/profile.ts');
  const variants = {
    v021: ['in cyberspace', 'No signatures yet', 'Ring index'],
    v022: ['CEEFAX', 'P100', 'TUNE'],
    v023: ['PERSONNEL SYSTEM', '01 // Bio', 'aria-keyshortcuts="5"'],
    v024: ['Pocket Portfolio', 'Directional pad', 'A — Open selection'],
    v025: ['High Scores', 'NOW PLAYING / RUN 01', renderToStaticMarkup(createElement('p', null, recentProjects[0].description))],
    v026: ['Farooq After Hours', 'CH 01 · Profile', 'SIGN-OFF / 05', 'TV Guide', 'CH +'],
    v027: ['For the record', 'NOW PLAYING · A1', experience[0].company, 'aria-expanded="true"', 'Flip to Side B'],
    v028: ['Things worth pinning', '<details class="cork-print">', profile.photos.avatar, earlierProjects[0].imageUrl, 'KEEP HANDY / INDEX CARD'],
    v029: ['Postmarked, Ashar', 'A second sheet', 'RETURN ADDRESS', ...lifeHappenings.map(({ chapter }) => chapter)],
    v030: ['Departures', 'Filter departures', 'W01 / ' + experience[0].company, 'T01 Karachi (Travel)', 'P01 ' + recentProjects[0].title + ' (Projects)'],
  };

  for (const [id, expected] of Object.entries(variants)) {
    const { default: Variant } = await server.ssrLoadModule(`/src/variants/${id}.tsx`);
    const html = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Variant)));
    assert.ok(html.includes(`<main class="${id}">`), `${id} root`);
    for (const fragment of expected) assert.ok(html.includes(fragment), `${id} missing ${fragment}`);
    for (const href of [profile.resumeUrl, profile.contactLinks[0].href]) {
      assert.ok(html.includes(`href="${href}"`), `${id} missing ${href}`);
    }
    // Each design leads with either the first project or LIRR Live.
    assert.ok([recentProjects[0], projectById('lirr-live')].some(({ href }) => html.includes(`href="${href}"`)), `${id} missing a lead project`);
  }
});
