/* 3MC - the World Master's table: a map with stones for whoever leads a game among friends. No server, no account, nothing is sent anywhere.
   Part 1 is the logic, with no screen: the grid, the stones, the turns, undo, covers, and what the players may see. It runs without a browser.
   Part 2 is the screen (map.html). The ground is drawn by map_draw.js, a dungeon is laid out by map_deep.js, every word stands in map_text.js, the link is made by map_link.js.
   A table = a grid, a picture from the World Master's own files or a dungeon from a seed, stones, covers, a turn list. Undo keeps the last fifty steps.
   It is kept in this browser only ("3mc.table.v1"); "Save to a file" writes the same text, "Open a file" reads it back, field by field.
   map.html?players=1 is the window of the players: it reads only their copy ("3mc.table.v1.players"), and what they may not see is never written there. */
(function (root) {
'use strict';
const V = 1, KEY = '3mc.table.v1', UNDO_MAX = 50, NAME_MAX = 24, PIPS = 3, NOTE_MAX = 300, COND_MAX = 8, COND_LEN = 24, NUMS_MAX = 240, SEED_MAX = 60;
const COLOURS = ['#B3261E', '#1F5FAD', '#2E7D32', '#8A5A00', '#6A3D9A', '#00796B', '#C2185B', '#37474F'];
const KINDS = ['hero', 'beast', 'person', 'thing'], WAYS = ['open', 'stuck', 'locked', 'barred', 'trapped', 'hidden'], SIDES = ['n', 's', 'e', 'w'];
const FROM = /^r:-?\d{1,4},-?\d{1,4}:\d{1,3}:(b\d{1,2}|soul)$/, PLACE = /^p:-?\d{1,4},-?\d{1,4}$/, HEX = /^#[0-9a-fA-F]{6}$/, PICTURE = /^data:image\/(png|jpeg|webp|gif);base64,/;

function blank() { return { v: V, grid: { cols: 20, rows: 14, size: 48 }, picture: null, deep: null, tokens: [], covers: [], fight: false, turn: { order: [], at: 0, round: 1 }, nextId: 1 }; }
// a copy of a table; the picture is one long text that never changes, so all copies share it
const clone = s => { const c = JSON.parse(JSON.stringify(Object.assign({}, s, { picture: null }))); c.picture = s.picture; return c; };
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const int = (x, d) => { const n = parseInt(x, 10); return isNaN(n) ? d : n; };
const text = (x, n) => String(x === undefined || x === null ? '' : x).slice(0, n);
const inside = (r, x, y) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h;
const squares = t => { const n = t.wide || 1, out = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) out.push([t.x + i, t.y + j]); return out; };
const shutOver = (s, t) => s.covers.some(c => !c.open && squares(t).some(q => inside(c, q[0], q[1])));

function makeTable(start) {
  let s = start ? check(start) : blank();
  const past = [];
  const push = () => { past.push(clone(s)); if (past.length > UNDO_MAX) past.shift(); };
  const tok = id => s.tokens.find(t => t.id === id) || null;
  const api = {
    state: () => clone(s),
    setGrid(cols, rows, size) { push(); if (s.deep) { cols = s.grid.cols; rows = s.grid.rows; } s.grid = { cols: clamp(int(cols, 20), 1, 200), rows: clamp(int(rows, 14), 1, 200), size: clamp(int(size, 48), 12, 200) };
      s.tokens.forEach(t => { t.x = clamp(t.x, 0, Math.max(0, s.grid.cols - t.wide)); t.y = clamp(t.y, 0, Math.max(0, s.grid.rows - t.wide)); }); return true; },
    // a picture may bring its own grid, so that its squares are square
    setPicture(dataUrl, cols, rows) { if (dataUrl !== null && !PICTURE.test(String(dataUrl))) return false; push(); s.picture = dataUrl; if (dataUrl && s.deep) leaveDeep();
      if (dataUrl && cols) { s.grid = { cols: clamp(int(cols, 20), 1, 200), rows: clamp(int(rows, 14), 1, 200), size: s.grid.size }; s.tokens.forEach(t => { t.x = clamp(t.x, 0, Math.max(0, s.grid.cols - t.wide)); t.y = clamp(t.y, 0, Math.max(0, s.grid.rows - t.wide)); }); } return true; },
    // more: { kind, wide, x, y, hidden, note, nums, from }, all of it optional
    add(name, colour, hp, more) { push(); return put(name, colour, hp, more); },
    // several stones in one step, so that one undo takes them all away
    addAll(list) { if (!list.length) return []; push(); return list.map(o => put(o.name, o.colour, o.hp, o)); },
    rename(id, name) { const t = tok(id), n = String(name || '').trim().slice(0, NAME_MAX); if (!t || !n || n === t.name) return false; push(); t.name = n; return true; },
    paint(id, colour) { const t = tok(id); if (!t || !HEX.test(colour || '') || colour === t.colour) return false; push(); t.colour = colour; return true; },
    kind(id, k) { const t = tok(id); if (!t || !KINDS.includes(k) || k === t.kind) return false; push(); t.kind = k; return true; },
    // the World Master's bar
    hide(id, on) { const t = tok(id); if (!t || t.hidden === !!on) return false; push(); t.hidden = !!on; return true; },
    note(id, words) { const t = tok(id); if (!t) return false; const x = String(words || '').slice(0, NOTE_MAX); if (x === t.note) return false; push(); t.note = x; return true; },
    conds(id, list) { const t = tok(id); if (!t) return false; const c = cleanConds(list); if (c.join('|') === t.conds.join('|')) return false; push(); t.conds = c; return true; },
    setHp(id, now, max) { const t = tok(id); if (!t) return false; push(); t.hpMax = clamp(int(max, t.hpMax), 0, 9999); t.hp = clamp(int(now, t.hp), 0, 9999); return true; },
    cover(x, y, w, h) { push(); const g = s.grid, cx = clamp(int(x, 0), 0, g.cols - 1), cy = clamp(int(y, 0), 0, g.rows - 1);
      const k = { id: s.nextId++, x: cx, y: cy, w: clamp(int(w, 1), 1, g.cols - cx), h: clamp(int(h, 1), 1, g.rows - cy), open: false }; s.covers.push(k); return k.id; },
    lift(id, open) { const k = s.covers.find(c => c.id === id); if (!k || k.open === !!open) return false; push(); k.open = !!open; return true; },
    uncover(id) { if (!s.covers.some(c => c.id === id)) return false; push(); s.covers = s.covers.filter(c => c.id !== id); return true; },
    startFight() { if (s.fight) return false; push(); s.fight = true; s.turn.at = 0; s.turn.round = 1; s.tokens.forEach(t => { t.pips = PIPS; }); if (idle(tok(s.turn.order[0]))) { step(); s.turn.round = 1; } return true; },
    endFight() { if (!s.fight) return false; push(); s.fight = false; return true; },
    // what the players' window may show (hidden stones, notes, numbers and closed rooms never leave this function)
    players: () => playersView(s),
    remove(id) { if (!tok(id)) return false; push(); s.tokens = s.tokens.filter(t => t.id !== id); unturn(id); return true; },
    move(id, x, y) { const t = tok(id); if (!t) return false; x = clamp(int(x, t.x), 0, Math.max(0, s.grid.cols - t.wide)); y = clamp(int(y, t.y), 0, Math.max(0, s.grid.rows - t.wide));
      if (x === t.x && y === t.y) return false; push(); t.x = x; t.y = y; return true; },
    hp(id, delta) { const t = tok(id); if (!t) return false; push(); t.hp = clamp(t.hp + int(delta, 0), 0, 9999); return true; },
    usePip(id) { const t = tok(id); if (!t || t.pips <= 0) return false; push(); t.pips--; return true; },
    setPips(id, n) { const t = tok(id); n = clamp(int(n, PIPS), 0, PIPS); if (!t || t.pips === n) return false; push(); t.pips = n; return true; },
    resetPips(id) { const t = tok(id); if (!t) return false; push(); t.pips = PIPS; return true; },
    reorder(id, dir) { const o = s.turn.order, i = o.indexOf(id), j = i + (dir < 0 ? -1 : 1); if (i < 0 || j < 0 || j >= o.length) return false; push();
      const cur = o[s.turn.at]; [o[i], o[j]] = [o[j], o[i]]; s.turn.at = o.indexOf(cur); return true; },
    next() { if (!s.turn.order.length) return null; push(); return step(); },
    current: () => s.turn.order.length ? s.turn.order[s.turn.at] : null,
    idle: id => idle(tok(id)),
    undo() { if (!past.length) return false; s = past.pop(); return true; },
    canUndo: () => past.length > 0,
    clear() { push(); s = blank(); return true; },
    toText: () => JSON.stringify(s),
    load(words) { const t = fromText(words); if (!t) return false; push(); s = t; return true; },
    // the dungeon: d = { seed, place, name, level, age, entry, plan } from map_deep.js. Every room begins under a cover; the stones that were on the board wait inside the way in
    lay(d) {
      const p = d.plan, deep = cleanDeep(Object.assign({ seed: d.seed, place: d.place, name: d.name, level: d.level, age: d.age, entry: d.entry, found: [] }, p), { cols: p.cols, rows: p.rows }); if (!deep) return false;
      push(); s.grid = { cols: p.cols, rows: p.rows, size: s.grid.size }; s.picture = null; s.deep = null; s.fight = false; s.tokens.filter(t => t.from).forEach(t => { s.tokens = s.tokens.filter(z => z !== t); unturn(t.id); });
      s.deep = deep; s.covers = deep.rooms.map((r, i) => ({ id: s.nextId++, x: r.x, y: r.y, w: r.w, h: r.h, open: false, room: i })); const r = deep.rooms[deep.entry], stay = s.tokens; s.tokens = [];
      stay.forEach(t => { const q = spotNear(r.x + Math.floor((r.w - t.wide) / 2), r.y + Math.min(r.h - t.wide, 2), t.wide); t.x = q[0]; t.y = q[1]; s.tokens.push(t); }); return true; },
    found(n, on) { const w = s.deep && s.deep.ways[n]; if (!w || w.kind !== 'hidden' || s.deep.found.includes(n) === !!on) return false; push(); s.deep.found = on ? s.deep.found.concat(n) : s.deep.found.filter(k => k !== n); return true; },
    spotNear: (x, y, wide) => spotNear(x, y, wide || 1),
    // a place for each of a group inside a room: near the middle, none on another, with a step between them where there is room
    seats(r, wides) {
      const taken = new Set(), out = [], cx = r.x + r.w / 2, cy = r.y + r.h / 2; s.tokens.forEach(t => squares(t).forEach(q => taken.add(q.join())));
      for (const n of wides) { let best = null, low = 1e9; for (let y = r.y; y + n <= r.y + r.h; y++) for (let x = r.x; x + n <= r.x + r.w; x++) { if (squares({ x, y, wide: n }).some(q => taken.has(q.join()))) continue; let near = 0; for (let j = -1; j <= n; j++) for (let i = -1; i <= n; i++) if (taken.has((x + i) + ',' + (y + j))) near++; const d = Math.hypot(x + n / 2 - cx, y + n / 2 - cy) + near * 1.6; if (d < low) { low = d; best = [x, y]; } }
        if (!best) best = spotNear(Math.floor(cx), Math.floor(cy), n); squares({ x: best[0], y: best[1], wide: n }).forEach(q => taken.add(q.join())); out.push(best); } return out; },
    onFloor: (x, y) => onFloor(s, x, y)
  };
  function put(name, colour, hp, more) {
      const id = s.nextId++, o = more || {}, n = String(name || ('Token ' + id)).trim().slice(0, NAME_MAX) || ('Token ' + id), wide = clamp(int(o.wide, 1), 1, 4);
    const c = HEX.test(colour || '') ? colour : COLOURS[(id - 1) % COLOURS.length], h = clamp(int(hp, 10), 0, 9999);
    const spot = o.x === undefined ? freeSpot() : [clamp(int(o.x, 0), 0, Math.max(0, s.grid.cols - wide)), clamp(int(o.y, 0), 0, Math.max(0, s.grid.rows - wide))];
    s.tokens.push({ id, name: n, colour: c, hp: h, hpMax: h, pips: PIPS, x: spot[0], y: spot[1], hidden: !!o.hidden, note: text(o.note, NOTE_MAX), conds: [], kind: KINDS.includes(o.kind) ? o.kind : 'hero', wide, nums: text(o.nums, NUMS_MAX), from: FROM.test(o.from || '') ? o.from : '' }); s.turn.order.push(id); return id; }
  function unturn(id) { const i = s.turn.order.indexOf(id); if (i < 0) return; s.turn.order.splice(i, 1); if (i < s.turn.at) s.turn.at--; if (s.turn.at >= s.turn.order.length) s.turn.at = 0; }
  // whose turn is passed over: a thing never acts, a foe that is down does not, and one behind a closed door is not in the fight yet
  function idle(t) { return !!t && t.kind !== 'hero' && (t.kind === 'thing' || (t.hp <= 0 && t.hpMax > 0) || shutOver(s, t)); }
  function step() { let t = null; for (let i = 0; i < s.turn.order.length; i++) { s.turn.at++; if (s.turn.at >= s.turn.order.length) { s.turn.at = 0; s.turn.round++; } t = tok(s.turn.order[s.turn.at]); if (!idle(t)) break; } if (t) t.pips = PIPS; return t ? t.id : null; }
  function leaveDeep() { s.deep = null; s.covers = s.covers.filter(c => c.room === undefined); s.tokens.filter(t => t.from).forEach(t => { s.tokens = s.tokens.filter(z => z !== t); unturn(t.id); }); }
  function freeSpot() { for (let y = 0; y < s.grid.rows; y++) for (let x = 0; x < s.grid.cols; x++) if (!s.tokens.some(t => t.x === x && t.y === y)) return [x, y]; return [0, 0]; }
  // the nearest free square, on the floor when there is a dungeon
  function spotNear(x, y, wide) {
    const g = s.grid, taken = new Set(); s.tokens.forEach(t => squares(t).forEach(q => taken.add(q.join()))); x = clamp(int(x, 0), 0, g.cols - 1); y = clamp(int(y, 0), 0, g.rows - 1); let best = null, far = 1e9;
    const fits = (a, b, strict) => squares({ x: a, y: b, wide }).every(q => q[0] < g.cols && q[1] < g.rows && !taken.has(q.join()) && (!strict || onFloor(s, q[0], q[1])));
    for (const strict of [true, false]) { for (let r = 0; r <= Math.max(g.cols, g.rows) && r * r <= far; r++) for (let b = y - r; b <= y + r; b++) for (let a = x - r; a <= x + r; a++) { if (Math.max(Math.abs(a - x), Math.abs(b - y)) !== r || a < 0 || b < 0) continue; const d = (a - x) * (a - x) + (b - y) * (b - y); if (d < far && fits(a, b, strict)) { far = d; best = [a, b]; } } if (best) return best; }
    return [clamp(x, 0, Math.max(0, g.cols - wide)), clamp(y, 0, Math.max(0, g.rows - wide))];
  }
  return api;
}
// a table read from a file or the browser: every field checked, anything else refused (never trusted)
function check(o) {
  if (!o || o.v !== V || !o.grid || !Array.isArray(o.tokens) || !o.turn || !Array.isArray(o.turn.order)) return null;
  const b = blank(); b.grid = { cols: clamp(int(o.grid.cols, 20), 1, 200), rows: clamp(int(o.grid.rows, 14), 1, 200), size: clamp(int(o.grid.size, 48), 12, 200) };
  b.picture = typeof o.picture === 'string' && PICTURE.test(o.picture) ? o.picture : null; b.deep = b.picture ? null : cleanDeep(o.deep, b.grid);
  const seen = new Set();
  for (const t of o.tokens) { const id = int(t && t.id, 0); if (id <= 0 || seen.has(id)) return null; seen.add(id); const wide = clamp(int(t.wide, 1), 1, 4);
    b.tokens.push({ id, name: String(t.name || '').slice(0, NAME_MAX), colour: HEX.test(t.colour || '') ? t.colour : COLOURS[0],
      hp: clamp(int(t.hp, 0), 0, 9999), hpMax: clamp(int(t.hpMax, 0), 0, 9999), pips: clamp(int(t.pips, PIPS), 0, PIPS),
      x: clamp(int(t.x, 0), 0, Math.max(0, b.grid.cols - wide)), y: clamp(int(t.y, 0), 0, Math.max(0, b.grid.rows - wide)),
      hidden: !!t.hidden, note: String(t.note || '').slice(0, NOTE_MAX), conds: cleanConds(t.conds), kind: KINDS.includes(t.kind) ? t.kind : 'hero', wide, nums: text(t.nums, NUMS_MAX), from: typeof t.from === 'string' && FROM.test(t.from) ? t.from : '' }); }
  for (const k of (Array.isArray(o.covers) ? o.covers : [])) { const id = int(k && k.id, 0); if (id <= 0 || seen.has(id)) return null; seen.add(id);
    const x = clamp(int(k.x, 0), 0, b.grid.cols - 1), y = clamp(int(k.y, 0), 0, b.grid.rows - 1), room = k.room === undefined || k.room === null ? undefined : int(k.room, -1);
    if (room !== undefined) { const r = b.deep && b.deep.rooms[room]; if (r && !b.covers.some(c => c.room === room)) b.covers.push({ id, x: r.x, y: r.y, w: r.w, h: r.h, open: !!k.open, room }); continue; }       // the cover of a room is as large as its room
    b.covers.push({ id, x, y, w: clamp(int(k.w, 1), 1, b.grid.cols - x), h: clamp(int(k.h, 1), 1, b.grid.rows - y), open: !!k.open }); }
  b.fight = !!o.fight; const tokIds = new Set(b.tokens.map(t => t.id));
  b.turn.order = o.turn.order.map(x => int(x, 0)).filter((x, i, a) => tokIds.has(x) && a.indexOf(x) === i); tokIds.forEach(id => { if (!b.turn.order.includes(id)) b.turn.order.push(id); });
  b.turn.at = clamp(int(o.turn.at, 0), 0, Math.max(0, b.turn.order.length - 1)); b.turn.round = Math.max(1, int(o.turn.round, 1));
  b.nextId = Math.max(int(o.nextId, 1), ...b.tokens.map(t => t.id + 1), ...b.covers.map(c => c.id + 1), 1);
  if (b.deep) b.deep.rooms.forEach((r, i) => { if (!b.covers.some(c => c.room === i)) b.covers.push({ id: b.nextId++, x: r.x, y: r.y, w: r.w, h: r.h, open: false, room: i }); });      // a room without a cover stays shut
  return b;
}
function cleanConds(list) { return (Array.isArray(list) ? list : String(list || '').split(',')).map(x => String(x).trim().slice(0, COND_LEN)).filter(Boolean).slice(0, COND_MAX); }
// the plan of a dungeon, from map_deep.js or from a file: numbers inside the board, words cut to length, anything else gone; null when it is no plan
function cleanDeep(o, g) {
  if (!o || typeof o !== 'object' || !Array.isArray(o.rooms) || !o.rooms.length || !Array.isArray(o.ways) || !PLACE.test(o.place || '')) return null;
  const X = v => clamp(int(v, 0), 0, g.cols - 1), Y = v => clamp(int(v, 0), 0, g.rows - 1), pair = c => (Array.isArray(c) ? [X(c[0]), Y(c[1])] : [0, 0]), n = Math.min(40, o.rooms.length), room = v => { const i = int(v, -1); return i >= 0 && i < n ? i : -1; };
  const rooms = o.rooms.slice(0, n).map(r => { r = r || {}; const x = X(r.x), y = Y(r.y), m = Array.isArray(r.marks) ? r.marks : []; return { x, y, w: clamp(int(r.w, 1), 1, g.cols - x), h: clamp(int(r.h, 1), 1, g.rows - y), name: text(r.name, 40), light: clamp(int(r.light, 1), 0, 2), floor: clamp(int(r.floor, 0), 0, 9), marks: [0, 1, 2, 3, 4].map(i => clamp(int(m[i], 0), 0, 99)) }; });
  const ways = []; for (const w of o.ways.slice(0, 160)) { const a = room(w && w.a); if (a < 0) return null; const l = Array.isArray(w.leaf) ? w.leaf : null, at = Array.isArray(w.at) && w.at.length === 2 ? w.at : null;
    ways.push({ a, b: room(w.b), kind: WAYS.includes(w.kind) ? w.kind : 'open', cells: (Array.isArray(w.cells) ? w.cells : []).slice(0, 80).map(pair), leaf: l ? [X(l[0]), Y(l[1]), SIDES.includes(l[2]) ? l[2] : 'n'] : null, stair: at ? clamp(int(w.stair, 1), 1, 99) : 0, at: at ? at.map(pair) : null, down: !!w.down }); }
  return { seed: text(o.seed, SEED_MAX), place: o.place, name: text(o.name, 80), level: clamp(int(o.level, 1), 1, 30), age: ['F', 'A', 'C'].includes(o.age) ? o.age : 'A', entry: Math.max(0, room(o.entry)), floors: (Array.isArray(o.floors) ? o.floors : []).slice(0, 9).map((f, i) => ({ y: Y(f && f.y), n: i })), rooms, ways,
    found: (Array.isArray(o.found) ? o.found : []).map(k => int(k, -1)).filter((k, i, a) => ways[k] && ways[k].kind === 'hidden' && a.indexOf(k) === i) };
}
function onFloor(s, x, y) { return !s.deep || s.deep.rooms.some(r => inside(r, x, y)) || s.deep.ways.some(w => w.cells.some(c => c[0] === x && c[1] === y)); }
// the part of a dungeon that stands open: the rooms whose cover is lifted, and of the ways what can be seen from there. A hidden way is there only when the World Master has shown it
function openGround(s) {
  const d = s.deep; if (!d) return null; const open = new Set(s.covers.filter(c => c.room !== undefined && c.open).map(c => c.room)), found = new Set(d.found), g = { name: '', age: d.age, rooms: [], cells: [], ends: [], doors: [], stairs: [], gates: [] }; let mark = 0;
  d.rooms.forEach((r, i) => { if (open.has(i)) g.rooms.push({ x: r.x, y: r.y, w: r.w, h: r.h, name: r.name, light: r.light }); }); if (g.rooms.length) g.name = d.name;
  d.ways.forEach((w, n) => {
    const a = open.has(w.a), b = w.b >= 0 && open.has(w.b), secret = w.kind === 'hidden'; if ((!a && !b) || (secret && !found.has(n))) return;
    if (w.stair) { const m = a && b ? ++mark : 0; if (a) g.stairs.push({ x: w.at[0][0], y: w.at[0][1], down: w.down, mark: m }); if (b) g.stairs.push({ x: w.at[1][0], y: w.at[1][1], down: !w.down, mark: m }); return; }
    if (w.b < 0) { if (secret) g.doors.push({ x: w.leaf[0], y: w.leaf[1], side: w.leaf[2], kind: 'secret', open: false }); else if (w.leaf) g.gates.push({ x: w.leaf[0], y: w.leaf[1] }); return; }
    if (a || !w.leaf) { w.cells.forEach(c => g.cells.push([c[0], c[1]])); if (!a || !b) { const c = a ? w.cells[w.cells.length - 1] : w.cells[0], r = d.rooms[a ? w.b : w.a]; if (c && r) g.ends.push([clamp(c[0], r.x, r.x + r.w - 1), clamp(c[1], r.y, r.y + r.h - 1)]); } }
    else { const l = w.cells[w.cells.length - 1]; if (l) g.ends.push([l[0], l[1]]); }                                    // seen from behind its door: the door, and the dark after it
    if (w.leaf) g.doors.push({ x: w.leaf[0], y: w.leaf[1], side: w.leaf[2], kind: secret ? 'secret' : 'door', open: a && b });
  });
  return g;
}
// the players' copy = the table without hidden stones, without notes and numbers, with every closed cover still shut (its stones left out), and of a dungeon only what stands open
function playersView(s) {
  const ground = openGround(s), lit = ground ? new Set(ground.cells.map(c => c.join())) : null, shut = s.covers.filter(c => !c.open);
  const seen = t => !ground || t.kind === 'hero' || squares(t).every(q => lit.has(q.join()) || ground.rooms.some(r => inside(r, q[0], q[1])));      // in the dark rock a foe has no business to show
  const shown = s.tokens.filter(t => !t.hidden && !shutOver(s, t) && seen(t)), ids = new Set(shown.map(t => t.id)), grid = Object.assign({}, s.grid);
  if (ground) { const far = (k, m) => Math.max(1, ...ground.rooms.map(r => r[k] + r[m] + 2), ...ground.cells.map(c => c[k === 'x' ? 0 : 1] + 3), ...ground.ends.map(c => c[k === 'x' ? 0 : 1] + 1), ...shown.map(t => t[k] + t.wide)); grid.cols = Math.min(grid.cols, far('x', 'w')); grid.rows = Math.min(grid.rows, far('y', 'h')); }      // not even how far the dungeon goes
  const life = t => (t.kind === 'hero' || t.hpMax <= 0 ? { hp: t.hp, hpMax: t.hpMax } : { hp: Math.min(8, Math.ceil(8 * t.hp / t.hpMax)), hpMax: 8 });       // of a foe the players see how much is left of the ring, not the number
  return { v: V, players: true, grid, picture: s.picture, fight: s.fight, ground,
    tokens: shown.map(t => Object.assign({ id: t.id, name: t.name, colour: t.colour, pips: t.pips, x: t.x, y: t.y, conds: t.conds.slice(), kind: t.kind, wide: t.wide }, life(t))),
    covers: shut.filter(c => c.room === undefined).map(c => ({ x: c.x, y: c.y, w: c.w, h: c.h })),
    turn: { round: s.turn.round, now: ids.has(s.turn.order[s.turn.at]) ? s.turn.order[s.turn.at] : null, order: s.turn.order.filter(id => ids.has(id)) } };
}
function fromText(words) { try { return check(JSON.parse(String(words))); } catch (e) { return null; } }
// the square under a point of the board (pixels from its top-left corner)
const squareAt = (px, py, size) => [Math.floor(px / size), Math.floor(py / size)];
// a character of the creator: the file that it writes, or the text that this browser keeps. HP = (10 + Stamina) for each level; the colour is that of the main Aspect, as on the page of the classes
const ASPECT = { Body: '#D5462B', Mind: '#4E9E8C', Spirit: '#C9A227' };
function characterOf(words) {
  let d; try { d = typeof words === 'string' ? JSON.parse(words) : words; } catch (e) { return null; } const c = d && typeof d === 'object' && d.character && typeof d.character === 'object' ? d.character : d;
  if (!c || typeof c !== 'object' || Array.isArray(c) || !c.scores || typeof c.scores !== 'object') return null; const num = (x, a, b) => clamp(Math.round(Number(x)) || 0, a, b), level = num(c.level, 1, 30), name = typeof c.name === 'string' ? c.name.trim().slice(0, NAME_MAX) : '';
  if (!name && !c.people && !Object.keys(c.scores).some(k => Number(c.scores[k]))) return null;                               // a sheet that nobody has begun
  return { name, level, hp: Math.max(1, (10 + num(c.scores.Stamina, -2, 10) - (Number(c.curseId) === 32 ? 1 : 0)) * level), colour: ASPECT[c.main] || '' };
}

const API = { makeTable, check, fromText, squareAt, blank, playersView, openGround, cleanConds, characterOf, KEY, PKEY: KEY + '.players', PIPS, COLOURS, KINDS, V };
root.Table3MC = API;
if (typeof module !== 'undefined' && module.exports) module.exports = API;
if (typeof document === 'undefined') return;

// ================================================================ part 2: the screen
const T = root.MAPTEXT3MC, LINK = root.TableLink3MC, $ = id => document.getElementById(id), PLAYERS = /[?&]players=1\b/.test(root.location.search || ''), CALM = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
const fill = (words, o) => String(words === undefined ? '' : words).replace(/\{(\w+)\}/g, (_, k) => (o && o[k] !== undefined && o[k] !== null ? o[k] : '')), say = (k, o) => fill(T[k], o), cap = x => x.charAt(0).toUpperCase() + x.slice(1);
// a part of the page: h('button', { class, text, on: { click } }, ...children). Words go in as text, never as code
function h(tag, o, ...kids) {
  const e = document.createElement(tag); for (const k in o || {}) { const v = o[k]; if (v === undefined || v === null || v === false) continue; if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k === 'on') for (const q in v) e.addEventListener(q, v[q]); else if (k === 'css') for (const q in v) e.style.setProperty(q, v[q]); else e.setAttribute(k, v === true ? '' : v); }
  kids.flat(3).forEach(c => { if (c !== null && c !== undefined && c !== false && c !== '') e.append(c.nodeType ? c : String(c)); }); return e;
}
// the small drawn signs, on the page and on the board
const egg = (x, y, a, b) => 'M' + (x - a) + ' ' + y + 'a' + a + ' ' + b + ' 0 1 0 ' + 2 * a + ' 0a' + a + ' ' + b + ' 0 1 0 ' + -2 * a + ' 0z';
const FULL = {
  hero: 'M12 2.5C7.300 2.500 4.500 5.700 4.500 10v7.500L9 21.500v-7h6v7l4.500-4V10c0-4.300-2.800-7.500-7.500-7.500zM8 9.500h8v2.200H8z',
  beast: 'M12 12.200c3 0 5.600 2.700 5.600 5.200 0 2.100-1.700 3.100-3.300 2.700-1.500-.4-3.100-.4-4.600 0-1.600.4-3.300-.6-3.300-2.700 0-2.500 2.600-5.200 5.600-5.200z' + egg(4.9, 11.4, 1.8, 2.5) + egg(9.1, 6.7, 1.9, 2.8) + egg(14.9, 6.7, 1.9, 2.8) + egg(19.1, 11.4, 1.8, 2.5),
  person: 'M12 2.500c-3.300 0-5.500 2.700-5.500 6.400 0 2 .7 3.700 1.900 4.900C5.300 15 3.500 17.500 3.500 21.500h17c0-4-1.800-6.500-4.900-7.700 1.200-1.200 1.900-2.900 1.900-4.900 0-3.700-2.200-6.400-5.500-6.400zM12 5.800c1.800 0 2.900 1.300 2.900 3.200s-1.200 3.500-2.900 3.500-2.900-1.600-2.900-3.500 1.100-3.200 2.900-3.200z',
  thing: 'M3.500 11V9.200C3.500 6.300 5.600 4.500 8.200 4.500h7.600c2.600 0 4.700 1.800 4.700 4.700V11zM3.500 12.700h6.700v2.600h3.600v-2.600h6.700v7H3.500zM11.200 12.200h1.600v2h-1.600z',
  trap: 'M12 3.500l9.200 16.500H2.800zM11 9.500h2l-.3 5.200h-1.400zM11 16h2v2h-2z', secret: 'M10 3.500a6.500 6.500 0 1 0 3.900 11.700l5.200 5.200 1.800-1.800-5.200-5.200A6.500 6.500 0 0 0 10 3.500zM10 6a4 4 0 1 1-.01 0z' };
const RING = 'M12 3a9 9 0 1 0 .01 0z', LINE = {
  next: 'M7 3h10M7 21h10M8.200 3c0 5 7.600 5 7.600 9s-7.600 4-7.600 9M15.800 3c0 5-7.600 5-7.600 9s7.600 4 7.600 9', someone: RING + 'M12 8v8M8 12h8', undo: 'M9 6.500L4.500 11 9 15.500M5 11h9.500a5 5 0 0 1 0 10H11', eye: 'M2.500 12C5 7.600 8.300 5.500 12 5.500s7 2.100 9.500 6.500c-2.500 4.400-5.800 6.500-9.500 6.500S5 16.400 2.500 12zM12 9.200a2.800 2.800 0 1 0 .01 0z', shut: 'M3 9c2.500 3.600 5.500 5.300 9 5.300S18.500 12.600 21 9M6 12.500l-1.800 2.700M12 14.500v3.200M18 12.500l1.800 2.700',
  more: 'M4 7h16M4 12h16M4 17h16', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', whole: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', close: 'M6 6l12 12M18 6L6 18', look: 'M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 1 0 .01 0z', up: 'M6 14.500l6-6 6 6', down: 'M6 9.500l6 6 6-6',
  stuck: RING + 'M8 9.500h8l-4 7z', locked: RING + 'M12 7.700a2 2 0 1 0 .01 0zM12 11.700v4.300', barred: RING + 'M7.500 10h9M7.500 14h9', trapped: RING + 'M12 7.200l4.400 8H7.600z', hidden: 'M4 8h3M10.500 8h3M17 8h3M4 16h3M10.500 16h3M17 16h3M4 8v2.500M4 13.500V16M20 8v2.500M20 13.500V16', open: 'M6 21V4.500h12V21M4 21h16', stair: 'M4 19h4v-4h4v-4h4V7h4' };
function sign(name) { const b = document.createElement('b'); b.innerHTML = '<svg class="sg' + (FULL[name] ? ' full' : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (FULL[name] || LINE[name] || '') + '"/></svg>'; return b.firstChild; }
const button = (words, f, o, ...kids) => h('button', Object.assign({ type: 'button', on: { click: f } }, o || {}), ...kids, words), icon = (name, words, f, o) => h('button', Object.assign({ type: 'button', class: 'ghost icon', 'aria-label': words, title: words, on: { click: f } }, o || {}), sign(name));

// ---------------------------------------------------------------- the window on the board: where it looks, and how near
const view = $('view'), board = $('board'), cam = { z: 40, x: 10, y: 7 }; let W = 1, H = 1, goal = null, queued = false, model = null, over = null, touched = 0, drawn = 0;
const draw = root.MAPDRAW3MC.make($('ground'), { slab: 'img/slab.webp', again: soon, fade: PLAYERS, still: CALM });
const px = x => (x - cam.x) * cam.z + W / 2, py = y => (y - cam.y) * cam.z + H / 2, bx = x => (x - W / 2) / cam.z + cam.x, by = y => (y - H / 2) / cam.z + cam.y;
let extent = { x: 0, y: 0, w: 20, h: 14 }; const walls = r => ({ x: r.x - .4, y: r.y - .9, w: r.w + .8, h: r.h + 1.3 });      // the walls stand a little outside the squares
function soon() { if (!queued) { queued = true; root.requestAnimationFrame(paint); } }
function paint() {
  queued = false; if (W === 1) return; if (goal) { const p = clamp((root.performance.now() - goal.t) / goal.ms, 0, 1), k = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; cam.z = Math.exp(Math.log(goal.a.z) + (Math.log(goal.b.z) - Math.log(goal.a.z)) * k); cam.x = goal.a.x + (goal.b.x - goal.a.x) * k; cam.y = goal.a.y + (goal.b.y - goal.a.y) * k; if (p >= 1) goal = null; place(); queued = !!goal; if (goal) root.requestAnimationFrame(paint); }
  if (model) draw.ground(model); draw.paint(cam); if (over) { const g = draw.ctx; g.save(); over(g); g.restore(); } drawn++;
}
let sqWas = 0; function place() {
  const least = Math.min(fitZ(extent, 0) * .7, 16); cam.z = clamp(cam.z, least, 130); cam.x = clamp(cam.x, extent.x, extent.x + extent.w); cam.y = clamp(cam.y, extent.y, extent.y + extent.h);
  if (sqWas !== cam.z) { sqWas = cam.z; board.style.setProperty('--sq', cam.z + 'px'); board.classList.toggle('far', cam.z < 21); board.classList.toggle('mid', cam.z >= 21 && cam.z < 38); still(); } board.style.transform = 'translate(' + (W / 2 - cam.x * cam.z) + 'px,' + (H / 2 - cam.y * cam.z) + 'px)'; soon();
}
let stillT = 0; function still() { board.classList.add('still'); root.clearTimeout(stillT); stillT = root.setTimeout(() => board.classList.remove('still'), 120); }
const fitZ = (r, pad) => Math.min((W - 2 * pad) / Math.max(1, r.w), (H - 2 * pad) / Math.max(1, r.h));
function look(to, quick) { const b = Object.assign({ z: cam.z, x: cam.x, y: cam.y }, to); b.z = clamp(b.z, 4, 130); if (quick || CALM) { goal = null; Object.assign(cam, b); place(); return; } goal = { a: { z: cam.z, x: cam.x, y: cam.y }, b, t: root.performance.now(), ms: 420 }; soon(); }
function fit(r, quick, most, pad) { const p = pad || { l: 10, r: W > 640 ? 74 : 10, t: 12, b: 12 }, w = Math.max(40, W - p.l - p.r), t = Math.max(40, H - p.t - p.b), z = Math.min(w / r.w, t / r.h, most || 72); look({ z, x: r.x + r.w / 2 - ((p.l - p.r) / 2) / z, y: r.y + r.h / 2 - ((p.t - p.b) / 2) / z }, quick); }
function zoomAt(x, y, k) { goal = null; const a = bx(x), b = by(y), was = cam.z; cam.z = clamp(cam.z * k, 4, 130); const least = Math.min(fitZ(extent, 0) * .7, 16); cam.z = Math.max(cam.z, least); if (cam.z === was) return; cam.x = a - (x - W / 2) / cam.z; cam.y = b - (y - H / 2) / cam.z; place(); }
function measure() { const r = view.getBoundingClientRect(); if (!r.width || !r.height) return; const first = W === 1; W = r.width; H = r.height; draw.size(W, H, Math.min(root.devicePixelRatio || 1, 3)); place(); if (first && onFirst) onFirst(); paint(); }      // drawn at once: a canvas that changes its size is empty
let onFirst = null; if (root.ResizeObserver) new root.ResizeObserver(measure).observe(view); else root.addEventListener('resize', measure);
if (document.fonts && document.fonts.load) { document.fonts.load('600 14px Cinzel').then(soon, () => {}); document.fonts.load('16px "EB Garamond"').then(soon, () => {}); }

// ---------------------------------------------------------------- the stones: one element for each, dressed anew only when something about it has changed
const stones = new Map(), ROUND = 2 * Math.PI * 45.5, PIPAT = [[31.5, 80.5], [50, 85.5], [68.5, 80.5]];
function faceOf(t) {
  const m = /^(.*\S)\s+(\d{1,3})$/.exec(t.name), base = m ? m[1] : t.name, no = m ? m[2] : '', drawn2 = t.kind === 'beast' || t.kind === 'thing' || (t.kind === 'person' && !!no) || !base.trim(); if (drawn2) return { sign: t.kind, no };
  const w = base.replace(/^(the|a|an)\s+/i, '').split(/[\s\-]+/).filter(Boolean), one = x => Array.from(x)[0] || ''; return { letters: w.length > 1 ? one(w[0]).toUpperCase() + one(w[w.length > 2 && /^(of|the|von|de|van|la|le)$/i.test(w[1]) ? w.length - 1 : 1]).toUpperCase() : cap(Array.from(w[0] || '?').slice(0, 2).join('')), no };
}
function stoneShape() {
  const e = h('div', { class: 'stone' }, h('i', { class: 'body' })), ring = document.createElement('b'); ring.innerHTML = '<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="groove" cx="50" cy="50" r="45.5"/><circle class="life2" cx="50" cy="50" r="45.5"/><circle class="glow" cx="50" cy="50" r="47.3"/>' + PIPAT.map(p => '<circle class="pip" cx="' + p[0] + '" cy="' + p[1] + '" r="6.3"/>').join('') + '</svg>'; e.append(ring.firstChild, h('span', { class: 'face' }), h('span', { class: 'no' }), h('span', { class: 'tag' })); return e;
}
function dress(e, t, o) {
  o = o || {}; const mark = [t.name, t.colour, t.hp, t.hpMax, t.pips, t.kind, t.wide, t.hidden, (t.conds || []).join(), o.chosen, o.now, o.gone, o.small].join('|'); if (e.mark === mark) return e; e.mark = mark; const f = faceOf(t), q = c => e.querySelector(c), part = t.hpMax > 0 ? clamp(t.hp / t.hpMax, 0, 1) : 0, down = t.hpMax > 0 && t.hp <= 0;
  e.className = 'stone k-' + t.kind + (down ? ' down' : '') + (o.chosen ? ' chosen' : '') + (o.now ? ' turn2' : '') + (o.gone ? ' gone' : ''); e.style.setProperty('--c', t.colour); e.style.setProperty('--n', o.small ? 1 : t.wide || 1); e.style.setProperty('--g', ((t.id || 7) * 53) % 170 + 'px');
  const face = q('.face'); face.textContent = ''; if (f.sign) face.append(sign(f.sign)); else face.textContent = f.letters; const no = q('.no'); no.textContent = f.no; no.hidden = !f.no; const life = q('.life2'), glow = q('.glow'); life.style.strokeDasharray = ROUND; life.style.strokeDashoffset = ROUND * (1 - part); glow.style.strokeDasharray = 2 * Math.PI * 47.3; glow.style.strokeDashoffset = 2 * Math.PI * 47.3 * (1 - part); life.style.stroke = part > .5 ? '#7fb55c' : part > .25 ? '#e8a53c' : '#d9482f';
  e.querySelectorAll('.pip').forEach((p, i) => { p.classList.toggle('on', i < t.pips); p.style.display = t.kind === 'thing' || o.small ? 'none' : ''; }); const tag = q('.tag'); tag.hidden = !!o.small; tag.textContent = t.name; if ((t.conds || []).length) tag.append(h('em', { text: ' \u00b7 ' + t.conds.join(', ') })); return e;
}
function setStones(list, how) {
  const here = new Set(); for (const t of list) { here.add(t.id); let e = stones.get(t.id); if (!e) { e = stoneShape(); e.dataset.id = t.id; if (PLAYERS) e.setAttribute('role', 'img'); else { e.setAttribute('role', 'button'); e.tabIndex = 0; } stones.set(t.id, e); board.append(e); }
    dress(e, t, how(t)); e.style.setProperty('--x', t.x); e.style.setProperty('--y', t.y); e.setAttribute('aria-label', say(t.hpMax > 0 && (!PLAYERS || t.kind === 'hero') ? 'stone' : 'stoneBare', { name: t.name, kind: T.kinds[t.kind], hp: t.hp, max: t.hpMax, pips: t.pips, x: t.x + 1, y: t.y + 1 })); }
  for (const [id, e] of stones) if (!here.has(id)) { e.remove(); stones.delete(id); }
}

// ---------------------------------------------------------------- what is written on the board: names of rooms, signs, numbers of stairs
const PATHS = {}; function stamp(g, name, x, y, s, colour) { const p = PATHS[name] || (PATHS[name] = new root.Path2D(FULL[name] || LINE[name])); g.save(); g.translate(x - s / 2, y - s / 2); g.scale(s / 24, s / 24); if (FULL[name]) { g.fillStyle = colour; g.fill(p, 'evenodd'); } else { g.strokeStyle = colour; g.lineWidth = 1.8; g.lineCap = 'round'; g.stroke(p); } g.restore(); }
const inSight = r => px(r.x) < W && py(r.y) < H && px(r.x + r.w) > 0 && py(r.y + r.h) > 0;
function nameRoom(g, r, bright, steps) {                       // small on the whole map, carved into the floor from near; it makes room for stairs
  if (!r.name || cam.z < 6.2 || !inSight(r)) return 1e9; const w = r.w * cam.z, near = cam.z >= 26, size = near ? clamp(cam.z * .36, 12, 21) : clamp(cam.z * .85, 10.5, 13); g.font = '600 ' + size + 'px Cinzel, "Times New Roman", serif'; g.textBaseline = 'middle'; const lines = []; if (near) lines.push(r.name); else for (const x of r.name.split(' ')) { const l = lines.length - 1; if (l >= 0 && g.measureText(lines[l] + ' ' + x).width <= w - 4) lines[l] += ' ' + x; else lines.push(x); }
  const low = steps.filter(q => q[1] === r.y + r.h - 1 && inside(r, q[0], q[1])), cx = near ? px(r.x + (low.some(q => q[0] < r.x + 2) ? 2.1 : 0)) + cam.z * .3 : px(r.x) + w / 2, cy = near ? py(r.y + r.h) - cam.z * .42 : py(r.y + r.h - (low.length ? 1 : 0)) - size * .95 - (lines.length - 1) * size * 1.12; g.textAlign = near ? 'left' : 'center'; lines.forEach((x, i) => { const y = cy + i * size * 1.12; g.lineJoin = 'round'; g.lineWidth = size * .28; g.strokeStyle = 'rgba(8,5,3,' + (near ? .62 : .85) + ')'; g.strokeText(x, cx, y); g.fillStyle = bright ? (near ? 'rgba(240,226,196,.88)' : '#f2e6c9') : 'rgba(226,206,166,.80)'; g.fillText(x, cx, y); }); return cy - size * .7;
}
function numberStair(g, x, y, n) { if (!n || cam.z < 9) return; const s = clamp(cam.z * .62, 9, 22), a = px(x + 1), b = py(y + .5); g.beginPath(); g.arc(a, b, s * .58, 0, 7); g.fillStyle = 'rgba(12,7,4,.88)'; g.fill(); g.lineWidth = 1.2; g.strokeStyle = 'rgba(232,189,98,.85)'; g.stroke(); g.fillStyle = '#f6ead0'; g.font = '600 ' + s * .74 + 'px "EB Garamond", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), a, b + s * .03); }
let hatch = null; function veil(g, x, y, w, t) { if (!hatch) { const c = document.createElement('canvas'); c.width = c.height = 9; const q = c.getContext('2d'); q.strokeStyle = 'rgba(232,196,120,.13)'; q.lineWidth = 1; q.beginPath(); q.moveTo(-2, 11); q.lineTo(11, -2); q.moveTo(-2, 2); q.lineTo(2, -2); q.moveTo(7, 11); q.lineTo(11, 7); q.stroke(); hatch = g.createPattern(c, 'repeat'); } g.fillStyle = 'rgba(8,6,10,.56)'; g.fillRect(x, y, w, t); g.fillStyle = hatch; g.fillRect(x, y, w, t); }

// a picture for the board, from the text that keeps it
let picText = '', picImage = null; const picKey = u => (u ? u.length + u.slice(-48) : '');
function pictureOf(url, then) { if (!url) { picText = ''; picImage = null; return null; } if (url === picText) return picImage && picImage.naturalWidth ? picImage : null; picText = url; picImage = new root.Image(); const i = picImage; i.onload = () => { if (i === picImage) then(); }; i.src = url; return null; }
function bareModel(g, url, again) { const p = pictureOf(url, again), key = 'bare ' + g.cols + 'x' + g.rows + picKey(p ? url : ''); return { key, board: key, whole: true, picture: p, cols: g.cols, rows: g.rows, age: 'A', rooms: [{ x: 0, y: 0, w: g.cols, h: g.rows, light: 2 }], cells: [], ends: [], doors: [], stairs: [], gates: [] }; }

// ---------------------------------------------------------------- fingers and mouse: one to take a stone or the ground, two to come nearer
const fingers = new Map(); let grip = null; const spot = e => { const r = view.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
const hand = { stoneAt: () => null, tapStone() {}, tapGround() {}, moveStone() {}, coverFrom: null };            // the players' window leaves all of these empty
function pinch() { const [a, b] = [...fingers.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; return { d: Math.max(12, Math.hypot(a.x - b.x, a.y - b.y)), mx, my }; }
function letGo() { if (grip && grip.el) { grip.el.classList.remove('held'); const t = grip.t; grip.el.style.setProperty('--x', t.x); grip.el.style.setProperty('--y', t.y); } $('landing').hidden = true; $('rubber').hidden = true; view.classList.remove('pan'); grip = null; }
view.addEventListener('pointerdown', e => {
  if (e.button > 1) return; const p = spot(e); fingers.set(e.pointerId, p); try { view.setPointerCapture(e.pointerId); } catch (x) { /* it goes on without */ } goal = null; touched = Date.now();
  if (fingers.size === 2) { letGo(); const q = pinch(); grip = { kind: 'pinch', d: q.d, z: cam.z, x: bx(q.mx), y: by(q.my) }; return; } if (fingers.size > 2) return;
  if (hand.coverFrom) { grip = { kind: 'cover', x: Math.floor(bx(p.x)), y: Math.floor(by(p.y)) }; rubber(p); return; }
  const t = e.button === 0 ? hand.stoneAt(p) : null; grip = t ? { kind: 'stone', t, p, el: stones.get(t.id), dx: bx(p.x) - t.x, dy: by(p.y) - t.y } : { kind: 'ground', p, x: cam.x, y: cam.y };
});
view.addEventListener('pointermove', e => {
  if (!fingers.has(e.pointerId)) return; const p = spot(e); fingers.set(e.pointerId, p); if (!grip) return; if (grip.kind === 'pinch') { if (fingers.size < 2) return; const q = pinch(); cam.z = clamp(grip.z * q.d / grip.d, Math.min(fitZ(extent, 0) * .7, 16), 130); cam.x = grip.x - (q.mx - W / 2) / cam.z; cam.y = grip.y - (q.my - H / 2) / cam.z; place(); return; }
  if (grip.kind === 'cover') { rubber(p); return; } const far = Math.hypot(p.x - grip.p.x, p.y - grip.p.y); if (!grip.on && far < (e.pointerType === 'mouse' ? 4 : 9)) return;
  if (grip.kind === 'ground') { grip.on = true; view.classList.add('pan'); cam.x = grip.x - (p.x - grip.p.x) / cam.z; cam.y = grip.y - (p.y - grip.p.y) / cam.z; place(); return; } if (!grip.on) { grip.on = true; grip.el.classList.add('held'); edge(); } grip.at = p; carry();
});
function carry() { const t = grip.t, p = grip.at, n = t.wide || 1, x = bx(p.x) - grip.dx, y = by(p.y) - grip.dy; grip.el.style.setProperty('--x', x); grip.el.style.setProperty('--y', y); grip.to = [clamp(Math.round(x), 0, Math.max(0, extent.x + extent.w - n)), clamp(Math.round(y), 0, Math.max(0, extent.y + extent.h - n))]; const l = $('landing'), feet = Math.round(Math.hypot(grip.to[0] - t.x, grip.to[1] - t.y)) * 5; l.hidden = false; l.dataset.far = feet ? say('feet', { n: feet }) : ''; l.style.cssText = 'left:' + px(grip.to[0]) + 'px;top:' + py(grip.to[1]) + 'px;width:' + n * cam.z + 'px;height:' + n * cam.z + 'px'; }
function edge() { if (!grip || grip.kind !== 'stone' || !grip.on) return; const p = grip.at, m = 34, v = (a, b) => (a < m ? a - m : a > b - m ? a - b + m : 0) / m; if (p) { const a = v(p.x, W), b = v(p.y, H); if (a || b) { cam.x += a * 9 / cam.z; cam.y += b * 9 / cam.z; place(); carry(); } } root.requestAnimationFrame(edge); }      // a stone held at the edge takes the map along
function rubber(p) { const x = Math.floor(bx(p.x)), y = Math.floor(by(p.y)), a = Math.min(x, grip.x), b = Math.min(y, grip.y), w = Math.abs(x - grip.x) + 1, t = Math.abs(y - grip.y) + 1; grip.box = [a, b, w, t]; const r = $('rubber'); r.hidden = false; r.style.cssText = 'left:' + px(a) + 'px;top:' + py(b) + 'px;width:' + w * cam.z + 'px;height:' + t * cam.z + 'px'; }
function lift(e) {
  if (!fingers.has(e.pointerId)) return; const p = spot(e); fingers.delete(e.pointerId); const was = grip; if (!was) return; if (was.kind === 'pinch') { const rest = [...fingers.values()][0]; grip = rest ? { kind: 'ground', p: rest, x: cam.x, y: cam.y, on: true } : null; return; } if (fingers.size) return; const dead = e.type === 'pointercancel';
  if (was.kind === 'cover') { const b = was.box; letGo(); if (!dead && b) hand.coverFrom(b); return; } if (was.kind === 'stone' && was.on && !dead && was.to) { const to = was.to, t = was.t; was.t = { x: to[0], y: to[1] }; letGo(); hand.moveStone(t.id, to[0], to[1]); return; } letGo(); if (dead || was.on) return; if (was.kind === 'stone') hand.tapStone(was.t.id); else hand.tapGround(Math.floor(bx(p.x)), Math.floor(by(p.y)), e);
}
view.addEventListener('pointerup', lift); view.addEventListener('pointercancel', lift); view.addEventListener('contextmenu', e => e.preventDefault());
view.addEventListener('wheel', e => { e.preventDefault(); goal = null; touched = Date.now(); const p = spot(e), line = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 400 : 1, dy = e.deltaY * line, dx = e.deltaX * line; if (e.ctrlKey) zoomAt(p.x, p.y, Math.exp(-dy * .011)); else if (!dx && Math.abs(dy) >= 40) zoomAt(p.x, p.y, Math.exp(-clamp(dy, -240, 240) * .0017)); else { cam.x += dx / cam.z; cam.y += dy / cam.z; place(); } }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) view.addEventListener(n, e => e.preventDefault());
view.addEventListener('keydown', e => { if (e.target !== view) return; const s = 90 / cam.z, k = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key]; if (k) { look({ x: clamp((goal ? goal.b.x : cam.x) + k[0], extent.x, extent.x + extent.w), y: clamp((goal ? goal.b.y : cam.y) + k[1], extent.y, extent.y + extent.h) }); } else if (e.key === '+' || e.key === '=') zoomAt(W / 2, H / 2, 1.25); else if (e.key === '-') zoomAt(W / 2, H / 2, .8); else if (e.key === '0') fit(walls(extent)); else return; e.preventDefault(); });

document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T[e.dataset.t] || ''; }); document.querySelectorAll('[data-label]').forEach(e => { e.setAttribute('aria-label', T[e.dataset.label] || ''); if (e.tagName === 'BUTTON') e.title = T[e.dataset.label] || ''; }); document.querySelectorAll('[data-hint]').forEach(e => { e.placeholder = T[e.dataset.hint] || ''; });
document.querySelectorAll('[data-sign]').forEach(e => { e.append(sign(e.dataset.sign)); if (e.dataset.word) e.append(h('span', { text: T[e.dataset.word] })); });
{ const e = document.createElement('b'); e.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="ember" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#fff6d2"/><stop offset=".45" stop-color="#ffb950"/><stop offset="1" stop-color="#c4560f"/></radialGradient><radialGradient id="ash" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#050302"/><stop offset="1" stop-color="#3a2c20"/></radialGradient></defs></svg>'; document.body.append(e.firstChild); }
if (PLAYERS) players(); else master();

// ================================================================ the window of the players: it reads only their copy, and nothing here can open what is shut
function players() {
  document.body.classList.add('players'); for (const id of ['now', 'empty', 'hint', 'zoom', 'quick', 'bar', 'tools']) $(id).remove(); board.classList.add('calm'); view.removeAttribute('tabindex'); document.title = T.playersName;
  const order = h('div', { id: 'order', hidden: true }), moment = h('p', { id: 'moment', hidden: true, text: T.linkNote }), nothing = h('p', { id: 'nothing', role: 'status' }); $('stage').append(order, moment, nothing);
  const isLink = /[#&]t=/.test(root.location.hash || ''), minis = new Map(); let last = null, was = '', first = true, ground = null, lids = [], frame = extent;
  const pads = () => ({ l: 16, r: 16, t: (document.body.classList.contains('nameless') ? 16 : $('title').offsetHeight * .72 + 8) + (moment.hidden ? 0 : moment.offsetHeight + 6), b: (order.hidden ? 0 : order.offsetHeight - 22) + 18 });
  function read() {                                                 // undefined = nothing has changed
    if (isLink) return last === null ? (last = '', LINK ? LINK.fromHash(root.location.hash) : null) : undefined; let raw = null; try { raw = root.localStorage.getItem(API.PKEY); } catch (e) { raw = null; } raw = raw || ''; if (raw === last) return undefined; last = raw;
    try { const o = JSON.parse(raw || 'null'); if (!o || !o.players) return null; const c = LINK.clean(o); c.picture = typeof o.picture === 'string' && PICTURE.test(o.picture) ? o.picture : null; return c; } catch (e) { return null; }
  }
  function show() {
    const v = read(); if (v === undefined) return; const g = v && v.ground; ground = g; lids = v ? v.covers : []; document.body.classList.toggle('fighting', !!(v && v.fight)); $('title').textContent = g && g.name ? cap(g.name) : T.playersName;
    const empty = !v || (g && !g.rooms.length && !v.tokens.length); nothing.hidden = !empty; nothing.textContent = isLink && !v ? T.linkBad : T.playersEmpty; moment.hidden = !isLink || !v; moment.style.top = ($('title').offsetHeight > 8 ? $('title').offsetHeight * .74 : 8) + 'px'; if (!v) { setStones([], () => ({})); model = { key: 'none', board: 'none', cols: 1, rows: 1, age: 'A', rooms: [], cells: [], ends: [], doors: [], stairs: [], gates: [] }; order.hidden = true; soon(); return; }
    if (g) model = { key: 'open ' + JSON.stringify([g.rooms.map(r => [r.x, r.y]), g.cells.length, g.ends, g.doors, g.stairs]), board: 'open ' + g.name, cols: v.grid.cols, rows: v.grid.rows, age: g.age, rooms: g.rooms, cells: g.cells, ends: g.ends, gates: g.gates, stairs: g.stairs, doors: g.doors.map(d => ({ x: d.x, y: d.y, side: d.side, kind: d.kind === 'secret' ? 'hidden' : 'door', open: d.open, found: d.kind === 'secret' })) };
    else model = bareModel(v.grid, v.picture, () => { last = null; show(); });
    const xs = g ? g.rooms.map(r => [r.x, r.y - .9, r.x + r.w, r.y + r.h]).concat(g.cells.map(c => [c[0], c[1], c[0] + 1, c[1] + 1]), v.tokens.map(t => [t.x, t.y, t.x + t.wide, t.y + t.wide])) : []; if (xs.length) { const a = Math.min(...xs.map(q => q[0])) - .7, b = Math.min(...xs.map(q => q[1])) - .5; extent = { x: a, y: b, w: Math.max(...xs.map(q => q[2])) + .7 - a, h: Math.max(...xs.map(q => q[3])) + .8 - b }; } else extent = { x: 0, y: 0, w: v.grid.cols, h: v.grid.rows }; frame = xs.length ? extent : walls(extent); document.body.classList.toggle('nameless', !(g && g.name));
    // when the open rooms lie far apart, the window looks at those where the heroes stand
    if (xs.length && W > 1) { const p = pads(); if (Math.min((W - p.l - p.r) / frame.w, (H - p.t - p.b) / frame.h) < 26) { const who = v.tokens.filter(t => t.kind === 'hero' || t.id === v.turn.now), at = g.rooms.filter(r => who.some(t => inside(r, t.x, t.y))).map(r => [r.x, r.y - .9, r.x + r.w, r.y + r.h]).concat(who.filter(t => !g.rooms.some(r => inside(r, t.x, t.y))).map(t => [t.x - 3, t.y - 3, t.x + 4, t.y + 4])); if (at.length) { const a = Math.min(...at.map(q => q[0])) - 1.6, b = Math.min(...at.map(q => q[1])) - 1.2; frame = { x: a, y: b, w: Math.max(...at.map(q => q[2])) + 1.6 - a, h: Math.max(...at.map(q => q[3])) + 1.6 - b }; } } }
    setStones(v.tokens, t => ({ now: v.fight && t.id === v.turn.now })); order.hidden = !v.fight || !v.turn.order.length; if (!order.hidden) { order.textContent = ''; order.append(h('b', { class: 'round', text: say('round', { n: v.turn.round }) })); v.turn.order.map(id => v.tokens.find(t => t.id === id)).filter(t => t && t.kind !== 'thing' && !(t.kind !== 'hero' && t.hpMax > 0 && t.hp <= 0)).forEach(t => { let e = minis.get(t.id); if (!e) minis.set(t.id, e = stoneShape()); dress(e, t, { small: true, now: t.id === v.turn.now }); order.append(h('div', { class: 'one' + (t.id === v.turn.now ? ' now' : '') }, e, h('span', { text: t.name }))); }); }
    const now = JSON.stringify([frame, v.fight, W > 1]); if (now !== was) { was = now; if (first || Date.now() - touched > 20000) { root.setTimeout(() => fit(frame, first, 110, pads()), 0); if (W > 1) first = false; } } soon();
  }
  over = g => { if (ground) { const steps = ground.stairs.map(s => [s.x, s.y]); ground.rooms.forEach(r => nameRoom(g, r, true, steps)); ground.stairs.forEach(s => numberStair(g, s.x, s.y, s.mark)); } lids.forEach(c => draw.lid(px(c.x), py(c.y), c.w * cam.z, c.h * cam.z, cam.z)); };
  onFirst = () => { fit(frame, true, 110, pads()); first = false; }; view.addEventListener('dblclick', () => fit(frame, false, 110, pads())); root.addEventListener('resize', () => { touched = 0; root.setTimeout(() => fit(frame, true, 110, pads()), 60); });
  measure(); show(); if (!isLink) { root.addEventListener('storage', e => { if (!e.key || e.key === API.PKEY) show(); }); root.setInterval(show, 1000); }
}

// ================================================================ the table of the World Master
function master() {
  document.title = T.tab; $('title').textContent = T.title; let saved = null; try { saved = root.localStorage.getItem(KEY); } catch (e) { saved = null; }
  const table = makeTable(saved ? fromText(saved) : null); let pick = null, known = null, knowing = null, live = [], hintAt = 0, warned = false, S = table.state(), open = null, rows = new Map();
  const tokenOf = id => S.tokens.find(t => t.id === id), wide = () => root.matchMedia('(min-width: 900px)').matches, coverOf = i => S.covers.find(c => c.room === i), isOpen = i => { const c = coverOf(i); return !!(c && c.open); };
  function hint(words) { const e = $('hint'); root.clearTimeout(hintAt); e.hidden = !words; e.classList.remove('on'); if (!words) return; e.textContent = words; void e.offsetWidth; e.classList.add('on'); hintAt = root.setTimeout(() => { e.hidden = true; }, 2600 + words.length * 55); }

  // ---- kept in this browser after every step: the table, and beside it the copy that the players may see. A picture with something covered is blackened there before it is written
  let black = { key: '', url: null };
  function copy() {
    const v = table.players(); if (!v.picture || !v.covers.length) return v; const key = picKey(v.picture) + JSON.stringify([v.covers, v.grid]); if (black.key !== key) { const p = pictureOf(v.picture, () => { keep(); drawAll(); }); if (!p) { v.picture = null; return v; }
      const c = document.createElement('canvas'), q = c.getContext('2d'), a = p.naturalWidth / v.grid.cols, b = p.naturalHeight / v.grid.rows; c.width = p.naturalWidth; c.height = p.naturalHeight; q.drawImage(p, 0, 0); q.fillStyle = '#0d0906'; v.covers.forEach(k => q.fillRect(Math.floor(k.x * a) - 1, Math.floor(k.y * b) - 1, Math.ceil(k.w * a) + 2, Math.ceil(k.h * b) + 2)); try { black = { key, url: c.toDataURL('image/jpeg', .85) }; } catch (e) { black = { key, url: null }; } }
    v.picture = black.url; return v;
  }
  function keep() { let ok = true; try { root.localStorage.setItem(KEY, table.toText()); } catch (e) { ok = false; } try { root.localStorage.setItem(API.PKEY, JSON.stringify(copy())); } catch (e) { ok = false; } if (!ok && !warned) { warned = true; root.setTimeout(() => hint(S.picture ? T.bigPicture : T.noStore), 30); } return ok; }
  function act(f, words) { const r = f(); if (r !== false && r !== null) { keep(); if (words) hint(words); } drawAll(); return r; }

  // ---- the whole screen, after every step
  function modelOf() {
    const d = S.deep; if (!d) return bareModel(S.grid, S.picture, () => { keep(); drawAll(); }); const up = d.rooms.map((_, i) => isOpen(i)), m = { key: 'deep ' + d.seed + d.place + d.found.join() + up.map(Number).join(''), board: 'deep ' + d.seed + ' ' + d.place, cols: S.grid.cols, rows: S.grid.rows, age: d.age, rooms: d.rooms, cells: [], ends: [], doors: [], stairs: [], gates: [] };
    d.ways.forEach((w, n) => { w.cells.forEach(c => m.cells.push(c)); if (w.stair) { m.stairs.push({ x: w.at[0][0], y: w.at[0][1], down: w.down }, { x: w.at[1][0], y: w.at[1][1], down: !w.down }); return; } if (!w.leaf) return; if (w.b < 0 && w.kind !== 'hidden') { m.gates.push({ x: w.leaf[0], y: w.leaf[1] }); return; }
      m.doors.push({ x: w.leaf[0], y: w.leaf[1], side: w.leaf[2], kind: w.kind === 'hidden' ? 'hidden' : 'door', held: w.kind === 'hidden' ? '' : w.kind, found: true, open: w.b >= 0 && up[w.a] && up[w.b] && (w.kind !== 'hidden' || d.found.includes(n)) }); }); return m;
  }
  const MARKS = ['beast', 'trap', 'secret', 'thing', 'person'];
  over = g => {
    const d = S.deep, z = cam.z; if (d) {
      const seen = new Set(open.cells.map(c => c.join())), steps = d.ways.filter(w => w.stair).flatMap(w => w.at); d.ways.forEach(w => w.cells.forEach(c => { if (!seen.has(c.join()) && inSight({ x: c[0], y: c[1], w: 1, h: 1 })) veil(g, px(c[0]), py(c[1]), z, z); }));
      d.rooms.forEach((r, i) => { if (!inSight(r)) return; const x = px(r.x), y = py(r.y), w = r.w * z, t = r.h * z, up = isOpen(i), on = pick && pick.k === 'room' && pick.i === i; if (!up) { veil(g, x, y, w, t); g.save(); g.setLineDash([5, 5]); g.lineWidth = 1; g.strokeStyle = 'rgba(232,189,98,.36)'; g.strokeRect(x + .5, y + .5, w - 1, t - 1); g.restore(); } if (on) { g.save(); g.lineWidth = 3; g.strokeStyle = '#ffd98a'; g.shadowColor = 'rgba(240,150,60,.95)'; g.shadowBlur = 14; g.strokeRect(x - 1, y - 1, w + 2, t + 2); g.restore(); }
        const has = MARKS.map((m, k) => [m, r.marks[k]]).filter(q => q[1] > 0), near = z >= 26, above = nameRoom(g, r, up, steps); if (z < 6.2 || !has.length) return; const s = near ? clamp(z * .36, 13, 19) : clamp(z * .8, 10, 14), step = s * 1.32, tall = s * 1.35, long = has.length * step + s * .36, a = near ? x + w - long - z * .22 : x + w / 2 - long / 2, b = near ? y + t - z * .42 : Math.max(above - tall * .55, y + tall * .6); if (w < long) return;
        g.fillStyle = 'rgba(12,7,4,.74)'; g.beginPath(); if (g.roundRect) g.roundRect(a, b - tall / 2, long, tall, 3); else g.rect(a, b - tall / 2, long, tall); g.fill(); has.forEach((q, k) => stamp(g, q[0], a + s * .18 + step * (k + .5), b, s, up ? '#f0c56c' : '#dcb163')); });
      d.ways.forEach(w => { if (w.stair) { numberStair(g, w.at[0][0], w.at[0][1], w.stair); numberStair(g, w.at[1][0], w.at[1][1], w.stair); } });
      if (d.floors.length > 1 && z >= 7) d.floors.forEach((f, n) => { const x0 = Math.min(...d.rooms.filter(r => r.floor === n).map(r => r.x)), size = clamp(z * .55, 12, 22); if (!isFinite(x0)) return; g.font = 'italic ' + size + 'px "EB Garamond", Georgia, serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = 'rgba(216,180,92,.85)'; g.fillText(T.floorName[n === d.floors.length - 1 && n > 0 ? 2 : Math.min(n, 1)], px(x0), py(f.y - 1.25)); });
    }
    S.covers.filter(c => c.room === undefined).forEach(c => { if (!inSight(c)) return; const x = px(c.x), y = py(c.y), w = c.w * z, t = c.h * z; if (!c.open) { g.save(); g.globalAlpha = .34; draw.lid(x, y, w, t, z); g.restore(); veil(g, x, y, w, t); } g.save(); g.setLineDash([7, 5]); g.lineWidth = pick && pick.k === 'cover' && pick.id === c.id ? 3 : 1.6; g.strokeStyle = pick && pick.k === 'cover' && pick.id === c.id ? '#ffd98a' : 'rgba(232,189,98,.8)'; g.strokeRect(x + 1, y + 1, w - 2, t - 2); g.restore(); stamp(g, c.open ? 'eye' : 'shut', x + w / 2, y + t / 2, clamp(z * .7, 16, 30), 'rgba(240,197,108,.85)'); });
  };
  function drawAll() {
    S = table.state(); open = openGround(S); extent = { x: 0, y: 0, w: S.grid.cols, h: S.grid.rows }; const cur = S.turn.order[S.turn.at]; if (pick && !(pick.k === 'stone' ? tokenOf(pick.id) : pick.k === 'cover' ? S.covers.some(c => c.id === pick.id) : S.deep && S.deep.rooms[pick.i])) choose(null, true);
    model = modelOf(); setStones(S.tokens, t => ({ chosen: pick && pick.k === 'stone' && pick.id === t.id, now: S.fight && t.id === cur, gone: t.hidden || shutOver(S, t) }));
    const c = tokenOf(cur); const line = S.fight && c ? say('round', { n: S.turn.round }) + ' \u00b7 ' + say('now', { name: c.name }) : S.deep ? cap(S.deep.name) : ''; if ($('now').textContent !== line) { $('now').textContent = ''; if (line) $('now').append(h('span', { text: line })); } document.body.classList.toggle('busy', !!line); $('empty').hidden = !!(S.tokens.length || S.deep || S.picture || S.covers.length || hand.coverFrom); $('bUndo').disabled = !table.canUndo(); $('bNext').disabled = !S.tokens.length;
    drawTurns(cur); live.forEach(f => f(S)); $('fight').textContent = S.fight ? T.endFight : T.startFight; $('fight').disabled = !S.fight && !S.tokens.length; for (const [id, v] of [['cols', S.grid.cols], ['rows', S.grid.rows]]) if (document.activeElement !== $(id)) $(id).value = v; $('gridBox').hidden = !!S.deep; $('noPicture').hidden = !S.picture; $('cover').hidden = !!S.deep; drawCovers(); drawMine(); if (S.deep) { if ($('seed') !== document.activeElement && !$('seed').value) $('seed').value = S.deep.seed; if (!known && !knowing) know(); } drawStory(); soon();
  }

  // ---- turns
  function drawTurns(cur) {
    $('roundLine').textContent = !S.tokens.length ? T.nobody : S.fight ? say('round', { n: S.turn.round }) : T.calm + (S.tokens.length > 1 ? ' ' + T.turnsSay : ''); const box = $('turns'), ids = new Set(S.turn.order), at = box.scrollTop; for (const [id, r] of rows) if (!ids.has(id)) { r.remove(); rows.delete(id); }
    box.querySelectorAll('.shift').forEach(e => e.remove()); S.turn.order.forEach((id, i) => { const t = tokenOf(id); if (!t) return; let r = rows.get(id); if (!r) { r = h('button', { type: 'button', class: 'turn', on: { click: () => { choose({ k: 'stone', id }); show(id); } } }, stoneShape(), h('span'), h('small')); rows.set(id, r); } const off = table.idle(id); dress(r.firstChild, t, { small: true, gone: t.hidden }); r.children[1].textContent = t.name;
      r.children[2].textContent = t.hidden ? T.isHidden : shutOver(S, t) ? T.isCovered : t.kind === 'thing' ? T.isWaiting : t.hpMax > 0 && t.hp <= 0 ? T.isDown : t.hpMax > 0 ? say('hpOf', { hp: t.hp, max: t.hpMax }) : ''; r.className = 'turn' + (S.fight && id === cur ? ' now' : '') + (off || t.hidden ? ' off' : '') + (pick && pick.k === 'stone' && pick.id === id ? ' chosen' : ''); if (box.children[i] !== r) box.insertBefore(r, box.children[i] || null); });
    if (pick && pick.k === 'stone' && rows.has(pick.id) && S.turn.order.length > 1) { const i = S.turn.order.indexOf(pick.id), id = pick.id; rows.get(id).after(h('div', { class: 'shift' }, button(T.earlier, () => act(() => table.reorder(id, -1)), { class: 'ghost', disabled: i === 0 }), button(T.later, () => act(() => table.reorder(id, 1)), { class: 'ghost', disabled: i === S.turn.order.length - 1 }))); } box.scrollTop = at;
  }
  const show = id => { const t = tokenOf(id); if (!t) return; const n = (t.wide || 1) / 2, x = px(t.x + n), y = py(t.y + n), m = 50; if (cam.z < 26 || x < m || y < m || x > W - m || y > H - m) look({ x: t.x + n, y: t.y + n, z: Math.max(cam.z, 40) }); };

  // ---- whoever or whatever is chosen: a strip under the thumb on a phone, a slab beside the board on a wide screen
  function choose(p, quiet) {
    pick = p; live = []; const q = $('quick'), c = $('chosen'); q.textContent = ''; c.textContent = ''; const s2 = table.state(); S = s2; if (p) { const make = p.k === 'stone' ? stoneParts : p.k === 'room' ? roomParts : coverParts, a = make(p), b = make(p, true); if (a) { c.append(...a); q.append(...b); } } q.hidden = c.hidden = !p; if (p && wide()) $('tools').scrollTop = 0; if (!quiet) drawAll();
  }
  const headLine = (words, extra, small) => h('div', { class: 'line' }, small ? h('b', {}, words, extra ? h('small', { text: extra }) : null) : h('h2', { text: words }), small ? icon('more', T.details, () => leaf(true, 'chosen')) : null, icon('close', T.close, () => choose(null), { class: 'ghost icon bare' }));
  function lifeLine(id, small) {
    const by = h('input', { type: 'number', inputmode: 'numeric', min: 1, max: 9999, value: 1, 'aria-label': T.by }), count = h('span', { class: 'count' }), step = d => () => { const n = Math.max(1, int(by.value, 1)); act(() => table.hp(id, d * n)); by.value = 1; }, pips = [0, 1, 2].map(i => h('button', { type: 'button', on: { click: () => act(() => { const t = tokenOf(id); return i < t.pips ? table.usePip(id) : table.setPips(id, t.pips + 1); }) } }, h('i'))), eye = small ? icon('eye', T.hide, () => act(() => table.hide(id, !tokenOf(id).hidden))) : null; by.addEventListener('focus', () => by.select());
    const pipBox = h('div', { class: 'pips', role: 'group', 'aria-label': T.actions }, pips); live.push(() => { const t = tokenOf(id); if (!t) return; count.textContent = ''; count.append(h('b', { text: t.hp }), ' / ' + t.hpMax); pipBox.style.visibility = t.kind === 'thing' ? 'hidden' : ''; pips.forEach((b, i) => { b.className = i < t.pips ? 'on' : ''; const w = i < t.pips ? T.actionUse : T.actionBack; b.setAttribute('aria-label', w); b.title = w; }); if (eye) { eye.textContent = ''; eye.append(sign(t.hidden ? 'shut' : 'eye')); const w = t.hidden ? T.show : T.hide; eye.setAttribute('aria-label', w); eye.title = w; eye.setAttribute('aria-pressed', String(t.hidden)); } });
    return h('div', { class: 'life' }, icon('minus', T.less, step(-1)), by, icon('plus', T.give, step(1)), count, small ? h('div', { class: 'line' }, pipBox, eye) : pipBox);
  }
  function stoneParts(p, small) {
    const id = p.id, t = tokenOf(id); if (!t) return null; const top = headLine(t.name, '', small); live.push(() => { const q = tokenOf(id); if (q) top.firstChild.firstChild.textContent = q.name; }); if (small) return [top, lifeLine(id, true)];
    const field = (label, key, make, get, set) => { const e = make; e.addEventListener('change', () => { if (act(() => set(e.value)) === false) e.value = get(tokenOf(id)); }); live.push(() => { const q = tokenOf(id); if (q && document.activeElement !== e) e.value = get(q); }); return h('label', {}, h('span', { text: label }), e); };
    const hide = button('', () => act(() => table.hide(id, !tokenOf(id).hidden)), { class: 'ghost' }); live.push(() => { const q = tokenOf(id); if (q) { hide.textContent = q.hidden ? T.show : T.hide; hide.setAttribute('aria-pressed', String(q.hidden)); } });
    const conds = field(T.conds, 'conds', h('input', { maxlength: 220, placeholder: T.condsHint, autocomplete: 'off' }), q => q.conds.join(', '), v => table.conds(id, v)), more = h('select', { 'aria-label': T.conds }, h('option', { value: '', text: T.condsAdd }), T.condList.map(x => h('option', { text: x }))); more.addEventListener('change', () => { if (more.value) act(() => table.conds(id, tokenOf(id).conds.concat(more.value))); more.value = ''; });
    const kinds = kindRow(() => tokenOf(id) && tokenOf(id).kind, k => act(() => table.kind(id, k))); live.push(kinds.update); const nums = h('p', { class: 'nums' }); live.push(() => { const q = tokenOf(id); if (q) { nums.textContent = q.nums; } });
    return [top, h('div', { class: 'caps' }, h('span', { text: T.hp }), h('span', { text: T.actions })), lifeLine(id), t.nums ? h('h3', { text: T.numbers }) : null, t.nums ? nums : null, h('div', { class: 'pair' }, hide, button(T.fresh, () => act(() => table.resetPips(id)), { class: 'ghost' })), conds, h('label', {}, more), field(T.note, 'note', h('textarea', { rows: 3, maxlength: NOTE_MAX }), q => q.note, v => table.note(id, v)),
      h('details', { class: 'inner' }, h('summary', { text: T.kind + ', ' + T.name.toLowerCase() + ', ' + T.colour.toLowerCase() }), field(T.name, 'name', h('input', { maxlength: NAME_MAX, autocomplete: 'off' }), q => q.name, v => table.rename(id, v)), kinds, h('div', { class: 'pair two' }, field(T.max, 'max', h('input', { type: 'number', inputmode: 'numeric', min: 0, max: 9999 }), q => q.hpMax, v => { const q = tokenOf(id), n = clamp(int(v, q.hpMax), 0, 9999); return n === q.hpMax ? false : table.setHp(id, q.hp >= q.hpMax ? n : Math.min(q.hp, n), n); }), field(T.colour, 'colour', h('input', { type: 'color' }), q => q.colour, v => table.paint(id, v))), button(T.remove, () => act(() => table.remove(id)), { class: 'ghost' }))].filter(Boolean);
  }
  function kindRow(get, set) { const b = KINDS.map(k => h('button', { type: 'button', class: 'ghost', role: 'radio', on: { click: () => { set(k); box.update(); } } }, sign(k), h('span', { text: T.kinds[k] }))), box = h('div', { class: 'kinds', role: 'radiogroup', 'aria-label': T.kind }, b); box.update = () => { const now = get(); b.forEach((e, i) => { e.setAttribute('aria-pressed', String(KINDS[i] === now)); e.setAttribute('aria-checked', String(KINDS[i] === now)); }); }; box.update(); return box; }
  function coverParts(p, small) {
    const id = p.id, n = S.covers.filter(c => c.room === undefined).findIndex(c => c.id === id) + 1, get = () => S.covers.find(c => c.id === id), c0 = get(); if (!c0) return null; const flip = button('', () => act(() => table.lift(id, !get().open))), line = h('p', { class: 'small' }); live.push(() => { const c = get(); if (c) { flip.textContent = c.open ? T.coverAgain : T.lift; line.textContent = c.open ? T.coverOpen : T.coverShut; } });
    const e = [headLine(say('coverOne', { n, w: c0.w, h: c0.h }), '', small), small ? null : line, h('div', { class: 'pair' }, flip, button(T.takeCover, () => act(() => table.uncover(id)), { class: 'ghost' }))].filter(Boolean); if (small) e[0].children[1].remove(); return e;
  }

  // ---- a room of the dungeon, told to the World Master alone
  const foeList = i => (known && known.rooms[i] ? known.rooms[i].foes : []), setAlready = f => S.tokens.some(t => t.from === f.id), GROUPS = ['#8C3A22', '#5C6A2C', '#5B4B8A', '#8A6A1F'];
  // the stones of a group: a name for each, its place in the room, its Health Points, and its numbers where only the World Master reads them
  function stonesOf(i, foes) {
    const r = S.deep.rooms[i], list = []; for (const f of foes) { const n = f.numbers, bare = f.one.replace(/^(the|a|an)\s+/i, ''), name = cap(bare); for (let k = 1; k <= f.n; k++) list.push({ name: f.n > 1 ? name.slice(0, NAME_MAX - 3) + ' ' + k : name.slice(0, NAME_MAX), colour: f.leader ? '#7E1F45' : GROUPS[f.group % GROUPS.length], hp: n.hp, kind: f.person ? 'person' : 'beast', wide: n.wide, from: f.id, nums: numbersOf(f), note: [f.trick ? say('trick', { trick: f.trick.length > 40 ? '' : f.trick, text: cap(f.trickText) }) : '', f.weakness ? say('weakness', { text: f.weakness }) : ''].filter(Boolean).join(' ') }); }
    table.seats(r, list.map(q => q.wide)).forEach((q, k) => { list[k].x = q[0]; list[k].y = q[1]; }); return list;
  }
  const numbersOf = f => { const n = f.numbers, no = x => (x === 'none' ? T.none : x); return say('foeNumbers', Object.assign({}, n, { absorb: no(n.absorb), evade: no(n.evade), stealth: no(n.stealth), sense: no(n.sense), nerve: no(n.nerve) })); };
  const setFoes = i => act(() => { const f = foeList(i).filter(x => !setAlready(x)); return f.length ? table.addAll(stonesOf(i, f)) : false; });
  function roomParts(p, small) {
    const i = p.i, d = S.deep, r = d && d.rooms[i]; if (!r) return null; const q = known && known.rooms[i], top = headLine(r.name, '', small), flip = button('', () => { const c = coverOf(i); act(() => table.lift(c.id, !c.open)); }), foes = foeList(i), many = foes.reduce((n, f) => n + f.n, 0), set = foes.length ? button('', () => setFoes(i), { class: 'ghost' }) : null;
    live.push(() => { const up = isOpen(i); flip.textContent = up ? T.coverRoom : T.openRoom; flip.classList.toggle('ghost', up); if (set) { const all = foeList(i).every(setAlready); set.textContent = all ? T.foesSet : T.setFoes + ' (' + many + ')'; set.disabled = all; } });
    const acts = h('div', { class: 'pair' }, flip, set); if (small) { top.insertBefore(icon('look', T.lookAt, () => near(r)), top.children[1]); return [top, acts]; }
    const state = h('p', { class: 'small' }); live.push(() => { state.textContent = isOpen(i) ? T.isOpen : T.isShut; }); if (!q) return [top, state, acts, h('p', { text: known === false ? T.deepOld : T.cutting })];
    const out = [top, state, acts, h('p', { class: 'tell', text: q.look }), h('p', { class: 'small', text: [T.light[q.light], q.entry ? T.wayIn : '', q.goal ? T.heart : ''].filter(Boolean).join(' ') })], head = k => h('h3', { text: T[k] }), item = (b, ...rest) => h('p', { class: 'item' }, h('b', { text: b }), ' ', rest);
    out.push(head('foesTitle')); if (!q.foes.length) out.push(h('p', { class: 'item', text: T.nobodyHere })); q.foes.forEach(f => { const b = button('', () => act(() => (setAlready(f) ? false : table.addAll(stonesOf(i, [f])))), { class: 'ghost' }); if (q.foes.length > 1) live.push(() => { const on = setAlready(f); b.textContent = on ? T.oneSet : T.setOne; b.disabled = on; }); out.push(h('div', { class: 'item' }, h('b', { text: cap(f.name) + '. ' }), f.doing, f.friendly ? h('p', { class: 'item', text: T.friendly }) : null, h('p', { class: 'item nums', text: numbersOf(f) }), h('p', { class: 'item small', text: say('trick', { trick: f.trick.length > 40 ? '' : f.trick, text: cap(f.trickText) }) + ' ' + say('weakness', { text: f.weakness }) }), q.foes.length > 1 ? b : null)); });
    if (q.soul) { const from = q.soul.id, b = button('', () => act(() => { if (S.tokens.some(t => t.from === from)) return false; const s = table.seats(r, [1])[0]; return table.addAll([{ name: cap(q.soul.who.replace(/^(a|an|the) /i, '')), colour: '#4C6B8A', hp: 10, kind: 'person', x: s[0], y: s[1], from, note: q.soul.need }]); }), { class: 'ghost' }); live.push(() => { const on = S.tokens.some(t => t.from === from); b.textContent = on ? T.oneSet : T.setOne; b.disabled = on; }); out.push(head('soulTitle'), h('p', { class: 'item' }, q.soul.look + ' ' + q.soul.need), h('p', { class: 'item small', text: say('soulKnows', { text: q.soul.tells }) }), b); }
    if (q.trap) { const t = q.trap, of = x => ({ score: x.score, difficulty: x.difficulty, text: x.text || '' }); out.push(head('trapTitle'), item(cap(t.name) + '.', say('trapSign', { text: t.sign })), h('p', { class: 'item nums', text: say(t.leaves ? 'trapHit' : 'trapHitBare', { hit: t.hit, attack: t.attack, damage: t.damage, leaves: t.leaves }) }), h('p', { class: 'item small', text: say('trapSpot', of(t.spot)) + ' ' + say('trapStop', of(t.stop)) + ' ' + say('trapTurn', of(t.turn)) })); }
    if (q.secret) out.push(head('secretTitle'), h('p', { class: 'item', text: say(q.secret.thing ? 'secretAt' : 'secretBare', { at: q.secret.at, score: q.secret.score, difficulty: q.secret.difficulty, text: q.secret.text, thing: q.secret.thing && q.secret.thing.name }) }), q.secret.thing ? h('p', { class: 'item small', text: q.secret.thing.does + ' ' + q.secret.thing.look }) : null);
    const thing = t => item(cap(t.name) + '.', t.does + ' ', h('i', { text: t.look })); if (q.things.length) out.push(head('thingsTitle'), q.things.map(thing)); if (q.kept.length) out.push(head('keptTitle'), q.kept.map(thing));
    if (q.doors.length) out.push(head('waysTitle'), h('div', {}, q.doors.map(x => wayPart(x, i)))); q.out.forEach(x => { if (x.main) out.push(head('wayInTitle'), h('p', { class: 'item', text: x.look })); else out.push(head('wayOutTitle'), h('p', { class: 'item', text: say('wayOutSay', { inside: x.inside, look: x.look }) }), h('p', { class: 'item small', text: say('askFor', { ask: x.ask }) }), shower(x.way)); });
    if (q.use.length) out.push(h('details', { class: 'inner' }, h('summary', { text: T.useTitle }), q.use.map(u => item(cap(u.name) + '.', u.look + ' ', h('i', { text: u.use + (u.roll ? say('useRoll', u.roll) : '') }))))); return out.flat().filter(Boolean);
  }
  const shower = n => { const b = button('', () => act(() => table.found(n, !S.deep.found.includes(n))), { class: 'ghost' }); live.push(() => { if (S.deep) { const on = S.deep.found.includes(n); b.textContent = on ? T.hideWay : T.showWay; b.setAttribute('aria-pressed', String(on)); } }); return b; };
  function wayPart(x, i) {
    const stair = x.dir === 'up' || x.dir === 'down', room = n => (S.deep.rooms[n] ? S.deep.rooms[n].name : ''), nice = [], k = x.key; if (k) nice.push(k.type === 'key' ? say('keyThing', { mark: k.mark, room: room(k.room) }) : k.type === 'lever' ? say('keyLever', { name: k.name, room: room(k.room) }) : say('keyWord', { word: k.word, room: room(k.room) })); if (x.from >= 0) nice.push(say('wayBar', { room: room(x.from) }));
    const hows = x.ways.filter(w => w.score).map(w => say('wayHow', w)), no = S.deep.ways[x.way] ? S.deep.ways[x.way].stair : 0;
    return h('div', { class: 'way' }, h('b', {}, sign(x.kind === 'open' && stair ? 'stair' : x.kind), say('wayTo', { dir: T.dir[x.dir], room: room(x.to) }) + (no ? ' (' + no + ')' : ''), h('small', { class: 'small', text: T.wayKind[x.kind] })), h('p', { class: 'small', text: x.look + (x.beyond ? ' ' + say('wayBeyond', { text: x.beyond }) : '') }), nice.length ? h('p', { class: 'small nums', text: nice.join(' ') }) : null, hows.length ? h('p', { class: 'small', text: hows.join(' ') }) : null, x.trap ? h('p', { class: 'small nums', text: say('wayTrap', { sign: x.trap.sign, hit: x.trap.hit, attack: x.trap.attack, damage: x.trap.damage }) }) : null, x.kind === 'hidden' ? shower(x.way) : null);
  }
  const near = r => { const z = clamp(fitZ({ w: r.w + 1.5, h: r.h + 2.5 }, 8), 24, 64); look({ x: r.x + r.w / 2, y: r.y + r.h / 2 - .4, z }); };

  // ---- the dungeon: its files are large, so they are fetched when somebody first asks for one
  const NEEDS = ['seed.js', 'names.js', 'campaign.js', 'campaign_data.js', 'world_data.js', 'world.js', 'delve_data.js', 'delve.js'], loading = {}; let maker = null;
  const fetchOne = f => loading[f] || (loading[f] = new Promise((yes, no) => { const e = document.createElement(/\.css$/.test(f) ? 'link' : 'script'); e.onload = yes; e.onerror = () => { delete loading[f]; e.remove(); no(new Error(f)); }; if (e.tagName === 'LINK') { e.rel = 'stylesheet'; e.href = f; document.head.insertBefore(e, document.head.querySelector('link[href="map.css"]')); } else { e.src = f; document.head.append(e); } }));
  const fetchAll = files => files.reduce((p, f) => p.then(() => fetchOne(f)), Promise.resolve());
  const deepMaker = () => fetchAll(NEEDS).then(() => { if (!maker) { const o = { seed: root.SEED3MC, names: root.NAMES3MC, campaign: root.CAMPAIGN3MC, data: root.CAMPAIGN_DATA }; o.world = root.WORLD3MC.make(o); o.delve = root.DELVE3MC.make(o); o.tenants = root.DELVEDATA3MC.tenants; maker = root.MAPDEEP3MC.make(o); } return maker; });
  // what lies in the rooms of the dungeon on the board; false when the rooms do not fit the seed any more
  function know() { const d = S.deep; if (!d) return null; knowing = deepMaker().then(m => { const o = m.open(d.seed, d.place); known = o && o.plan.rooms.length === d.rooms.length && o.plan.rooms.every((r, i) => r.name === d.rooms[i].name) ? o : false; }, () => { hint(T.deepFail); }).then(() => { knowing = null; if (pick && pick.k === 'room') choose(pick); else drawAll(); }); return knowing; }
  function drawDeep(place) {
    const field = $('seed'), b = $('drawDeep'), word = field.value.trim() || String(Math.floor(Math.random() * 1e9)); field.value = word; b.disabled = true; $('deepNote').textContent = T.cutting; return deepMaker().then(m => new Promise(f => root.setTimeout(() => f(m), 30))).then(m => {
      const o = m.open(word, place); if (!o) { $('deepNote').textContent = T.noDeep; return; } known = o; pick = null; choose(null, true); act(() => table.lay({ seed: o.seed, place: o.place, name: o.name, level: o.level, age: /^F/.test(o.era) ? 'F' : /^C/.test(o.era) ? 'C' : 'A', entry: o.entry, plan: o.plan })); $('deepNote').textContent = ''; leaf(false); hint(say('deepDone', { name: cap(o.name) })); fit(walls(extent), false, 72);
    }).catch(() => { $('deepNote').textContent = T.deepFail; }).then(() => { b.disabled = false; });
  }
  let storyOf = ''; function drawStory() {
    const box = $('deepMore'), o = S.deep && known, key = o ? o.seed + o.place : ''; if (storyOf === key) return; storyOf = key; box.textContent = ''; if (!o || !maker) return; const where = p => { const [x, y] = p.id.slice(2).split(',').map(Number); return !x && !y ? T.atStart : [y ? fill(y < 0 ? T.dirs.n : T.dirs.s, { n: Math.abs(y) }) : '', x ? fill(x > 0 ? T.dirs.e : T.dirs.w, { n: Math.abs(x) }) : ''].filter(Boolean).join(', '); };
    const list = maker.places(o.seed, 18), pickOne = h('select', {}, list.map(p => h('option', { value: p.id, text: cap(say('placeAt', { name: p.name.replace(/^the /, ''), level: p.level, where: where(p) })), selected: p.id === o.place }))); pickOne.addEventListener('change', () => { $('seed').value = o.seed; drawDeep(pickOne.value); }); const s = o.story, L = o.leader, para = x => (x ? h('p', { class: 'item', text: x }) : null);
    box.append(h('h3', { text: cap(o.name) }), h('p', { class: 'small', text: say('deepLine', { level: o.level, meaning: o.meaning }) }), h('label', {}, h('span', { text: T.others }), pickOne),
      h('details', { class: 'inner' }, h('summary', { text: T.story }), para([s.made, s.wrong].join(' ')), para([s.now, s.food, s.second].filter(Boolean).join(' ')), para(s.quarrel), para(say('storyLeader', { name: L.name, room: S.deep.rooms[L.room] ? S.deep.rooms[L.room].name : '' })), para(say('storyGreet', { text: L.greet })), para(say('storyRude', { text: L.rude })), para(say('storyWant', { text: L.want, gives: L.gives })), para(s.after), o.twist ? h('p', { class: 'item nums', text: say('storyTwist', { text: o.twist.truth, use: o.twist.use, more: o.twist.more }) }) : null),
      h('details', { class: 'inner' }, h('summary', { text: T.signs }), h('ul', { class: 'signs' }, Object.keys(T.signList).map(k => h('li', {}, sign({ foes: 'beast', things: 'thing', soul: 'person' }[k] || k), h('span', { text: T.signList[k] }))))));
  }
  $('drawDeep').onclick = () => drawDeep(); $('seed').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); drawDeep(); } });

  // ---- putting somebody on the board
  function seat(n) { const heroes = S.tokens.filter(t => t.kind === 'hero' && !shutOver(S, t)), last = heroes[heroes.length - 1], d = S.deep; if (last) return table.spotNear(last.x + 1, last.y, n); if (d) { const r = d.rooms[pick && pick.k === 'room' ? pick.i : d.entry]; return table.spotNear(r.x + Math.floor(r.w / 2), r.y + Math.floor(r.h / 2), n); } return table.spotNear(Math.floor(cam.x), Math.floor(cam.y), n); }
  const nextColour = () => COLOURS.find(c => !S.tokens.some(t => t.colour === c)) || COLOURS[S.nextId % COLOURS.length], heroNamed = n => S.tokens.find(t => t.kind === 'hero' && t.name === n);
  function bring(c) { const name = c.name || T.kinds.hero, was = heroNamed(name); if (was) { choose({ k: 'stone', id: was.id }); show(was.id); leaf(false); return; } const q = seat(1), colour = c.colour && !S.tokens.some(t => t.colour === c.colour) ? c.colour : nextColour(); let id = 0; act(() => (id = table.add(name, colour, c.hp, { x: q[0], y: q[1] })), say('arrived', { name })); choose({ k: 'stone', id }); show(id); leaf(false); }
  // the characters that the creator keeps in this browser: the one being made, then "My characters"
  function kept() { const out = [], add = w => { const c = characterOf(w); if (c && !out.some(q => q.name === c.name && q.level === c.level)) out.push(c); }; try { add(root.localStorage.getItem('3mc.character.v1')); } catch (e) { /* none */ } try { const l = JSON.parse(root.localStorage.getItem('3mc.characters.v1') || '[]'); if (Array.isArray(l)) l.slice(0, 30).forEach(x => x && add(x.text)); } catch (e) { /* none */ } return out.slice(0, 12); }
  let mineWas = '', mine = kept(); function drawMine() { const key = JSON.stringify([mine, mine.map(c => !!heroNamed(c.name || T.kinds.hero))]); if (key === mineWas) return; mineWas = key; const box = $('mine'); box.textContent = ''; if (!mine.length) box.append(h('p', { class: 'small', text: T.noneYet }), h('a', { class: 'makeit', href: 'creator.html', text: T.makeOne })); mine.forEach(c => { const e = stoneShape(), on = !!heroNamed(c.name || T.kinds.hero); dress(e, { id: 7, name: c.name || T.kinds.hero, colour: c.colour || COLOURS[1], hp: c.hp, hpMax: c.hp, pips: 3, kind: 'hero' }, { small: true }); e.style.setProperty('--sq', '44px'); box.append(h('button', { type: 'button', class: 'ghost', on: { click: () => bring(c) } }, e, h('b', { text: say('yoursOne', { name: c.name || T.kinds.hero, level: c.level }) }), h('small', { text: on ? T.onBoard : say('yoursHp', { hp: c.hp }) }))); }); }
  root.addEventListener('focus', () => { mine = kept(); drawMine(); }); const readFile = (input, f) => { const x = input.files && input.files[0]; input.value = ''; if (!x) return; const r = new root.FileReader(); r.onload = () => f(String(r.result), x); r.onerror = () => hint(T.badFile); r.readAsText(x); };
  $('friend').onchange = e => readFile(e.target, words => { const c = characterOf(words); if (c) bring(c); else hint(T.badChar); }); let kindNow = 'hero'; const kinds = kindRow(() => kindNow, k => { kindNow = k; }); $('nKind').replaceWith(kinds); kinds.id = 'nKind'; $('nColour').value = nextColour();
  $('newOne').onsubmit = e => { e.preventDefault(); let n = 1; while (S.tokens.some(t => t.name === say('stoneName', { n }))) n++; const q = seat(1), name = $('nName').value.trim() || say('stoneName', { n }); let id = 0; act(() => (id = table.add(name, $('nColour').value, $('nHp').value, { kind: kindNow, x: q[0], y: q[1] })), say('arrived', { name })); $('nName').value = ''; $('nColour').value = nextColour(); choose({ k: 'stone', id }); show(id); leaf(false); };

  // ---- the floor: a picture of his own, the grid, covers drawn with a finger
  $('picture').onchange = e => { const x = e.target.files && e.target.files[0]; e.target.value = ''; if (!x) return; const r = new root.FileReader(); r.onerror = () => hint(T.badPicture); r.onload = () => { const i = new root.Image(); i.onerror = () => hint(T.badPicture); i.onload = () => {
    let url = String(r.result), w = i.naturalWidth, t = i.naturalHeight; if (!w || !t) { hint(T.badPicture); return; } for (const [most, q] of [[2600, .86], [1900, .82], [1300, .78]]) { if (url.length < 1.5e6 && (most < 2600 || Math.max(w, t) <= 2600)) break; const k = Math.min(1, most / Math.max(w, t)), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = Math.round(w * k); c.height = Math.round(t * k); g.fillStyle = '#0d0906'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); try { url = c.toDataURL('image/jpeg', q); } catch (y) { break; } }      // small enough for this browser to keep
    const cols = S.grid.cols; if (act(() => table.setPicture(url, cols, clamp(Math.round(cols * t / w), 1, 200))) === false) { hint(T.badPicture); return; } known = null; leaf(false); fit(walls(extent)); }; i.src = String(r.result); }; r.readAsDataURL(x); };
  $('noPicture').onclick = () => act(() => table.setPicture(null)); $('lay').onclick = () => { act(() => table.setGrid($('cols').value, $('rows').value, S.grid.size)); fit(walls(extent)); };
  function covering(on) { hand.coverFrom = on ? b => { let id = 0; covering(false); act(() => (id = table.cover(b[0], b[1], b[2], b[3]))); choose({ k: 'cover', id }); } : null; view.classList.toggle('draw', on); $('cover').setAttribute('aria-pressed', String(on)); $('cover').textContent = on ? T.coverStop : T.cover; if (on) { leaf(false); choose(null); } hint(on ? T.coverHint : ''); }
  $('cover').onclick = () => covering(!hand.coverFrom); function drawCovers() { const box = $('covers'); box.textContent = ''; S.covers.filter(c => c.room === undefined).forEach((c, i) => box.append(h('button', { type: 'button', class: 'turn', on: { click: () => { choose({ k: 'cover', id: c.id }); near(c); leaf(false); } } }, sign(c.open ? 'eye' : 'shut'), h('span', { text: say('coverOne', { n: i + 1, w: c.w, h: c.h }) })))); }

  // ---- the players: a second window, or a link that is a picture of the moment
  $('window').onclick = () => { keep(); const w = root.open('map.html?players=1', '3mc-players'); hint(w ? '' : T.windowBlocked); };
  $('link').onclick = () => { if (!LINK) return; keep(); const url = LINK.linkOf(table.players(), String(root.location.href).split(/[?#]/)[0]), box = $('linkText'), told = ok => { $('linkNote').textContent = (ok ? T.linkMade : T.linkCopy) + (S.picture ? ' ' + T.linkPicture : ''); if (!ok) { box.focus(); box.select(); } }; box.value = url; $('linkBox').hidden = false; try { root.navigator.clipboard.writeText(url).then(() => told(true), () => told(false)); } catch (e) { told(false); } };
  // ---- keeping the table
  $('save').onclick = () => { const a = h('a', { href: root.URL.createObjectURL(new root.Blob([table.toText()], { type: 'application/json' })), download: '3mc-table.json' }); document.body.append(a); a.click(); a.remove(); root.setTimeout(() => root.URL.revokeObjectURL(a.href), 4000); };
  $('open').onchange = e => readFile(e.target, words => { const c = characterOf(words); if (c && !fromText(words)) { bring(c); return; } known = null; pick = null; if (act(() => table.load(words)) === false) { hint(T.badFile); return; } choose(null); $('seed').value = S.deep ? S.deep.seed : ''; leaf(false); fit(walls(extent)); hint(T.opened); });
  $('clear').onclick = () => { known = null; choose(null, true); act(() => table.clear(), T.cleared); $('seed').value = ''; leaf(false); fit(walls(extent)); };
  // ---- the dice of the site
  $('boxDice').addEventListener('toggle', () => { if (!$('boxDice').open || $('roller').firstChild) return; $('diceNote').textContent = T.diceWait; fetchAll(['creator.css', 'rules.js', 'roll.js', 'rollui.js']).then(() => { $('diceNote').textContent = ''; }, () => { $('diceNote').textContent = T.diceFail; }); });

  // ---- the bar, the leaf, the keys
  function leaf(on, id) { if (wide()) { if (id) { const e = $(id); if (e.tagName === 'DETAILS') e.open = true; if (on) e.scrollIntoView({ block: id === 'chosen' ? 'nearest' : 'start', behavior: CALM ? 'auto' : 'smooth' }); } return; } document.body.classList.toggle('leaf', on); $('bTools').setAttribute('aria-expanded', String(on)); if (on) { if (id && $(id).tagName === 'DETAILS') $(id).open = true; $('tools').scrollTop = id ? $(id).offsetTop - 62 : 0; } }
  const isLeaf = () => document.body.classList.contains('leaf'); $('bTools').onclick = () => leaf(!isLeaf()); $('back').onclick = () => { leaf(false); $('bTools').focus(); }; $('bWho').onclick = () => leaf(true, 'boxWho'); $('eWho').onclick = () => leaf(true, 'boxWho'); $('bPlayers').onclick = () => leaf(true, 'boxPlayers'); $('eDeep').onclick = () => { leaf(true, 'boxDeep'); $('seed').focus({ preventScroll: true }); };
  $('bUndo').onclick = () => { const was = S.deep ? S.deep.seed + S.deep.place : ''; act(() => table.undo(), T.undone); const now = S.deep ? S.deep.seed + S.deep.place : ''; if (was !== now) { known = null; $('seed').value = S.deep ? S.deep.seed : ''; drawAll(); fit(walls(extent)); } };
  $('bNext').onclick = () => { const id = act(() => table.next()); if (id) { choose({ k: 'stone', id }); show(id); } }; $('fight').onclick = () => { if (S.fight) act(() => table.endFight()); else { act(() => table.startFight()); const id = table.current(); if (id) { choose({ k: 'stone', id }); show(id); } } };
  $('zIn').onclick = () => zoomAt(W / 2, H / 2, 1.35); $('zOut').onclick = () => zoomAt(W / 2, H / 2, 1 / 1.35); $('zAll').onclick = () => fit(walls(extent));
  root.addEventListener('keydown', e => { if (e.key === 'Escape') { if (hand.coverFrom) covering(false); else if (isLeaf()) leaf(false); else choose(null); } else if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { e.preventDefault(); $('bUndo').click(); } });
  board.addEventListener('keydown', e => { const s = e.target.closest && e.target.closest('.stone'); if (!s) return; const id = Number(s.dataset.id), t = tokenOf(id), k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (k) { act(() => table.move(id, t.x + k[0], t.y + k[1])); show(id); } else if (e.key === 'Enter' || e.key === ' ') choose({ k: 'stone', id }); else return; e.preventDefault(); e.stopPropagation(); });
  const links = $('links'); T.links.forEach((l, i) => links.append(i ? ' \u00b7 ' : '', h('a', { href: l[0], text: l[1] }))); if (wide()) { $('boxDeep').open = !S.deep && !S.tokens.length; $('boxWho').open = true; }

  // ---- what a finger does here
  hand.stoneAt = p => { const hit = S.tokens.map(t => { const n = (t.wide || 1) / 2, d = Math.hypot(px(t.x + n) - p.x, py(t.y + n) - p.y); return { t, d, r: cam.z < 21 ? Math.max(n * cam.z + 3, 12) : Math.max(n * cam.z, 22) + 2 }; }).filter(q => q.d <= q.r).sort((a, b) => a.d - b.d); if (!hit.length) return null; if (hit.length > 1 && pick && pick.k === 'stone' && hit[1].d - hit[0].d < 6) { const i = hit.findIndex(q => q.t.id === pick.id); if (i >= 0) return hit[(i + 1) % hit.length].t; } return hit[0].t; };      // as large as a fingertip, but on the whole map a tap beside a stone means the room; two on one square: tap again for the other
  hand.tapStone = id => { leaf(false); choose({ k: 'stone', id }); }; hand.moveStone = (id, x, y) => { act(() => table.move(id, x, y)); choose({ k: 'stone', id }); };
  hand.tapGround = (x, y) => { leaf(false); const c = S.covers.filter(k => k.room === undefined && inside(k, x, y)).pop(); if (c) { choose({ k: 'cover', id: c.id }); return; } const i = S.deep ? S.deep.rooms.findIndex(r => inside({ x: r.x, y: r.y - 1, w: r.w, h: r.h + 1 }, x, y)) : -1; choose(i >= 0 ? { k: 'room', i } : null); };
  let q = null; try { q = new URLSearchParams(root.location.search).get('seed'); } catch (e) { q = null; } if (q && !S.deep) $('seed').value = q.slice(0, SEED_MAX);
  onFirst = () => fit(walls(extent), true); keep(); drawAll(); measure();
}
})(typeof window !== 'undefined' ? window : globalThis);
