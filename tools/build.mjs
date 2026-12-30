// Builds dist/: one CSS file for the whole catalogue, one per family, and two scripts for a <script> tag.
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { buildCss, families, listFinishes } from '../src/index.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

rmSync(root + 'dist', { recursive: true, force: true });
mkdirSync(root + 'dist/css', { recursive: true });
const all = buildCss();
writeFileSync(root + 'dist/holofoil.css', all);
for (const fam of families) writeFileSync(`${root}dist/css/${fam.id}.css`, buildCss(listFinishes().filter((f) => f.family === fam.id)));

const { name: packageName, version: packageVersion } = JSON.parse((await import('node:fs')).readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const banner = { js: `/*! ${packageName} v${packageVersion} | MIT License | https://akshittiwari.cv */` };
const common = { banner, bundle: true, minify: true, format: 'iife', target: 'es2019', legalComments: 'none' };
await esbuild.build({ ...common, entryPoints: [root + 'src/index.js'], globalName: 'Holofoil', outfile: root + 'dist/holofoil.min.js' });
await esbuild.build({ ...common, entryPoints: [root + 'tools/auto-entry.js'], globalName: 'Holofoil', outfile: root + 'dist/holofoil.auto.min.js' });
console.log(`dist/holofoil.css ${(all.length / 1024).toFixed(0)} kB, ${listFinishes().length} finishes in ${families.length} families.`);
