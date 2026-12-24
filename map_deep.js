/* 3MC - the World Master's table: a deep place of the land, laid out in squares.
   The seed gives the land (world.js) and what lies under it (delve.js); this file only turns the plan of a deep place into floor, corridors, doors and stairs
   that stones can stand on, and says what the World Master may read about each room. The rooms, the ways and all that is in them are the same that a lone player finds.
   Nothing is kept here and nothing is drawn by chance: the same seed gives the same map, always.
   MAPDEEP3MC.layOut(delve) -> the plan in squares.   MAPDEEP3MC.make({seed, names, campaign, data, world, delve, tenants}) -> { places, first, open }. */
(function (root) {
'use strict';
const SLOT_W = 13, SLOT_H = 10, ROCK = 2, BETWEEN = 4;            // a room and the rock around it; the rock around the whole; between two floors
const LEAF = { stuck: 1, locked: 1, barred: 1, trapped: 1 };       // the ways that have a door in them; an open way has none
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
// small numbers that always fall the same way
function dice(text) { let h = 2166136261; for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); } h = h || 1; return n => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) % n; }; }

/* the plan: { cols, rows, floors: [{ y, n }], rooms: [{ x, y, w, h, name, light, floor }],
     ways: [{ a, b, kind, cells: [[x, y]...], leaf: [x, y, side] | null, stair: 0 | number, at: [[x, y], [x, y]] | null, down }], b = -1: out of the place } */
function layOut(dv) {
  const D = dice(dv.name.full + dv.rooms.length), idx = {}; dv.rooms.forEach((r, i) => { idx[r.id] = i; });
  // where each room stands in the maker's own plan: three columns, rows of 72, floor under floor
  const spot = [], per = []; let top = 0;
  for (let f = 0; f < dv.floors; f++) {
    let last = 0; dv.rooms.forEach((r, i) => { if (r.floor !== f) return; const row = Math.max(0, Math.floor((r.y - top - 26) / 72)); spot[i] = { col: clamp(Math.floor((r.x - 6) / 112), 0, 2), row, jx: (r.x - 6) % 112, jy: r.y - top - 26 - row * 72 }; last = Math.max(last, row); });
    per[f] = last + 1; top += (last + 1) * 72 + 34;
  }
  const c0 = Math.min(...spot.map(s => s.col)), c1 = Math.max(...spot.map(s => s.col)), floors = []; let y0 = ROCK + 1;
  for (let f = 0; f < dv.floors; f++) { floors.push({ y: y0, n: f }); y0 += per[f] * SLOT_H - 2 + BETWEEN; }
  const rooms = dv.rooms.map((r, i) => {
    const w = clamp(7 + Math.round((r.w - 92) / 3), 7, 11), h = clamp(5 + Math.round((r.h - 40) / 4), 5, 8), s = spot[i];
    return { x: ROCK + (s.col - c0) * SLOT_W + Math.round(clamp(s.jx / Math.max(1, 105 - r.w), 0, 1) * (11 - w)), y: floors[r.floor].y + s.row * SLOT_H + Math.round(clamp(s.jy / Math.max(1, 57 - r.h), 0, 1) * (8 - h)), w, h, name: r.name, light: r.light, floor: r.floor };
  });
  const cols = ROCK * 2 + (c1 - c0 + 1) * SLOT_W - 2, rows = y0 - BETWEEN + ROCK;
  // how deep each room lies: a door hangs at the far end of its corridor
  const deep = dv.rooms.map(() => -1), entry = idx[dv.entry], line = [entry]; deep[entry] = 0;
  while (line.length) { const u = line.shift(); for (const d of dv.doors) { const v = idx[d.a] === u ? idx[d.b] : idx[d.b] === u ? idx[d.a] : -1; if (v >= 0 && deep[v] < 0) { deep[v] = deep[u] + 1; line.push(v); } } }
  const taken = new Set(), key = (x, y) => x + ',' + y, front = rooms.map(() => new Set());
  const nearRoom = (x, y) => rooms.some(r => x >= r.x - 1 && x <= r.x + r.w && y >= r.y - 1 && y <= r.y + r.h);
  const ways = [], later = []; let stairNo = 0;
  dv.doors.forEach((d, n) => {
    const a = idx[d.a], b = idx[d.b], A = rooms[a], B = rooms[b];
    if (A.floor !== B.floor) { const w = { a, b, kind: d.kind, cells: [], leaf: null, stair: ++stairNo, at: null, down: B.floor > A.floor }; ways[n] = w; later.push(w); return; }
    const flat = d.dir === 'east' || d.dir === 'west', P = flat ? (A.x < B.x ? A : B) : (A.y < B.y ? A : B), Q = P === A ? B : A;
    const from = flat ? P.x + P.w : P.y + P.h, to = (flat ? Q.x : Q.y) - 1, pick = (lo, hi) => { const m = hi - lo > 2 ? 1 : 0; return lo + m + D(hi - lo + 1 - 2 * m); };
    const lo = flat ? Math.max(P.y, Q.y) : Math.max(P.x, Q.x), hi = (flat ? Math.min(P.y + P.h, Q.y + Q.h) : Math.min(P.x + P.w, Q.x + Q.w)) - 1;
    let p1 = pick(lo, hi), p2 = p1, cells = null;
    const cell = (along, across) => (flat ? [along, across] : [across, along]);
    if (to - from >= 2 && D(5) < 3) {                               // a corridor that turns, where there is rock enough
      const q1 = flat ? pick(P.y, P.y + P.h - 1) : pick(P.x, P.x + P.w - 1), q2 = flat ? pick(Q.y, Q.y + Q.h - 1) : pick(Q.x, Q.x + Q.w - 1), mid = from + 1 + D(to - from - 1);
      if (q1 !== q2) { const c = []; for (let i = from; i <= mid; i++) c.push(cell(i, q1)); for (let j = q1; j !== q2;) { j += q2 > q1 ? 1 : -1; c.push(cell(mid, j)); } for (let i = mid + 1; i <= to; i++) c.push(cell(i, q2));
        const inner = c.slice(1, -1); if (inner.every(z => !nearRoom(z[0], z[1])) && c.every(z => !taken.has(key(z[0], z[1])))) { cells = c; p1 = q1; p2 = q2; } } }
    if (!cells) { cells = []; for (let i = from; i <= to; i++) cells.push(cell(i, p1)); p2 = p1; }
    cells.forEach(z => { for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) taken.add(key(z[0] + x, z[1] + y)); });
    const pa = flat ? [P.x + P.w - 1, p1] : [p1, P.y + P.h - 1], qa = flat ? [Q.x, p2] : [p2, Q.y]; front[rooms.indexOf(P)].add(key(pa[0], pa[1])); front[rooms.indexOf(Q)].add(key(qa[0], qa[1]));
    const far = deep[a] > deep[b] ? a : b, atQ = rooms[far] === Q, side = flat ? (atQ ? 'w' : 'e') : (atQ ? 'n' : 's'), end = atQ ? qa : pa;
    if (deep[a] > deep[b]) { ways[n] = { a: b, b: a, kind: d.kind, cells: rooms[b] === P ? cells : cells.slice().reverse(), leaf: null, stair: 0, at: null, down: false }; } else ways[n] = { a, b, kind: d.kind, cells: A === P ? cells : cells.slice().reverse(), leaf: null, stair: 0, at: null, down: false };
    if (LEAF[d.kind] || d.kind === 'hidden') ways[n].leaf = [end[0], end[1], side];
  });
  // the ways out of the place: the main one stands open in the north wall of the first room, the others are for the World Master to give away
  const wall = (i, main) => { const r = rooms[i], tries = [], add = (x, y, s) => { const o = s === 'n' ? [x, y - 1] : s === 's' ? [x, y + 1] : s === 'w' ? [x - 1, y] : [x + 1, y]; if (!front[i].has(key(x, y)) && !taken.has(key(o[0], o[1])) && !rooms.some((z, j) => j !== i && o[0] >= z.x - 1 && o[0] <= z.x + z.w && o[1] >= z.y - 1 && o[1] <= z.y + z.h)) tries.push([x, y, s]); };
    for (let x = r.x + 1; x < r.x + r.w - 1; x++) add(x, r.y, 'n'); if (main && tries.length) { const m = r.x + r.w / 2; return tries.sort((p, q) => Math.abs(p[0] - m) - Math.abs(q[0] - m))[0]; }
    for (let y = r.y + 1; y < r.y + r.h - 1; y++) { add(r.x, y, 'w'); add(r.x + r.w - 1, y, 'e'); } for (let x = r.x + 1; x < r.x + r.w - 1; x++) add(x, r.y + r.h - 1, 's'); return tries.length ? tries[D(tries.length)] : [r.x + 1, r.y, 'n']; };
  dv.entrances.forEach(e => { const i = idx[e.to], main = e.kind === 'main', s = wall(i, main); front[i].add(key(s[0], s[1])); ways.push({ a: i, b: -1, kind: main ? 'open' : 'hidden', cells: [], leaf: s, stair: 0, at: null, down: false }); });
  // stairs: two squares in a corner, never before a door
  const corner = i => { const r = rooms[i], L = [[r.x, r.y], [r.x + r.w - 2, r.y], [r.x, r.y + r.h - 1], [r.x + r.w - 2, r.y + r.h - 1], [r.x + 2, r.y], [r.x + 2, r.y + r.h - 1], [r.x + r.w - 4, r.y + r.h - 1], [r.x, r.y + 2], [r.x + r.w - 2, r.y + 2]], k = D(4), M = L.slice(0, 4).map((_, j) => L[(j + k) % 4]).concat(L.slice(4)); const c = M.find(z => !front[i].has(key(z[0], z[1])) && !front[i].has(key(z[0] + 1, z[1]))) || L[0]; front[i].add(key(c[0], c[1])); front[i].add(key(c[0] + 1, c[1])); return c; };
  later.forEach(w => { w.at = [corner(w.a), corner(w.b)]; });
  return { cols, rows, floors, rooms, ways };
}

const an = s => (/^[aeiou]/i.test(s) && !/^(one-|uni|use|eu)/i.test(s) ? 'an ' : 'a ') + s, cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function make(o) {
  const W = o.world, D = o.delve, C = o.campaign, DATA = o.data, sizes = DATA.tables.beasts.sizes, tricks = DATA.tables.beasts.tricks;
  const one = {}; String(o.tenants || '').trim().split('\n').forEach(l => { const p = l.split('~').map(z => z.trim()); if (p[6]) one[p[0]] = p[6]; });      // the word for one of a group
  const clean = seed => String(seed == null ? '' : seed).trim().slice(0, 60);
  const xy = id => { const m = /^p:(-?\d+),(-?\d+)$/.exec(String(id)); return m ? [Number(m[1]), Number(m[2])] : null; };
  const brief = (seed, x, y) => { const b = W.brief(seed, x, y); return b && b.dungeon ? { id: b.id, x, y, name: b.said, level: b.level, far: Math.abs(x) + Math.abs(y) } : null; };
  // the deep places round the start of the story, the nearest first
  function places(seed, n, reach) {
    const out = []; seed = clean(seed); for (let r = 0; r <= (reach || 9) && out.length < (n || 18); r++) for (let x = -r; x <= r; x++) for (const y of r === Math.abs(x) ? [0] : [Math.abs(x) - r, r - Math.abs(x)]) { const b = brief(seed, x, y); if (b) out.push(b); }
    const f = first(seed), i = out.findIndex(b => b.id === f); if (i > 0) out.unshift(out.splice(i, 1)[0]); return out.slice(0, n || 18);
  }
  // the one that a lone player meets first: under the feet, or the one that the opening of the story points at, or the nearest
  function first(seed) {
    seed = clean(seed); const go = W.header(seed).startScene.go, ok = id => { const p = xy(id); return p && brief(seed, p[0], p[1]) ? id : null; }; const f = ok('p:0,0') || ok(go.to) || ok(go.also); if (f) return f;
    for (let r = 1; r <= 12; r++) for (let x = -r; x <= r; x++) for (const y of r === Math.abs(x) ? [0] : [Math.abs(x) - r, r - Math.abs(x)]) if (brief(seed, x, y)) return 'p:' + x + ',' + y; return null;
  }
  // the numbers of a foe: the rulebook's beast of that kind, level and size
  function numbers(f) { const z = sizes.find(q => q.size === f.size) || sizes.find(q => q.size === 'Small'), b = C.sized(C.beast(f.kind, f.level, DATA), z, DATA); return { level: f.level, kind: f.kind, size: z.size, attack: b.Attack, damage: b.damage, absorb: b.Absorb, evade: b.Evade, stealth: b.Stealth, sense: b.Sense, nerve: b.Nerve, hp: Number(b.HP), move: b.move, wide: z.size === 'Large' ? 2 : z.size === 'Colossal' ? 3 : 1 }; }

  function open(seed, place) {
    seed = clean(seed); const id = place || first(seed), P = W.get(seed, id); if (!P || !P.dungeon) return null; const era = W.header(seed).era;
    const dv = D.delve(seed, id, { kind: P.kind, level: P.level, size: P.size, tenant: P.power || P.tenant, era, holds: P.holds }), plan = layOut(dv), at = {}; dv.rooms.forEach((r, i) => { at[r.id] = i; });
    const thing = t => { if (/^n:/.test(t)) { const p = W.get(seed, t); return p ? { name: p.short + ', ' + p.trade, does: p.look || '', look: '', person: true } : null; } if (/^i:r:/.test(t)) { const q = D.thing(seed, t, dv.level, era); return { name: q.article || q.name, does: q.does || '', look: q.look || '', words: q.word || '' }; } const q = W.thing(seed, t); return q ? { name: q.name, does: q.story || '', look: q.look || '', wanted: true } : null; };
    const groups = [...new Set(dv.rooms.flatMap(r => r.foes.map(f => f.group)))];
    const foe = f => { const s = f.leader ? f.name : f.n > 1 ? cap(one[f.group] || f.name) : cap(f.name.replace(/^(a|an|the) /, '')), t = tricks.find(q => q.trick === f.trick); return { id: f.id, name: f.leader ? (f.title || f.name) : f.n > 1 ? f.n + ' ' + f.name : an(f.name.replace(/^(a|an|the) /, '')), one: s, n: f.n, person: !!f.folk, leader: !!f.leader, friendly: !!f.friendly, group: Math.max(0, groups.indexOf(f.group)), doing: f.doing, heard: f.heard || [], trick: f.trick || '', trickText: t && t.trick === f.trick ? t.text : '', weakness: f.weakness || '', numbers: numbers(f) }; };
    const door = (d, i) => { const mine = d.a === dv.rooms[i].id, to = at[mine ? d.b : d.a]; return { way: dv.doors.indexOf(d), to, dir: mine ? d.dir : d.back, kind: d.kind, look: d.look, from: d.from ? at[d.from] : -1, beyond: d.beyond ? (mine ? d.beyond.a : d.beyond.b) : '', key: d.key ? { type: d.key.type, room: at[d.key.room], mark: d.key.mark || '', word: d.key.word || '', name: d.key.name || '' } : null, ways: d.ways.map(w => ({ how: w.how, score: w.score, difficulty: w.difficulty, text: w.text })), trap: d.trap }; };
    const rooms = dv.rooms.map((r, i) => ({
      name: r.name, light: r.light, look: r.look, foes: r.foes.map(foe), soul: r.soul ? { who: r.soul.who, look: r.soul.look, need: r.soul.need, tells: r.soul.tells, id: r.soul.id } : null, trap: r.trap,
      things: r.treasure.map(thing).filter(Boolean), kept: r.holds.map(thing).filter(Boolean), secret: r.secret ? Object.assign({ at: (r.features.find(f => f.id === r.secret.at) || { name: '' }).name, score: r.secret.score, difficulty: r.secret.difficulty, text: r.secret.text }, { thing: thing(r.secret.thing) }) : null,
      use: r.features.filter(f => !/:out\d+$/.test(f.id)).map(f => ({ name: f.name, look: f.look, use: f.use, roll: f.roll })), doors: dv.doors.filter(d => d.a === r.id || d.b === r.id).map(d => door(d, i)),
      out: dv.entrances.map((e, j) => ({ e, way: dv.doors.length + j })).filter(z => z.e.to === r.id).map(z => ({ way: z.way, main: z.e.kind === 'main', look: z.e.look, inside: z.e.inside || '', ask: z.e.ask || '', difficulty: z.e.difficulty || 0 })), entry: r.id === dv.entry, goal: r.id === dv.goal }));
    // what the World Master sees on the map at a glance: foes, a trap, something hidden, something worth having, somebody lost
    plan.rooms.forEach((r, i) => { const q = rooms[i]; r.marks = [q.foes.reduce((n, f) => n + f.n, 0), q.trap ? 1 : 0, q.secret ? 1 : 0, q.things.length + q.kept.length, q.soul ? 1 : 0]; });
    const s = dv.story, L = dv.leader, T = dv.twist;
    return { seed, place: id, era, plan, rooms, name: dv.name.full, meaning: dv.name.meaning, level: dv.level, entry: at[dv.entry], goal: at[dv.goal], check: () => D.check(dv), raw: dv,
      story: { made: s.made, wrong: s.wrong, now: s.now, second: s.second || '', food: s.food || '', quarrel: s.quarrel ? s.quarrel.text + ' ' + s.quarrel.use : '', after: s.after || '' },
      leader: { name: L.title || L.name, room: at[L.room], greet: L.greet, rude: L.rude, want: L.want.text, gives: L.want.gives, difficulty: L.talk.difficulty }, twist: T ? { truth: T.truth, use: T.use, more: T.more || '' } : null };
  }
  return { places, first, open, numbers };
}
const API = { layOut, make, LEAF };
root.MAPDEEP3MC = API;
if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
