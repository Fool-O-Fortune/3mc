/* 3MC - the World Master's table: the link for the players. It reads like the links of the game with friends:
   "1", a checksum of seven signs, then the table as text, made small and written in the signs that an address may hold.
   It carries only what the players may see, never the whole table, and never a picture (too big for a link).
   A link that comes back is checked field by field; whatever does not belong there is dropped. */
(function (root) {
'use strict';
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
const LV = 1, CAP = 200000, NAME_MAX = 40, TOK_MAX = 200, COVER_MAX = 200, COND_MAX = 8, COND_LEN = 24, KINDS = ['hero', 'beast', 'person', 'thing'], SIDES = ['n', 's', 'e', 'w'];
const int = (x, lo, hi) => { x = Math.floor(Number(x)); return Number.isFinite(x) ? Math.max(lo, Math.min(hi, x)) : lo; };
const colour = c => (/^#[0-9a-fA-F]{6}$/.test(String(c)) ? String(c) : '#777777');
const list = (a, max) => (Array.isArray(a) ? a : []).filter(x => x && typeof x === 'object').slice(0, max);
// the part of a deep place that stands open: rooms, corridors, doors, stairs. Never a seed, never the name of a closed room
function cleanGround(o, g) {
  if (!o || typeof o !== 'object') return null; const X = v => int(v, 0, g.cols - 1), Y = v => int(v, 0, g.rows - 1), pair = c => [X(c[0]), Y(c[1])], side = s => (SIDES.includes(s) ? s : 'n');
  return { name: String(o.name || '').slice(0, 80), age: ['F', 'A', 'C'].includes(o.age) ? o.age : 'A',
    rooms: list(o.rooms, 40).map(r => { const x = X(r.x), y = Y(r.y); return { x, y, w: int(r.w, 1, g.cols - x), h: int(r.h, 1, g.rows - y), name: String(r.name || '').slice(0, NAME_MAX), light: int(r.light, 0, 2) }; }),
    cells: list(o.cells, 2000).map(pair), ends: list(o.ends, 200).map(pair), doors: list(o.doors, 200).map(d => ({ x: X(d.x), y: Y(d.y), side: side(d.side), kind: d.kind === 'secret' ? 'secret' : 'door', open: !!d.open })),
    stairs: list(o.stairs, 100).map(s => ({ x: X(s.x), y: Y(s.y), down: !!s.down, mark: int(s.mark, 0, 99) })), gates: list(o.gates, 20).map(s => ({ x: X(s.x), y: Y(s.y) })) };
}
// what a players' link may hold, field by field; anything else is dropped
function clean(o) {
  if (!o || typeof o !== 'object' || o.players !== true || !o.grid) throw new Error('not a players copy');
  const g = { cols: int(o.grid.cols, 1, 200), rows: int(o.grid.rows, 1, 200), size: int(o.grid.size, 12, 200) };
  const toks = (Array.isArray(o.tokens) ? o.tokens : []).slice(0, TOK_MAX).map(t => ({ id: int(t.id, 1, 1e9), name: String(t.name || '').slice(0, NAME_MAX), colour: colour(t.colour),
    hp: int(t.hp, 0, 9999), hpMax: int(t.hpMax, 0, 9999), pips: int(t.pips, 0, 3), x: int(t.x, 0, g.cols - 1), y: int(t.y, 0, g.rows - 1),
    conds: (Array.isArray(t.conds) ? t.conds : []).slice(0, COND_MAX).map(c => String(c).slice(0, COND_LEN)), kind: KINDS.includes(t.kind) ? t.kind : 'hero', wide: int(t.wide, 1, 4) }));
  const ids = new Set(toks.map(t => t.id)), tu = o.turn || {};
  return { v: int(o.v, 1, 99), players: true, fromLink: true, grid: g, picture: null, fight: !!o.fight, tokens: toks, ground: cleanGround(o.ground, g),
    covers: (Array.isArray(o.covers) ? o.covers : []).slice(0, COVER_MAX).map(c => ({ x: int(c.x, 0, g.cols), y: int(c.y, 0, g.rows), w: int(c.w, 1, g.cols), h: int(c.h, 1, g.rows) })),
    turn: { round: int(tu.round, 1, 99999), now: ids.has(tu.now) ? tu.now : null, order: (Array.isArray(tu.order) ? tu.order : []).filter(id => ids.has(id)) } };
}
function toLink(view) { const v = clean(Object.assign({}, view, { picture: null })), t = JSON.stringify(v); return String(LV) + check(t) + b64(deflate(utf8(t))); }
function fromLink(text) {
  text = String(text || '').trim(); if (text[0] !== String(LV) || text.length < 9) return null;
  try { const t = fromUtf8(inflate(unb64(text.slice(8)), CAP)); if (check(t) !== text.slice(1, 8)) return null; return clean(JSON.parse(t)); } catch (e) { return null; }
}
const linkOf = (view, base) => String(base || 'map.html') + '?players=1#t=' + toLink(view);
const fromHash = hash => { const m = /[#&]t=([A-Za-z0-9_-]+)/.exec(String(hash || '')); return m ? fromLink(m[1]) : null; };
const API = { toLink, fromLink, linkOf, fromHash, clean, LV };
root.TableLink3MC = API;
if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
