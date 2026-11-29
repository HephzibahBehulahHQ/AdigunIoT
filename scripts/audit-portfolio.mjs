import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const preview = readFileSync(new URL('../docs/preview/AdigunIoT-portfolio-preview.html', import.meta.url), 'utf8');
const registry = preview.match(/^const groups=.*?(?=^const sampleLinks=)/ms)?.[0];
const positionId = preview.match(/^const id=.*$/m)?.[0];
assert.ok(registry && positionId, 'The preview must expose its portfolio registry and slot ID format.');

const { groups, categories, categorySites, id } = runInNewContext(
  registry + '\n' + positionId + '\n({ groups, categories, categorySites, id });',
);
assert.equal(groups.length, 10);
assert.equal(categories.length, 100);
assert.equal(new Set(categories.map(category => category.key)).size, 100);

const selected = process.argv[2] ?? 'systems-engineering';
assert.ok(groups.some(group => group.key === selected), 'Unknown portfolio collection: ' + selected);

const slotIds = new Set();
const siteSlugs = new Set();
const rows = [];

for (const category of categories) {
  const sites = categorySites(category.key);
  const positions = Object.keys(sites).map(Number);
  for (const position of positions) {
    assert.ok(Number.isInteger(position) && position >= 1 && position <= 100);
    const [, title, slug, standalone] = sites[position];
    assert.ok(title && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug));
    assert.ok(!siteSlugs.has(slug), 'Duplicate portfolio site slug: ' + slug);
    siteSlugs.add(slug);
    if (standalone) {
      assert.ok(existsSync(new URL('../sites/' + slug + '/index.html', import.meta.url)), slug);
    }
  }

  const ids = Array.from({ length: 100 }, (_, index) => id(category, index + 1));
  for (const slot of ids) {
    assert.ok(!slotIds.has(slot), 'Duplicate portfolio position: ' + slot);
    slotIds.add(slot);
  }

  if (category.group.key === selected) {
    rows.push({
      category: category.title,
      range: ids[0] + ' to ' + ids.at(-1),
      'linked sites': positions.length,
      'unfilled positions': 100 - positions.length,
    });
  }
}

assert.equal(slotIds.size, 10_000);
assert.equal(rows.length, 10);
console.table(rows);
console.log(rows.reduce((total, row) => total + row['unfilled positions'], 0) + ' of 1,000 positions await a site.');
