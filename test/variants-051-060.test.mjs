import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

test('variants 51–60 render the profile and direct goal links through the registry', async (t) => {
  const server = await createServer({ server: { middlewareMode: true, watch: null, ws: false } });
  t.after(() => server.close());
  const { getVariantLoader } = await server.ssrLoadModule('/src/variants/registry.ts');
  const { earlierProjects, education, experience, profile, projectById, recentProjects } = await server.ssrLoadModule('/src/data/profile.ts');
  const href = (value) => `href="${value.replaceAll('&', '&amp;')}"`;
  const signatures = [
    'Choose an identity', 'Life happenings', 'Note from the workbench',
    'Open the engineering examples', 'Selected works', 'Quick jumps',
    'About this tool', 'Filter inventory', 'A personal introduction', 'Chapter reference',
  ];

  for (const [index, signature] of signatures.entries()) {
    const id = 51 + index;
    await t.test(`/v/${id}`, async () => {
      const load = getVariantLoader(id);
      assert.equal(typeof load, 'function');
      const { default: Page } = await load();
      const html = renderToStaticMarkup(createElement(Page));
      assert.ok(html.includes(profile.name));
      assert.ok(html.includes(signature));
      for (const goal of [profile.resumeUrl, profile.contactLinks[0].href]) {
        assert.ok(html.includes(href(goal)), `missing link: ${goal}`);
      }
      // Each design leads with either the first project or LIRR Live.
      assert.ok([recentProjects[0], projectById('lirr-live')].some((project) => html.includes(href(project.href))), 'missing a lead project');
      if (id === 51) {
        assert.ok(html.includes('aria-pressed="true"'));
        assert.ok(html.includes('<h2>Thinker</h2>'));
        assert.ok(!html.includes('<h2>Developer</h2>'));
        const numberedLabels = [...html.matchAll(/aria-label="(\d{2}) [^"]+" aria-pressed="(?:true|false)">(\d{2})<\/button>/g)];
        assert.deepEqual(numberedLabels.map(([, , visible]) => visible), ['01', '02', '03', '04', '05', '06', '07']);
        for (const [, spoken, visible] of numberedLabels) assert.equal(spoken, visible);
      }
      if (id === 52 || id === 58) {
        for (const project of [...recentProjects, ...earlierProjects]) {
          assert.ok(html.includes(href(project.href)), `missing project: ${project.title}`);
        }
      }
      if (id === 58) {
        assert.ok(html.includes('aria-sort="ascending"'));
        for (const { company } of experience) assert.ok(html.includes(company));
        for (const { degree } of education) assert.ok(html.includes(degree));
      }
      if (id === 60) {
        assert.ok(html.includes('href="#v060-origins" aria-current="location"'));
        assert.ok(html.includes('Reference / 01 of 05'));
        for (const chapter of ['origins', 'mit', 'engineering', 'projects', 'now']) {
          assert.ok(html.includes(`href="#v060-${chapter}"`));
          assert.ok(html.includes(`id="v060-${chapter}"`));
        }
      }
    });
  }

  await t.test('variant 58 filters and sorts inventory without renumbering it', async () => {
    const { getIndexRows } = await getVariantLoader(58)();
    const all = getIndexRows('All', { column: 'number', descending: false });
    const reverse = getIndexRows('All', { column: 'number', descending: true });
    assert.equal(all.length, recentProjects.length + earlierProjects.length + education.length + experience.length + profile.nowUpdate.items.length);
    assert.deepEqual(all.map(({ number }) => number), Array.from({ length: all.length }, (_, i) => i + 1));
    assert.deepEqual(reverse, [...all].reverse());
    for (const [kind, count] of [['Project', recentProjects.length + earlierProjects.length], ['Role', experience.length], ['Education', education.length], ['Now', profile.nowUpdate.items.length]]) {
      const rows = getIndexRows(kind, { column: 'number', descending: false });
      assert.equal(rows.length, count);
      assert.deepEqual(rows, all.filter((row) => row.kind === kind));
    }
    const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
    for (const column of ['title', 'kind', 'tags']) {
      const order = getIndexRows('All', { column, descending: false });
      assert.deepEqual(order.map((row) => row[column]), all.map((row) => row[column]).sort(collator.compare));
    }
  });
});
