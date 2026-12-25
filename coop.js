/* 3MC - coop by link: the game of the seed for two to four players. Pure logic, no page needed.
   Needs PLAY3MC (the solo game), SEED3MC, CAMPAIGN_DATA, RULES3MC, Roll3MC, PLAYTEXT3MC and COOPTEXT3MC.
   A game = a version, an id, the seed, the number of old languages it was made with, the players, their characters and the steps (each move with the dice it rolled).
   The link holds that and nothing else. Opening it plays the steps again: the same tale on every device.
   What is simplified is listed in SIMPLIFIES, and shown on the page. */
(function (root) {
'use strict';
const V = 1, NAME_MAX = 16, SEED_MAX = 60, MIN = 2, MAX = 4, STEPS_MAX = 2000;
const WAYS = ['force', 'wits', 'words'], WAY_NAME = { force: 'By force', wits: 'By wits', words: 'By words' };
const WAY_SCORES = { force: ['Strength', 'Agility'], wits: ['Awareness', 'Insight'], words: ['Charisma'] };
const FIRST = ['Charisma', 'Conviction'];
const CODE = { force: 'f', wits: 'w', words: 's', attack: 'a', guard: 'g', flee: 'r', own: 'o', look: 'l', seen: 'v' };
const BACK = {}; for (const k in CODE) BACK[CODE[k]] = k;
const SIMPLIFIES = [
  'There is no World Master at the table. The seed tells the campaign, and the dice decide. The rules of the solo game hold here too.',
  'The rulebook says little about a party in a game like this one. Each line below is the call of a World Master, and may change.',
  'The turn goes round the list of names, one move each. It does not start again at the top when a new encounter begins, so that everybody plays.',
  'The one who ends an encounter is the first to be seen in the next new place. The one seen last makes the first move there.',
  'An obstacle: the first move that wins gets everybody past it. Each player has three tries. When nobody has a try left, the task is lost.',
  'The repeat rule goes by player: a score you used here costs you 5, not your friends.',
  'A loss adds a tick to the clock of the place, whoever lost. While the clock is full, everybody rolls two dice and keeps the lower.',
  'Look around: once an encounter for each player. It does not end your turn. A win gives the higher of two dice to your own next roll.',
  'A fight is one fight for all who can stand. The Health Points of the beast are counted once for each of them.',
  'The one who chose force strikes first, in the same turn. A round is one move for each player in the fight.',
  'A blow rolls d20 + Agility with every weapon. An Ultra weapon rolls with Strength, and a Mechanical one adds Mind to Agility.',
  'Damage adds Agility for a Fast weapon, and Strength for a Strong or Ultra one. A Mid weapon adds the higher of the two.',
  'Damage adds Mind for an Arcane weapon and Spirit for a Divine one. Unarmed is d4 \u2212 1 and adds nothing, nor does a Mechanical one.',
  'The ceiling of your level holds the roll, never the damage. The other gifts of a weapon, such as +1 to hit, are not played.',
  'By force with no fight in it stays Strength or Agility, whichever is higher.',
  'When a round ends, the beast strikes one player: the last who hit it in this fight. If nobody did, the dice pick one.',
  'Guard helps only you. If the beast strikes you this round, it rolls two dice and keeps the lower.',
  'Your own move in a fight: if it wins, the beast strikes nobody this round. Your next blow then has the higher of two dice.',
  'Flee: you are out of this fight, and it costs a tick. The others fight on. When nobody is left in it, the fight is lost.',
  'A fight stops after five rounds. The side that lost the larger share of its Health Points gives ground. On equal shares it is you.',
  'A won fight counts for the one who hurt the beast most in it.',
  'At 0 Health Points you are down and only watch. When an encounter is won, you stand up again with 1 Health Point. All down: the tale ends.',
  'How a new place sees you: each player rolls once. The place rolls once for all of you. That roll is made when all have chosen.',
  'The best result of the party gives the welcome. If the worst is an affront, it adds one tick, never more. A helper gives the next roll of anyone two dice, the higher kept.',
  'The level of the places is the average level of the party, rounded up. Each player keeps the ceiling of their own level.',
  'A curse keeps the ceiling it gave. What it takes is not played. The sizes of the beasts are not played.',
  'The ending is one of the eight of the solo game. The rules below choose it, for the whole party.'
];
const ENDING_RULES = [
  'Everybody down: sacrifice if three or more tasks were held, otherwise defeat.',
  'Someone standing, with fewer than two tasks held: escape if anyone ever fled, otherwise defeat.',
  'The last encounter lost: escape if anyone fled in it, otherwise uncertain survival.',
  'The last encounter won, and a clock filled along the way: transformation.',
  'The last encounter won, and the party has less than half of its Health Points: sacrifice.',
  'Three or more tasks held: the way that won the most decides. Force is triumph, wits is revelation, words is negotiation. A tie goes to the latest.',
  'Otherwise: uncertain survival.'
];
const DICE_NOTES = [
  'The dice are rolled on the device of the one who moves, at the moment of the move. They are written into the link.',
  'A friend could open a link twice and roll again. The game cannot stop that.',
  'So it counts how often a turn was opened on that device before it was played. More than once, and the tale says so.',
  'Opening a turn twice is no crime. People do it to read again.'
];

// ---------- bytes and text: base64url, a checksum, and a small deflate and inflate of our own
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', ABCI = {}; for (let i = 0; i < 64; i++) ABCI[ABC[i]] = i;
function b64(bytes) { let s = ''; for (let i = 0; i < bytes.length; i += 3) { const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8) | (bytes[i + 2] || 0), k = Math.min(3, bytes.length - i); s += ABC[n >> 18] + ABC[(n >> 12) & 63] + (k > 1 ? ABC[(n >> 6) & 63] : '') + (k > 2 ? ABC[n & 63] : ''); } return s; }
function unb64(s) { const out = []; let b = 0, n = 0; for (const c of s) { const v = ABCI[c]; if (v === undefined) throw new Error('a sign that does not belong in a link'); b = ((b << 6) | v) & 0xffffff; n += 6; if (n >= 8) { n -= 8; out.push((b >> n) & 255); } } return new Uint8Array(out); }
const utf8 = s => (typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(s) : new Uint8Array(Buffer.from(s, 'utf8')));
function fromUtf8(b) {
  let s = ''; for (let i = 0; i < b.length;) { const c = b[i++], more = c < 128 ? 0 : c >= 240 ? 3 : c >= 224 ? 2 : c >= 192 ? 1 : -1; if (more < 0 || i + more > b.length) throw new Error('broken text');
    let p = more === 0 ? c : c & (63 >> more); for (let k = 0; k < more; k++) p = (p << 6) | (b[i++] & 63); if (p > 0x10ffff) throw new Error('broken text'); s += String.fromCodePoint(p); } return s;
}
function check(text) { let h = 0x811c9dc5; for (const b of utf8(text)) { h ^= b; h = Math.imul(h, 16777619) >>> 0; } return ('000000' + h.toString(36)).slice(-7); }
const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
function deflate(src) {                           // one block with the fixed codes: for a browser that cannot do it itself
  const out = []; let b = 0, n = 0;
  const put = (v, k) => { b |= v << n; n += k; while (n >= 8) { out.push(b & 255); b >>>= 8; n -= 8; } };
  const code = (v, k) => { let r = 0; for (let i = 0; i < k; i++) r = (r << 1) | ((v >> i) & 1); put(r, k); };
  const lit = v => { if (v < 144) code(48 + v, 8); else if (v < 256) code(400 + v - 144, 9); else if (v < 280) code(v - 256, 7); else code(192 + v - 280, 8); };
  const last = {}; put(1, 1); put(1, 2);
  for (let i = 0; i < src.length;) {
    let best = 0, at = 0; const key = src[i] + ',' + src[i + 1] + ',' + src[i + 2], list = last[key] || (last[key] = []);
    if (i + 2 < src.length) for (let q = list.length - 1, t = 0; q >= 0 && t < 40; q--, t++) { const j = list[q]; if (i - j > 32000) break; let l = 0; while (l < 258 && i + l < src.length && src[j + l] === src[i + l]) l++; if (l > best) { best = l; at = j; } }
    if (best >= 3) {
      let a = LB.length - 1; while (LB[a] > best) a--; lit(257 + a); put(best - LB[a], LX[a]);
      let c = DB.length - 1; while (DB[c] > i - at) c--; code(c, 5); put(i - at - DB[c], DX[c]);
    } else { best = 1; lit(src[i]); }
    for (let k = 0; k < best; k++) { const kk = src[i + k] + ',' + src[i + k + 1] + ',' + src[i + k + 2]; (last[kk] || (last[kk] = [])).push(i + k); }
    i += best;
  }
  lit(256); if (n) put(0, 8 - n); return new Uint8Array(out);
}
function inflate(src, cap) {                      // any deflate text, with a limit on what may come out of it
  let at = 0, b = 0, n = 0; const out = [], bad = () => { throw new Error('the link is cut or changed'); };
  const bits = k => { while (n < k) { if (at >= src.length) bad(); b |= src[at++] << n; n += 8; } const v = b & ((1 << k) - 1); b >>>= k; n -= k; return v; };
  const tree = lens => { const count = new Array(16).fill(0), next = new Array(16).fill(0), map = {}; lens.forEach(l => { count[l]++; }); count[0] = 0; let c = 0; for (let i = 1; i < 16; i++) { c = (c + count[i - 1]) << 1; next[i] = c; } lens.forEach((l, i) => { if (l) map[l * 65536 + next[l]++] = i; }); return map; };
  const read = t => { let c = 0; for (let l = 1; l < 16; l++) { c = (c << 1) | bits(1); const v = t[l * 65536 + c]; if (v !== undefined) return v; } return bad(); };
  const fl = []; for (let i = 0; i < 288; i++) fl.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
  for (let end = 0; !end;) {
    end = bits(1); const type = bits(2); let L, D;
    if (type === 0) { b = 0; n = 0; if (at + 4 > src.length) bad(); const len = src[at] | (src[at + 1] << 8); at += 4; if (at + len > src.length || out.length + len > cap) bad(); for (let i = 0; i < len; i++) out.push(src[at++]); continue; }
    if (type === 1) { L = tree(fl); D = tree(new Array(30).fill(5)); }
    else if (type === 2) {
      const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, cl = new Array(19).fill(0), order = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]; for (let i = 0; i < hc; i++) cl[order[i]] = bits(3);
      const C = tree(cl), lens = []; while (lens.length < hl + hd) { const s = read(C); if (s < 16) lens.push(s); else { if (s === 16 && !lens.length) bad(); const v = s === 16 ? lens[lens.length - 1] : 0, k = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); for (let i = 0; i < k; i++) lens.push(v); } }
      if (lens.length > hl + hd) bad(); L = tree(lens.slice(0, hl)); D = tree(lens.slice(hl));
    } else bad();
    for (;;) {
      const s = read(L); if (s === 256) break; if (s < 256) { out.push(s); if (out.length > cap) bad(); continue; }
      if (s > 285) bad(); const len = LB[s - 257] + bits(LX[s - 257]), c = read(D); if (c > 29) bad(); const d = DB[c] + bits(DX[c]); if (d > out.length || out.length + len > cap) bad();
      for (let i = 0; i < len; i++) out.push(out[out.length - d]);
    }
  }
  return new Uint8Array(out);
}
async function squeeze(bytes) {
  if (typeof CompressionStream === 'function' && typeof Response === 'function') {
    try { const cs = new CompressionStream('deflate-raw'), w = cs.writable.getWriter(); w.write(bytes); w.close(); return new Uint8Array(await new Response(cs.readable).arrayBuffer()); } catch (e) {}
  }
  return deflate(bytes);
}

function make(dep) {
  const P = dep.play, S = dep.seed, DATA = dep.data, R = dep.rules, T = dep.text, K = dep.words, C = R.core, X = dep.roll.make(R, Math.random);
  const SCORES = P.SCORES, ASPECTS = P.ASPECTS, TRIES = P.TRIES, ROUNDS = P.ROUNDS, OPEN = P.OPEN, OWN_MAX = P.OWN_MAX, NUMBERS = SCORES.concat(ASPECTS), CLASSES = C.weapons.classes.map(w => w.class);
  const TOTAL = (C.core_roll && C.core_roll.max_total) || 33, TOP = 25, WARN_AT = 2, TAB = DATA.tables || {};
  // the names of places are drawn from a list of old languages, and that list can grow. A game keeps the number it began with and is always told with that many
  const LANGS = (DATA.names && DATA.names.languages || []).length, plays = {}; plays[LANGS] = P;
  function playOf(l) {
    if (plays[l]) return plays[l]; if (!(Number.isInteger(l) && l >= 1 && l <= LANGS) || !P.make) throw new Error('another list of old languages');
    const names = Object.assign({}, DATA.names, { languages: DATA.names.languages.slice(0, l) });
    return (plays[l] = P.make({ seed: S, campaign: dep.campaign, data: Object.assign({}, DATA, { names: names }), rules: R, roll: dep.roll, text: T, guide: null, engine: dep.engine || null }));
  }
  let FEED = null;                                // the dice of a saved step, while a game is played again

  // ---------- small helpers
  const lowerFirst = s => s.charAt(0).toLowerCase() + s.slice(1), upperFirst = s => { s = String(s == null ? '' : s); return s.charAt(0).toUpperCase() + s.slice(1); };
  const plus = n => (n < 0 ? '\u2212' : '+') + Math.abs(n), num = v => { const n = parseInt(String(v).replace('+', ''), 10); return isNaN(n) ? null : n; };
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] != null ? String(v[k]) : ''));
  const quoted = (t, stop) => '\u201c' + t + '\u201d' + (stop && !/[.!?\u2026]$/.test(t) ? '.' : ''), fits = t => t.length <= 60;
  const andList = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1], times = n => n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times';
  const ixOf = (list, test) => (list || []).findIndex(test), firstPart = s => String(s == null ? '' : s).split(',')[0].trim();
  const cleanName = t => Array.from(P.ownText(t).replace(/\s+/g, ' ')).slice(0, NAME_MAX).join('').trim();
  const cleanSeed = t => { const s = Array.from(String(t == null ? '' : t)).slice(0, SEED_MAX).join(''); return s || '0'; };

  // ---------- the character, cut down to what the game reads, as a short list
  function cut(ch) {
    const a = [ch.name, ch.level, SCORES.map(s => ch.scores[s] || 0), ch.aspects ? ASPECTS.map(x => ch.aspects[x] || 0) : 0, CLASSES.indexOf(ch.weapon), ch.absorb || 0, ch.agi || 0, ch.evade || 0, ch.curse || 0, ch.outfit || 0, ch.helm ? 1 : 0, ch.people || 0];
    while (a.length > 5 && !a[a.length - 1]) a.pop();
    return a;
  }
  function uncut(a) {
    if (!Array.isArray(a) || !Array.isArray(a[2]) || a[2].length !== SCORES.length) throw new Error('a character is not whole');
    const scores = {}; SCORES.forEach((s, i) => { scores[s] = a[2][i]; });
    const c = { name: a[0], level: a[1], scores: scores, weapon: CLASSES[a[4]] || null, absorb: Number(a[5]) || 0, agi: Number(a[6]) || 0, evade: Number(a[7]) || 0, curse: Number(a[8]) || 0, outfit: Number(a[9]) || 0, helm: !!a[10], people: a[11] || '' };
    if (Array.isArray(a[3])) { c.aspects = {}; ASPECTS.forEach((x, i) => { c.aspects[x] = a[3][i]; }); }
    return P.character(c);
  }

  // ---------- a game: plain data. It starts when every player is in
  function start(seed, names, input, rnd) {
    names = (names || []).map(cleanName);
    if (names.length < MIN || names.length > MAX) throw new Error('A coop game is for ' + MIN + ' to ' + MAX + ' players.');
    if (names.some(n => !n)) throw new Error('Give every player a name.');
    if (new Set(names.map(n => n.toLowerCase())).size !== names.length) throw new Error('Two players have the same name. Give each a different one.');
    let id = ''; for (let i = 0; i < 6; i++) id += '0123456789abcdefghijklmnopqrstuvwxyz'[Math.floor((rnd || Math.random)() * 36)];
    return join({ v: V, i: id, s: cleanSeed(seed), l: LANGS, n: names, c: names.map(() => 0), m: [] }, 0, input);
  }
  function join(g, p, input) {
    if (!(p >= 0 && p < g.n.length)) throw new Error('That player is not in this game.');
    if (g.c[p]) throw new Error(g.n[p] + ' is already in.');
    const c = g.c.slice(); c[p] = cut(P.character(input)); c[p] = cut(uncut(c[p]));
    return Object.assign({}, g, { c: c });
  }
  const free = g => g.n.map((n, i) => i).filter(i => !g.c[i]), full = g => !free(g).length;
  const key = g => g.i + '.' + check(g.l + '|' + g.s + '|' + g.n.join('|'));

  // ---------- steps as short text: a sign for the move, the score, the dice; the words of own moves stand in their own list
  function packStep(s) { return CODE[s.c] + (s.c === 'own' ? NUMBERS.indexOf(s.s).toString(36) : s.c === 'seen' ? (s.s ? FIRST.indexOf(s.s) : '-') : '') + s.d.map(d => d.toString(36)).join('') + (s.o > 1 ? '*' + Math.min(35, s.o).toString(36) : ''); }
  function pack(g) {
    const o = [g.v, g.i, g.s, g.l, g.n, g.c], own = g.m.filter(s => s.c === 'own').map(s => s.t);
    if (g.m.length) o.push(g.m.map(packStep).join(',')); if (own.length) o.push(own);
    return JSON.stringify(o);
  }
  function unpack(text) {
    const o = JSON.parse(text), bad = w => { throw new Error(w); };
    if (!Array.isArray(o)) bad('not a game');
    if (o[0] !== V) { const e = new Error('another version'); e.version = true; throw e; }
    const g = { v: V, i: o[1], s: o[2], l: o[3], n: o[4], c: o[5], m: [] }, own = o[7] || []; let k = 0;
    if (typeof g.i !== 'string' || !/^[0-9a-z]{6}$/.test(g.i) || typeof g.s !== 'string' || g.s !== cleanSeed(g.s)) bad('no seed');
    playOf(g.l);
    if (!Array.isArray(g.n) || g.n.length < MIN || g.n.length > MAX || g.n.some(n => typeof n !== 'string' || !n || n !== cleanName(n)) || new Set(g.n.map(n => n.toLowerCase())).size !== g.n.length) bad('no players');
    if (!Array.isArray(g.c) || g.c.length !== g.n.length) bad('no characters');
    g.c = g.c.map(c => (c === 0 ? 0 : cut(uncut(c))));
    if (o[6]) {
      if (typeof o[6] !== 'string' || !full(g)) bad('no moves');
      const list = o[6].split(','); if (list.length > STEPS_MAX) bad('too many moves');
      for (const t of list) {
        const m = /^([fwsagrolv])([0-9a-z-]*)(?:\*([0-9a-z]))?$/.exec(t); if (!m) bad('a move nobody can read');
        const s = { c: BACK[m[1]], d: [] }; let r = m[2];
        if (s.c === 'own') { s.s = NUMBERS[parseInt(r[0], 36)]; s.t = own[k++]; r = r.slice(1); if (typeof s.t !== 'string') bad('a move without its words'); }
        if (s.c === 'seen') { s.s = r[0] === '-' ? '' : FIRST[Number(r[0])]; r = r.slice(1); if (s.s === undefined) bad('a look without a score'); }
        s.d = Array.from(r).map(x => parseInt(x, 36)); if (s.d.some(x => !(x >= 1))) bad('a die without a number');
        if (m[3]) s.o = parseInt(m[3], 36); g.m.push(s);
      }
    }
    return g;
  }
  // the text of a link: the version, a checksum of seven signs, then the packed game
  const toText = async g => { const t = pack(g); return String(V) + check(t) + b64(await squeeze(utf8(t))); };
  const toTextOwn = g => { const t = pack(g); return String(V) + check(t) + b64(deflate(utf8(t))); };
  const BROKEN = 'This link is cut or changed. Ask for it again, and copy all of it.', OTHER = 'This link comes from another version of the game. Reload the page and open the link again.';
  const fromText = text => read(text).game;
  function read(text) {                           // the game of a link and its state (none before every player is in), or an error with one plain sentence
    let g, st = null; text = String(text == null ? '' : text).trim();
    if (!text) throw new Error(BROKEN);
    if (/^\d[0-9a-z]{7}[\w-]+$/.test(text) && text[0] !== String(V)) throw new Error(OTHER);
    let t; try { t = fromUtf8(inflate(unb64(text.slice(8)), 400000)); if (check(t) !== text.slice(1, 8)) throw new Error('changed'); } catch (e) { throw new Error(BROKEN); }
    try { g = unpack(t); if (full(g)) st = replay(g); } catch (e) { throw new Error(OTHER); }
    return { game: g, st: st };
  }
  // how two games of the same key stand to each other, seen from the kept one: 'same', 'newer' and 'older' (the one that came in), 'join' (both can be put together), 'fork'
  function relate(kept, came) {
    const a = kept.m.map(packStep), b = came.m.map(packStep), words = (g, i) => (g.m[i].c === 'own' ? g.m[i].t : ''), sameC = i => JSON.stringify(kept.c[i]) === JSON.stringify(came.c[i]);
    const clash = kept.n.map((n, i) => i).filter(i => kept.c[i] && came.c[i] && !sameC(i)); if (clash.length) return { how: 'fork', at: -1, player: clash[0] };
    const more = came.c.some((c, i) => c && !kept.c[i]), less = kept.c.some((c, i) => c && !came.c[i]);
    if (more && less) return { how: 'join' };
    for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i] || words(kept, i) !== words(came, i)) return { how: 'fork', at: i };
    if (more || b.length > a.length) return { how: 'newer' };
    return { how: less || a.length > b.length ? 'older' : 'same' };
  }
  const merge = (a, b) => Object.assign({}, a, { c: a.c.map((c, i) => c || b.c[i]) });

  // ---------- the state: made from the game each time, never sent
  const vOf = st => st.view || (st.view = { seed: st.seed, char: { level: st.level }, at: 0 });
  const playIn = st => playOf(st.langs), camp = st => playIn(st).campaignOf(vOf(st)), scene = (st, i) => playIn(st).scene(vOf(st), i == null ? st.at : i), world = st => playIn(st).world(vOf(st));
  const zoneIx = st => st.at % camp(st).zones.length, zone = st => camp(st).zones[zoneIx(st)], beastOf = z => (z && z.beasts && z.beasts[0]) || null;
  const ticksMax = z => { const m = /of\s+(\d+)\s+ticks/i.exec((z && z.clock) || ''); return m ? Number(m[1]) : 4; };
  const clockFull = st => st.clocks[zoneIx(st)] >= ticksMax(zone(st)), ceil = lv => X.ceiling(lv), ceilOf = ch => ceil(ch.level) + (ch.curse || 0);
  const N = st => st.names.length, up = (st, p) => st.hp[p] > 0, standing = st => st.names.map((n, i) => i).filter(i => up(st, i));
  const next = (st, p, ok) => { for (let k = 1; k <= N(st); k++) { const q = (p + k) % N(st); if (ok(q)) return q; } return -1; };
  let memo = { seed: null, d: null };              // the named draws of the seed in hand
  function pick(st, name, list, k) { if (!list || !list.length) return ''; const dk = name + '|' + list.length; if (memo.seed !== st.seed) memo = { seed: st.seed, d: {} }; if (memo.d[dk] == null) memo.d[dk] = S.draw(st.seed, 'tell ' + name, list.length); return list[(memo.d[dk] + (k || 0)) % list.length]; }
  const words = (st, x) => Object.assign({}, st.at < st.of ? scene(st) : world(st), x);
  const say = (st, name, list, x, k) => fill(pick(st, name, list, k == null ? st.steps.length : k), words(st, x));
  const by = (st, p, x) => Object.assign({ name: st.names[p] }, x);
  function put(st, k, t, x) { if (!t) return null; const e = Object.assign({ k: k, t: t, n: st.steps.length, p: st.mover }, x); st.log.push(e); return e; }

  // ---------- the numbers of a character
  function scoreFor(ch, way) { let name = WAY_SCORES[way][0]; for (const s of WAY_SCORES[way]) if ((ch.scores[s] || 0) > (ch.scores[name] || 0)) name = s; const value = ch.scores[name] || 0; return { name: name, value: value, bonus: Math.min(value, ceilOf(ch)) }; }
  // the blow, by the rulebook: d20 + Agility with every weapon; Ultra rolls with Strength; Mechanical adds Mind to Agility. The ceiling of the player holds it
  const aspect = (ch, a) => (ch.aspects && ch.aspects[a]) || 0, num0 = (ch, s) => ch.scores[s] || 0;
  function hitOf(ch) {
    const h = ch.weapon === 'Ultra' ? { name: 'Strength', what: 'Strength', value: num0(ch, 'Strength') } : ch.weapon === 'Mechanical' ? { name: 'Agility', what: 'Agility and Mind', value: num0(ch, 'Agility') + aspect(ch, 'Mind') } : { name: 'Agility', what: 'Agility', value: num0(ch, 'Agility') };
    h.bonus = Math.min(h.value, ceilOf(ch)); return h;
  }
  // what the damage adds to the dice of the weapon; the ceiling never holds it. Unarmed (d4 - 1) and Mechanical add nothing
  function hurtOf(ch) {
    const st2 = num0(ch, 'Strength'), ag = num0(ch, 'Agility'), of = (what, value) => ({ what: what, value: value });
    switch (ch.weapon) { case 'Fast': return of('Agility', ag); case 'Mid': return ag > st2 ? of('Agility', ag) : of('Strength', st2); case 'Strong': case 'Ultra': return of('Strength', st2); case 'Arcane': return of('Mind', aspect(ch, 'Mind')); case 'Divine': return of('Spirit', aspect(ch, 'Spirit')); }
    return of('', 0);
  }
  const hurtText = ch => { const d = P.weaponDice(ch.weapon).replace(/\s*-\s*/g, ' \u2212 '), h = hurtOf(ch); return d + (h.what ? ' ' + plus(h.value) + ' (' + h.what + ')' : ''); };
  const blowLine = ch => { const h = hitOf(ch); return 'In a fight here: d20 ' + plus(h.bonus) + ' (' + h.what + ') to hit, and ' + hurtText(ch) + ' for damage.'; };
  function answerOf(ch) { const ev = (ch.scores.Agility || 0) + (ch.agi || 0) + (ch.evade || 0), ab = ch.absorb || 0, a = ab > ev ? { name: 'Absorb', number: ab } : { name: 'Evade', number: ev }; a.bonus = Math.min(a.number, ceilOf(ch)); return a; }
  function beastAnswer(b) { const ab = num(b.Absorb), ev = num(b.Evade); return ev != null && (ab == null || ev > ab) ? { name: 'Evade', number: ev } : { name: 'Absorb', number: ab == null ? 0 : ab }; }
  // the character as the solo game must see it for the first look of a place: the zone at the level of the party, the scores under the ceiling of the player
  function lookView(st, p) {
    const ch = st.ch[p], own = ceilOf(ch), scores = {}; for (const s of SCORES) scores[s] = Math.min(ch.scores[s] || 0, own);
    return { seed: st.seed, at: st.at, char: Object.assign({}, ch, { level: st.level, scores: scores, curse: Math.max(0, own - ceil(st.level)) }) };
  }
  const usesOf = (st, p, s) => st.usedBy[p][s] || 0, use = (st, p, s) => (st.usedBy[p][s] = usesOf(st, p, s) + 1);
  const edgeOf = (st, p) => !!(st.edge[p] || st.help), takeEdge = (st, p) => { const e = edgeOf(st, p); st.edge[p] = false; st.help = false; return e; };
  const fightUse = (st, p) => (st.fight && st.fight.n[p]) || usesOf(st, p, hitOf(st.ch[p]).name) + 1;

  // ---------- the dice: every die is written into the step that rolled it
  function die(st, rng, sides) {
    let v; if (FEED) { if (!FEED.length) throw new Error('the dice of the link run out'); v = Number(FEED.pop()); if (!(v >= 1 && v <= sides)) throw new Error('a die of the link has no such side'); } else v = 1 + Math.floor(rng() * sides);
    v = Math.min(sides, Math.max(1, Math.floor(v))); st.steps[st.steps.length - 1].d.push(v); return v;
  }
  function rollOff(st, rng, spec) { const hand = () => ({ get length() { return 1; }, pop: () => die(st, rng, 20) }); return X.rollOff(Object.assign({}, spec[0], { deck: hand() }), Object.assign({}, spec[1], { deck: hand() }), 'cards'); }
  const me = (st, p, value, n, adv) => ({ level: st.ch[p].level, raised: st.ch[p].curse || 0, number: value, attackNo: n, dis: clockFull(st), adv: !!adv });
  const groundSpec = (st, p, value, n, adv) => { const z = zone(st); return [me(st, p, value, n, adv), { level: z.level, number: ceil(z.level), answer: 'Absorb' }]; };
  const strikeSpec = (st, p, value, n, adv) => { const b = beastOf(zone(st)); return [me(st, p, value, n, adv), { level: b.level, number: beastAnswer(b).number, answer: 'Absorb' }]; };
  const foeSpec = (st, p, guard, adv) => { const b = beastOf(zone(st)), m = me(st, p, answerOf(st.ch[p]).number, 1, adv); return [{ level: b.level, number: num(b.Attack) || 0, dis: !!guard }, { level: m.level, raised: m.raised, number: m.number, answer: 'Absorb', dis: m.dis, adv: m.adv }]; };
  function rollExpr(st, rng, expr) {
    const dice = []; let total = 0, m; const s = String(expr).replace(/\s+/g, '').replace(/\u2212/g, '-'), re = /([+-]?)(?:(\d*)d(\d+)|(\d+))/g;
    while ((m = re.exec(s))) { const sg = m[1] === '-' ? -1 : 1; if (m[3]) { const k = m[2] ? Number(m[2]) : 1; for (let i = 0; i < k; i++) { const v = die(st, rng, Number(m[3])); dice.push(v); total += sg * v; } } else total += sg * Number(m[4]); }
    return { dice: dice, total: total };
  }
  const diceMax = expr => { let t = 0, m; const s = String(expr).replace(/\s+/g, '').replace(/\u2212/g, '-'), re = /([+-]?)(?:(\d*)d(\d+)|(\d+))/g; while ((m = re.exec(s))) { const sg = m[1] === '-' ? -1 : 1, k = m[2] ? Number(m[2]) : 1; if (m[3]) t += sg > 0 ? k * Number(m[3]) : -k; else t += sg * Number(m[4]); } return Math.max(0, t); };
  const sideOf = (s, name, what) => ({ name: name, what: what, dice: s.dice.slice(), die: s.die, num: s.num, step: s.step, adv: s.adv, total: s.total });
  const sideText = s => s.name + ' (' + s.what + '): ' + (s.dice.length > 1 ? s.dice.join(' and ') + ', keep ' + s.die : s.die) + ' ' + (s.num < 0 ? '\u2212' : '+') + ' ' + Math.abs(s.num) + (s.step ? ' ' + (s.step < 0 ? '\u2212' : '+') + ' ' + Math.abs(s.step) : '') + ' = ' + s.total;
  const putSides = (st, a, b, win, why) => put(st, 'roll', sideText(a) + '. ' + sideText(b) + '. ' + upperFirst(why) + '.', { a: a, b: b, win: win ? 'a' : 'b', why: why });
  const putRoll = (st, r, a, aw, b, bw) => putSides(st, sideOf(r.attack, a, aw), sideOf(r.answer, b, bw), r.win === 'attack', r.why);
  const clean = r => r.win === 'attack' && r.attack.total - r.answer.total >= OPEN;

  // ---------- the clock of a place
  function tick(st, kind) {
    const zi = zoneIx(st), max = ticksMax(zone(st)), before = st.clocks[zi];
    if (before >= max) { put(st, 'num', 'The clock is already full: ' + max + ' of ' + max + '.'); return; }
    st.clocks[zi] = before + 1; put(st, 'text', say(st, 'clock ' + kind, T.clock[kind])); put(st, 'num', 'Clock: ' + st.clocks[zi] + ' of ' + max + '.');
    if (st.clocks[zi] >= max) { st.came[zi] = true; put(st, 'text', say(st, 'clock hazard', T.clock.hazard)); }
    else if (st.clocks[zi] === WARN_AT && before < WARN_AT) { put(st, 'text', say(st, 'clock warn', T.clock.warn) + (st.safeTold ? '' : ' ' + say(st, 'safe warn', T.safe.warn))); st.safeTold = true; }
  }
  function calm(st) { const zi = zoneIx(st); if (st.clocks[zi] <= 0) return; st.clocks[zi]--; put(st, 'text', say(st, 'clock calm', T.clock.calm)); put(st, 'num', 'Clock: ' + st.clocks[zi] + ' of ' + ticksMax(zone(st)) + '.'); }

  // ---------- the tale
  function opening(st) {
    const c = camp(st), w = world(st), join2 = a => a.filter(Boolean).join(' '), pk = (n, l) => pick(st, n, l, 0);
    put(st, 'title', 'The campaign of the seed \u201c' + st.seed + '\u201d', { own: [st.seed] });
    put(st, 'text', join2([fill(pk('together', K.together), { names: andList(st.names) }), 'In this tale, \u201cyou\u201d means all of you.']));
    put(st, 'text', st.names.map((n, p) => { const ch = st.ch[p], who = ch.name.replace(/^The /, 'the '); return fill(who === n || ch.name === n ? K.plain : K.plays, { name: n, who: who, level: ch.level, hp: st.max[p] }); }).join(' '), { part: 'party' });
    put(st, 'text', join2(['This is the ' + c.era + '.', c.look ? pk('look', T.look[c.look.tone]) : '', pk('arch', w.arch.land)]));
    put(st, 'text', join2([pk('weather land', w.weather.land), c.ground ? pk('soil', T.soil[c.ground.ground]) : '']));
    put(st, 'text', join2([fill(pk('people', T.people), w), c.alignment ? pk('order', T.order[c.alignment.order]) : '', c.alignment ? pk('heart', T.heart[c.alignment.heart]) : '']));
    if (c.history) {
      const hi = ixOf(TAB.history_d20, e => e.what === c.history.what); let d = String(c.history.detail || ''), hs = pk('history', T.history[hi] || T.history_other);
      if (hi === 0) d = d.replace(/^an? /i, ''); if (/\{detail\}/.test(hs) && !d) hs = pk('history plain', T.history_other); put(st, 'text', fill(hs, { detail: d }));
    }
    const si = (TAB.start_area || []).indexOf(c.start_area), ti = ixOf(TAB.campaign_tone, x => !!c.tone && x.tone === c.tone.tone);
    put(st, 'text', join2([pk('start', K.start[si] || K.start_other), c.start_name ? fill(pk('start name', T.start_name), { start: c.start_name.name, startmeaning: firstPart(c.start_name.meaning) }) : '']));
    put(st, 'text', join2([pk('hook event', w.hook.event), fill(pk('hook close', T.hook_close), w), pk('tone', T.tone[ti])]), { part: 'hook' });
  }
  const beastLine = (b, hp) => b.kind + ', level ' + b.level + ': Attack ' + b.Attack + ', damage ' + b.damage + ', Absorb ' + b.Absorb + ', Evade ' + b.Evade + ', ' + hp + ' Health Points against all of you.';
  function thread(st) {
    const c = camp(st), r = st.results[st.results.length - 1], pz = c.zones[r.zone], pb = beastOf(pz), k = st.at, v = { prev: pz && pz.name ? pz.name.name : 'the last place', pbeast: pb ? pb.kind : 'beast', name: r.p != null ? st.names[r.p] : '' };
    const short = r.own && fits(r.own.t), kind = !r.won ? 'lost' : r.own ? (short ? 'own' : 'own_plain') : r.way, out = []; if (r.own) v.own = quoted(r.own.t, true);
    out.push(fill(pick(st, 'thread ' + kind, K.thread[kind], k), v));
    st.names.forEach((n, p) => { if (!up(st, p)) out.push(fill(pick(st, 'thread down', K.thread.down, k + p), { name: n })); else if (st.hp[p] * 2 < st.max[p]) out.push(fill(pick(st, 'thread badly', K.thread.badly, k + p), { name: n })); });
    if (st.clocks[r.zone] >= WARN_AT) out.push(fill(pick(st, 'thread awake', T.thread.awake, k), v));
    put(st, 'text', out.join(' '), Object.assign({ part: 'thread' }, r.won && short ? { own: [r.own.t] } : null));
  }
  function arrive(st, who) {                      // who: the player who moved last, or -1 at the start
    const c = camp(st), z = zone(st), zi = zoneIx(st), b = beastOf(z), sc = scene(st), w = world(st), k = st.at, hp = b ? Math.max(1, num(b.HP) || 1) * standing(st).length : 0;
    st.tries = st.names.map(() => 0); st.usedBy = st.names.map(() => ({})); st.looked = st.names.map(() => false); st.edge = st.names.map(() => false); st.help = false; st.fight = null; st.fledHere = 0; st.safeTold = false;
    st.beast = b ? { hp: hp, max: hp } : null;
    put(st, 'head', 'Encounter ' + sc.n + ' of ' + sc.of + ': ' + sc.zone);
    if (st.results.length) thread(st);
    if (!st.twist && (st.twistDue || st.at === st.of - 2)) { st.twist = true; put(st, 'text', pick(st, 'catalyst', T.catalyst[(TAB.catalysts || []).indexOf(c.catalyst)] || T.catalyst_other, k), { part: 'catalyst' }); }
    const here = [];
    if (sc.back) {
      const was = st.results.filter(r => r.zone === zi).pop(), won = !!(was && was.won), ticks = st.clocks[zi], ci = ticks >= ticksMax(z) ? T.back.clock.length - 1 : Math.min(ticks, T.back.clock.length - 2);
      put(st, 'text', fill(pick(st, 'back ' + (won ? 'won' : 'lost'), won ? T.back.won : T.back.lost, k), Object.assign({}, sc, { way: won ? was.way : '' })) + ' ' + pick(st, 'back clock ' + ci, T.back.clock[ci], k), { part: 'where' });
      here.push(fill(pick(st, 'back beast', won && was.way === 'force' ? T.back.beaten : T.back.there, k), sc));
    } else { put(st, 'text', [sc.arrive, sc.place, sc.weather, sc.mood].filter(Boolean).join(' '), { part: 'where' }); here.push(sc.who); }
    if (st.at === w.rumourAt && sc.rumour && st.rumourZone == null) { here.push(fill(pick(st, 'rumour told', T.rumour.told, k), sc)); st.rumourZone = zi; st.rumourShown = false; }
    if (st.hp.some((h, p) => h < st.max[p])) { here.push(fill(pick(st, 'safe hurt', T.safe.hurt, k), sc)); st.safeTold = true; }
    put(st, 'text', here.join(' '), { part: 'who' });
    if (!st.seen[zi]) {
      st.seen[zi] = true; st.phase = 'door'; st.doors = []; st.turn = who >= 0 && up(st, who) ? who : next(st, who < 0 ? N(st) - 1 : who, q => up(st, q));
      put(st, 'sub', T.allure.title); put(st, 'text', fill(pick(st, 'allure scene', T.allure.scene, k), sc), { part: 'door' }); put(st, 'ask', pick(st, 'door ask', K.door.ask, k));
      const d = playIn(st).door(lookView(st, st.turn)); put(st, 'num', 'The place will roll d20 ' + plus(d.place) + ', never above ' + TOP + ': ceiling ' + plus(d.cap) + ', Sense of the ' + sc.beast + ' ' + plus(d.sharp) + '.');
    } else { st.turn = next(st, who < 0 ? N(st) - 1 : who, q => up(st, q)); meet(st); }
  }
  function meet(st) {
    const z = zone(st), b = beastOf(z), sc = scene(st), k = st.at; st.phase = 'choose';
    put(st, 'text', sc.want + ' ' + sc.block, { part: 'want' });
    put(st, 'ask', pick(st, 'ways', T.ways, k) + ' By force: ' + lowerFirst(sc.acts.force) + '. By wits: ' + lowerFirst(sc.acts.wits) + '. By words: ' + lowerFirst(sc.acts.words) + '. ' + pick(st, 'ways own', T.ways_own, k), { part: 'ways' });
    if (sc.saying) put(st, 'saying', sc.saying);
    if (b) put(st, 'num', beastLine(b, st.beast.hp));
    put(st, 'num', 'The place is level ' + z.level + ' and rolls d20 ' + plus(ceil(z.level)) + '. Clock: ' + st.clocks[zoneIx(st)] + ' of ' + ticksMax(z) + '.');
  }
  // the act of a way, as told of a player: when it works, and after "tries to"
  function actOf(st, i, way) {
    const c = camp(st), obj = c.chain[i].objective, sc = scene(st, i), solo = (T.act[obj] || T.act_other)[way] || T.act_other[way], j = solo.findIndex(l => fill(l, sc) === sc.acts[way]);
    const mine = ((K.act[obj] || K.act_other)[way] || [])[j]; if (mine) return { did: fill(mine[0], sc), to: fill(mine[1], sc) };
    return { did: 'does it: ' + lowerFirst(sc.acts[way]), to: lowerFirst(sc.acts[way]) };
  }

  // ---------- the end of an encounter
  function advance(st, p) { st.at++; st.fight = null; st.beast = null; if (st.at >= st.of) finish(st); else arrive(st, p); }
  function wonIt(st, p, way, isClean, own) {
    st.results.push(Object.assign({ won: true, way: way, clean: !!isClean, p: p, zone: zoneIx(st), at: st.at, fled: st.fledHere, fell: false }, own ? { own: own } : {}));
    st.best[p].wins.push({ at: st.at, zone: zoneIx(st), way: way, clean: !!isClean, own: own || null });
    if (st.streak.way === way) st.streak.n++; else st.streak = { way: way, n: 1 }; if (!st.twist && st.streak.n >= 2) st.twistDue = true;
    st.names.forEach((n, q) => { if (!up(st, q)) { st.hp[q] = 1; put(st, 'text', say(st, 'fight up', K.fight.up, by(st, q), st.steps.length + q), { up: q }); } });
    advance(st, st.mover);
  }
  function lostTry(st, p) {
    const q = next(st, p, x => up(st, x) && st.tries[x] < TRIES);
    if (q < 0) { st.results.push({ won: false, way: null, clean: false, p: null, zone: zoneIx(st), at: st.at, fled: st.fledHere, fell: false }); st.streak = { way: null, n: 0 }; put(st, 'text', say(st, 'lost', K.lost)); advance(st, p); return; }
    st.phase = 'choose'; st.turn = q; const left = Math.max(0, TRIES - st.tries[p]);
    put(st, 'ask', say(st, 'again', T.again) + (up(st, p) ? ' ' + fill(K.left[Math.min(left, K.left.length - 1)], by(st, p)) : ''));
  }
  function rumourCheck(st) { if (st.rumourZone === zoneIx(st) && st.rumourShown === false) { st.rumourShown = true; put(st, 'text', say(st, 'rumour wrong', T.rumour.wrong), { part: 'rumour' }); } }
  const doneLine = st => { const o = camp(st).chain[st.at].objective; return pick(st, 'done ' + o, T.done[o] || T.done_other, st.at); };

  // ---------- how a place sees each player: all choose first, then the place rolls once for all of them
  function judge(d, score, mine, its) {
    const a = Math.min(TOTAL, mine + d[score] + d.outfit), p = Math.min(TOP, its + d.place), diff = a - p, win = mine === 20 || diff > 0;
    return { a: a, p: p, by: diff, win: win, kind: win ? (d.wonder || mine === 20 || diff >= OPEN ? 'admired' : 'welcome') : d.wonder ? 'wary' : diff <= -OPEN ? 'affront' : 'stranger' };
  }
  function seen(st, p, s, rng) {
    const d = playIn(st).door(lookView(st, p)), o = { p: p, s: s, dice: [], m: 0, d: d }, k = st.steps.length;
    put(st, 'you', fill(s ? K.you.seen : K.you.unseen, by(st, p, { score: s })));
    if (s) {
      o.dice = d.home ? [die(st, rng, 20), die(st, rng, 20)] : [die(st, rng, 20)]; o.m = Math.max.apply(null, o.dice);
      put(st, 'text', [d.home ? say(st, 'door home', K.door.home, by(st, p)) : d.wonder ? say(st, 'door strange', K.door.strange, by(st, p)) : '', st.ch[p].helm ? say(st, 'door helm', K.door.helm, by(st, p)) : '', next(st, p, x => up(st, x) && x !== p && !st.doors.some(y => y.p === x)) >= 0 ? say(st, 'door wait', K.door.wait, by(st, p), k) : ''].filter(Boolean).join(' '), { part: 'seen' });
      put(st, 'num', st.names[p] + ' rolled ' + o.dice.join(' and ') + (o.dice.length > 1 ? ', keeps ' + o.m : '') + '. With ' + s + ' ' + plus(d[s]) + ' and outfit ' + plus(d.outfit) + ': ' + Math.min(TOTAL, o.m + d[s] + d.outfit) + '.');
    } else put(st, 'text', say(st, 'door slip', K.door.slip, by(st, p)), { part: 'seen' });
    st.doors.push(o);
    const q = next(st, p, x => up(st, x) && !st.doors.some(y => y.p === x)); if (q >= 0) { st.turn = q; return; }
    const shown = st.doors.filter(x => x.s), sc = scene(st), b = beastOf(zone(st)), z = zone(st); let rank = 0, worst = false, true1 = false;
    if (!shown.length) put(st, 'text', say(st, 'door unseen', K.door.unseen), { part: 'party' });
    else {
      put(st, 'text', K.door.roll.map(l => fill(l, sc))[0]); const its = die(st, rng, 20), RANK = { affront: 1, stranger: 2, cowed: 3, welcome: 4, admired: 5 }, NAMES = { stranger: 'a stranger', affront: 'an affront', welcome: 'welcome', admired: 'admired', wary: 'no welcome' };
      shown.forEach((x, j) => {
        const r = judge(x.d, x.s, x.m, its), nm = st.names[x.p]; let kind = r.kind;
        putSides(st, { name: nm, what: x.s + (x.d.outfit ? ' and outfit' : ''), dice: x.dice, die: x.m, num: x.d[x.s], step: x.d.outfit, adv: x.dice.length > 1 ? 1 : 0, total: r.a }, { name: 'The place', what: 'level ' + z.level + (x.d.sharp ? ' and Sense' : '') + (its + x.d.place > TOP ? ', never above ' + TOP : ''), dice: [its], die: its, num: x.d.cap, step: x.d.sharp, adv: 0, total: r.p }, r.win,
          (x.m === 20 && r.by < OPEN ? 'a natural 20' : r.by === 0 ? 'a tie goes to the place' : r.win ? r.a + ' beats ' + r.p : r.p + ' beats ' + r.a) + ': ' + NAMES[kind]);
        if (kind === 'wary') {
          put(st, 'text', say(st, 'door nerve', K.door.nerve, by(st, x.p), k + j)); const m2 = die(st, rng, 20), i2 = die(st, rng, 20), a = Math.min(TOTAL, m2 + x.d.Charisma), c = Math.min(TOTAL, i2 + x.d.nerve);
          putSides(st, { name: nm, what: 'Charisma', dice: [m2], die: m2, num: x.d.Charisma, step: 0, adv: 0, total: a }, { name: 'The ' + sc.beast, what: 'Nerve', dice: [i2], die: i2, num: x.d.nerve, step: 0, adv: 0, total: c }, a > c, a > c ? a + ' beats ' + c : a === c ? 'a tie goes to the ' + sc.beast : c + ' beats ' + a); kind = a > c ? 'cowed' : 'affront';
        }
        put(st, 'text', say(st, 'door ' + kind, K.door[kind], by(st, x.p), k + j), { part: 'allure', look: kind }); st.looks.push({ p: x.p, zone: zoneIx(st), kind: kind });
        rank = Math.max(rank, RANK[kind]); if (kind === 'affront') worst = true; if (r.win) true1 = true;
      });
      const top = rank === 5 ? 'admired' : rank === 4 ? 'welcome' : 'none'; if (rank === 5) st.help = true;
      put(st, 'text', say(st, 'door best ' + top, K.door['best_' + top]), { part: 'party', best: top });
      if (true1) { if (st.rumourZone === zoneIx(st) && st.rumourShown === false) rumourCheck(st); else if (sc.rumour && st.rumourZone !== zoneIx(st)) put(st, 'text', say(st, 'allure rumour', T.allure.rumour) + ' ' + say(st, 'rumour wrong', T.rumour.wrong), { part: 'truth' }); }
      if (worst) tick(st, 'affront');
    }
    st.turn = p; meet(st);
  }

  // ---------- the moves
  function choose(st, p, way, rng) {
    const b = beastOf(zone(st)), sc = way === 'force' && b && st.beast ? hitOf(st.ch[p]) : scoreFor(st.ch[p], way), a = actOf(st, st.at, way), sn = scene(st); st.tries[p]++; st.best[p].tries++;
    const n = use(st, p, sc.name); put(st, 'you', fill(K.you.ways, by(st, p, { way: WAY_NAME[way].toLowerCase(), act: lowerFirst(sn.acts[way]) })));
    if (way === 'force' && b && st.beast) {
      const all = st.names.map((x, i) => up(st, i)); st.phase = 'fight';
      st.fight = { round: 1, hp0: st.hp.slice(), foe0: st.beast.hp, by: p, all: all, in: all.slice(), acted: all.map(() => false), guard: all.map(() => false), adv: all.map(() => false), n: all.map(() => 0), dealt: all.map(() => 0), hits: [], calm: false }; st.fight.n[p] = n;
      put(st, 'text', say(st, 'fight start', K.fight.start, by(st, p))); tick(st, 'loud'); put(st, 'ask', fill(K.fight.round, { round: 1, rounds: ROUNDS, beast: b.kind })); return;
    }
    if (way === 'force') tick(st, 'loud');
    const r = rollOff(st, rng, groundSpec(st, p, sc.value, n, takeEdge(st, p))), c = clean(r); putRoll(st, r, st.names[p], sc.name, 'The ground', 'level ' + zone(st).level);
    if (r.win === 'attack') {
      put(st, 'text', st.names[p] + ' ' + a.did + '. ' + doneLine(st) + (c ? ' ' + say(st, 'clean ' + way, T.clean[way]) : ''), { part: 'win' }); if (c && way !== 'force') calm(st); rumourCheck(st); wonIt(st, p, way, c);
    } else { put(st, 'text', fill(K.tries, by(st, p, { act: a.to })) + ' ' + say(st, 'fail ' + way, K.fail[way], by(st, p)), { part: 'loss' }); tick(st, 'tick'); rumourCheck(st); lostTry(st, p); }
  }
  function readOwn(st, p, m) {
    const t = P.ownText(m.t), sc = P.ownList(st.ch[p]).find(o => o.name === m.s);
    if (!t) throw new Error(P.EMPTY); if (Array.from(t).length > OWN_MAX) throw new Error('Keep it to ' + OWN_MAX + ' characters.'); if (!sc) throw new Error('Choose a score of the list.');
    return { t: t, sc: sc };
  }
  const beginOwn = (st, p, o) => { put(st, 'you', fill(K.you.own, by(st, p, { score: o.sc.name, own: quoted(o.t) })), { own: [o.t] }); return use(st, p, o.sc.name); };
  function ownMove(st, p, o, rng) {
    st.tries[p]++; st.best[p].tries++; const n = beginOwn(st, p, o), r = rollOff(st, rng, groundSpec(st, p, o.sc.value, n, takeEdge(st, p))), c = clean(r), win = r.win === 'attack', kind = c ? 'clean' : win ? 'win' : 'loss';
    putRoll(st, r, st.names[p], o.sc.name, 'The ground', 'level ' + zone(st).level); put(st, 'text', say(st, 'own ' + kind, K.own[kind], by(st, p)) + (win ? ' ' + doneLine(st) : ''), { part: win ? 'win' : 'loss' });
    if (c) calm(st); if (!win) tick(st, 'tick'); rumourCheck(st); if (win) wonIt(st, p, o.sc.way, c, { t: o.t, s: o.sc.name }); else lostTry(st, p);
  }
  function lookAround(st, p, rng) {
    st.looked[p] = true; put(st, 'you', fill(K.you.look, by(st, p))); const sn = scene(st), r = rollOff(st, rng, groundSpec(st, p, st.ch[p].scores.Awareness || 0, 1, false)); putRoll(st, r, st.names[p], 'Awareness', 'The ground', 'level ' + zone(st).level);
    if (r.win === 'attack') {
      st.edge[p] = true; st.best[p].looks.push(zoneIx(st));
      if (st.rumourZone === zoneIx(st) && st.rumourShown === false) rumourCheck(st);
      else { const safe = !st.safeTold && S.draw(st.seed, 'tell look ' + (st.at + 1), 2) === 0; if (safe) st.safeTold = true; put(st, 'text', safe ? say(st, 'look safe', T.scout.safe) : say(st, 'look sign ' + sn.beast, T.scout.sign[sn.beast] || T.scout.sign_other), { part: 'look' }); }
      put(st, 'text', say(st, 'look edge', K.scout.edge, by(st, p)), { part: 'edge' });
    } else { put(st, 'text', say(st, 'look loss', K.scout.loss, by(st, p)), { part: 'look' }); tick(st, 'tick'); }
  }

  // ---------- a fight: every player in it has one move a round, then the beast strikes one of them
  function fightAct(st, p, id, o, rng) {
    const b = beastOf(zone(st)), f = st.fight, tell = (kind, x) => say(st, 'fight ' + kind, K.fight[kind], by(st, p, x)); f.acted[p] = true;
    if (o) {
      const n = beginOwn(st, p, o), r = rollOff(st, rng, strikeSpec(st, p, o.sc.value, n, takeEdge(st, p))), win = r.win === 'attack', c = clean(r); putRoll(st, r, st.names[p], o.sc.name, 'The ' + b.kind, beastAnswer(b).name);
      put(st, 'text', tell(c ? 'own_clean' : win ? 'own_win' : 'own_loss') + (win && f.round < ROUNDS ? ' ' + tell('own_open') : ''), { part: win ? 'own win' : 'own loss' }); if (win) { f.calm = true; f.adv[p] = true; }
    } else {
      put(st, 'you', fill(K.you[id], by(st, p, { beast: b.kind })));
      if (id === 'flee') { st.fled++; st.fledHere++; f.in[p] = false; put(st, 'text', tell('flee')); tick(st, 'tick'); }
      else if (id === 'guard') { f.guard[p] = true; put(st, 'text', tell('guard')); }
      else {
        const sc = hitOf(st.ch[p]), more = hurtOf(st.ch[p]); if (!f.n[p]) f.n[p] = use(st, p, sc.name);
        const e = takeEdge(st, p), adv = e || f.adv[p]; f.adv[p] = false; const r = rollOff(st, rng, strikeSpec(st, p, sc.value, f.n[p], adv)); putRoll(st, r, st.names[p], sc.what, 'The ' + b.kind, beastAnswer(b).name);
        if (r.win === 'attack') {
          const wd = P.weaponDice(st.ch[p].weapon), d = rollExpr(st, rng, wd), dmg = Math.min(st.beast.hp, Math.max(0, d.total + more.value)); st.beast.hp -= dmg; f.dealt[p] += dmg; st.best[p].dealt += dmg; f.hits = f.hits.filter(x => x !== p).concat(p);
          if (dmg > st.best[p].hit) { st.best[p].hit = dmg; st.best[p].hitZone = zoneIx(st); }
          put(st, 'text', tell('hit', { dmg: dmg })); put(st, 'num', 'Damage: ' + hurtText(st.ch[p]) + (d.dice.length ? ' (dice: ' + d.dice.join(', ') + ')' : '') + '. The ' + b.kind + ': ' + st.beast.hp + ' of ' + st.beast.max + ' Health Points.');
          if (st.beast.hp <= 0) { put(st, 'text', tell('last') + ' ' + say(st, 'fight foe_down', T.fight.foe_down) + ' ' + doneLine(st), { part: 'win' }); const h = hero(f, p); st.fight = null; rumourCheck(st); wonIt(st, h, 'force', clean(r)); return; }
        } else put(st, 'text', tell('miss'));
      }
    }
    rumourCheck(st);
    const q = next(st, p, x => f.in[x] && up(st, x) && !f.acted[x]); if (q >= 0) { st.turn = q; return; }
    roundEnd(st, p, rng);
  }
  const hero = (f, p) => { let h = p; f.dealt.forEach((d, i) => { if (d > f.dealt[h]) h = i; }); return h; };       // the one who hurt the beast most, the last mover on a tie
  function roundEnd(st, p, rng) {
    const b = beastOf(zone(st)), f = st.fight, inIt = () => st.names.map((n, i) => i).filter(i => f.in[i] && up(st, i)); let list = inIt();
    if (list.length && !f.calm) {
      const last = f.hits.filter(x => list.indexOf(x) >= 0).pop(), t = last != null ? last : list.length > 1 ? list[die(st, rng, list.length) - 1] : list[0], tell = (kind, x) => say(st, 'fight ' + kind, K.fight[kind], by(st, t, x));
      if (st.names.length > 1 && f.all.filter(Boolean).length > 1) put(st, 'text', tell(last != null ? 'aim_last' : 'aim_any'), { part: 'aim', aim: t });
      const r = rollOff(st, rng, foeSpec(st, t, f.guard[t], takeEdge(st, t))); putRoll(st, r, 'The ' + b.kind, 'Attack', st.names[t], answerOf(st.ch[t]).name); st.best[t].faced.push(zoneIx(st));
      if (r.win === 'attack') {
        const d = rollExpr(st, rng, b.damage), dmg = Math.max(0, d.total); st.hp[t] = Math.max(0, st.hp[t] - dmg); put(st, 'text', tell('foe_hit', { dmg: dmg })); put(st, 'num', 'Damage: ' + b.damage + (d.dice.length ? ' (dice: ' + d.dice.join(', ') + ')' : '') + '. ' + st.names[t] + ': ' + st.hp[t] + ' of ' + st.max[t] + ' Health Points.');
        if (!up(st, t)) { f.in[t] = false; put(st, 'text', tell('down')); }
      } else put(st, 'text', tell('foe_miss'));
      if (!standing(st).length) { put(st, 'text', pick(st, 'all down', K.all_down, st.at)); st.results.push({ won: false, way: null, clean: false, p: null, zone: zoneIx(st), at: st.at, fled: st.fledHere, fell: true }); st.fight = null; finish(st); return; }
      list = inIt();
    }
    if (!list.length) { put(st, 'text', say(st, 'fight over', K.fight.over)); if (f.in.some((x, i) => f.all[i] && !up(st, i))) tick(st, 'tick'); st.fight = null; lostTry(st, p); return; }
    f.round++;
    if (f.round > ROUNDS) {
      const foeLost = f.foe0 - st.beast.hp, max = st.max.reduce((s, m, i) => s + (f.all[i] ? m : 0), 0), lost = f.hp0.reduce((s, h, i) => s + (f.all[i] ? h - st.hp[i] : 0), 0), yields = foeLost * max > lost * st.beast.max;
      put(st, 'text', fill(pick(st, 'fight yield', yields ? T.fight.foe_yields : T.fight.you_yield, st.steps.length), words(st, { rounds: ROUNDS })) + (yields ? ' ' + doneLine(st) : ''), { part: yields ? 'win' : 'loss' });
      put(st, 'num', 'After ' + ROUNDS + ' rounds: the ' + b.kind + ' lost ' + foeLost + ' of ' + st.beast.max + ' Health Points, you lost ' + lost + ' of ' + max + '.'); st.fight = null;
      if (yields) wonIt(st, hero(f, p), 'force', false); else { tick(st, 'tick'); lostTry(st, p); } return;
    }
    f.acted = f.acted.map(() => false); f.guard = f.guard.map(() => false); f.calm = false; st.turn = next(st, p, x => f.in[x] && up(st, x)); put(st, 'ask', fill(K.fight.round, { round: f.round, rounds: ROUNDS, beast: b.kind }));
  }

  // ---------- one move of the player whose turn it is. Checked first; then the step is written and played
  function act(st, m, rng, opened) {
    m = typeof m === 'string' ? { c: m } : m; if (!m || !st || st.phase === 'end') throw new Error('The tale is over.');
    const p = st.turn, ok = { door: ['seen'], choose: WAYS.concat('own', 'look'), fight: ['attack', 'guard', 'flee', 'own'] }[st.phase]; let o = null; if (ok.indexOf(m.c) < 0) throw new Error('That move is not open now.');
    if (m.c === 'seen' && m.s && FIRST.indexOf(m.s) < 0) throw new Error('Charisma, Conviction, or nothing at all.'); if (m.c === 'look' && st.looked[p]) throw new Error('You already looked around here.');
    if (m.c === 'own') o = readOwn(st, p, m);
    rng = rng || Math.random; const step = { c: m.c, d: [] }; if (m.c === 'seen') step.s = m.s || ''; if (o) { step.s = o.sc.name; step.t = o.t; } if (opened > 1) step.o = Math.min(35, Math.floor(opened));
    st.steps.push(step); st.mover = p; st.moves.push(p); if (step.o) put(st, 'opened', fill(K.opened, by(st, p, { n: step.o })), { opened: step.o });
    if (m.c === 'seen') seen(st, p, step.s, rng); else if (m.c === 'look') lookAround(st, p, rng); else if (st.phase === 'fight') fightAct(st, p, m.c, o, rng); else if (o) ownMove(st, p, o, rng); else choose(st, p, m.c, rng);
    return st;
  }
  function replay(g) {
    if (!full(g)) throw new Error('not every player is in');
    const ch = g.c.map(uncut), st = { seed: g.s, langs: g.l, names: g.n.slice(), ch: ch, max: ch.map(c => P.hpMaxOf(c)), level: Math.max(1, Math.min(30, Math.ceil(ch.reduce((s, c) => s + c.level, 0) / ch.length))), at: 0, phase: 'choose', turn: 0, mover: -1, moves: [],
      seen: {}, doors: [], looks: [], results: [], fled: 0, streak: { way: null, n: 0 }, twist: false, twistDue: false, rumourZone: null, rumourShown: false, steps: [], log: [], end: null };
    st.hp = st.max.slice(); st.best = ch.map(() => ({ wins: [], tries: 0, dealt: 0, hit: 0, hitZone: 0, looks: [], faced: [] })); const c = camp(st); st.of = c.chain.length; st.clocks = c.zones.map(() => 0); st.came = c.zones.map(() => false);
    opening(st); arrive(st, -1);
    for (const s of g.m) { FEED = s.d.slice().reverse(); try { act(st, s, null, s.o); if (FEED.length) throw new Error('dice left over in a move'); } finally { FEED = null; } }
    return st;
  }
  // a move in a game: a new game and its state; the old ones stay as they were
  function move(g, m, rng, opened) { const st = replay(g); act(st, m, rng, opened); return { game: Object.assign({}, g, { m: st.steps.slice() }), st: st }; }

  // ---------- what the player whose turn it is can do: the buttons. With "guide", the exact chances too
  const dice2 = (dis, adv) => dis && adv ? ', one die (the better and the worse cancel)' : dis ? ', two dice, the lower kept' : adv ? ', two dice, the higher kept' : '';
  const chance = (spec, what) => { const o = P.odds(spec); return P.pct(o.win, o.of) + what; };
  function ways(st, guide) {
    if (st.phase === 'end') return []; const p = st.turn, ch = st.ch[p], full1 = clockFull(st);
    if (st.phase === 'door') {
      const v = lookView(st, p), d = playIn(st).door(v);
      return FIRST.map(s => { const o = guide ? playIn(st).allureOdds(v, s) : null; return { id: 'seen-' + s.toLowerCase(), go: { c: 'seen', s: s }, act: 'With ' + s + ' ' + plus(d[s] + d.outfit), label: (s === 'Charisma' ? 'Let them like you' : 'Let them believe you') + (d.home ? ', two dice, the higher kept' : ''), warn: '',
        guide: o && 'Guide: ' + P.pct(o.win, o.of) + ' to be welcome' + (o.wonder ? ', and then you are admired' : ' or better, ' + P.pct(o.admired, o.of) + ' to be admired') + '; ' + P.pct(o.affront, o.of) + ' to give an affront.' }; })
        .concat([{ id: 'seen-none', go: { c: 'seen', s: '' }, quiet: true, act: 'Slip in unseen', label: 'No roll, and nothing comes of it', warn: '', guide: null }]);
    }
    const b = beastOf(zone(st)), edge = edgeOf(st, p);
    if (st.phase === 'choose') {
      const sn = scene(st), last = st.clocks[zoneIx(st)] + 1 >= ticksMax(zone(st));
      return WAYS.map(w => {
        const fight = w === 'force' && !!b && !!st.beast, sc = fight ? hitOf(ch) : scoreFor(ch, w), n = usesOf(st, p, sc.name) + 1, rep = X.repeat(n, false, false); let g = null;
        const after = spec => { if (w === 'force' && last) for (const s of spec) if (s.raised !== undefined) s.dis = true; return spec; };      // force adds its tick before the first roll
        if (guide) { if (fight) g = 'Guide: a fight is several rolls. Each blow of yours lands ' + chance(after(strikeSpec(st, p, sc.value, n, false)), '') + (edge ? ' (the first ' + chance(after(strikeSpec(st, p, sc.value, n, true)), ')') : '') + '. If it strikes you, it lands ' + chance(after(foeSpec(st, p, false, false)), '.');
          else { const o = P.odds(after(groundSpec(st, p, sc.value, n, edge))); g = 'Guide: ' + P.pct(o.win, o.of) + ' to win, ' + P.pct(o.clean, o.of) + ' to win clean.'; } }
        return { id: w, go: { c: w }, score: sc.name, fight: fight, act: sn.acts[w] + '.', label: WAY_NAME[w] + ': ' + (sc.what || sc.name) + ' ' + plus(sc.bonus) + (rep.step ? ', ' + plus(rep.step) + ' (you used it here)' : '') + dice2(full1 || rep.dis, edge) + (fight ? '. A fight for all of you.' : ''),
          warn: fight && diceMax(b.damage) >= st.hp[p] ? 'One good blow from the ' + b.kind + ' could take you down.' : '', guide: g };
      });
    }
    const f = st.fight, sc = hitOf(ch), a = answerOf(ch), n = fightUse(st, p), rep = X.repeat(n, false, false), adv = edge || f.adv[p];
    return [
      { id: 'attack', go: { c: 'attack' }, act: 'Strike the ' + b.kind + '.', label: 'Attack: ' + sc.what + ' ' + plus(sc.bonus) + (rep.step ? ', ' + plus(rep.step) + ' (you used it here)' : '') + dice2(full1 || rep.dis, adv) + '. Damage ' + hurtText(ch) + '. The last to hit it is its target.', warn: diceMax(b.damage) >= st.hp[p] ? 'One good blow from the ' + b.kind + ' could take you down.' : '', guide: guide ? 'Guide: your blow lands ' + chance(strikeSpec(st, p, sc.value, n, adv), '.') : null },
      { id: 'guard', go: { c: 'guard' }, act: 'Guard against the ' + b.kind + '.', label: 'Guard: ' + a.name + ' ' + plus(a.bonus) + dice2(full1, edge) + '. If it strikes you, it keeps the lower of two dice.', warn: '', guide: guide ? 'Guide: if it strikes you, it lands ' + chance(foeSpec(st, p, true, edge), '') + ' instead of ' + chance(foeSpec(st, p, false, edge), '.') : null },
      { id: 'flee', go: { c: 'flee' }, act: 'Run from the fight.', label: 'Flee: it always works. It costs a tick, and the others fight on.', warn: '', guide: null }
    ];
  }
  function own(st, guide) {
    if (st.phase !== 'choose' && st.phase !== 'fight') return null; const p = st.turn, fight = st.phase === 'fight', b = beastOf(zone(st)), full1 = clockFull(st), edge = edgeOf(st, p);
    const list = P.ownList(st.ch[p]).map(o => { const n = usesOf(st, p, o.name) + 1, rep = X.repeat(n, false, false), c = guide ? P.odds((fight ? strikeSpec : groundSpec)(st, p, o.value, n, edge)) : null; return { name: o.name, kind: o.kind, bonus: o.bonus, way: o.way, label: o.name + ' ' + plus(o.bonus) + (rep.step ? ', ' + plus(rep.step) + ' (used here)' : ''), dice: dice2(full1 || rep.dis, edge), guide: c ? 'Guide: ' + o.name + ' has ' + P.pct(c.win, c.of) + ' to win, ' + P.pct(c.clean, c.of) + ' to win clean.' : null }; });
    return { list: list, max: OWN_MAX, best: list.reduce((a, x) => (x.bonus > a.bonus ? x : a), list[0]).name, about: fight ? 'Your score against the ' + b.kind + '. Win: it strikes nobody this round, and your next blow has the higher of two dice.' : 'Your score against the ground. It is one of your tries. Win, and you are all past it.' };
  }
  function look(st, guide) {
    if (st.phase !== 'choose' || st.looked[st.turn]) return null; const p = st.turn, v = st.ch[p].scores.Awareness || 0;
    return { id: 'look', go: { c: 'look' }, act: 'Look around first.', label: 'Awareness ' + plus(Math.min(v, ceilOf(st.ch[p]))) + dice2(clockFull(st), false) + '. Win: your next roll here takes the higher of two dice. Lose: one tick. Your turn goes on.', guide: guide ? 'Guide: ' + chance(groundSpec(st, p, v, 1, false), ' to win.') : null };
  }

  // ---------- the ending: the eight of the solo game, for the whole party
  function finish(st) {
    const res = st.results, held = res.filter(r => r.won), wonN = held.length, dead = !standing(st).length, cnt = { force: 0, wits: 0, words: 0 }, lastR = res.length >= st.of ? res[st.of - 1] : null; held.forEach(r => { cnt[r.way]++; }); let kind, rule;
    const sum = l => l.reduce((a, b) => a + b, 0);
    if (dead) { kind = wonN >= 3 ? 'sacrifice' : 'defeat'; rule = 1; }
    else if (wonN < 2) { kind = st.fled > 0 ? 'escape' : 'defeat'; rule = 2; }
    else if (!(lastR && lastR.won)) { kind = lastR && lastR.fled ? 'escape' : 'uncertain survival'; rule = 3; }
    else if (st.came.some(Boolean)) { kind = 'transformation'; rule = 4; }
    else if (sum(st.hp) * 2 < sum(st.max)) { kind = 'sacrifice'; rule = 5; }
    else if (wonN >= 3) { const top = Math.max(cnt.force, cnt.wits, cnt.words); let way = null; for (let i = held.length - 1; i >= 0 && !way; i--) if (cnt[held[i].way] === top) way = held[i].way; kind = { force: 'triumph', wits: 'revelation', words: 'negotiation' }[way]; rule = 6; }
    else { kind = 'uncertain survival'; rule = 7; }
    st.phase = 'end'; st.fight = null; st.turn = -1; st.end = { kind: kind, rule: rule, why: ENDING_RULES[rule - 1] };
    const v = Object.assign({}, world(st), { won: wonN, of: st.of }), c = camp(st);
    put(st, 'head', 'The ending: ' + kind);
    put(st, 'end', fill(pick(st, 'end ' + kind, T.end[kind], 0), v) + ' ' + fill(pick(st, 'tally', T.tally, 0), v), { kind: kind });
    st.names.forEach((n, p) => { const b = bestOf(st, p, c); put(st, 'best', b.t, Object.assign({ who: p }, b.own ? { own: [b.own] } : {})); });
    put(st, 'num', res.map((r, i) => (i + 1) + '. ' + c.chain[i].objective + ' in ' + scene(st, i).zone + ': ' + (r.won ? 'held ' + WAY_NAME[r.way].toLowerCase() + ', by ' + st.names[r.p] + (r.clean ? ', clean' : '') : r.fell ? 'everybody fell' : 'lost') + (r.fled ? ' (fled ' + times(r.fled) + ')' : '') + '.').join(' ') + ' Health Points at the end: ' + st.names.map((n, p) => n + ' ' + st.hp[p] + ' of ' + st.max[p]).join(', ') + '.');
    put(st, 'num', 'Why this ending (rule ' + rule + ' of ' + ENDING_RULES.length + '): ' + ENDING_RULES[rule - 1]);
  }
  function bestOf(st, p, c) {                     // what this player did best: a win (a clean one first), a hard blow, a look, a first impression, standing in front, trying
    const b = st.best[p], z = i => (c.zones[i].name ? c.zones[i].name.name : 'one place'), kindOf = i => (beastOf(c.zones[i]) || { kind: 'beast' }).kind, line = (kind, zi, x) => fill(pick(st, 'best ' + kind, K.best[kind], p), Object.assign({ name: st.names[p], zone: z(zi), beast: kindOf(zi) }, x));
    const w = b.wins.find(x => x.clean && x.own) || b.wins.find(x => x.clean) || b.wins.find(x => x.own) || b.wins[0];
    if (w && w.own) return fits(w.own.t) ? { t: line('own', w.zone, { own: quoted(w.own.t, true) }), own: w.own.t } : { t: line('own_plain', w.zone) };
    if (w) return { t: line(w.way, w.zone) };
    const l = st.looks.filter(x => x.p === p), good = l.find(x => x.kind === 'admired') || l.find(x => x.kind === 'cowed');
    if (b.hit) return { t: line('dealt', b.hitZone, { dmg: b.hit }) }; if (good) return { t: line(good.kind, good.zone) }; if (b.looks.length) return { t: line('look', b.looks[0]) }; if (b.faced.length) return { t: line('held', b.faced[0]) };
    return { t: line(b.tries > 1 ? 'tried' : 'none', 0) };
  }

  // ---------- for the page
  function status(st) {
    const c = camp(st), i = Math.min(st.at, st.of - 1), zi = i % c.zones.length, z = c.zones[zi], b = beastOf(z);
    return { players: st.names.map((n, p) => ({ name: n, who: st.ch[p].name, hp: st.hp[p], max: st.max[p], down: !up(st, p), turn: st.turn === p, tries: st.tries[p], out: !!(st.fight && !st.fight.in[p]) })), encounter: i + 1, of: st.of, zone: z.name ? z.name.name : '', clock: st.clocks[zi], ticks: ticksMax(z), phase: st.phase, turn: st.turn,
      round: st.fight ? st.fight.round : 0, rounds: ROUNDS, triesMax: TRIES, beast: st.fight && st.beast ? { kind: b.kind, hp: st.beast.hp, max: st.beast.max } : null };
  }
  const goal = st => (st.phase === 'end' ? '' : scene(st).want + ' ' + scene(st).block);
  // the lines a player has not seen: all since the last move of that player; right after it, the lines of that move (or of the moves made in one go)
  function since(st, p) {
    const n = st.moves.length; let from = 0; if (p < 0 || p == null) from = Math.max(0, n);
    else { const last = st.moves.lastIndexOf(p); if (last === n - 1 && n) { let k = n - 1; if (st.turn !== p) while (k > 0 && st.moves[k - 1] === p) k--; from = k + 1; } else from = last < 0 ? 0 : last + 2; }
    return { own: n > 0 && p >= 0 && st.moves[n - 1] === p, first: from === 0, lines: st.log.filter(e => e.n >= from) };
  }
  const tell = (st, opt) => st.log.filter(e => e.k !== 'num' || (opt && opt.numbers)).map(e => e.t);
  // one move in one line: who did what, and how it went (the last move, or the move with that number from 1)
  function moveLine(g, n) {
    const st = replay(g), i = n || st.steps.length, l = st.log.filter(e => e.n === i); if (!i || !l.length) return 'Nobody has moved yet.'; const you = l.find(e => e.k === 'you'), w = l.find(e => /^(own )?(win|loss)$/.test(e.part || ''));
    return (you ? you.t : '') + (w ? (/win/.test(w.part) ? ' It worked.' : ' It failed.') : '') + (st.steps[i - 1].d.length ? ' (Dice: ' + st.steps[i - 1].d.join(', ') + '.)' : '');
  }
  const campaign = (seed, l) => playOf(l || LANGS).campaignOf({ seed: cleanSeed(seed), char: { level: 1 } });
  return { LANGS: LANGS, start: start, join: join, free: free, full: full, key: key, pack: pack, unpack: unpack, toText: toText, toTextOwn: toTextOwn, fromText: fromText, read: read, relate: relate, merge: merge, replay: replay, act: act, move: move, ways: ways, own: own, look: look, status: status, goal: goal, since: since, tell: tell, moveLine: moveLine, campaign: campaign,
    cut: cut, uncut: uncut, hitOf: hitOf, hurtOf: hurtOf, blowLine: blowLine, cleanName: cleanName, cleanSeed: cleanSeed, deflate: deflate, inflate: inflate, b64: b64, unb64: unb64, scene: scene, campaignOf: camp, zone: zone, SIMPLIFIES: SIMPLIFIES, ENDING_RULES: ENDING_RULES, DICE_NOTES: DICE_NOTES, BROKEN: BROKEN, OTHER: OTHER, NAME_MAX: NAME_MAX, SEED_MAX: SEED_MAX, MIN: MIN, MAX: MAX, VERSION: 'coop by link v1' };
}
const api = { make: make };
if (typeof window !== 'undefined' && window.PLAY3MC && window.PLAY3MC.newGame && window.COOPTEXT3MC) Object.assign(api, make({ play: window.PLAY3MC, engine: window.Engine3MC || null, campaign: window.CAMPAIGN3MC, seed: window.SEED3MC, data: window.CAMPAIGN_DATA, rules: window.RULES3MC, roll: window.Roll3MC, text: window.PLAYTEXT3MC, words: window.COOPTEXT3MC }));
root.COOP3MC = api;
if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
