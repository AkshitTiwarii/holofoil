import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { buildCss, defineFinish, families, foil, getFinish, listFinishes, searchFinishes, areaNames, DEFAULTS } from '../src/index.js';
import { textureNames, layer, bars, tx } from '../src/kit.js';
import { textureSvg } from '../src/textures.js';
import { readOptions } from '../src/options.js';

// fileURLToPath gives a real folder path on every system. A URL's pathname does not on Windows.
const root = fileURLToPath(new URL('..', import.meta.url));
const all = listFinishes();

test('the catalogue holds between 200 and 300 finishes with unique ids', () => {
  assert.ok(all.length >= 200 && all.length <= 300, `found ${all.length}`);
  assert.equal(new Set(all.map((f) => f.id)).size, all.length);
  assert.equal(new Set(all.map((f) => f.name)).size, all.length);
});

test('every finish belongs to a listed family and every family has finishes', () => {
  const ids = families.map((f) => f.id);
  for (const f of all) assert.ok(ids.includes(f.family), `${f.id} has family ${f.family}`);
  for (const fam of families) assert.ok(all.some((f) => f.family === fam.id), fam.id);
});

test('every finish has one to four layers, tags and a name', () => {
  for (const f of all) {
    assert.ok(f.layers.length >= 1 && f.layers.length <= 4, f.id);
    assert.ok(f.tags.length >= 1, f.id);
    assert.ok(f.name && f.name[0] === f.name[0].toUpperCase(), f.id);
    for (const l of f.layers) assert.ok(l.images.length >= 1 && l.blend, f.id);
  }
});

test('every texture a finish asks for exists and is valid SVG', () => {
  const css = buildCss();
  const used = new Set([...css.matchAll(/var\(--hf-t-([a-z0-9-]+)\)/g)].map((m) => m[1]));
  for (const name of used) assert.ok(textureNames.includes(name), `missing texture ${name}`);
  for (const name of textureNames) {
    const svg = textureSvg(name);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'), name);
  }
});

test('the CSS has no undefined values', () => {
  const css = buildCss();
  assert.ok(!css.includes('undefined'));
  assert.ok(!css.includes('NaN'));
  assert.ok(!css.includes('[object'));
});

test('buildCss accepts names and rejects unknown ones', () => {
  const css = buildCss(['holo', 'galaxy']);
  assert.ok(css.includes('.hf-holo>i:nth-child(1)'));
  assert.ok(css.includes('.hf-galaxy>i'));
  assert.ok(!css.includes('.hf-gold-leaf>i'));
  assert.throws(() => buildCss(['no-such-finish']), /no finish named/);
});

test('search finds finishes by word', () => {
  assert.ok(searchFinishes('gold').some((f) => f.id === 'gold-leaf'));
  assert.ok(searchFinishes('trading card').some((f) => f.id === 'holo'));
  assert.equal(searchFinishes('zzzz').length, 0);
});

test('a custom finish can be defined', () => {
  const f = defineFinish({ id: 'my-test-finish', layers: [layer([[tx('glitter'), '200px', null, 'multiply'], [bars(120, 'gold')]])] });
  assert.equal(getFinish('my-test-finish'), f);
  assert.equal(f.family, 'custom');
  assert.throws(() => defineFinish({ id: 'Bad Name', layers: [] }));
  assert.throws(() => defineFinish({ id: 'too-many', layers: Array.from({ length: 5 }, () => layer([[bars(0, 'gold')]])) }));
});

test('foil() does nothing on a server and the defaults are sane', () => {
  assert.equal(foil('anything'), null);
  assert.equal(DEFAULTS.finish, 'holo');
  assert.ok(getFinish(DEFAULTS.finish));
  assert.ok(areaNames.includes('frame'));
});

test('options are read from attributes', () => {
  const attrs = { finish: 'galaxy', tilt: '8', solid: '', gyro: 'false', light: '0.2, -0.4', hue: 'x' };
  const el = { getAttribute: (k) => (k in attrs ? attrs[k] : null) };
  assert.deepEqual(readOptions(el), { finish: 'galaxy', tilt: 8, solid: true, gyro: false, light: [0.2, -0.4] });
});

test('the command line lists and prints CSS', () => {
  const run = (...a) => execFileSync(process.execPath, [root + 'bin/holofoil.js', ...a], { encoding: 'utf8' });
  assert.ok(run('list', 'gold').includes('gold-leaf'));
  assert.ok(run('css', 'holo').includes('.hf-holo'));
  assert.equal(JSON.parse(run('list', '--json')).length, all.length);
});

test('nothing that ships contains an em dash', () => {
  const files = ['README.md', 'CHANGELOG.md', 'package.json', ...readdirSync(root + 'src').filter((f) => f.endsWith('.js')).map((f) => 'src/' + f), ...readdirSync(root + 'src/finishes').map((f) => 'src/finishes/' + f)];
  for (const f of files) assert.ok(!readFileSync(root + f, 'utf8').includes('—'), f);
});
