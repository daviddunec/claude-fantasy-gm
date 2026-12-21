#!/usr/bin/env node
// Fantasy GM engine: lineup and waiver decisions. No dependencies, Node 18+.
// This is the decision core as it stood at the end of the season, after four mid-season fixes. The platform connector is not included:
// the engine reads a local state.json and writes plans. It never contacts a fantasy platform.
//   node engine/gm.js lineup [--json]    best lineup for the week
//   node engine/gm.js waivers [--json]   ranked claims, plus DST/K streams
//   GM_HOME=<dir>   folder holding config.json, state.json and news.json (default: sample/)
// Model: platform projections x injury factor x Claude's news overlay (news.json).
const fs = require('fs'), path = require('path');
const F = process.env.GM_HOME || path.join(__dirname, '..', 'sample');
const CFG = JSON.parse(fs.readFileSync(path.join(F, 'config.json'), 'utf8'));
const argv = process.argv.slice(2);
const cmd = argv[0];
const has = k => argv.includes('--' + k);
const JSON_ONLY = has('json');
const say = (...a) => { if (!JSON_ONLY) console.log(...a); };

const STARTERS = [['QB', 1], ['RB', 2], ['WR', 2], ['TE', 1], ['FLEX', 1], ['DST', 1], ['K', 1]];
const FLEX_ELIG = new Set(['RB', 'WR', 'TE']);
// ---------- state ----------
const STATE = path.join(F, 'state.json');
const load = () => { if (!fs.existsSync(STATE)) throw new Error('no state.json in GM_HOME'); return JSON.parse(fs.readFileSync(STATE, 'utf8')); };
const save = (name, obj) => { const p = path.join(F, name); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(obj, null, 1)); return p; };
const norm = s => (s || '').toLowerCase().replace(/[.'`’]/g, '').replace(/\s+(jr|sr|ii|iii|iv|v)$/, '').replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();

// ---------- news overlay ----------
function overlay() {
  const n = JSON.parse(fs.readFileSync(path.join(F, 'news.json'), 'utf8'));
  const byId = new Map(), byName = new Map();
  for (const it of n.items || []) { if (it.id != null) byId.set(it.id, it); if (it.name) byName.set(norm(it.name), it); }
  return p => byId.get(p.id) || byName.get(norm(p.name)) || null;
}
function valued(S) {
  const nw = overlay();
  const all = [...S.roster, ...S.fa];
  for (const p of all) {
    const n = nw(p); p.news = n ? (n.note || '').slice(0, 80) : '';
    p.wk = p.proj * (CFG.injury_week_factor[p.inj] != null ? CFG.injury_week_factor[p.inj] : 1) * (n && n.week_factor != null ? n.week_factor : 1);
    p.rosAdj = p.ros * (CFG.injury_ros_factor[p.inj] != null ? CFG.injury_ros_factor[p.inj] : 1) * (n && n.ros_factor != null ? n.ros_factor : 1);
    p.avoid = !!(n && n.avoid);
    const cuffOf = CFG.handcuffs && CFG.handcuffs[String(p.id)];
    if (cuffOf && S.roster.some(r => r.id === cuffOf)) p.rosAdj += CFG.handcuff_value || 0;
    p.wk = Math.round(p.wk * 100) / 100; p.rosAdj = Math.round(p.rosAdj * 10) / 10;
  }
  return S;
}

// ---------- lineup: greedy is exact for this slot structure (FLEX is a superset of RB/WR/TE) ----------
function bestLineup(roster) {
  const fixed = roster.filter(p => p.locked);                       // locked players stay where they are
  const free = roster.filter(p => !p.locked && p.slot !== 'IR');
  const assign = new Map(fixed.map(p => [p.id, p.slot]));
  for (const p of roster) if (p.slot === 'IR') assign.set(p.id, 'IR'); // IR players stay on IR — never a spurious move to an undefined slot
  const open = {}; for (const [s, n] of STARTERS) open[s] = n - fixed.filter(p => p.slot === s).length;
  const pool = free.slice().sort((a, b) => b.wk - a.wk);
  const used = new Set();
  for (const [s] of STARTERS) if (s !== 'FLEX') for (const p of pool) { if (open[s] <= 0) break; if (used.has(p.id) || p.pos !== s) continue; assign.set(p.id, s); used.add(p.id); open[s]--; }
  for (const p of pool) { if (open.FLEX <= 0) break; if (used.has(p.id) || !FLEX_ELIG.has(p.pos)) continue; assign.set(p.id, 'FLEX'); used.add(p.id); open.FLEX--; }
  const irOpen = !roster.some(p => p.slot === 'IR');
  for (const p of free) if (!assign.has(p.id)) assign.set(p.id, (irOpen && p.inj === 'INJURY_RESERVE' && !used.has('IR')) ? (used.add('IR'), 'IR') : 'BE');
  return assign;
}
function lineup(S) {
  valued(S);
  const target = bestLineup(S.roster);
  const moves = S.roster.filter(p => target.get(p.id) !== p.slot).map(p => ({ id: p.id, name: p.name, pos: p.pos, from: p.slot, to: target.get(p.id), wk: p.wk }));
  const starters = S.roster.filter(p => !['BE', 'IR'].includes(target.get(p.id))).sort((a, b) => STARTERS.findIndex(x => x[0] === target.get(a.id)) - STARTERS.findIndex(x => x[0] === target.get(b.id)));
  const total = Math.round(starters.reduce((a, p) => a + p.wk, 0) * 10) / 10;
  const plan = { week: S.week, opponent: S.opponent, projected: total, moves, starters: starters.map(p => ({ slot: target.get(p.id), name: p.name, pos: p.pos, team: p.team, wk: p.wk, inj: p.inj, news: p.news })),
    bench: S.roster.filter(p => ['BE', 'IR'].includes(target.get(p.id))).map(p => ({ slot: target.get(p.id), name: p.name, pos: p.pos, wk: p.wk, inj: p.inj })) };
  save('lineup_plan.json', plan);
  say(`\n=== LINEUP week ${S.week} — projected ${total} ===`);
  for (const s of plan.starters) say(`  ${s.slot.padEnd(4)} ${s.name.padEnd(24)} ${s.pos.padEnd(3)} ${s.team.padEnd(4)} ${String(s.wk).padStart(6)}  ${s.inj !== 'ACTIVE' ? s.inj : ''} ${s.news}`);
  say(moves.length ? `  moves: ${moves.map(m => `${m.name} ${m.from}->${m.to}`).join('; ')}` : '  no moves needed');
  if (JSON_ONLY) console.log(JSON.stringify(plan));
  return plan;
}

// ---------- waivers: value over replacement, replacement = k-th best free agent at the position ----------
function waivers(S) {
  valued(S);
  const prot = new Set(CFG.protected.map(p => p.id));
  const target = bestLineup(S.roster);
  const healthy = S.fa.filter(p => p.inj !== 'INJURY_RESERVE' && p.inj !== 'SUSPENSION');
  const faPool = healthy.filter(p => !p.avoid);
  // replacement line comes from the whole healthy pool (avoided players count at their news-discounted ros),
  // so a veto never lowers the bar and inflates the next name down the list
  const repl = {}; for (const pos of Object.keys(CFG.replacement_rank)) { const r = healthy.filter(p => p.pos === pos).map(p => p.rosAdj).sort((a, b) => b - a); repl[pos] = r[CFG.replacement_rank[pos] - 1] || 0; }
  const vor = p => p.rosAdj - (repl[p.pos] || 0);
  // a drop also costs this week's points if he starts and nobody on the bench can cover (e.g. the only healthy RB2 on a bye week)
  const total = r => { const t = bestLineup(r); return r.reduce((a, p) => a + (['BE', 'IR'].includes(t.get(p.id)) ? 0 : p.wk), 0); };
  const base = total(S.roster);
  const cost = p => vor(p) + Math.max(0, base - total(S.roster.filter(r => r.id !== p.id))) * CFG.start_weight;
  const droppable = S.roster.filter(p => !prot.has(p.id) && !p.locked && p.slot !== 'IR' && !['DST', 'K'].includes(p.pos)).sort((a, b) => cost(a) - cost(b));
  // weekly need: would this FA start over the weakest starter at a slot he can fill?
  const weakest = pos => { const eligible = S.roster.filter(p => (target.get(p.id) === pos) || (FLEX_ELIG.has(pos) && target.get(p.id) === 'FLEX' && FLEX_ELIG.has(p.pos))); return eligible.length ? Math.min(...eligible.map(p => p.wk)) : 0; };
  const claims = [];
  const usedDrop = new Set();
  let open = S.slots ? Math.max(0, S.slots.active - S.roster.filter(p => p.slot !== 'IR').length) : 0; // empty active slots: claim without a drop
  for (const fa of faPool.filter(p => repl[p.pos] != null).sort((a, b) => vor(b) - vor(a))) {
    const drop = open > 0 ? null : droppable.find(d => !usedDrop.has(d.id));
    if (!open && !drop) break;
    const gain = vor(fa) - (drop ? cost(drop) : 0), need = Math.max(0, fa.wk - weakest(fa.pos)) * CFG.start_weight;
    const score = Math.round((gain + need) * 10) / 10;
    if (score < CFG.claim_margin) continue;
    if (drop) usedDrop.add(drop.id); else open--;
    claims.push({ kind: 'CLAIM', add: fa.name, addId: fa.id, pos: fa.pos, team: fa.team, status: fa.status, pct: fa.pct, wk: fa.wk, ros: fa.rosAdj, drop: drop ? drop.name : null, dropId: drop ? drop.id : null, dropRos: drop ? drop.rosAdj : null, gain: Math.round(gain * 10) / 10, need: Math.round(need * 10) / 10, score, news: fa.news });
    if (claims.length >= CFG.max_claims) break;
  }
  // DST / K streaming on this week's projection
  for (const pos of ['DST', 'K']) {
    if (!CFG.stream[pos]) continue;
    const mine = S.roster.find(p => p.pos === pos && !p.locked); if (!mine) continue;
    const best = faPool.filter(p => p.pos === pos).sort((a, b) => b.wk - a.wk)[0]; if (!best) continue;
    const edge = Math.round((best.wk - mine.wk) * 100) / 100;
    if (edge >= CFG.stream_margin && !prot.has(mine.id)) claims.push({ kind: 'STREAM', add: best.name, addId: best.id, pos, team: best.team, status: best.status, wk: best.wk, drop: mine.name, dropId: mine.id, dropWk: mine.wk, score: edge, news: best.news });
  }
  const plan = { week: S.week, waiverRank: S.waiverRank, openSlots: S.slots ? Math.max(0, S.slots.active - S.roster.filter(p => p.slot !== 'IR').length) : null, replacement: repl, claims, watch: faPool.slice().sort((a, b) => vor(b) - vor(a)).slice(0, 12).map(p => ({ name: p.name, pos: p.pos, team: p.team, status: p.status, pct: p.pct, wk: p.wk, ros: p.rosAdj, vor: Math.round(vor(p) * 10) / 10, inj: p.inj })),
    droppable: droppable.map(p => ({ name: p.name, pos: p.pos, ros: p.rosAdj, vor: Math.round(vor(p) * 10) / 10, cost: Math.round(cost(p) * 10) / 10 })) };
  save('waiver_plan.json', plan);
  say(`\n=== WAIVERS week ${S.week} (waiver rank ${S.waiverRank}; replacement ROS ${Object.entries(repl).map(([k, v]) => k + ' ' + v).join(', ')}) ===`);
  if (!claims.length) say('  no claim clears the margin (' + CFG.claim_margin + ')');
  for (const c of claims) say(`  ${c.kind.padEnd(6)} +${c.add} (${c.pos} ${c.team}, ${c.status}, wk ${c.wk}, ros ${c.ros || '-'})  ${c.drop ? '-' + c.drop : '(open slot, no drop)'}  score ${c.score}  ${c.news}`);
  say('  watch: ' + plan.watch.slice(0, 6).map(w => `${w.name} ${w.vor}`).join(' | '));
  if (JSON_ONLY) console.log(JSON.stringify(plan));
  return plan;
}
module.exports = { valued, bestLineup, lineup, waivers, STARTERS, FLEX_ELIG };
if (require.main === module) {
  if (cmd === 'lineup') lineup(load());
  else if (cmd === 'waivers') waivers(load());
  else { console.log('usage: node engine/gm.js lineup|waivers [--json]'); process.exitCode = cmd ? 2 : 0; }
}
