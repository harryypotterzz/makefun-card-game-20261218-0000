// Headless checks: the game file carries every screen and rule the brief asks
// for, and its card data is internally consistent.
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('./game/index.html', import.meta.url), 'utf8');
let checks = 0;
function ok(cond, label) {
  checks += 1;
  if (!cond) { console.error('FAIL', label); process.exitCode = 1; }
  else console.log('ok', label);
}

for (const id of ['titleScreen', 'endScreen', 'foeHand', 'myHand', 'foeHpText', 'youHpText', 'endTurn'])
  ok(html.includes('id="' + id + '"'), 'has #' + id);
for (const suit of ['ember', 'tide', 'leaf', 'star'])
  ok(html.includes(suit + ':'), 'suit ' + suit + ' defined');
for (const shot of ['table', 'win', 'loss'])
  ok(html.includes("'" + shot + "'"), 'screenshot state ' + shot);
ok(!/https?:\/\//.test(html), 'no network references');
ok(html.includes('comboCount'), 'combo rule present');
ok(html.includes('MAX_ROUND = 12'), 'round cap present');
const names = [...html.matchAll(/names: \[([^\]]+)\]/g)]
  .flatMap(m => m[1].split(',').map(s => s.trim()));
ok(names.length === 28, '28 named cards (got ' + names.length + ')');
ok(new Set(names).size === 28, 'card names unique');
console.log(checks + ' checks, ' + (process.exitCode ? 'FAILURES' : 'all passed'));
