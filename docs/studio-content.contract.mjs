import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const catalog = readFileSync('src/data/catalog.ts', 'utf8');
const services = readFileSync('src/data/services.ts', 'utf8');
assert.ok(catalog.includes('uwais-telur-pos'), 'Show the real Uwais POS');
assert.ok(!/family|unpaid|keluarga|tidak dibayar/i.test(catalog), 'Keep public Uwais copy neutral');
const items = JSON.parse(catalog.split('export const CATALOG_ITEMS: CatalogItem[] = ')[1].trim().replace(/;$/, ''));
assert.equal(items.length, 4);
assert.ok(items.every(item => item.status !== 'Template'));
assert.equal(items.filter(item => item.id.startsWith('uwais-')).length, 3);
assert.ok(items.find(item => item.id === 'uwais-telur-pos').stack.includes('Rust'));
assert.ok(items.find(item => item.id === 'fyura-productivity').categoryLabel.includes('Personal'));
assert.ok(!services.includes('AI Agents Setup'), 'Offer proven web services');
for (const file of ['src/data/catalog.ts', 'src/data/services.ts', 'src/sections/HeroSection.tsx', 'index.html']) {
  assert.ok(!/family business|unpaid|keluarga|tidak dibayar/i.test(readFileSync(file, 'utf8')), file);
}
for (const item of items) {
  for (const image of item.images) {
    const bytes = readFileSync(`public/${image.src}`);
    assert.equal(bytes.subarray(1, 4).toString(), 'PNG', image.src);
  }
}

for (const item of items) {
  assert.ok(item.images?.length > 0, `${item.id} needs actual overview images`);
  for (const image of item.images) {
    assert.ok(image.alt && image.caption && image.src);
    assert.ok(readFileSync(`public/${image.src}`).length > 0);
  }
}
assert.ok(readFileSync('index.html', 'utf8').includes('Fyuraa Studio | Websites &amp; Business Tools'));
assert.ok(readFileSync('src/sections/ContractSection.tsx', 'utf8').includes('mailto:naufalarif09@gmail.com'));
console.log('Studio content contract PASS');
