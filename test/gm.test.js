const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), os = require('os'), path = require('path');
// work on a copy so the tests never write plans into sample/
const home = fs.mkdtempSync(path.join(os.tmpdir(), 'gm-'));
for (const f of ['config.json', 'state.json', 'news.json']) fs.copyFileSync(path.join(__dirname, '..', 'sample', f), path.join(home, f));
process.env.GM_HOME = home; process.argv.push('--json');
const gm = require('../engine/gm.js');
const state = () => JSON.parse(fs.readFileSync(path.join(home, 'state.json'), 'utf8'));
const quiet = fn => { const l = console.log; console.log = () => {}; try { return fn(); } finally { console.log = l; } };

test('the greedy lineup matches brute force', () => {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const best = ps => { // try every legal assignment
    const slots = gm.STARTERS.flatMap(([s, n]) => Array(n).fill(s)); let top = 0;
    const go = (i, used, sum) => {
      if (i === slots.length) { top = Math.max(top, sum); return; }
      for (const p of ps) if (!used.has(p.id) && (p.pos === slots[i] || (slots[i] === 'FLEX' && gm.FLEX_ELIG.has(p.pos)))) { used.add(p.id); go(i + 1, used, sum + p.wk); used.delete(p.id); }
    };
    go(0, new Set(), 0); return top;
  };
  for (let k = 0; k < 40; k++) {
    let id = 0; const ps = ['QB', 'QB', 'RB', 'RB', 'RB', 'WR', 'WR', 'WR', 'TE', 'TE', 'DST', 'K'].map(pos => ({ id: ++id, pos, slot: 'BE', inj: 'ACTIVE', locked: false, wk: Math.round(rnd() * 3000) / 100 }));
    const a = gm.bestLineup(ps); const got = ps.filter(p => a.get(p.id) !== 'BE').reduce((s, p) => s + p.wk, 0);
    assert.ok(Math.abs(got - best(ps)) < 1e-6);
  }
});
test('news changes who starts', () => {
  const plan = quiet(() => gm.lineup(state()));
  assert.ok(plan.bench.some(p => p.name === 'Sample WR Two'));
});
test('a vetoed player is never claimed and a protected player is never dropped', () => {
  const plan = quiet(() => gm.waivers(state()));
  assert.ok(!plan.claims.some(c => c.add === 'Sample FA RB One'));
  assert.ok(!plan.claims.some(c => c.drop === 'Sample RB One'));
});
test('every skill claim clears the margin', () => {
  const plan = quiet(() => gm.waivers(state()));
  assert.ok(plan.claims.length > 0);
  for (const c of plan.claims.filter(c => c.kind === 'CLAIM')) assert.ok(c.score >= 12);
});
