import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const artifacts = [
  [61, 'v061-passport', 'Identity', 'Entry stamps', 'Work visas', 'Academic endorsements'],
  [62, 'v062-menu', 'Tasting notes', 'Tech stack', 'House classics', 'The pantry'],
  [63, 'v063-cafe', 'Standing tech menu', 'Today’s specials', 'Regulars Club'],
  [64, 'v064-receipt', 'FULL HISTORY', 'Lifetime totals', 'Countries traveled', 'MIT degrees'],
  [65, 'v065-vinyl', 'Work &amp; study', 'Side B', 'Liner credits'],
  [66, 'v066-report', 'Experiment Log #066', 'Reported engineering outcomes', 'Travel sample', 'Conclusions'],
  [67, 'v067-library', 'QA76.76.A84', 'Date-due stamp register', '0 checked out', 'Earlier titles'],
  [68, 'v068-tour', 'All Stops', 'Headliners', 'Tour Dates', 'Opening Acts', 'Merch · VIP passes'],
  [70, 'v070-blueprint', 'All Layers', 'Foundation', 'Structural', 'Delivered Works', 'Sheet 070 · Scale 1:1 · Rev 2026'],
];

test('real-world artifact routes load and render with direct portfolio links', async (t) => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null } });
  t.after(() => server.close());

  const { IMPLEMENTED_IDS, getVariantLoader } = await server.ssrLoadModule('/src/variants/registry.ts');
  const { profile, projectById } = await server.ssrLoadModule('/src/data/profile.ts');

  for (const [id, rootClass, ...labels] of artifacts) {
    await t.test(`variant ${id}: ${rootClass}`, async () => {
      assert.ok(IMPLEMENTED_IDS.has(id));
      const { default: Variant } = await getVariantLoader(id)();
      const html = renderToStaticMarkup(createElement(Variant));
      assert.ok(html.includes(`<main class="${rootClass}">`));
      for (const label of labels) assert.ok(html.includes(label), `Missing ${label}`);

      const available = html.replace(/<section\b[^>]*\bhidden=""[^>]*>[\s\S]*?<\/section>/g, '');
      for (const href of [projectById('lirr-live').href, profile.resumeUrl, profile.contactLinks[0].href]) {
        assert.ok(available.includes(`href="${href}"`), `Missing direct link to ${href}`);
      }
    });
  }
});
