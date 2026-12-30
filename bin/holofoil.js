#!/usr/bin/env node
/*! holofoil v0.1.1 | MIT License | https://akshittiwari.cv */
// holofoil list [family or search words]   show the finishes
// holofoil families                        show the families
// holofoil css <name...> [--out file]      write plain CSS for some finishes, or for all of them with --all
import { writeFileSync } from 'node:fs';
import { buildCss, families, getFinish, listFinishes, searchFinishes } from '../src/index.js';

const [cmd, ...args] = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v ?? true; };
const has = (name) => { const i = args.indexOf(name); if (i < 0) return false; args.splice(i, 1); return true; };

const help = `Holofoil, ${listFinishes().length} finishes for cards, badges and anything else on a page.

  holofoil list                 every finish, grouped by family
  holofoil list gold            finishes that match the words you give
  holofoil families             the families and what each one is
  holofoil css holo galaxy      CSS for the finishes you name, printed to the terminal
  holofoil css --all --out holofoil.css
                                CSS for the whole catalogue, written to a file
`;

if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
  process.stdout.write(help);
} else if (cmd === 'families') {
  for (const f of families) console.log(`${f.id.padEnd(10)} ${String(listFinishes().filter((x) => x.family === f.id).length).padStart(3)}  ${f.about}`);
} else if (cmd === 'list') {
  const json = has('--json');
  const found = args.length ? searchFinishes(args.join(' ')) : listFinishes();
  if (json) console.log(JSON.stringify(found.map(({ id, name, family, tags }) => ({ id, name, family, tags })), null, 2));
  else if (!found.length) { console.error(`No finish matches "${args.join(' ')}".`); process.exitCode = 1; }
  else for (const fam of families) {
    const rows = found.filter((f) => f.family === fam.id);
    if (!rows.length) continue;
    console.log(`\n${fam.name}`);
    for (const f of rows) console.log(`  ${f.id.padEnd(22)} ${f.name}`);
  }
} else if (cmd === 'css') {
  const out = flag('--out');
  const all = has('--all');
  const names = all ? listFinishes().map((f) => f.id) : args;
  const missing = names.filter((n) => !getFinish(n));
  if (!names.length) { console.error('Name at least one finish, or pass --all.'); process.exitCode = 1; }
  else if (missing.length) { console.error(`There is no finish named ${missing.map((m) => `"${m}"`).join(', ')}. Run "holofoil list" to see the names.`); process.exitCode = 1; }
  else {
    const css = buildCss(names);
    if (typeof out === 'string') { writeFileSync(out, css); console.error(`Wrote ${names.length} finishes to ${out} (${(css.length / 1024).toFixed(1)} kB).`); }
    else process.stdout.write(css + '\n');
  }
} else {
  console.error(`Unknown command "${cmd}".\n`);
  process.stdout.write(help);
  process.exitCode = 1;
}
