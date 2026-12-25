/* 3MC - the open world, part 1: THE LAND (version 1). Places, people, powers, jobs, the story of the land and how it begins, all from a SEED.
   WORLD3MC.make({ seed: SEED3MC, names: NAMES3MC, campaign: CAMPAIGN3MC, data: CAMPAIGN_DATA }) -> W   (the words come from world_data.js)
   Every answer is worked out when it is asked for, from NAMED draws of the seed: same seed, same land, in any order of asking.
   How the draws are made fast: two named draws of the seed ("world a", "world b") give a key; every other draw is a hash of that key and its own name.
   The story of the land (who, why, what, what holds it up ...) is drawn with SEED3MC.draw itself, so its odds are exact.
   THE CORE (hash, lat, height, ground, hub, roads, near, seat, kindAt, deep, level, naming) uses whole numbers only: no sine, no power, no rounding of halves.
   Written again in another language it must give the same numbers; world_vectors.json holds known answers. "/" there always means: divide, then down to the whole number below.
   Nothing is remembered but a small memo that only saves time. North is y - 1, east is x + 1. The start is always p:0,0. */
(function (root) {
  'use strict';
  const B32 = 4294967296, DIRS = [['north', 0, -1], ['east', 1, 0], ['south', 0, 1], ['west', -1, 0]];
  const mod = (a, n) => ((a % n) + n) % n, fdiv = (a, b) => Math.floor(a / b), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), cap = (s) => s.charAt(0).toUpperCase() + s.slice(1), low1 = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  const isqrt = (n) => Math.floor(Math.sqrt(n));                                   // exact for the small whole numbers used here
  const GRAND_ORDER = ['deeds', 'motives', 'bars', 'who', 'hearts', 'lairs', 'draws', 'fates'];

  function make(opt) {
    const S = opt.seed, NAMES = opt.names, CAMP = opt.campaign, DATA = opt.data, T = opt.tables || root.WORLD_DATA3MC, WATCH = opt.watch || null;
    const ERAS = DATA.eras;

    // ------------------------------------------------------------------ the tables, seen from one era: a cell may begin with [F], [A], [C] or two of them
    const views = [new Map(), new Map(), new Map()], MARK = /^\[([FAC]+)\]/;
    // the plain words of another era, put on outside the braces
    const SWAP = [T.SWAP.F, null, T.SWAP.C].map(l => l && { m: new Map(l), re: new RegExp('(?<![A-Za-z-])(' + l.map(r => r[0]).sort((a, b) => b.length - a.length).join('|') + ')(?![A-Za-z-])', 'gi') }), dressed = [new Map(), null, new Map()];
    function dress(ei, s) { const w = SWAP[ei]; if (!w) return s; let r = dressed[ei].get(s); if (r === undefined) { r = dressNow(w, s); if (dressed[ei].size > 9000) dressed[ei].clear(); dressed[ei].set(s, r); } return r; }
    function dressNow(w, s) { return s.split(/(\{[^{}]*\})/).map((p, i) => i % 2 ? p : p.replace(w.re, m => { const r = w.m.get(m) || w.m.get(m.toLowerCase()); return /^[A-Z]/.test(m) ? cap(r) : r; })).join(''); }
    function tab(ei, list) {
      const v = views[ei]; let r = v.get(list); if (r) return r;
      const here = 'FAC'[ei], ok = (c) => { const m = MARK.exec(c); return !m || m[1].includes(here); }, bare = (c) => c.replace(MARK, '');
      r = list.filter(row => Array.isArray(row) ? row.every(ok) : ok(row)).map(row => Array.isArray(row) ? row.map(bare) : bare(row));
      v.set(list, r); return r;
    }
    const ERA = {}; for (const [k, a, b, c] of T.ERA) ERA[k] = [a, b, c];
    const KIND = {}; for (const r of T.KINDS) { const p = r[5].split('-').map(Number); KIND[r[0]] = { key: r[0], label: [r[1], r[2], r[3]], naming: r[4], min: p[0], max: p[1], rest: r[6], market: r[7] === '1', deep: Number(r[8]), size: r[9] }; }
    const STEPS7 = (list) => { const o = {}, keys = []; for (let i = 0; i < list.length; i += 7) { const h = list[i].split('|'); keys.push(h[0]); o[h[0]] = { key: h[0], text: h[1], late: h[2], after: h[3], aim: h[4], steps: list.slice(i + 1, i + 7).map(s => { const p = s.split('~'); return { at: p[0], what: p[1], sign: p[2] }; }) }; } return { keys, of: o }; };
    const GOALS = STEPS7(T.GOALS), DEEDS = STEPS7(T.DEEDS);
    const keysOf = { who: T.WHO.map(r => r[0]), motives: T.MOTIVES.map(r => r[0]), deeds: DEEDS.keys, bars: T.BARS.map(r => r[0]), hearts: T.HEARTS.map(r => r[0]), fates: T.FATES.map(r => r[0]), lairs: T.LAIRS.map(r => r[0]), draws: T.DRAWS.map(r => r[0]) };
    const rowOf = (list, key) => list.find(r => r[0] === key);
    const CLASH = T.CLASH.map(r => ({ a: r[0], ka: r[1], b: r[2], kb: r[3].split(' ') }));

    // ------------------------------------------------------------------ one seed: its key and its memo (bounded; it changes no answer)
    const worlds = new Map();
    function ctx(seed) {
      seed = String(seed); let c = worlds.get(seed); if (c) return c;
      if (worlds.size >= 4) worlds.delete(worlds.keys().next().value);
      const cut = seed.indexOf('\u001f'), base = cut < 0 ? seed : seed.slice(0, cut), era = S.pick(base, 'era', ERAS);
      c = { seed: base, a: S.draw(base, 'world a', B32), b: S.draw(base, 'world b', B32), era, ei: Math.max(0, ERAS.indexOf(era)), m: new Map(), g: {} };
      if (cut >= 0 && cut < seed.length - 1) c.ov = S.draw(seed.slice(cut + 1), 'how it opens', 1000000);
      worlds.set(seed, c); return c;
    }
    function memo(c, k, f) { let v = c.m.get(k); if (v !== undefined) return v; v = f(); if (c.m.size > 20000) c.m.clear(); c.m.set(k, v); return v; }
    function cell(c, tag, x, y, f) { const m = c.g[tag] || (c.g[tag] = new Map()), k = x > -16000 && x < 16000 && y > -16000 && y < 16000 ? ((x & 0x7fff) << 15) | (y & 0x7fff) : x + ',' + y; let v = m.get(k); if (v !== undefined) return v; v = f(); if (m.size > 20000) m.clear(); m.set(k, v); return v; }
    const xy = (x, y) => x + ',' + y;

    // ------------------------------------------------------------------ CORE: draws
    // a whole number from 0 to 4294967295 for a name (32-bit multiplication, as in Math.imul; the letters of a name are plain ASCII)
    function hash(c, name) {
      let h1 = 0xdeadbeef ^ c.a, h2 = 0x41c6ce57 ^ c.b;
      for (let i = 0; i < name.length; i++) { const ch = name.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      return h1 >>> 0;
    }
    const draw = (c, name, n) => Math.floor(hash(c, name) * n / B32), pick = (c, name, list) => list[draw(c, name, list.length)], odds1000 = (c, name, k) => draw(c, name, 1000) < k;
    const pickE = (c, name, list) => pick(c, name, tab(c.ei, list));
    const comeback = new Map(); const steps = (L) => { if (!comeback.has(L)) { const g = (a, b) => b ? g(b, a % b) : a; comeback.set(L, Array.from({ length: Math.max(1, L - 1) }, (_, i) => i + 1).filter(s => g(s, L) === 1)); } return comeback.get(L); };
    // n different rows of one list
    function some(c, name, list, n) { const L = list.length, s = steps(L), g = s[draw(c, name + ' step', s.length)], a = draw(c, name, L); return Array.from({ length: Math.min(n, L) }, (_, i) => list[(a + i * g) % L]); }
    // neighbours never share a row: five colours on the grid (the four sides and the four corners all differ), each colour with its own fifth of the list
    const colour = (c, x, y) => mod(x + 2 * y + c.a % 5, 5);
    function pickC(c, name, list, x, y) { const L = list.length, k = colour(c, x, y); if (L < 5) return pick(c, name, list); return list[5 * draw(c, name, fdiv(L - k - 1, 5) + 1) + k]; }
    // a row that comes back only far away: two places share it only when dx + m * dy is a multiple of the length. Tables of one length get different m, so two towns never share two of them at once
    const spread = new Map();
    function strides(L) {
      if (!spread.has(L)) { const near2 = (m) => { let b = 1e9; for (let dx = -L; dx <= L; dx++) for (let dy = 0; dy <= L; dy++) if ((dx || dy) && mod(dx + m * dy, L) === 0) b = Math.min(b, dx * dx + dy * dy); return b; }; spread.set(L, Array.from({ length: L - 1 }, (_, i) => i + 1).map(m => [m, near2(m)]).sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(q => q[0])); }
      return spread.get(L);
    }
    function pickFar(c, name, list, x, y, which) { const L = list.length, m = strides(L)[which % (L - 1)]; return shuffled(c, name, list)[mod(x + m * y + draw(c, name + ' shift', L), L)]; }   // the list is one of the tables, or its view from an era
    // five parts of a list whose lengths have no divisor in common, so that two towns with one feature in common do not have the next one in common too
    const parts = new Map();
    function fiveParts(L) {
      if (parts.has(L)) return parts.get(L); const g = (a, b) => b ? g(b, a % b) : a, m = fdiv(L, 5), out = []; let best = null, bw = 1e9;
      const go = (from, sum) => { if (out.length === 5) { const w = (L - sum) * 100 + out[4] - out[0]; if (sum <= L && w < bw) { bw = w; best = out.slice(); } return; } for (let k = from; k <= m + 7; k++) if (sum + k <= L && out.every(q => g(q, k) === 1)) { out.push(k); go(k + 1, sum + k); out.pop(); } };
      go(Math.max(2, m - 8), 0); parts.set(L, best || [m, m, m, m, m]); return parts.get(L);
    }
    // the i-th person of a place takes a row that nobody else there has; from sixty rows on, nobody next door has it either
    function apart(c, tag, list, x, y, i) {
      const at = tag + ' at ' + xy(x, y), L = list.length; if (L < 60) { const s = steps(L); return list[(draw(c, at, L) + i * s[draw(c, at + ' s', s.length)]) % L]; }
      const k = colour(c, x, y), n = fdiv(L - k - 1, 5) + 1, s = steps(n); return list[5 * ((draw(c, at, n) + i * s[draw(c, at + ' s', s.length)]) % n) + k];
    }
    function shuffled(c, name, list) { return memo(c, 'sh ' + name, () => { const o = list.slice(); for (let i = o.length - 1; i > 0; i--) { const j = draw(c, 'sh ' + name + i, i + 1), t = o[i]; o[i] = o[j]; o[j] = t; } return o; }); }

    // ------------------------------------------------------------------ CORE: the ground. Height and wet are smooth over the grid; everything in whole numbers
    // a draw for each knot of a grid, 0 to 65535, named by a number and the two whole numbers of the knot
    function lat(c, name, i, j) { let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(name, 1274126177) ^ c.a; h = Math.imul(h ^ (h >>> 15), 2246822519); h ^= c.b; h = Math.imul(h ^ (h >>> 13), 3266489917); h = Math.imul(h ^ (h >>> 16), 2246822519); return (h ^ (h >>> 15)) >>> 16; }
    const SOFT = { 5: [29, 221, 512, 803, 995], 4: [44, 324, 700, 980], 2: [160, 864] };       // how far a cell stands between two knots, in 1024ths, softened
    function noise(c, name, x, y, size) {
      const i = fdiv(x, size), j = fdiv(y, size), u = SOFT[size][mod(x, size)], v = SOFT[size][mod(y, size)], a = lat(c, name, i, j), b = lat(c, name, i + 1, j), d = lat(c, name, i, j + 1), e = lat(c, name, i + 1, j + 1);
      return fdiv((a * (1024 - u) + b * u) * (1024 - v) + (d * (1024 - u) + e * u) * v, 1048576);
    }
    const SEA = 21600 * 256, LOW = 28200 * 256, HILL = 39300 * 256, PEAK = 44800 * 256;
    function height(c, x, y) {
      return cell(c, 'H', x, y, () => {
        let h = fdiv(68 * noise(c, 1, x, y, 5) + 32 * noise(c, 2, x, y, 2), 100); const d = x * x + y * y;
        if (d <= 40) { const w = fdiv(25600, (5 + d) * (5 + d)); h = fdiv(h * (1024 - w) + 34079 * w, 1024); }       // solid ground under the first steps
        return h * 256 + (lat(c, 3, x, y) & 255);
      });
    }
    const isSea = (c, x, y) => height(c, x, y) < SEA;
    function ground(c, x, y) {
      return cell(c, 'G', x, y, () => {
        const h = height(c, x, y); if (h < SEA) return 'sea'; if (h > PEAK) return 'mountain';
        if (DIRS.some(d => isSea(c, x + d[1], y + d[2]))) return 'coast';
        const w = fdiv(70 * noise(c, 4, x, y, 4) + 30 * lat(c, 5, x, y), 100);
        if (h > HILL) return 'hills'; if (h < LOW && w > 34000) return 'marsh';
        return w > 36000 ? 'forest' : w < 21000 ? 'desert' : 'plain';
      });
    }
    // water runs to the lowest neighbour; a river is where three steps of it have come together, and it goes on until the sea or a lake
    function down(c, x, y) { return cell(c, 'D', x, y, () => { let b = height(c, x, y), r = null; for (const d of DIRS) { const h = height(c, x + d[1], y + d[2]); if (h < b) { b = h; r = d; } } return r || 0; }); }
    function chain(c, x, y, n) { if (n <= 0) return true; for (const d of DIRS) { const e = down(c, x + d[1], y + d[2]); if (e && e[1] === -d[1] && e[2] === -d[2] && chain(c, x + d[1], y + d[2], n - 1)) return true; } return false; }
    const river = (c, x, y) => cell(c, 'R', x, y, () => !isSea(c, x, y) && chain(c, x, y, 3));
    const lake = (c, x, y) => !isSea(c, x, y) && !down(c, x, y) && river(c, x, y);

    // ------------------------------------------------------------------ CORE: towns and the roads between them. One town in each block of 4 x 4, on water where there is any
    const R = 4, block = (x) => fdiv(x, R);
    function hub(c, bx, by) {
      return cell(c, 'B', bx, by, () => {
        let best = null, bs = -1;
        for (let i = 0; i < 4; i++) {
          const x = bx * R + draw(c, 'hub x' + xy(bx, by) + i, R), y = by * R + draw(c, 'hub y' + xy(bx, by) + i, R);
          if ((x === 0 && y === 0) || isSea(c, x, y)) continue; const g = ground(c, x, y);
          const s = 4000 + (river(c, x, y) ? 4000 : 0) + (g === 'coast' ? 3000 : g === 'plain' ? 1000 : g === 'mountain' ? -3000 : g === 'marsh' ? -1000 : 0) + draw(c, 'hub s' + xy(x, y), 1000);
          if (s > bs) { bs = s; best = { x, y }; }
        }
        return best || 0;
      });
    }
    const isHub = (c, x, y) => { const h = hub(c, block(x), block(y)); return !!h && h.x === x && h.y === y; };
    const PRICE = { sea: 90, mountain: 30, marsh: 20, coast: 10, plain: 10, forest: 14, hills: 15, desert: 13 };
    function path(c, bx, by, dx, dy) {                       // the road from the town of a block to the one east (1,0) or south (0,1) of it; 0 when the sea lies between
      return cell(c, dx ? 'Pe' : 'Ps', bx, by, () => {
        const A = hub(c, bx, by), Z = hub(c, bx + dx, by + dy); if (!A || !Z) return 0;
        const sx = Math.sign(Z.x - A.x), sy = Math.sign(Z.y - A.y), nx = Math.abs(Z.x - A.x), ny = Math.abs(Z.y - A.y); let best = null, bc = 1e9;
        for (let t = 0; t < 4; t++) {                        // east first, south first, by turns, or half and half: the cheapest ground wins
          const cells = [[A.x, A.y]]; let x = A.x, y = A.y, i = 0, j = 0, cost = 0, sea = 0;
          while (i < nx || j < ny) { const goX = i >= nx ? false : j >= ny ? true : t === 0 ? true : t === 1 ? false : t === 2 ? (i + 1) * (ny + 1) <= (j + 1) * (nx + 1) : 2 * i < nx; if (goX) { x += sx; i++; } else { y += sy; j++; } cells.push([x, y]); const g = ground(c, x, y); cost += PRICE[g]; if (g === 'sea') sea++; }
          if (sea < 2 && cost < bc) { bc = cost; best = cells; }
        }
        return best ? { cells: best, a: A, z: Z } : 0;
      });
    }
    const pid = (x, y) => 'p:' + x + ',' + y, parseP = (id) => { const m = /^(?:p|r|x):(-?\d+),(-?\d+)/.exec(id); return m ? [Number(m[1]), Number(m[2])] : null; };
    // the roads that touch a cell: direction -> the town where that road leads
    function roads(c, x, y) {
      return cell(c, 'W', x, y, () => {
        const o = {}, bx = block(x), by = block(y);
        for (const p of [path(c, bx, by, 1, 0), path(c, bx - 1, by, 1, 0), path(c, bx, by, 0, 1), path(c, bx, by - 1, 0, 1)]) if (p) for (let i = 0; i < p.cells.length; i++) if (p.cells[i][0] === x && p.cells[i][1] === y) {
          const set = (q, to) => { const d = DIRS.find(e => e[1] === q[0] - x && e[2] === q[1] - y); if (d && !o[d[0]]) o[d[0]] = pid(to.x, to.y); };
          if (i > 0) set(p.cells[i - 1], p.a); if (i < p.cells.length - 1) set(p.cells[i + 1], p.z);
        }
        return o;
      });
    }

    // ------------------------------------------------------------------ the story of the land: eight draws of the seed, each from what the draws before it still allow
    function allowed(table, had) {
      let L = keysOf[table];
      for (const r of CLASH) { if (r.b === table && had[r.a] === r.ka) L = L.filter(k => !r.kb.includes(k)); if (r.a === table && had[r.b] !== undefined && r.kb.includes(had[r.b])) L = L.filter(k => k !== r.ka); }
      return L;
    }
    function grandKeys(seed) { const had = {}; for (const t of GRAND_ORDER) had[t] = S.pick(ctx(seed).seed, 'grand ' + t, allowed(t, had)); return had; }

    // ------------------------------------------------------------------ CORE: the seats of the powers. Three to five round the start, then one in every field of 9 x 9 farther out
    const DIR16 = [[100, 0], [92, 38], [71, 71], [38, 92], [0, 100], [-38, 92], [-71, 71], [-92, 38], [-100, 0], [-92, -38], [-71, -71], [-38, -92], [0, -100], [38, -92], [71, -71], [92, -38]];
    function near(c) {
      return memo(c, 'near', () => {
        const n = 3 + draw(c, 'powers near', 3), g = draw(c, 'grand power', n), keys = grandKeys(c.seed), used = new Set(['0,0']), seats = [], types = shuffled(c, 'types', T.POWER_TYPES.map(r => r[0]));
        const who = rowOf(T.WHO, keys.who), lair = rowOf(T.LAIRS, keys.lairs), turn = draw(c, 'turn', 16), tl = types.filter(t => t !== who[4]);
        for (let i = 0; i < n; i++) {
          const big = i === g, type = big ? who[4] : tl[i % tl.length], kinds = big ? [lair[1]] : rowOf(T.POWER_TYPES, type)[8].split(' '); let kind = pick(c, 'seat kind ' + i, kinds), spot = null;
          for (let t = 0; t < 40 && !spot; t++) {
            const a = DIR16[(turn + fdiv(16 * i, n) + draw(c, 'seat a' + i + ',' + t, 3)) % 16], r = (big ? 340 : 220) + draw(c, 'seat r' + i + ',' + t, 200) + 6 * t; let x = fdiv(a[0] * r + 5000, 10000), y = fdiv(a[1] * r + 5000, 10000);
            if (KIND[kind].min >= 5) { const h = hub(c, block(x), block(y)); if (!h) continue; x = h.x; y = h.y; } else if (isHub(c, x, y)) continue;
            if (used.has(xy(x, y)) || Math.abs(x) + Math.abs(y) < 2 || (isSea(c, x, y) && kind !== 'islet' && kind !== 'wreck')) continue;
            if (kind === 'harbour' && ground(c, x, y) !== 'coast' && !river(c, x, y)) kind = 'market';
            spot = { x, y };
          }
          for (let r = 2; !spot; r++) for (let x = -r; x <= r && !spot; x++) for (const y of [-r, r]) if (!used.has(xy(x, y)) && !isSea(c, x, y) && !isHub(c, x, y)) { spot = { x, y }; if (KIND[kind].min >= 5) kind = 'keep'; break; }
          used.add(xy(spot.x, spot.y)); seats.push({ i, x: spot.x, y: spot.y, kind, type, grand: big });
        }
        return { n, g, keys, seats };
      });
    }
    // far powers: the fields are numbered 1, 2, 3 ... in rings round the first one
    function unspiral(x, y) { const r = Math.max(Math.abs(x), Math.abs(y)); if (!r) return 0; const i = x === r && y > -r ? y + r - 1 : y === r ? 3 * r - 1 - x : x === -r ? 5 * r - 1 - y : 7 * r - 1 + x; return (2 * r - 1) * (2 * r - 1) + i; }
    function spiral(k) { if (!k) return [0, 0]; let r = 1; while ((2 * r + 1) * (2 * r + 1) <= k) r++; const i = k - (2 * r - 1) * (2 * r - 1); return i < 2 * r ? [r, i - r + 1] : i < 4 * r ? [3 * r - 1 - i, r] : i < 6 * r ? [-r, 5 * r - 1 - i] : [i - 7 * r + 1, -r]; }
    const FIELD = 9, field = (x) => fdiv(x + 4, FIELD);
    function seat(c, i) {
      const N = near(c); if (i < N.n) return N.seats[i];
      return memo(c, 'seat' + i, () => {
        const [fx, fy] = spiral(i - N.n + 1), type = pick(c, 'type ' + i, T.POWER_TYPES)[0]; let kind = pick(c, 'seat kind ' + i, rowOf(T.POWER_TYPES, type)[8].split(' ')), x, y, t = 0;
        do { x = fx * FIELD - 3 + draw(c, 'far x' + i + ',' + t, FIELD - 2); y = fy * FIELD - 3 + draw(c, 'far y' + i + ',' + t, FIELD - 2); t++; } while (t < 25 && (isSea(c, x, y) || isHub(c, x, y)));
        if (isSea(c, x, y)) kind = 'islet';
        else if (KIND[kind].min >= 5) { const h = hub(c, block(x), block(y)); if (h && field(h.x) === fx && field(h.y) === fy) { x = h.x; y = h.y; if (kind === 'harbour' && ground(c, x, y) !== 'coast') kind = 'market'; } else kind = 'keep'; }
        else if (isHub(c, x, y)) kind = 'city';
        return { i, x, y, kind, type, grand: false };
      });
    }
    function seatAt(c, x, y) { const fx = field(x), fy = field(y), N = near(c), s0 = N.seats.find(q => q.x === x && q.y === y); if (s0) return s0; if (!fx && !fy) return null; const s = seat(c, N.n + unspiral(fx, fy) - 1); return s.x === x && s.y === y ? s : null; }
    function powersAround(c, x, y) {                         // the powers whose word may count here, nearest first; d in hundredths of a day's walk
      return cell(c, 'pa', x, y, () => {
        const N = near(c), fx = field(x), fy = field(y), o = Math.abs(x) < 14 && Math.abs(y) < 14 ? N.seats.slice() : [], sx = mod(x + 4, FIELD) > 4 ? 1 : -1, sy = mod(y + 4, FIELD) > 4 ? 1 : -1;
        for (const [i, j] of [[0, 0], [sx, 0], [0, sy], [sx, sy], [-sx, 0]]) if (fx + i || fy + j) o.push(seat(c, N.n + unspiral(fx + i, fy + j) - 1));
        return o.map(s => ({ i: s.i, d: isqrt(10000 * ((s.x - x) * (s.x - x) + (s.y - y) * (s.y - y))) + draw(c, 'pull' + s.i + ' ' + xy(x, y), 150) })).sort((a, b) => a.d - b.d || a.i - b.i).slice(0, 6);
      });
    }

    // ------------------------------------------------------------------ CORE: what kind of place it is, whether something deep lies there, and how hard it is
    const opening = (c) => memo(c, 'opening', () => { const L = tab(c.ei, T.OPENINGS), row0 = L[draw(c, 'opening', L.length)], kinds = row0[1].split(' ').filter(k => KIND[k] && !['islet', 'shoal', 'water'].includes(k)), kind = pick(c, 'opening kind', kinds); let row = row0; if (c.ov !== undefined) { const fit = L.filter(r => r[1].split(' ').indexOf(kind) >= 0); if (fit.length) row = fit[c.ov % fit.length]; } return { row, i: T.OPENINGS.findIndex(r => r[0] === row[0]), kind }; });
    function kindAt(c, x, y) {
      return cell(c, 'K', x, y, () => {
        if (x === 0 && y === 0) return opening(c).kind; const s = seatAt(c, x, y); if (s) return s.kind;
        const g = ground(c, x, y), wild = T.WILD[g], n = 'kind ' + xy(x, y), em = T.EMPTY[g], empty = draw(c, n + ' empty', 100) < em[1];
        if (isHub(c, x, y)) { const r = draw(c, n, 1000); return g === 'coast' && r < 600 ? 'harbour' : r < 140 ? 'city' : r < 340 ? 'market' : 'town'; }
        if (g === 'sea') return empty ? em[0] : pickC(c, n, wild, x, y);
        const k = Object.keys(roads(c, x, y)).length, r = draw(c, n + ' road', 1000);
        if (k) {
          if (river(c, x, y) && r < 800) return r < 500 ? 'bridge' : 'ford';
          if (g === 'mountain' && r < 600) return 'pass';
          if (k > 2 && r < 700) return r < 500 ? 'crossroads' : 'market';
          if (r < 750) return pickC(c, n, T.ONROAD, x, y);
        } else if (river(c, x, y) && r < 220) return r < 100 ? 'mill' : r < 170 ? 'ford' : 'village';
        return empty ? em[0] : pickC(c, n, wild, x, y);
      });
    }
    // kinds one would not say "in" of, or where people live: a job never sends anybody "into" them
    const NOT_IN = new Set(['bridge', 'toll', 'crossroads', 'ford', 'gallows', 'hills', 'crag', 'plain', 'dunes', 'pass', 'shoal', 'saltworks', 'orchard', 'farm', 'village', 'town', 'city', 'market', 'harbour', 'inn', 'camp', 'spring', 'mill', 'hermitage', 'shrine', 'beacon', 'battlefield', 'water']);
    const deep = (c, x, y) => cell(c, 'U', x, y, () => { const s = seatAt(c, x, y); return s && !NOT_IN.has(s.kind) ? true : draw(c, 'deep ' + xy(x, y), 100) < KIND[kindAt(c, x, y)].deep; });
    const far100 = (x, y) => isqrt(10000 * (x * x + y * y));                       // how far from the start, in hundredths
    const pocket = (c, x, y) => far100(x, y) > 150 && draw(c, 'pocket' + xy(x, y), 1000) < 100;
    function level(c, x, y) {                                // it grows with the distance, but never evenly: worse pockets near, mild ones far
      return cell(c, 'L', x, y, () => {
        const d = far100(x, y); if (d === 0) return 1; const k = kindAt(c, x, y); let v = 100 + fdiv(d * 43, 100) + draw(c, 'lv' + xy(x, y), 160) - 80;
        if (pocket(c, x, y)) v += 300 + fdiv(d * 15, 100) + draw(c, 'worse' + xy(x, y), 300); else if (draw(c, 'pocket' + xy(x, y), 1000) > 880) v = fdiv(v * 45, 100);
        if (KIND[k].min >= 5) v = fdiv(v * 7, 10); else if (deep(c, x, y)) v += 100;
        const s = seatAt(c, x, y); if (s) v += s.grand ? 500 : 200;
        return clamp(fdiv(v + 50, 100), 1, 30);
      });
    }

    // ------------------------------------------------------------------ CORE: names. Thing + place (a place), thing + thing or one root (a person), roots of one old language, as names.js makes them
    const GROUPS = [['Old English'], ['Latin'], ['Old Norse'], ['Ancient Greek'], ['Classical Chinese'], ['Sanskrit', 'Classical Nahuatl'], ['Old Irish', 'Akkadian', 'Sumerian'], ['Middle Egyptian'], ['Gothic']];
    const BLOCKED = new Set((DATA.names.blocked || []).concat(['Tea', 'Adu', 'Aid'])), pools = GROUPS.map(g => {
      const place = [], folk = [], seen = new Set();
      const add = (to, w, meaning, language) => { const n = cap(w); if (BLOCKED.has(n) || seen.has(n) || /(.)\1\1/.test(w)) return; seen.add(n); to.push({ name: n, meaning, language }); };
      for (const l of DATA.names.languages) if (g.includes(l.language)) {
        for (const a of l.things) for (const p of l.places) if (a.meaning !== p.meaning) add(place, a.form + p.form, a.meaning + ' ' + p.meaning, l.language);
        for (const a of l.things) { if (a.form.length > 2) add(folk, a.form, a.meaning, l.language); for (const b of l.things) if (a !== b && a.meaning !== b.meaning) add(folk, a.form + b.form, a.meaning + ' ' + b.meaning, l.language); }
      }
      return { place, folk };
    });
    const groupAt = (c, x, y) => mod(block(x) + 4 * block(y) + c.b % GROUPS.length, GROUPS.length);
    function rootName(c, x, y) {
      const g = groupAt(c, x, y), L = shuffled(c, 'places' + g, pools[g].place), bx = block(x), by = block(y);
      return L[mod(mod(x, R) + R * mod(y, R) + 16 * mod(fdiv(bx + 4 * by, GROUPS.length) + 3 * by, 64), L.length)];
    }
    // the name of a place, and how it is said inside a sentence
    function naming(c, x, y) {
      return cell(c, 'N', x, y, () => {
        const k = KIND[kindAt(c, x, y)], n = rootName(c, x, y), label = k.label[c.ei];
        if (k.naming === 'N') return { name: n.name, meaning: n.meaning, said: n.name, root: n.name };
        if (k.naming === 'inn' && c.ei) { const w = pick(c, 'inn a' + xy(x, y), T.INN_A) + ' ' + pick(c, 'inn b' + xy(x, y), T.INN_B); return { name: 'The ' + w, meaning: (c.ei === 1 ? 'an inn' : 'a hotel') + ' on the ground of ' + n.name + ' (' + n.meaning + ')', said: 'the ' + w, root: n.name }; }
        if (k.naming === 'ship' && c.ei) { const w = pick(c, 'ship' + xy(x, y), T.SHIPS); return { name: 'Wreck of the ' + w, meaning: 'it lies at ' + n.name + ' (' + n.meaning + ')', said: 'the wreck ' + w, root: n.name }; }
        return { name: n.name + ' ' + label.split(' ').map(cap).join(' '), meaning: n.meaning, said: 'the ' + n.name + ' ' + label, root: n.name };
      });
    }
    const said = (c, x, y) => naming(c, x, y).said, saidId = (c, id) => { const p = parseP(id); return said(c, p[0], p[1]); };

    // ------------------------------------------------------------------ the nearest places of a sort, looked for in rings; never the place itself
    function around(c, x, y, name, want, n, max) {
      return memo(c, 'A' + name + xy(x, y) + ' ' + n, () => {
        const out = [];
        for (let r = 1; r <= (max || 9) && out.length < n; r++) { const ring = []; for (let i = -r; i <= r; i++) { const j = r - Math.abs(i); ring.push([x + i, y + j]); if (j) ring.push([x + i, y - j]); } for (const p of ring) if (want(p[0], p[1])) out.push({ x: p[0], y: p[1], o: r * 1000 + draw(c, name + xy(x, y) + ' ' + xy(p[0], p[1]), 900) }); }
        return out.sort((a, b) => a.o - b.o || a.x - b.x || a.y - b.y).slice(0, n);
      });
    }
    const SETTLED = new Set(['town', 'city', 'village', 'market', 'harbour', 'inn', 'camp', 'keep']), HUBS = new Set(['town', 'city', 'market', 'harbour']), SMALL = new Set(['village', 'farm', 'inn', 'camp', 'mill']);
    const deeps = (c, x, y, n) => around(c, x, y, 'deep', (a, b) => !(a === 0 && b === 0) && !NOT_IN.has(kindAt(c, a, b)) && deep(c, a, b), n || 3, 16);
    const settled = (c, x, y, n) => around(c, x, y, 'home', (a, b) => SETTLED.has(kindAt(c, a, b)), n || 3, 16);
    const towns = (c, x, y, n) => around(c, x, y, 'town', (a, b) => HUBS.has(kindAt(c, a, b)) && !(a === 0 && b === 0), n || 2, 18);

    // ------------------------------------------------------------------ filling a sentence
    const AN = /\b([Aa]) (?=[aeiouAEIOU])(?!(?:one|once|uni|use|eu)[a-z-]*\b)/g, A_ = /\b([Aa])n (?=[bcdfgjklmnpqrstvwxyzBCDFGJKLMNPQRSTVWXYZ])/g;
    // open = a piece of a sentence: it keeps its small first letter
    function finish(s, open) {
      s = s.replace(/\b(the|The) the\b/g, '$1').replace(/\b(a|an) (the|a|an) /g, '$2 ').replace(/\bthe (a|an) /g, 'the ').replace(AN, '$1n ').replace(A_, '$1 ').replace(/\s+/g, ' ').trim();
      s = s.replace(/([.!?]["\u201d]? )([a-z])/g, (m, a, b) => a + b.toUpperCase()).replace(/([.!?])\.(?=\s|$)/g, '$1').replace(/s's\b/g, "s'");
      return open ? s : s.replace(/^(["\u201c(]?)([a-z])/, (m, a, b) => a === '(' ? m : a + b.toUpperCase());
    }
    function fill(c, s, v, name, open) {
      let nth = 0; s = dress(c.ei, s); const whole = s;
      for (let pass = 0; pass < 3 && s.indexOf('{') >= 0; pass++) s = s.replace(/\{([^{}]+)\}/g, (m, k, at, all) => {
        let r;
        if (v && k in v) { const x = v[k]; r = typeof x === 'function' ? x() : String(x); }
        else if (k === 'num') r = T.NUMS[draw(c, name + ' num ' + (nth++), T.NUMS.length)];
        else if (k === 'kindgod') r = pick(c, name + ' godkind', T.GODKINDS);
        else if (ERA[k]) r = ERA[k][c.ei];
        else { const low = low1(k); if (v && low !== k && low in v) { const x = v[low]; r = cap(typeof x === 'function' ? x() : String(x)); } else if (ERA[low]) r = cap(ERA[low][c.ei]); else r = '[[' + k + ']]'; }
        if (WATCH) WATCH({ k, value: r, at, all, whole, name, seed: c.seed }); return r;
      });
      s = finish(s, open); if (WATCH) WATCH({ whole, name, seed: c.seed, done: s }); return s;
    }
    const PRO = (f) => f ? { she: 'she', her: 'her', hm: 'her', hers: 'hers' } : { she: 'he', her: 'his', hm: 'him', hers: 'his' };
    // pronouns of the one who speaks or wants (she, her, hm), of a second person (hshe ...), of the one behind it all (wshe ...)
    function pron(f, pre) { const p = PRO(f), o = {}; for (const k in p) o[(pre || '') + k] = p[k]; return o; }

    // ------------------------------------------------------------------ people
    const CLASS = { city: 's', town: 's', village: 's', market: 's', harbour: 'h', camp: 'r', inn: 'r', keep: 'k', prison: 'k', tower: 't', temple: 't', observatory: 't', shrine: 't', mine: 'm', quarry: 'm', saltworks: 'm', hermitage: 'x', farm: 'w', mill: 's', toll: 'r', bridge: 'r', ford: 'r', crossroads: 'r', beacon: 'x', wreck: 'x', wood: 'w', heart: 'w', marsh: 'w', hills: 'w', plain: 'w', orchard: 'w', spring: 'r' };
    function count(c, x, y) { return cell(c, 'C', x, y, () => { const k = KIND[kindAt(c, x, y)]; let n = k.min + draw(c, 'people ' + xy(x, y), k.max - k.min + 1); if ((x === 0 && y === 0) || seatAt(c, x, y)) n = Math.max(3, n); return n; }); }
    const nid = (x, y, i) => 'n:' + x + ',' + y + ':' + i, parseN = (id) => { const m = /^n:(-?\d+),(-?\d+):(\d+)$/.exec(id); return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null; };
    const landFolk = (c) => memo(c, 'folk', () => { const L = DATA.peoples[c.era].peoples; return some(c, 'folk of the land', L.map((_, i) => i).filter(i => i > 0), Math.min(L.length - 1, 2 + draw(c, 'folk count', 3))).concat([0]); });
    // the leaders of the first powers: each a first name of its own, and nobody within twelve steps of the start shares it
    const leaderNames = (c) => memo(c, 'leaders', () => { const used = new Set(), o = []; for (const s of near(c).seats) { const L = pools[groupAt(c, s.x, s.y)].folk; let k = draw(c, 'leader ' + s.i, L.length); while (used.has(L[k].name)) k = (k + 1) % L.length; used.add(L[k].name); o.push(L[k]); } return { used, of: o }; });
    const folkNames = (c, g, x, y) => Math.max(Math.abs(x), Math.abs(y)) > 12 ? pools[g].folk : memo(c, 'folk names ' + g, () => pools[g].folk.filter(q => !leaderNames(c).used.has(q.name)));
    // the first names of a place, all at once: most from the old language of the land around it, some from elsewhere, none twice
    const namesAt = (c, x, y) => cell(c, 'names', x, y, () => {
      const home = groupAt(c, x, y), used = new Set(), s = seatAt(c, x, y), out = [], at = xy(x, y);
      for (let i = 0, n = count(c, x, y); i < n; i++) {
        const lead = s && i === 0 && s.i < near(c).n ? leaderNames(c).of[s.i] : null, g = !lead && odds1000(c, 'far name ' + at + ' ' + i, 180) ? draw(c, 'far tongue ' + at + ' ' + i, GROUPS.length) : home, L = folkNames(c, g, x, y); let q = lead || (g === home ? apart(c, 'first name', L, x, y, i) : L[draw(c, 'far one ' + at + ' ' + i, L.length)]);
        for (let k = L.indexOf(q); used.has(q.name);) { k = (k + 1) % L.length; q = L[k]; } used.add(q.name); out.push({ name: q.name, meaning: q.meaning, native: !lead && g === home });
      }
      return out;
    });
    function core(c, id) {                                   // the plain facts of a person: they never ask about anybody else
      return memo(c, 'c' + id, () => {
        const q = parseN(id); if (!q) return 0; const [x, y, i] = q, n = 'who ' + id, k = kindAt(c, x, y); if (i >= count(c, x, y)) return 0;
        const s = seatAt(c, x, y), nm = namesAt(c, x, y)[i];
        const byname = apart(c, 'by', T.BYNAMES, x, y, i), she = odds1000(c, n + ' she', 500), rows = T.TRADES.filter(r => r[3].includes(CLASS[k] || 'w')), tr = apart(c, 'trade', rows, x, y, i);
        let trade = tr[c.ei]; if (she) trade = trade.replace(/man$/, 'woman').replace(/^raft man$/, 'raft woman'); else trade = trade.replace("chief's widow", "chief's widower").replace('landlady', 'landlord').replace('herb-wife', 'herb-man').replace('birth-mother', 'birth-helper');
        const role = s && i === 0 ? (s.grand ? rowOf(T.WHO, near(c).keys.who)[1 + c.ei] : rowOf(T.POWER_TYPES, s.type)[4 + c.ei]) : !s && i === 0 && (k === 'town' || k === 'city') ? ERA.lord[c.ei] : null;
        if (role) { trade = fill(c, role, null, n, true); if (she && trade === 'lord') trade = 'lady'; if (!she) trade = trade.replace("chief's widow", "chief's widower").replace("chairman's widow", "chairman's widower").replace('dowager', 'old widower'); }
        const F = DATA.peoples[c.era].peoples, land = landFolk(c), most = land[draw(c, 'folk of ' + xy(x, y), land.length)], r = draw(c, n + ' folk', 1000), fi = r < 600 ? most : r < 780 ? 0 : r < 950 ? land[draw(c, n + ' folk 2', land.length)] : draw(c, n + ' folk 3', F.length);
        return { id, x, y, i, short: nm.name, name: nm.name + ' ' + byname, meaning: nm.meaning, she, trade, role: !!role, folk: T.FOLK[fi] || 'human', people: F[fi].people, native: nm.native };
      });
    }
    const whoIs = (c, id) => { const p = core(c, id); return p.short + ' the ' + p.trade; };
    // a deck: a row comes back only when its table is used up, and then as far away as it can
    function deck(c, no) {
      const out = new Map(), lay = (q, x, y) => { const w = out.get(q); if (w) w.push(x, y); else out.set(q, [x, y]); };
      return { lay, take: (list, h, x, y, ok) => {
        const L = list.length, s = steps(L), g = s[lat(c, no + 50, h & 0xffff, h >>> 16) % s.length]; let i = lat(c, no, h & 0xffff, h >>> 16) % L, best = null, far = -1;
        for (let j = 0; j < L; j++, i = (i + g) % L) { const q = list[i]; if (ok && !ok(q)) continue; const w = out.get(q); let d = 1e9; if (w) for (let a = 0; a < w.length; a += 2) { const e = (w[a] - x) * (w[a] - x) + (w[a + 1] - y) * (w[a + 1] - y); if (e < d) d = e; } if (d > far) { far = d; best = q; if (d === 1e9) break; } }
        lay(best, x, y); return best;
      } };
    }
    // the map is cut into squares of 5 x 5 places (the start lies in the middle of its own); what the people of one square have is dealt out together
    function square(c, tag, x, y, f) {
      const bx = fdiv(x + 2, 5), by = fdiv(y + 2, 5), m = c.g['5' + tag] || (c.g['5' + tag] = new Map()), key = xy(bx, by); let r = m.get(key); if (r) return r;
      const F = []; for (let b = 0; b < 25; b++) { const px = bx * 5 - 2 + b % 5, py = by * 5 - 2 + fdiv(b, 5), n = count(c, px, py); for (let i = 0; i < n; i++) F.push([px, py, i]); }
      r = f(F); if (m.size > 200) m.clear(); m.set(key, r); return r;
    }
    const folkRows = (c, id) => { const p = core(c, id); return square(c, 'folk', p.x, p.y, F => { const D = [0, 1, 2, 3].map(k => deck(c, 720 + k)), M = new Map(); for (const [x, y, i] of F) { const n = nid(x, y, i), h = hash(c, 'folk ' + n); M.set(n, { fear: D[0].take(tab(c.ei, T.FEARS), h, x, y), secret: D[1].take(tab(c.ei, T.SECRETS), h, x, y), bond: D[2].take(tab(c.ei, T.BONDS), h, x, y), flaw: D[3].take(tab(c.ei, T.FLAWS), h, x, y) }); } return M; }).get(nid(p.x, p.y, p.i)); };
    const flawOf = (c, id) => { const p = core(c, id); return fill(c, folkRows(c, id).flaw, Object.assign({ N: said(c, p.x, p.y) }, pron(p.she)), 'flaw ' + id, true); };
    const fearRow = (c, id) => folkRows(c, id).fear;
    // family, debts, old loves, rivals: a tie always holds from both ends. In a place 0-1, 2-3 ...; from town to town the third of one and the third of the other
    function ties(c, id) {
      return memo(c, 't' + id, () => {
        const p = core(c, id), out = [], n = count(c, p.x, p.y), fits = (w, she) => /sister|mother/.test(w) ? she : /brother/.test(w) ? !she : true;
        const tie = (other) => {
          const o = core(c, other); if (!o) return; const [a, b] = id < other ? [p, o] : [o, p], one = a === p; let k = draw(c, 'tie ' + a.id + '&' + b.id, T.TIES.length), row = null;
          for (let g = 0; g < T.TIES.length; g++, k = (k + 1) % T.TIES.length) if (fits(T.TIES[k][0], b.she) && fits(T.TIES[k][1], a.she)) { row = T.TIES[k]; break; }
          out.push({ to: other, what: fill(c, row[one ? 0 : 1], pron(p.she), id, true), text: fill(c, row[2], null, id) });
        };
        const m = p.i ^ 1; if (m < n) tie(nid(p.x, p.y, m));
        if (p.i === 2 && isHub(c, p.x, p.y)) { const bx = block(p.x), by = block(p.y), v = draw(c, 'pairs', 2), o = v ? hub(c, bx, mod(by, 2) ? by - 1 : by + 1) : hub(c, mod(bx, 2) ? bx - 1 : bx + 1, by); if (o && count(c, o.x, o.y) > 2) tie(nid(o.x, o.y, 2)); }
        return out;
      });
    }
    // everybody in the five nearest places where people live; somebody among them, whom this one could know
    const others = (c, x, y) => memo(c, 'others' + xy(x, y), () => { const o = []; for (const h of settled(c, x, y, 8)) { if (o.length >= 14) break; for (let i = 0; i < count(c, h.x, h.y); i++) o.push(nid(h.x, h.y, i)); } return o; });
    const elsewhere = (c, x, y, name) => pick(c, name + ' which', others(c, x, y));

    // ------------------------------------------------------------------ things that somebody wants. Id i:x,y:0 a relic, 1 something written, 2 a cure, 3 something alive, 9 a keepsake, 7 what lies there at the start; i:n:x,y:i:0 what a person owns
    const TH = ['r', 'd', 'c', 'b'].map(k => T.THINGS.filter(r => r[3] === k)), STOP = new Set('the a an of in on to with and for from one two at by it'.split(' '));
    const COLOUR = /\b(?:red|blue|black|white|grey|green|yellow|golden|gold|silver|gilded)\b/;
    function words(s) { const o = []; for (const w of s.toLowerCase().replace(/'s\b/g, '').replace(/[^a-z\- ]/g, ' ').split(/\s+/)) if (w && !STOP.has(w) && !o.includes(w)) o.push(w); return o; }
    function thing(c, id) {
      return memo(c, 'i' + id, () => {
        let m = /^i:(-?\d+),(-?\d+):(\d+)$/.exec(id), n = 'thing ' + id, L, slot = -1, owner = null, at = null;
        if (m) { slot = Number(m[3]); at = pid(Number(m[1]), Number(m[2])); L = TH[slot] || TH[0]; }
        else { m = /^i:(n:-?\d+,-?\d+:\d+):0$/.exec(id); if (!m || !core(c, m[1])) return 0; owner = m[1]; const p = core(c, owner); at = pid(p.x, p.y); L = odds1000(c, n + ' sort', 700) ? TH[0] : TH[1]; }
        if (slot === 9) {
          const G = grand(c), k = G.keepsakes.findIndex(q => q.id === id); if (k < 0) return 0; const row = G.keepRows[k], v = { W: G.W, S: G.vars.S, P: saidId(c, at) }, name = fill(c, row[0], v, n, true);
          return { id, name: finish('the ' + name, true), words: words(fill(c, row[1], v, n, true) + ' ' + name), kind: 'relic', look: fill(c, row[2], v, n), story: fill(c, apart(c, 'keep deep', tab(c.ei, T.KEEP_DEEP), 0, 0, k), v, n), where: at, owner: null };
        }
        if (slot === 7) { if (at !== 'p:0,0') return 0; const g = opening(c).row[3].split(' : ').map(s => fill(c, s, null, n, true)); return { id, name: g[0], words: words(g[1] + ' ' + g[0].split(',')[0]), kind: 'tool', look: fill(c, pickE(c, n + ' look', T.THING_LOOK), null, n), story: null, where: at, owner: null }; }
        if (slot > 3 || (slot >= 0 && !deep(c, Number(m[1]), Number(m[2])))) return 0;
        const row = pick(c, n + ' what', L), noun = fill(c, row[c.ei], null, n, true), AL = row[3] === 'b' ? T.BEAST_ADJ : row[3] === 'c' ? T.CURE_ADJ : T.THING_ADJ; let ak = draw(c, n + ' how', AL.length); while (noun.includes(AL[ak]) || (COLOUR.test(noun) && COLOUR.test(AL[ak]))) ak = (ak + 1) % AL.length; const adj = AL[ak];
        return { id, name: finish('the ' + adj + ' ' + noun, true), words: words(adj + ' ' + noun + ' ' + row[4]), kind: { r: 'relic', d: 'paper', c: 'cure', b: 'alive' }[row[3]], look: fill(c, pickE(c, n + ' look', T.THING_LOOK), null, n), story: null, where: at, owner };
      }) || null;
    }

    // ------------------------------------------------------------------ powers
    const fid = (i) => 'f:' + i, parseF = (id) => { const m = /^f:(\d+)$/.exec(id); return m ? Number(m[1]) : -1; };
    const foeOf = (c, i) => { const N = near(c); return i < N.n ? (i + 1) % N.n : N.n + ((i - N.n) ^ 1); };
    function powerCore(c, i) {
      return memo(c, 'f' + i, () => {
        const s = seat(c, i), row = rowOf(T.POWER_TYPES, s.type), L = tab(c.ei, T.POWER_NAMES[s.type]), r = rootName(c, s.x + 1, s.y + 1), t = L[(draw(c, 'power names', 60) + i) % L.length];
        return { i, name: t.replace('{R}', r.name), meaning: /\{R\}/.test(t) ? r.name + ': ' + r.meaning : null, type: row[1 + c.ei], typeKey: s.type, seat: s, leader: nid(s.x, s.y, 0), level: clamp(level(c, s.x, s.y) + 1, 2, 30), order: row[7] };
      });
    }
    const goalOf = (c, i) => { const N = near(c), off = shuffled(c, 'goals', GOALS.keys); return GOALS.of[i < N.n ? off[i % off.length] : off[(i * 5 + draw(c, 'goal ' + i, 5)) % off.length]]; };
    // where two plans cross: one place for each pair of foes, on the way between their seats
    const CROSS = new Set(['bridge', 'ford', 'crossroads', 'village', 'inn', 'toll', 'pass', 'market', 'mill', 'farm']);
    function crossing(c, a, b) { const [i, j] = a < b ? [a, b] : [b, a], p = seat(c, i), q = seat(c, j); return memo(c, 'x' + i + '&' + j, () => { const mx = fdiv(p.x + q.x, 2), my = fdiv(p.y + q.y, 2), L = around(c, mx, my, 'cross', (x, y) => CROSS.has(kindAt(c, x, y)) && !seatAt(c, x, y), 1, 9)[0]; return L ? pid(L.x, L.y) : pid(p.x, p.y); }); }
    function plan(c, i) {
      return memo(c, 'plan' + i, () => {
        const N = near(c), s = seat(c, i); if (i === N.g) return grand(c).steps.map(q => ({ what: q.what, where: q.where, sign: q.sign, day: q.day }));
        const goal = goalOf(c, i), foe = foeOf(c, i), P = powerCore(c, i), E = powerCore(c, foe), small = around(c, s.x, s.y, 'small', (x, y) => SMALL.has(kindAt(c, x, y)), 3, 14), big = towns(c, s.x, s.y, 3), low = deeps(c, s.x, s.y, 3), at = (L, m) => { const p = L.length ? L[m % L.length] : s; return pid(p.x, p.y); }; let nn = 0, tn = 0, dn = 0, day = 4 + draw(c, 'plan day ' + i, 9);
        return goal.steps.map((q, k) => {
          const w = q.at === 'N' ? at(small, nn++) : q.at === 'T' ? at(big, tn++) : q.at === 'D' ? at(low, dn++) : q.at === 'X' ? crossing(c, i, foe) : q.at === 'E' ? pid(E.seat.x, E.seat.y) : pid(s.x, s.y);
          const v = { here: saidId(c, w), E: E.name, F: P.name, N: saidId(c, at(small, 0)), W: core(c, P.leader).short }, o = { what: fill(c, q.what, v, 'plan ' + i + ',' + k), where: w, sign: fill(c, q.sign, v, 'sign ' + i + ',' + k), day }; day += 8 + draw(c, 'plan gap ' + i + ',' + k, 9); return o;
        });
      });
    }
    // what a power is after: always "to ...", so that it can stand after "they want" and after a colon
    const goalText = (c, i) => i === near(c).g ? grand(c).aim : fill(c, goalOf(c, i).text, null, 'goal', true);
    const coverOf = (c, i) => { const L = shuffled(c, 'covers', T.COVERS); return L[i % L.length]; };                    // what it says that it wants
    function crackOf(c, i) {
      return memo(c, 'crack' + i, () => {
        const P = powerCore(c, i), s = P.seat, E = powerCore(c, foeOf(c, i)), h = settled(c, s.x, s.y, 2), d = deeps(c, s.x, s.y, 1)[0], third = nid(s.x, s.y, 1 + draw(c, 'second ' + i, count(c, s.x, s.y) - 1)), L = tab(c.ei, T.CRACKS), N = near(c), row = i < N.n ? shuffled(c, 'cracks', L)[i] : pick(c, 'crack ' + i, L);
        const order = fill(c, row, { N: said(c, h[0].x, h[0].y), D: said(c, d.x, d.y), L2: whoIs(c, third), E: E.name, X: said(c, h[h.length - 1].x, h[h.length - 1].y) }, 'crack ' + i, true);
        return { order, text: finish('There is one order that they would refuse. It is ' + order + '.'), third };
      });
    }
    function power(seed, id) {
      const c = ctx(seed), i = parseF(id); if (i < 0) return null; const P = powerCore(c, i), N = near(c), s = P.seat, top = DATA.ceiling[String(P.level)], num = {}, CR = tab(c.ei, T.CREEDS); [...P.order].forEach((k, j) => { num[k] = Math.max(0, top - 2 * j); });
      return { id, name: P.name, meaning: P.meaning, type: P.type, typeKey: P.typeKey, leader: P.leader, goal: goalText(c, i), claim: finish('They say that they only want ' + coverOf(c, i) + '.'), force: num.F, knowledge: num.K, loyalty: num.L, best: { F: 'force', K: 'knowledge', L: 'loyalty' }[P.order[0]], level: P.level, seat: pid(s.x, s.y), plan: plan(c, i), foe: fid(foeOf(c, i)), crack: crackOf(c, i),
        creed: fill(c, i < N.n ? shuffled(c, 'creeds', CR)[i] : pick(c, 'creed ' + i, CR), null, 'creed ' + i), threads: [0, 1, 2, 3, 4, 5].map(k => 't:' + id + ':' + k), near: i < N.n };
    }

    // ------------------------------------------------------------------ the story of the land, made of real places and people
    const WAYSIDE = new Set(['bridge', 'ford', 'crossroads', 'pass', 'toll', 'village', 'inn', 'farm', 'spring', 'mill']);
    function grand(c) {
      return memo(c, 'grand', () => {
        const N = near(c), K = N.keys, g = N.g, s = N.seats[g], D = DEEDS.of[K.deeds], heart = rowOf(T.HEARTS, K.hearts), fate = rowOf(T.FATES, K.fates), bar = rowOf(T.BARS, K.bars), who = rowOf(T.WHO, K.who), why = rowOf(T.MOTIVES, K.motives), lair = rowOf(T.LAIRS, K.lairs), pull = rowOf(T.DRAWS, K.draws);
        const P = powerCore(c, g), lead = core(c, P.leader), E = powerCore(c, foeOf(c, g)), bySeat = (p) => p.x === s.x && p.y === s.y;
        const TW = lair[1] === 'city' ? { x: s.x, y: s.y } : towns(c, 0, 0, 3).find(p => !bySeat(p)) || towns(c, 0, 0, 1)[0];
        const small = around(c, TW.x, TW.y, 'folk', (x, y) => (SMALL.has(kindAt(c, x, y)) || kindAt(c, x, y) === 'hermitage') && !seatAt(c, x, y) && !(x === 0 && y === 0), 4, 16), low = deeps(c, TW.x, TW.y, 5).filter(p => !bySeat(p)), xs = around(c, fdiv(TW.x + s.x, 2), fdiv(TW.y + s.y, 2), 'way', (x, y) => WAYSIDE.has(kindAt(c, x, y)) && !seatAt(c, x, y) && !(x === 0 && y === 0), 2, 14);
        const spot = (L, i) => { const p = L[i % L.length]; return pid(p.x, p.y); }, Tid = pid(TW.x, TW.y), Sid = pid(s.x, s.y);
        // the person at the heart of it: a real one, met under the name the place knows
        const at = { N: small[draw(c, 'heart place', Math.min(3, small.length))], S: s, T: TW, B: { x: 0, y: 0 }, R: xs.find(p => count(c, p.x, p.y) > 0) || small[0], D: settled(c, low[0].x, low[0].y, 3)[draw(c, 'heart place', 3)] }[fate[1]], hn0 = count(c, at.x, at.y);
        let hi = draw(c, 'heart which', hn0); if ((bySeat(at) || at === TW || seatAt(c, at.x, at.y)) && hi === 0) hi = 1; if (at.x === 0 && at.y === 0) hi = 2;
        const hid = nid(at.x, at.y, hi), H0 = core(c, hid), masked = ['hiding', 'thoughtdead', 'wrongname', 'yourstreet', 'below'].includes(fate[0]); let hn = H0.short;
        if (masked || hn === lead.short) { const L = folkNames(c, groupAt(c, TW.x, TW.y), 0, 0); const near3 = new Set([[TW.x, TW.y], [at.x, at.y], [0, 0]].flatMap(p => namesAt(c, p[0], p[1]).map(q => q.name)).concat(lead.short)); let k = draw(c, 'heart name', L.length); for (let j = 0; j < L.length && near3.has(L[k].name); j++) k = (k + 1) % L.length; hn = L[k].name; }
        const kn = 3 + draw(c, 'keepsakes', 3), v = Object.assign({ W: lead.short, We: P.name, T: said(c, TW.x, TW.y), S: said(c, s.x, s.y), H: hn, N: said(c, small[0].x, small[0].y), D: said(c, low[0].x, low[0].y), E: E.name, F: E.name, kn: T.NUMS[kn - 2] }, pron(lead.she, 'w'), pron(H0.she, 'h'), { WShe: cap(PRO(lead.she).she), HShe: cap(PRO(H0.she).she), HShe2: odds1000(c, 'young one', 500) ? 'She' : 'He', HShe3: odds1000(c, 'laugher', 500) ? 'She' : 'He' });
        v.Wt = lead.trade; v.Hr = fill(c, heart[1 + c.ei], v, 'heart', true); if (H0.she) v.Hr = v.Hr.replace(/^lord of/, 'lady of').replace(/man$/, 'woman');
        const f = (t, n, open) => fill(c, t, v, 'grand ' + n, open); let n = 0, d = 0, x = 0, day = 5 + draw(c, 'grand day', 6);
        const steps6 = D.steps.map((q, i) => { const w = q.at === 'V' ? Tid : q.at === 'N' ? spot(small, n++) : q.at === 'D' ? spot(low, d++) : q.at === 'X' ? spot(xs, x++) : Sid, o = { n: i + 1, day, where: w }; v.here = saidId(c, w); o.what = f(q.what, 'step ' + i); o.sign = f(q.sign, 'sign ' + i); day += 9 + i * 2 + draw(c, 'grand gap ' + i, 7); return o; });
        delete v.here;
        const spread = deeps(c, 0, 0, 12).filter(p => !bySeat(p)), needK = bar[2] === 'K', gap = Math.max(1, fdiv(spread.length, kn)), keepsakes = needK ? Array.from({ length: kn }, (_, i) => { const p = spread[(i * gap) % spread.length]; return { id: 'i:' + xy(p.x, p.y) + ':9', where: pid(p.x, p.y) }; }) : [], keepRows = needK ? some(c, 'keepsake rows', tab(c.ei, T.KEEPSAKES), kn) : [];
        // ways to break it: each comes from one of the draws, is known by a real person, and at least one needs no fight
        const tn = count(c, TW.x, TW.y), learn = [nid(small[0].x, small[0].y, draw(c, 'learn a', count(c, small[0].x, small[0].y))), hid, nid(TW.x, TW.y, 2 % tn), nid(s.x, s.y, 1)], hs = (t) => { const [how, score] = t.split(':'); return { how, score }; };
        const nearest = (kinds, or) => { const p = around(c, TW.x, TW.y, kinds[0], (x, y) => kinds.includes(kindAt(c, x, y)), 1, 12)[0]; return p ? pid(p.x, p.y) : or; };
        const need = { K: () => keepsakes.map(k => k.id), H: () => [hid], O: () => [nid(TW.x, TW.y, 0)], M: () => [nid(TW.x, TW.y, 0), 'i:' + P.leader + ':0'], Y: () => [nid(s.x, s.y, 1)], 3: () => [0, 1, 2].map(i => nid(s.x, s.y, i)), L: () => [spot(low, 0)], B: () => [nearest(['bridge', 'ford'], spot(xs, 0))], W: () => [nearest(['pass', 'crag'], spot(xs, 0))], I: () => [nearest(['mill'], Tid)], T: () => [Tid], F: () => [fid(foeOf(c, g))], '-': () => [spot(xs, 0)] }[bar[5]]();
        const ways = [
          Object.assign({ key: 'bar', text: f(bar[4], 'way bar'), needs: need, fight: false, opens: true, from: learn[0] }, hs(bar[3])), Object.assign({ key: 'reason', text: f(why[3], 'way why'), needs: [P.leader], fight: false, from: learn[1] }, hs(why[2])), Object.assign({ key: 'weakness', text: f(who[7], 'way who'), needs: [Sid], fight: false, from: learn[2] }, hs(who[6])),
          { key: 'force', how: 'force', score: 'Strength', text: f(needK ? 'When the strength is gone, go to {S} and end it by hand. Go before breakfast.' : 'Go to {S} with everybody who has lost something, and end it by hand.', 'way force'), needs: [Sid], fight: true, after: needK ? 'bar' : null, from: learn[3] }];
        const late = f(D.late, 'late'), after = f(D.after, 'after'), ev = Object.assign({}, v, { late, after }), end = (k) => fill(c, pickE(c, 'end ' + k, T.ENDINGS[k]), ev, 'end ' + k), one = (k, list) => fill(c, pickE(c, 'grand ' + k, list), v, k, true);
        return {
          W: v.W, T: v.T, power: g, keys: K, vars: v, town: Tid, seat: Sid, leader: P.leader, title: v.Wt, line: f(who[5], 'line'), heart: { person: hid, name: hn, role: v.Hr, knownAs: masked ? H0.name : null, text: f(heart[4], 'heart'), fate: f(fate[2], 'fate'), fateKey: fate[0] },
          motive: f(why[1], 'why'), deed: f(D.text, 'deed', true), aim: f(D.aim, 'aim', true), bar: f(bar[1], 'bar'), lair: f(lair[2], 'lair'), draw: f(pull[1], 'draw'), first: one('first', T.FIRSTS), profit: one('profit', T.PROFITS), cost: f(pickE(c, 'grand cost', T.COSTS), 'cost'), lie: f(pickE(c, 'grand lie', T.GRAND_LIES), 'lie'),
          steps: steps6, keepsakes, keepRows, ways, endings: [
            { key: 'won', when: (needK ? 'the strength is broken and ' : '') + v.W + ' is beaten at ' + v.S, text: end('won') }, { key: 'talked', when: v.W + ' is brought to stop without a fight', text: end('talked') },
            { key: 'late', when: 'all six steps are done', text: end('late') }, { key: 'price', when: 'it is stopped only after the fourth step, or with the help of ' + E.name, text: end('price') }, { key: 'joined', when: 'you take the side of ' + v.W, text: end('joined') }]
        };
      });
    }
    const grandId = (c) => 't:' + fid(near(c).g) + ':g', shapeOf = (K) => GRAND_ORDER.map(t => t + ':' + K[t]);
    function grandThread(c) {
      const G = grand(c), W = G.leader, L = core(c, W);
      return { id: grandId(c), kind: 'grand', giver: null, who: fid(G.power), leader: W, title: G.title, name: G.deed, line: G.line, want: { verb: 'bring about', object: G.town, text: finish(G.W + ' wants ' + G.aim + '.'), why: G.motive }, target: G.town, holder: W, where: G.seat, obstacle: G.bar, bar: G.bar, heart: G.heart, first: G.first, profit: G.profit, cost: G.cost,
        draw: G.draw, lair: G.lair, steps: G.steps, keepsakes: G.keepsakes, ways: G.ways, twist: G.heart.fate, lie: G.lie, ifIgnored: { after: G.steps[5].day, what: G.endings[2].text }, reward: { kind: 'land', worth: 0, coins: 0, text: G.endings[0].text }, endings: G.endings,
        next: ['t:' + G.heart.person + ':0', 't:' + G.ways[0].from + ':0', 't:' + fid(foeOf(c, G.power)) + ':0'], shape: shapeOf(G.keys), level: clamp(level(c, L.x, L.y) + 1, 2, 30) };
    }

    // the town a person means by "here": the place itself, or the nearest one where people live
    const homeTown = (c, x, y) => SETTLED.has(kindAt(c, x, y)) ? { x, y } : settled(c, x, y, 1)[0];
    // ------------------------------------------------------------------ what the people of a place want. Worked out for all of them at once: no two of them want the same thing, or give the same reason
    const SLOT = { R: 0, D: 1, C: 2, B: 3 };
    function wantsAt(c, x, y) {
      return cell(c, 'wa', x, y, () => {
        const n = count(c, x, y), at = xy(x, y), rows = tab(c.ei, T.WANTS), L = rows.length, base = draw(c, 'wants at ' + at, L), used = new Set(), lows = deeps(c, x, y, 8), folk = others(c, x, y), homes = settled(c, x, y, 6), ht = homeTown(c, x, y), pw = powersAround(c, x, y), out = [];
        const take = (name, list, idOf, ban) => { const m = list.length, s = steps(m), a = draw(c, name, m), g = s[draw(c, name + ' s', s.length)]; for (let i = 0; i < m; i++) { const q = list[(a + i * g) % m], id = idOf(q); if (!used.has(id) && !(ban && ban(q))) { used.add(id); return q; } } return list[a]; };
        const other = (nm, me) => { const s0 = core(c, me).short, L = folk.filter(q => core(c, q).short !== s0); return pick(c, nm + ' holder', L.length ? L : folk); };       // never two of one first name in one job
        for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) {
          const row = rows[mod(base + 5 * (i + 14 * k), L)], t = row[1], me = nid(x, y, i), nm = 'want ' + me + ' ' + k, o = { row, type: t, n: nm };
          if (t in SLOT) { const p = take(nm, lows, q => 'i:' + xy(q.x, q.y) + ':' + SLOT[t]); o.object = 'i:' + xy(p.x, p.y) + ':' + SLOT[t]; o.where = pid(p.x, p.y); o.holder = other(nm, me); }
          else if (t === 'L') { const p = take(nm, lows, q => pid(q.x, q.y)); o.object = o.where = pid(p.x, p.y); o.holder = other(nm, me); }
          else if (t === 'S') { const p = take(nm, homes, q => pid(q.x, q.y), q => q.x === ht.x && q.y === ht.y); o.object = o.where = pid(p.x, p.y); const hc = count(c, p.x, p.y); let h = draw(c, nm + ' holder', hc); for (let j = 1; j < hc && core(c, nid(p.x, p.y, h)).short === core(c, me).short; j++) h = (h + 1) % hc; o.holder = nid(p.x, p.y, h); }
          else if (t === 'F') { const p = take(nm, pw, q => fid(q.i), q => { const l = powerCore(c, q.i).leader; return l === me || core(c, l).short === core(c, me).short; }); o.object = fid(p.i); o.holder = powerCore(c, p.i).leader; if (o.holder === me) { o.object = fid(foeOf(c, p.i)); o.holder = powerCore(c, foeOf(c, p.i)).leader; } }
          else { const p = take(nm, folk, q => t === 'H' ? 'i:' + q + ':0' : q, q => core(c, q).short === core(c, me).short); const h = core(c, p); o.holder = p; o.object = t === 'H' ? 'i:' + p + ':0' : p; o.where = pid(h.x, h.y); }
          out.push(o);
        }
        return { n, of: (i, k) => out[k * n + i] };
      });
    }
    function wantOf(c, id, k) { const p = core(c, id), o = wantsAt(c, p.x, p.y).of(p.i, k); if (o.where === undefined) o.where = plan(c, parseF(o.object))[draw(c, o.n + ' step', 3)].where; return o; }
    function said2(c, id) { const t = id.charAt(0); return t === 'i' ? thing(c, id).name : t === 'p' ? saidId(c, id) : t === 'f' ? powerCore(c, parseF(id)).name : whoIs(c, id); }
    function threadVars(c, id, o) {
      const p = core(c, id), h = core(c, o.holder), pw = powersAround(c, p.x, p.y), f = o.object.charAt(0) === 'f' ? parseF(o.object) : pw[0].i, q = settled(c, p.x, p.y, 3), ht = homeTown(c, p.x, p.y);
      return Object.assign({ G: p.short, Gt: whoIs(c, id), H: h.short, Ht: whoIs(c, o.holder), O: () => said2(c, o.object), P: saidId(c, o.where), T: said(c, ht.x, ht.y), N: said(c, p.x, p.y), F: powerCore(c, f).name, E: powerCore(c, foeOf(c, f)).name, Q: said(c, q[0].x, q[0].y), Q2: said(c, q[q.length - 1].x, q[q.length - 1].y), he2: 'he', hm3: 'them', HShe: cap(PRO(h.she).she), pov: 'they' }, pron(p.she), pron(h.she, 'h'));
    }
    // the reason: its place in the row (0, 1, 2) is the same for the whole place, so the rows alone keep the reasons apart
    const whyOf = (c, o, v) => { const L = o.row[5].split(';').map(s => s.trim()); return fill(c, L[draw(c, o.n + ' why', L.length)], v, o.n + ' why'); };
    const withTrade = (s) => s.replace('{H}', '{Ht}');       // the first naming of the other one in a job is with the trade: "Umbra the ferryman"
    // the letter of a wish: d a thing in a deep place, l a deep place, h a thing somebody has, p a person, s a place where people live, f a power
    const LETTER = { R: 'd', D: 'd', C: 'd', B: 'd', H: 'h', P: 'p', L: 'l', S: 's', F: 'f' }, FIT = new Map([[T.OBSTACLES, 4]]), fits = (ei, list, t) => tab(ei, list).filter(r => { const f = r[FIT.get(list) || 0]; return f === '*' || f.includes(t); }), goes = (c, list, t) => memo(c, 'goes ' + t + list.length + list[0][1].slice(0, 12), () => fits(c.ei, list, t));
    const DECKS = ['obstacle', 'third', 'odd', 'twist', 'lie', 'ignored', 'reward'];
    function rowsFor(c, jobs, had) {                          // jobs: [name, letter, x, y]; had: [rows, x, y] that are out already
      const D = DECKS.map((n, k) => deck(c, 700 + k)); for (const [R, x, y] of had || []) DECKS.forEach((n, k) => D[k].lay(R[n], x, y));
      return jobs.map(([name, t, x, y]) => {
        const h = hash(c, name), take = (k, list, ok) => D[k].take(list, h, x, y, ok), obstacle = take(0, goes(c, T.OBSTACLES, t)), w2 = obstacle[2].split(':', 2).join(':'), w3 = obstacle[3].split(':', 2).join(':');
        return { obstacle, third: take(1, goes(c, T.WAYS, t), q => q[1] !== w2 && q[1] !== w3), odd: take(2, goes(c, T.ODD, t)), twist: take(3, goes(c, T.TWISTS, t)), lie: take(4, goes(c, T.LIES, t)), ignored: take(5, goes(c, T.IGNORED, t)), reward: take(6, tab(c.ei, T.REWARDS)) };
      });
    }
    // the first jobs of 5 x 5 places are dealt out together (the start lies in the middle of its square), the second and third ones place by place
    const letterAt = (c, x, y, i, k) => { const rows = tab(c.ei, T.WANTS), L = rows.length; return LETTER[rows[mod(draw(c, 'wants at ' + xy(x, y), L) + 5 * (i + 14 * k), L)][1]]; };
    const dealt = (c, x, y) => square(c, 'jobs', x, y, F => { const R = rowsFor(c, F.map(([px, py, i]) => ['job ' + nid(px, py, i), letterAt(c, px, py, i, 0), px, py])), M = new Map(); F.forEach(([px, py, i], j) => M.set(nid(px, py, i), R[j])); return M; });
    const jobRows = (c, x, y) => cell(c, 'jr', x, y, () => {
      const n = count(c, x, y), D1 = dealt(c, x, y), F = [], L = []; for (let i = 0; i < n; i++) F.push(D1.get(nid(x, y, i))); for (let k = 1; k < 3; k++) for (let i = 0; i < n; i++) L.push(['job ' + nid(x, y, i) + ' ' + k, letterAt(c, x, y, i, k), x, y]);
      const R = F.concat(rowsFor(c, L, F.map(q => [q, x, y]))); return (i, k) => R[k * n + i];
    });
    const powerRows = (c, i) => memo(c, 'jr ' + i, () => { const q = seat(c, i); return rowsFor(c, [0, 1, 2, 3, 4, 5].map(k => ['job ' + fid(i) + ' ' + k, 'f', q.x, q.y]), [...dealt(c, q.x, q.y)].map(([id, R]) => { const p = parseN(id); return [R, p[0], p[1]]; })); });   // not what the people around its seat ask for
    function sway(c, n, R, v) {
      const ob = R.obstacle, f = (s, m) => fill(c, s, v, n + ' ' + m), wayOf = (s, m) => { const a = s.split(':'); return { how: a[0], score: a[1], text: f(a.slice(2).join(':'), m) }; };
      const third = R.third, th = third[1].split(':'), odd = R.odd;
      return { obstacle: f(ob[1], 'obstacle'), okey: T.OBSTACLES.indexOf(T.OBSTACLES.find(r => r[1] === ob[1])), ways: [wayOf(ob[2], 'way a'), wayOf(ob[3], 'way b'), { how: th[0], score: th[1], text: f(third[2], 'way c') }, { how: 'odd', score: odd[1], text: f(odd[2], 'way d'), odd: true }] };
    }
    function thread(seed, id) {
      const c = ctx(seed); id = String(id); if (/^t:f:\d+:g$/.test(id)) return id === grandId(c) ? grandThread(c) : null;
      const m = /^t:(n:-?\d+,-?\d+:\d+):([0-2])$/.exec(id), mf = /^t:(f:\d+):([0-5])$/.exec(id); if (!m && !mf) return null;
      let who, o, v, want, target, kind, R; const n = 'job ' + id, f = (s, q) => fill(c, s, v, n + ' ' + q);
      if (m) { who = m[1]; if (!core(c, who)) return null; o = wantOf(c, who, Number(m[2])); { const q = core(c, who); R = jobRows(c, q.x, q.y)(q.i, Number(m[2])); } v = threadVars(c, who, o); want = { verb: o.row[3], object: o.object, text: f(withTrade(o.row[4]), 'want'), why: whyOf(c, o, v) }; target = o.object; kind = o.row[2]; }
      else {                                                 // the job a power gives: a step of its plan needs somebody nobody knows
        const i = parseF(mf[1]), P = powerCore(c, i); R = powerRows(c, i)[Number(mf[2])]; const st = plan(c, i)[Number(mf[2])], foe = powerCore(c, foeOf(c, i)); who = P.leader; o = { type: 'F', object: fid(foeOf(c, i)), holder: foe.leader, where: st.where, n }; v = Object.assign(threadVars(c, who, o), { F: foe.name, E: P.name, P: saidId(c, st.where) });
        want = { verb: 'help with', object: st.where, text: f(pickE(c, n + ' ask', T.ERRANDS), 'want'), why: st.what }; target = st.where; kind = 'power';
      }
      const w = sway(c, n, R, v), rw = R.reward, ig = R.ignored, tw = R.twist, ly = R.lie, p = core(c, who), lv = level(c, ...parseP(o.where)), t = ties(c, who)[0], pf = powersAround(c, p.x, p.y)[0].i;
      const next = ['t:' + o.holder + ':0'].concat(t ? ['t:' + t.to + ':0'] : [], ['t:' + fid(pf) + ':0']);
      return { id, giver: who, kind, want, target, holder: o.holder, where: o.where, obstacle: w.obstacle, ways: w.ways, twist: f(tw[1], 'twist'), twistKey: tw[2], lie: f(ly[1], 'lie'), ifIgnored: { after: Number(ig[1]), what: f(ig[2], 'ignored') },
        reward: { kind: rw[1], worth: Number(rw[0]), coins: ['coins', 'share', 'jewel'].includes(rw[1]) ? Number(rw[0]) * 10 * lv : 0, text: f(rw[2], 'reward') }, next: next.filter((q, i) => next.indexOf(q) === i && q !== id), level: lv, shape: ['want:' + (o.row ? o.row[0] : 'plan'), 'obstacle:' + w.okey, 'twist:' + T.TWISTS.findIndex(q => q[1] === tw[1]), 'lie:' + T.LIES.findIndex(q => q[1] === ly[1]), 'ignored:' + ig[1], 'reward:' + rw[1]] };
    }

    // ------------------------------------------------------------------ what lives there, and the honest warning it leaves
    const atSea = (c, x, y) => ground(c, x, y) === 'sea', band = (lv) => lv < 3 ? 0 : lv < 7 ? 1 : lv < 13 ? 2 : lv < 21 ? 3 : 4;
    function beastAt(c, x, y) {
      return cell(c, 'Z', x, y, () => {
        const k = kindAt(c, x, y), row = DATA.tables.where_they_live[T.LIVES[k] || 0], kinds = DATA.tables.beasts.kinds.map(q => q.kind), inRow = kinds.filter(q => row.tenant.toLowerCase().includes(q.toLowerCase())), n = 'beast ' + xy(x, y);
        const kind = odds1000(c, n + ' usual', 750) ? pick(c, n, inRow) : pick(c, n + ' other', kinds), rest = kinds.filter(q => q !== kind), second = pick(c, n + ' second', rest), wrong = pick(c, n + ' wrong', rest), B = atSea(c, x, y) ? T.BEASTS_SEA : T.BEASTS, one = (q, m) => pickC(c, n + m, B[q], x, y).map(s => fill(c, s, null, n + m, true)), a = one(kind, ' name'), b = one(second, ' second name'), w = one(wrong, ' wrong name');
        return { kind, name: a[0], about: finish(a[1]), second, secondName: b[0], wrong, wrongName: w[0], size: pick(c, n + ' size', DATA.tables.beasts.sizes.filter(s => !/Tiny/.test(s.size))).size, trick: pick(c, n + ' trick', DATA.tables.beasts.tricks).trick, signs: row.signs };
      });
    }
    // how bad it is, in one honest sentence that holds for anybody who reads it (it goes by the level alone)
    const badly = (c, x, y) => fill(c, pickC(c, 'bad ' + xy(x, y), tab(c.ei, (atSea(c, x, y) ? T.HOWBAD_SEA : T.HOWBAD)[band(level(c, x, y))]), x, y), null, 'bad ' + xy(x, y));
    const HOUSED = new Set(['keep', 'temple', 'tower', 'prison', 'mine', 'quarry', 'observatory', 'hermitage', 'farm', 'mill', 'toll', 'beacon', 'saltworks']);
    // the honest warning on arrival. Nobody there: what the beast leaves behind, and how bad it is. People there: how they live with it. What cannot hurt anybody does not warn
    function warningAt(c, x, y) {
      const k = kindAt(c, x, y), town = SETTLED.has(k) && k !== 'keep', folk = HOUSED.has(k) && count(c, x, y) > 0, low = deep(c, x, y), n = 'warn ' + xy(x, y), lv = level(c, x, y), bad = band(lv); if (!low && (town || bad < 1)) return null;
      const b = beastAt(c, x, y), sea = atSea(c, x, y), r = town ? pickC(c, n, tab(c.ei, T.WARN_TOWN), x, y) : folk && low ? pickC(c, n, tab(c.ei, T.WARN_BELOW), x, y) : folk ? null : pickC(c, n, tab(c.ei, sea ? T.WARN_SEA : T.WARN[b.kind]), x, y), how = town ? '' : folk ? fill(c, pickC(c, n + ' folk', tab(c.ei, T.WARN_FOLK[bad]), x, y), null, n + ' folk') : badly(c, x, y);
      return { sense: r ? r[0] : 'sign', text: ((r ? fill(c, r[1], null, n) : '') + ' ' + how).trim(), of: b.kind, level: lv, bad };
    }
    const INSIDE = new Set(['town', 'city', 'village', 'market', 'harbour', 'inn', 'keep', 'tower', 'temple', 'mine', 'wreck', 'ruin', 'cave', 'barrow', 'prison', 'observatory', 'mill', 'farm', 'beacon', 'hermitage', 'toll', 'graveyard']), safeAt = (c, x, y) => fill(c, pickC(c, 'safe ' + xy(x, y), INSIDE.has(kindAt(c, x, y)) ? T.SAFE_IN : atSea(c, x, y) ? T.SAFE_SEA : T.SAFE_OUT, x, y), null, 'safe', true);

    // ------------------------------------------------------------------ one saying about something real; key = placeT, placeW, personT, personW, powerT, powerW (T it is so, W it is not)
    const ROADSAID = ['good at first and bad after', 'dry until the river', 'watched', 'longer than people say', 'empty, and swept', 'uphill both ways'];
    // the template of a rumour, far from the next place that uses it; ok says whether it can be used here
    function lineFar(c, key, x, y, which, ok) { const L = shuffled(c, 'rumour ' + key, tab(c.ei, T.RUMOURS[key])), m = strides(L.length)[which % 3]; let i = mod(x + m * y + draw(c, 'rumour ' + key + ' shift', L.length), L.length); for (let g = 0; g < L.length && ok && !ok(L[i]); g++) i = (i + 1) % L.length; return L[i]; }
    function sayPlace(c, table, key, x, y, n, self, line) {
      const b = beastAt(c, x, y), me = self ? core(c, self) : null, th = deep(c, x, y) ? 'i:' + xy(x, y) + ':' + draw(c, n + ' slot', 3) : null, e = me ? Math.abs(me.x - x) + Math.abs(me.y - y) : 1;
      return fill(c, line || pickE(c, n, table[key]), Object.assign({ P: said(c, x, y), ten: b.name, ten2: b.wrongName, O: () => th ? thing(c, th).name : 'an old chest', bad: () => badly(c, x, y), road: pick(c, n + ' road', ROADSAID), days: e < 2 ? 'one day' : e < 10 ? T.NUMS[e - 2] + ' days' : 'many days', safe: safeAt(c, x, y) }, pron(me ? me.she : true)), n);
    }
    function sayPerson(c, table, key, id, n, self, from) {
      const p = core(c, id), me = self ? core(c, self) : null, t = ties(c, id)[0], pr = pron(p.she); let list = tab(c.ei, table[key]); if (!t) list = list.filter(s => !s.includes('{X2}'));
      return fill(c, from ? lineFar(c, key, from[0], from[1], 1, q => list.includes(q)) : pick(c, n, list), Object.assign({ X: whoIs(c, id), Y: said(c, p.x, p.y), O2: () => said2(c, wantOf(c, id, 0).object), flaw: () => flawOf(c, id), X2: () => core(c, t.to).short, tie: () => t.text, cue: () => fill(c, fearRow(c, id)[0], pr, 'fear ' + id, true), E: () => powerCore(c, powersAround(c, p.x, p.y)[0].i).name }, pron(me ? me.she : true), pron(p.she, 'h'), { HShe: cap(pr.she) }), n);
    }
    function sayPower(c, table, key, i, n, self, turn) {
      const row = (L) => turn === undefined ? pick(c, n, L) : Array.isArray(turn) ? lineFar(c, name, turn[0], turn[1], 2) : L[turn % L.length];
      const P = powerCore(c, i), s = P.seat, st = plan(c, i)[draw(c, n + ' step', 3)], h = self ? core(c, self) : s, big = i === near(c).g; const name = key === 'powerT' && st.sign.includes(low1(saidId(c, st.where)).slice(1)) ? 'powerTs' : key; let list = tab(c.ei, table[name]); if (big && key === 'powerT') list = list.filter(q => !q.includes('{goal}'));       // what the one behind it all is after is never told as a thing everybody knows
      return { about: fid(i), place: st.where, text: fill(c, row(list), { Z: P.name, E: () => powerCore(c, foeOf(c, i)).name, P: saidId(c, st.where), sign: st.sign, L2: () => whoIs(c, P.leader), Y: said(c, s.x, s.y), crack: () => crackOf(c, i).order, goal: () => goalText(c, i), cover: coverOf(c, i), N: said(c, h.x, h.y) }, n) };
    }

    // ------------------------------------------------------------------ PERSON
    const TWELVE = ['Neutral', 'Helpful', 'Greedy', 'Unfriendly', 'Neutral', 'Hostile', 'Helpful', 'Devoted', 'Greedy', 'Neutral', 'Unfriendly', 'Helpful'], STEP = { Devoted: 5, Helpful: 5, Neutral: 0, Greedy: 0, Unfriendly: -5, Hostile: -5 };
    const agendaOf = (c, x, y, i) => i === 0 && seatAt(c, x, y) ? pick(c, 'agenda of the seat ' + xy(x, y), ['Neutral', 'Greedy', 'Unfriendly', 'Hostile', 'Helpful']) : apart(c, 'agenda', TWELVE, x, y, i);
    // a greeting nobody else here has, nor anybody next door: the first, second, third ... of one mood in a place each take the next line of the place's own fifth
    function greeting(c, x, y, i) { const a = agendaOf(c, x, y, i), L = tab(c.ei, T.GREET[a]), k = colour(c, x, y), m = fdiv(L.length - k - 1, 5) + 1; let r = 0; for (let j = 0; j < i; j++) if (agendaOf(c, x, y, j) === a) r++; return L[5 * ((draw(c, 'greet at ' + xy(x, y) + a, m) + r) % m) + k]; }
    function person(seed, id) {
      const c = ctx(seed), p = core(c, String(id)); if (!p) return null; const { x, y, i } = p, n = 'person ' + id, pr = pron(p.she), here = said(c, x, y), G = grand(c), st = seatAt(c, x, y), isLead = !!st && i === 0, agenda = agendaOf(c, x, y, i), pw = powersAround(c, x, y), member = isLead ? st.i : pw[0].d < 400 && odds1000(c, n + ' member', 300) ? pw[0].i : -1;
      const o = wantOf(c, id, 0), v = threadVars(c, id, o), base = Object.assign({ N: here, G: p.short }, pr), f = (s, q, more, open) => fill(c, s, more ? Object.assign({}, base, more) : base, n + ' ' + q, open);
      const fr = fearRow(c, id), other = elsewhere(c, x, y, n + ' other'), ox = core(c, other), lows = deeps(c, x, y, 4), d = lows[draw(c, n + ' secret place', lows.length)], sf = pw[draw(c, n + ' secret power', Math.min(3, pw.length))].i;
      // the secret touches somebody or something real
      const sr = folkRows(c, id).secret, tid = 'i:' + xy(d.x, d.y) + ':' + draw(c, n + ' secret thing', 3), sx = { X: () => whoIs(c, other), Y: sr[0] === 'P' ? said(c, ox.x, ox.y) : said(c, d.x, d.y), Z: () => powerCore(c, sf).name, O: () => thing(c, tid).name, hm2: PRO(ox.she).hm };
      let secret = { text: f(sr[1], 'secret', sx), about: { P: other, L: pid(d.x, d.y), F: fid(sf), T: tid }[sr[0]] || pid(x, y) };
      if (G.heart.person === id) secret = { text: finish((G.heart.knownAs ? pr.her + ' real name is ' + G.heart.name + '. ' : '') + G.heart.text + (['held', 'serving', 'asleep'].includes(G.heart.fateKey) ? ' ' + G.heart.fate : ' ' + G.W + ' is looking for ' + pr.hm + '.')), about: G.leader, heart: true };
      const br = folkRows(c, id).bond, bt = elsewhere(c, x, y, n + ' bond'), homes = settled(c, x, y, 4), bh = homes[draw(c, n + ' bond place', homes.length)];
      const bond = { text: f(br[1], 'bond', { X: () => whoIs(c, bt), Y: said(c, bh.x, bh.y), Z: () => powerCore(c, pw[0].i).name }, true), about: { P: bt, L: pid(bh.x, bh.y), F: fid(pw[0].i) }[br[0]] || pid(x, y) };
      // three or four things this one knows, or thinks to know: about a place, a person and a power in turn
      const tells = [], K = T.KNOWS, sure = draw(c, n + ' surely true', 3), firstSort = draw(c, n + ' knows first', 3), L6 = deeps(c, x, y, 6), folk = others(c, x, y), at2 = xy(x, y);
      const nth = (k, m) => { const s = steps(m); return (draw(c, 'known at ' + at2 + ' ' + m, m) + (i + 12 * (k > 2 ? 1 : 0)) * s[draw(c, 'known at ' + at2 + ' s' + m, s.length)]) % m; };
      for (let k = 0; k < 3 + (odds1000(c, n + ' fourth', 400) ? 1 : 0); k++) {
        const ok = k === sure || odds1000(c, n + ' true ' + k, 670), sort = (firstSort + k) % 3, q = n + ' knows ' + k;
        if (sort === 0) { const L = tab(c.ei, K[ok ? 'placeT' : 'placeW']), j = nth(k, L6.length * L.length), e = L6[j % L6.length]; tells.push({ about: pid(e.x, e.y), text: sayPlace(c, { one: [L[fdiv(j, L6.length)]] }, 'one', e.x, e.y, q, id), true: ok }); }
        else if (sort === 1) { const e = folk[nth(k, folk.length)]; tells.push({ about: e, text: sayPerson(c, K, ok ? 'personT' : 'personW', e, q, id), true: ok }); }
        else { const m = Math.min(4, pw.length), j = nth(k, m * 5), e = sayPower(c, K, ok ? 'powerT' : 'powerW', pw[j % m].i, q, id, fdiv(j, m)); tells.push({ about: e.about, text: e.text, true: ok }); }
      }
      for (const w of G.ways) if (w.from === id) tells.push({ about: w.needs[0], text: w.text, true: true, way: w.key });
      const say = (list, q) => f(apart(c, 'says ' + q, tab(c.ei, list), x, y, i), 'says ' + q);
      return { id, name: p.name, short: p.short, meaning: p.meaning, she: p.she, people: p.people, folk: p.folk, trade: p.trade, home: pid(x, y), native: p.native, look: f('{She} ' + low1(apart(c, 'look', tab(c.ei, T.TELLS), x, y, i)), 'look'), agenda, step: STEP[agenda],
        want: { verb: o.row[3], object: o.object, text: fill(c, withTrade(o.row[4]), v, 'job t:' + id + ':0 want'), why: whyOf(c, o, v) }, fear: { cue: f(fr[0], 'fear', null, true), expectation: f(fr[1], 'fear', null, true), misreading: f(fr[2], 'fear', null, true), reaction: f(fr[3], 'fear', null, true), payoff: f(fr[4], 'fear') }, secret, bond, flaw: finish(p.short + ' ' + flawOf(c, id) + '.'),
        state: G.heart.person === id && ['held', 'asleep', 'vows'].includes(G.heart.fateKey) ? G.heart.fateKey : null, ties: ties(c, id), knows: tells.map(t => t.about), tells, power: member >= 0 ? fid(member) : null, leads: isLead ? fid(member) : null, level: isLead ? powerCore(c, member).level : clamp(level(c, x, y) + draw(c, n + ' level', 3) - 1, 1, 30), owns: 'i:' + id + ':0', threads: ['t:' + id + ':0'].concat(odds1000(c, n + ' second job', 350) ? ['t:' + id + ':1'] : []),
        says: { greet: f(greeting(c, x, y, i), 'says greet'), ask: say(T.ASK, 'ask'), refuse: say(T.REFUSE, 'refuse'), thank: say(T.THANK, 'thank'), lie: say(T.LIE, 'lie') } };
    }

    // ------------------------------------------------------------------ PLACE
    // is it one thing or several? "stepping stones" are, a "row of shoes" is
    const ONE = new Set(['gallows', 'glass', 'compass', 'lost and found']);
    const several = (name) => { if (ONE.has(name)) return false; if (/ and /.test(name)) return true; const h = name.replace(/[{}]/g, '').split(/ (?:of|in|with|without|on|under|at|for|from|by|that|to|between|behind) /)[0].split(' ').pop(); return /[^su]s$/.test(h) && !ONE.has(h) || /^(people|children|teeth|feet|oxen|geese|mice)$/.test(h); };
    function edge(c, x, y, d) {                              // the way between two neighbours: the same from both ends. One way of every place leads toward the start and is never blocked, so the map hangs together
      const [nm, dx, dy] = d, x2 = x + dx, y2 = y + dy, back = dx < 0 || dy < 0, ax = back ? x2 : x, ay = back ? y2 : y, bx = back ? x : x2, by = back ? y : y2, n = 'edge ' + xy(ax, ay) + (dx ? 'e' : 's');
      const toward = (px, py) => !px ? [0, Math.sign(-py)] : !py ? [Math.sign(-px), 0] : odds1000(c, 'home ' + xy(px, py), 500) ? [Math.sign(-px), 0] : [0, Math.sign(-py)], pa = ax || ay ? toward(ax, ay) : [9, 9], pb = bx || by ? toward(bx, by) : [9, 9], tree = (ax + pa[0] === bx && ay + pa[1] === by) || (bx + pb[0] === ax && by + pb[1] === ay);
      const to = roads(c, x, y)[nm], ga = ground(c, ax, ay), gb = ground(c, bx, by), hard = [ga, gb].some(g => g === 'mountain' || g === 'marsh'); if (!to && !tree && draw(c, n, 1000) < (hard ? 300 : 80)) return null;
      const sea = ga === 'sea' || gb === 'sea', lived = count(c, ax, ay) > 0 && count(c, bx, by) > 0, k = sea ? 'boat' : to ? (odds1000(c, 'paved ' + n, 450) ? 'paved' : 'track') : lived ? (odds1000(c, 'way ' + n, 500) ? 'track' : 'path') : hard || ga === 'desert' ? 'wild' : 'path', row = rowOf(T.ROADS, k), wet = sea && ga !== 'sea';
      const days = fdiv(Number(row[4]) * (80 + (hard ? 50 : 0) + draw(c, 'days ' + n, 41)) + 50, 100) / 10, bad = pocket(c, ax, ay) || pocket(c, bx, by), risk = clamp(fdiv(draw(c, 'risk ' + n, 240) + (to ? -60 : 30) + (bad ? 100 : 0) + 50, 100), 0, 3), bl = !tree && !to && odds1000(c, 'blocked ' + n, 70) ? pickE(c, 'block ' + n, sea ? T.BLOCKED_SEA : T.BLOCKED) : null, dl = tab(c.ei, sea ? T.DANGER_SEA : T.DANGER), other = towns(c, ax, ay, 1)[0];
      const v = { ten: () => beastAt(c, wet ? bx : ax, wet ? by : ay).name, F: () => powerCore(c, powersAround(c, ax, ay)[0].i).name, Q: said(c, other.x, other.y) }, road = fill(c, row[1 + c.ei], v, n, true);
      return { to: pid(x2, y2), dir: nm, days, road, kind: k, danger: fill(c, risk === 0 ? (sea ? dl[0] : tab(c.ei, T.DANGER_NONE)[draw(c, 'danger ' + n, 3)]) : dl[1 + (draw(c, 'danger ' + n, dl.length - 1) + risk) % (dl.length - 1)], v, 'danger ' + n), risk, level: Math.max(level(c, ax, ay), level(c, bx, by)), blocked: bl ? fill(c, bl[0], v, 'block ' + n) : null, clear: bl ? bl[1] : null, toward: to || null,
        text: finish((k === 'boat' ? 'a ' + ERA.boat[c.ei] + ' can go ' : k === 'wild' ? 'there is no path ' : road + ' goes ') + nm + (to ? (to === pid(x2, y2) ? ' to ' : ' toward ') + saidId(c, to) : k === 'wild' ? ', only the way to ' + said(c, x2, y2) : ' to ' + said(c, x2, y2)) + '.') };
    }
    function place(seed, x, y) {
      const c = ctx(seed); x = Math.trunc(x); y = Math.trunc(y); const k = kindAt(c, x, y), kd = KIND[k], g = ground(c, x, y), nm = naming(c, x, y), at = xy(x, y), n = 'place ' + at, id = pid(x, y), num = count(c, x, y), town = kd.min >= 5, home = town || k === 'village';
      const st = seatAt(c, x, y), pw = powersAround(c, x, y), held = st ? st.i : (num > 0 || k === 'pass') && pw[0].d < 420 && odds1000(c, n + ' held', 600) ? pw[0].i : -1, qs = settled(c, x, y, 4), Qp = towns(c, x, y, 1)[0], b = beastAt(c, x, y), lows = deeps(c, x, y, 4), fNear = held >= 0 ? held : pw[0].i;
      // two people of this place by name, or two of the next one when nobody lives here
      const hp = num ? { x, y } : qs[0], hc = count(c, hp.x, hp.y), s1 = draw(c, n + ' someone', hc), who = (j) => core(c, nid(hp.x, hp.y, (s1 + j) % hc)).short, v = { N: nm.said, Q: said(c, Qp.x, Qp.y), A: who(0), B: who(1), F: powerCore(c, fNear).name }, f = (s, q, ex, open) => fill(c, s, ex ? Object.assign({}, v, ex) : v, n + ' ' + q, open);
      const one = f(pickC(c, n + ' look', tab(c.ei, T.LOOK[k]), x, y), 'look'); let look, more = {};
      if (home) {
        const pc = (L, q, w) => pickFar(c, 'town ' + q, tab(c.ei, L), x, y, w), row = (L, q, w) => { const r = pc(L, q, w); return { key: r[0], text: f(r[1], q) }; };
        more = { trade: row(T.TRADE, 'trade', 0), problem: row(T.PROBLEM, 'problem', 1), custom: row(T.CUSTOM, 'custom', 2), sight: row(T.SIGHT, 'sight', 3), smell: f(pc(T.SMELL, 'smell', 4), 'smell') }; look = one + ' ' + more.trade.text;
      } else look = one + ' ' + f(pickC(c, n + ' ground', tab(c.ei, T.GROUND[g]), x, y), 'ground');
      const wild = tab(c.ei, T.FEAT[k] || T.FEAT.plain), big = tab(c.ei, T.FEAT.town), fifths = memo(c, 'fifths', () => { const L = shuffled(c, 'town features', big); let a = 0; return fiveParts(L.length).map(k => L.slice(a, a += k)); }), rows = town ? fifths.slice(0, 4 + draw(c, n + ' many', 2)).map((L, j) => pickFar(c, 'town feature ' + j, L, x, y, j)).concat(k === 'harbour' || k === 'market' ? some(c, n + ' own', wild, 2) : []) : k === 'village' ? some(c, n + ' features', wild, 2).concat(some(c, n + ' two', big, 2)) : some(c, n + ' features', wild, 3).concat([pickC(c, n + ' find', tab(c.ei, g === 'sea' ? T.FINDS_SEA : T.FINDS), x, y)]);
      const features = rows.map((r, i) => { const fn = f(r[0], 'f' + i, null, true); return { id: 'x:' + at + ':' + i, name: fn, many: several(r[0]), words: words(fn), act: r[1], look: f(r[2], 'fl' + i), use: f(r[3], 'fu' + i) }; });
      // rumours: a deep place, a person, a power, and sometimes a sign of the story of the land. One at least is wrong, and nobody says which
      const wrong = draw(c, n + ' wrong', 3), G = grand(c), RU = T.RUMOURS, rumours = [], lie = [0, 1, 2].map(i => i === wrong || odds1000(c, n + ' wrong too ' + i, 120)), d = lows[draw(c, n + ' r place', lows.length)];
      rumours.push({ text: sayPlace(c, RU, lie[0] ? 'placeW' : 'placeT', d.x, d.y, n + ' r0', null, lineFar(c, lie[0] ? 'placeW' : 'placeT', x, y, 0)), true: !lie[0], about: pid(d.x, d.y) });
      const rp = num > 1 && odds1000(c, n + ' local', 500) ? nid(x, y, draw(c, n + ' r who', num)) : elsewhere(c, x, y, n + ' r who'); rumours.push({ text: sayPerson(c, RU, lie[1] ? 'personW' : 'personT', rp, n + ' r1', null, [x, y]), true: !lie[1], about: rp });
      const rf = sayPower(c, RU, lie[2] ? 'powerW' : 'powerT', pw[draw(c, n + ' r power', Math.min(3, pw.length))].i, n + ' r2', null, [x, y]); rumours.push({ text: rf.text, true: !lie[2], about: rf.about });
      if (far100(x, y) < 900 && odds1000(c, n + ' grand', 450)) { const s = G.steps[draw(c, n + ' grand step', 2)]; if (s.where !== id && !(rf.about === fid(G.power) && !lie[2])) rumours.push({ text: fill(c, lineFar(c, s.sign.includes(low1(saidId(c, s.where)).slice(1)) ? 'grands' : 'grand', x, y, 0), { P: saidId(c, s.where), sign: s.sign }, n + ' r3'), true: true, about: s.where, step: s.n }); }
      const turn = draw(c, n + ' order', rumours.length); for (let i = 0; i < turn; i++) rumours.push(rumours.shift());
      const sr = SETTLED.has(k) && k !== 'camp' ? pickFar(c, 'secret of a place', tab(c.ei, T.SECRET_PLACE), x, y, 5) : g === 'sea' ? pickC(c, n + ' secret', tab(c.ei, T.SECRET_SEA), x, y) : pickFar(c, 'secret of the wild', tab(c.ei, T.SECRET_WILD), x, y, 0), sd = lows[draw(c, n + ' secret place', lows.length)], sx = elsewhere(c, x, y, n + ' secret who'), so = 'i:' + xy(sd.x, sd.y) + ':' + draw(c, n + ' secret thing', 3), sv = { P: said(c, sd.x, sd.y), X: () => whoIs(c, sx), O: () => thing(c, so).name };
      const secret = { what: f(sr[0], 'secret', sv), how: f(sr[1], 'secret how', Object.assign({}, sv, { X: () => core(c, sx).short })), about: /\{O\}/.test(sr[0]) ? so : /\{X\}/.test(sr[0]) ? sx : /\{P\}/.test(sr[0]) ? pid(sd.x, sd.y) : /\{F\}/.test(sr[0]) ? fid(fNear) : id };
      const hz = pickE(c, n + ' hazard', T.HAZARD[g]), isDeep = deep(c, x, y), holds = isDeep ? [0, 1, 2, 3].map(i => 'i:' + at + ':' + i).concat(G.keepsakes.some(q => q.where === id) ? ['i:' + at + ':9'] : []) : [];
      return Object.assign({ id, x, y, kind: k, label: kd.label[c.ei], name: { name: nm.name, meaning: nm.meaning }, said: nm.said, ground: g, tone: pickC(c, n + ' tone', T.TONES, x, y), level: level(c, x, y), size: kd.size, look, warning: warningAt(c, x, y), features, people: Array.from({ length: num }, (_, i) => nid(x, y, i)), tenant: held >= 0 || home ? null : b.kind, beast: { kind: b.kind, name: b.name, about: b.about, size: b.size, trick: b.trick, signs: b.signs }, power: held >= 0 ? fid(held) : null,
        second: b.second, rumours, secret, ways: DIRS.map(q => edge(c, x, y, q)).filter(Boolean), dungeon: isDeep, holds, market: kd.market, rest: kd.rest, river: river(c, x, y), lake: lake(c, x, y), pocket: pocket(c, x, y), seatOf: st ? fid(st.i) : null, clock: { ticks: 4, warning: f(hz[0], 'warning'), hazard: f(hz[1], 'hazard') }, safe: safeAt(c, x, y) }, more);
    }

    // ------------------------------------------------------------------ HEADER
    function header(seed) {
      const c = ctx(seed), N = near(c), op = opening(c), r = op.row, q = towns(c, 0, 0, 1)[0], d = deeps(c, 0, 0, 1)[0], A = core(c, nid(0, 0, 1)), v = Object.assign({ A: whoIs(c, A.id), P: said(c, d.x, d.y), Q: said(c, q.x, q.y), hm2: 'them', N: said(c, 0, 0) }, pron(A.she)), f = (s, k) => fill(c, s, v, 'opening ' + k), t = DATA.tables, F = DATA.peoples[c.era].peoples;
      const lite = memo(c, 'camp', () => CAMP.campaign(c.seed, { eras: DATA.eras, peoples: DATA.peoples, tables: { campaign_tone: t.campaign_tone, start_area: t.start_area, plot_hook: t.plot_hook, chain: [], objectives: t.objectives, pressures: t.pressures, catalysts: t.catalysts, history_d20: t.history_d20, themes: t.themes, alignment: t.alignment, environment: t.environment } }));
      const land = NAMES.placeName(c.seed, 'land name', DATA.names), hi = t.history_d20.findIndex(e => lite.history.roll >= e.from && lite.history.roll <= e.to), G = thing(c, 'i:0,0:7'), toP = r[5].includes('{P}');
      return { seed: c.seed, era: c.era, tone: lite.tone.tone, dominant: lite.tone.dominant, look: lite.look, alignment: lite.alignment, weather: lite.ground.weather, peoples: landFolk(c).map(i => F[i].people), land: { name: land.name, meaning: land.meaning, text: fill(c, pickE(c, 'land', T.LANDS), { L: land.name }, 'land') },
        history: { roll: lite.history.roll, what: lite.history.what, detail: lite.history.detail || null, text: fill(c, pick(c, 'history', T.HISTORY[hi]), { d: lite.history.detail || '' }, 'history') }, start: 'p:0,0',
        startScene: { key: r[0], area: op.i < 6 ? op.i + 1 : null, place: 'p:0,0', text: f(r[2], 'text'), grab: { id: G.id, name: G.name, words: G.words }, speak: { id: A.id, text: f(r[4], 'speak') }, go: { to: toP ? pid(d.x, d.y) : pid(q.x, q.y), also: toP ? pid(q.x, q.y) : pid(d.x, d.y), text: f(r[5], 'go') } }, powers: N.seats.map(s => fid(s.i)), grand: grandId(c), level: 1 };
    }

    // ------------------------------------------------------------------ CHANGE. season: what one step (0 to 5) of a plan does. seasonOn: how far a plan is on a day. after: what a place is like when something has happened to it
    function season(seed, powerId, step) {
      const c = ctx(seed), i = parseF(powerId); if (i < 0 || !Number.isInteger(step) || step < 0 || step > 5) return null; const P = powerCore(c, i), st = plan(c, i)[step], N = near(c), key = i === N.g ? N.keys.deeds : goalOf(c, i).key, wh = parseP(st.where), n = 'season ' + i + ',' + step, last = step === 5;
      const home = seatAt(c, wh[0], wh[1]), happening = last ? T.AFTER_OF[key] : step >= 3 && count(c, wh[0], wh[1]) > 1 && !(home && home.i !== i) ? 'held' : null;   // the seat of another power is not held so lightly
      return { power: powerId, step, last, day: st.day, what: st.what, where: st.where, sign: st.sign, text: fill(c, pickE(c, n, T.SEASON), { F: P.name, here: saidId(c, st.where), sign: st.sign }, n), number: { F: 'force', K: 'knowledge', L: 'loyalty' }[P.order[step % 3]], against: fid(foeOf(c, i)), changes: happening ? [{ place: st.where, happening, holder: powerId }] : [] };
    }
    // delay = the days the player has cost them so far (each step not yet done moves by that much)
    function seasonOn(seed, powerId, day, delay) {
      const c = ctx(seed), i = parseF(powerId); if (i < 0) return null; const L = plan(c, i), lag = Math.max(0, delay || 0); let done = 0; while (done < 6 && L[done].day + lag <= day) done++;
      return { power: powerId, day, done, now: done ? season(seed, powerId, done - 1) : null, next: done < 6 ? { step: done, day: L[done].day + lag, where: L[done].where } : null, over: done === 6 };
    }
    function after(seed, placeId, happening, by) {
      const c = ctx(seed), q = parseP(placeId); if (!q) return null; const k0 = kindAt(c, q[0], q[1]), row0 = rowOf(SETTLED.has(k0) && k0 !== 'camp' && k0 !== 'keep' ? T.AFTER : T.AFTER_WILD, happening); if (!row0) return null; const row = tab(c.ei, [row0])[0] || row0, [x, y] = q, n = 'after ' + placeId + ' ' + happening, i = by ? parseF(by) : powersAround(c, x, y)[0].i, tn = towns(c, x, y, 1)[0], v = { N: said(c, x, y), Z: powerCore(c, i).name, Q2: said(c, tn.x, tn.y) }, f = (s, k, open) => fill(c, s, v, n + ' ' + k, open), pics = some(c, n, row[1].split(';'), 2), num = count(c, x, y);
      const away = { flight: num, siege: Math.ceil(num / 3), plague: Math.ceil(num / 4), fire: Math.ceil(num / 4), famine: Math.ceil(num / 3) }[happening] || 0;
      return { place: placeId, happening, by: fid(i), look: f(pics[0], 'a') + ' ' + f(pics[1], 'b'), gone: f(row[2], 'gone', true), added: f(row[3], 'new', true), say: f(row[4], 'say'), rest: row[5], prices: Number(row[6]), left: some(c, n + ' left', Array.from({ length: num }, (_, j) => nid(x, y, j)), away), market: KIND[kindAt(c, x, y)].market && !['flight', 'plague', 'siege', 'famine'].includes(happening) };
    }

    // ------------------------------------------------------------------ COUNTS AND ODDS, exactly, by factors
    const big = (n) => BigInt(n), prod = (L) => L.reduce((a, b) => a * big(b), 1n), gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
    // which earlier choices still matter for the tables to come
    const matters = GRAND_ORDER.map((_, i) => { const later = new Set(GRAND_ORDER.slice(i)); return (t, k) => CLASH.some(r => (r.a === t && r.ka === k && later.has(r.b)) || (r.b === t && r.kb.includes(k) && later.has(r.a))); });
    function walk(leaf, step) {
      const seen = new Map();
      const go = (i, had) => {
        if (i === GRAND_ORDER.length) return leaf; const live = {}; for (const t in had) if (matters[i](t, had[t])) live[t] = had[t]; const key = i + JSON.stringify(live); if (seen.has(key)) return seen.get(key);
        const t = GRAND_ORDER[i], r = step(t, allowed(t, live), (k) => go(i + 1, Object.assign({}, live, { [t]: k }))); seen.set(key, r); return r;
      };
      return go(0, {});
    }
    const grandCount = () => walk(1n, (t, L, next) => L.reduce((a, k) => a + next(k), 0n));
    function countAll() {
      const g = grandCount(), sum = (f) => [0, 1, 2].reduce((a, e) => a + f(e), 0n), len = (e, L) => big(tab(e, L).length), P = (n, k) => { let r = 1n; for (let i = 0; i < k; i++) r *= big(n - i); return r; };
      const telling = (e) => len(e, T.FIRSTS) * len(e, T.PROFITS) * len(e, T.COSTS) * len(e, T.GRAND_LIES) * Object.values(T.ENDINGS).reduce((a, L) => a * len(e, L), 1n);
      const first = (e) => len(e, T.OPENINGS) * len(e, T.LANDS) * big(DATA.tables.history_d20.reduce((a, r, i) => a + (r.details ? r.details.items.length : 1) * T.HISTORY[i].length, 0));
      // three to five powers: which of them is the one behind it, then types, goals, cracks and creeds, none twice (its own type and goal belong to the story)
      const powers = (e) => [3, 4, 5].reduce((a, n) => a + big(n) * P(T.POWER_TYPES.length - 1, n - 1) * P(GOALS.keys.length, n - 1) * P(tab(e, T.CRACKS).length, n) * P(tab(e, T.CREEDS).length, n), 0n);
      const fit = fits;
      // an obstacle brings two ways; the third way is any that fits and is not the same sort again
      const obs = (e, t) => fit(e, T.OBSTACLES, t).reduce((a, ob) => a + big(fit(e, T.WAYS, t).filter(r => r[1] !== ob[2].split(':').slice(0, 2).join(':') && r[1] !== ob[3].split(':').slice(0, 2).join(':')).length), 0n);
      const jobs = sum(e => tab(e, T.WANTS).reduce((a, r) => { const t = LETTER[r[1]]; return a + big(r[5].split(';').length) * obs(e, t) * [T.ODD, T.TWISTS, T.LIES, T.IGNORED].reduce((q, L) => q * big(fit(e, L, t).length), 1n); }, 0n) * len(e, T.REWARDS));
      const town = sum(e => prod([tab(e, T.LOOK.town).length, tab(e, T.TRADE).length, tab(e, T.PROBLEM).length, tab(e, T.CUSTOM).length, tab(e, T.SIGHT).length, tab(e, T.SMELL).length, tab(e, T.SECRET_PLACE).length]) * P(tab(e, T.FEAT.town).length, 4) / 24n);
      const folk = sum(e => prod([T.TRADES.length, tab(e, T.TELLS).length, 6, tab(e, T.FLAWS).length, tab(e, T.BONDS).length, tab(e, T.FEARS).length, tab(e, T.SECRETS).length, T.BYNAMES.length, 2])) * big(pools.reduce((a, p) => a + p.folk.length, 0));
      const worlds = sum(e => first(e) * g * telling(e) * powers(e));
      return { worlds: worlds.toString(), stories: g.toString(), storiesTold: sum(e => g * telling(e)).toString(), jobs: jobs.toString(), towns: town.toString(), people: folk.toString(), openings: T.OPENINGS.length,
        factors: [0, 1, 2].map(e => ({ era: ERAS[e], firstPage: first(e).toString(), stories: g.toString(), telling: telling(e).toString(), powers: powers(e).toString() })), note: 'worlds = first page x story x how it is told x the first powers, summed over the eras. The map, its towns, people and jobs are not counted: they have no end' };
    }
    // the exact chance of a shape: { who, motives, deeds, bars, hearts, fates, lairs, draws } (any of them may be left out), and era if it matters
    const SHAPE = { who: 'wizard', motives: 'refused', deeds: 'siege', bars: 'keepsakes', hearts: 'lordchild', fates: 'hiding', lairs: 'stronghold', draws: 'nobody' };
    function odds(shape) {
      const s = shape || SHAPE; for (const t of GRAND_ORDER) if (s[t] !== undefined && !keysOf[t].includes(s[t])) return { chance: 0, oneIn: null, exact: '0/1' }; if (s.era && !ERAS.includes(s.era)) return { chance: 0, oneIn: null, exact: '0/1' };
      const add = (a, b) => { const n = a[0] * b[1] + b[0] * a[1], d = a[1] * b[1], g = gcd(n, d) || 1n; return [n / g, d / g]; };
      const r = walk([1n, 1n], (t, L, next) => { let sum = [0n, 1n]; for (const k of L) if (s[t] === undefined || s[t] === k) { const x = next(k); sum = add(sum, [x[0], x[1] * big(L.length)]); } return sum; });
      const n = r[0], d = r[1] * (s.era ? big(ERAS.length) : 1n), g = gcd(n, d) || 1n; return { chance: Number(n) / Number(d), oneIn: n ? Number(d * 1000n / n) / 1000 : null, exact: (n / g) + '/' + (d / g) };
    }

    // ------------------------------------------------------------------ small helpers for the engine
    function get(seed, id) {
      id = String(id); const c = ctx(seed), t = id.charAt(0), q = t === 'p' || t === 'x' ? parseP(id) : null; if (t === 'p') return q ? place(seed, q[0], q[1]) : null;
      if (t === 'n') return person(seed, id); if (t === 'f') return power(seed, id); if (t === 't') return thread(seed, id); if (t === 'i') return thing(c, id);
      if (t === 'x') return q ? place(seed, q[0], q[1]).features[Number(id.split(':')[2])] || null : null; return null;
    }
    function map(seed, cx, cy, r) { const c = ctx(seed), o = []; for (let y = cy - r; y <= cy + r; y++) { let s = ''; for (let x = cx - r; x <= cx + r; x++) s += x === 0 && y === 0 ? '@' : T.LETTER[kindAt(c, x, y)]; o.push(s); } return o; }
    const brief = (seed, x, y) => { const c = ctx(seed), k = kindAt(c, x, y); return { id: pid(x, y), kind: k, label: KIND[k].label[c.ei], name: naming(c, x, y).name, said: said(c, x, y), ground: ground(c, x, y), level: level(c, x, y), dungeon: deep(c, x, y), river: river(c, x, y), roads: Object.assign({}, roads(c, x, y)) }; };
    const levelOn = (seed, id, day) => { const c = ctx(seed), q = parseP(id); return q ? clamp(level(c, q[0], q[1]) + fdiv(Math.max(0, day || 0), 20), 1, 30) : null; };
    // the numbers another language must give again, one by one
    const raw = { key: (s) => { const c = ctx(s); return [c.a, c.b]; }, hash: (s, name) => hash(ctx(s), name), draw: (s, name, n) => draw(ctx(s), name, n), lat: (s, name, i, j) => lat(ctx(s), name, i, j), height: (s, x, y) => height(ctx(s), x, y), ground: (s, x, y) => ground(ctx(s), x, y), river: (s, x, y) => river(ctx(s), x, y), hub: (s, bx, by) => { const h = hub(ctx(s), bx, by); return h ? [h.x, h.y] : null; },
      roads: (s, x, y) => { const r = roads(ctx(s), x, y); return Object.keys(r).sort().map(k => k + ' ' + r[k]); }, seat: (s, i) => { const q = seat(ctx(s), i); return [q.x, q.y, q.kind, q.type]; }, kindAt: (s, x, y) => kindAt(ctx(s), x, y), deep: (s, x, y) => deep(ctx(s), x, y), level: (s, x, y) => level(ctx(s), x, y), naming: (s, x, y) => { const q = naming(ctx(s), x, y); return [q.name, q.meaning, q.said]; } };
    return { header, place, person, power, thread, thing: (seed, id) => thing(ctx(seed), id), season, seasonOn, after, count: countAll, odds, get, map, brief, levelOn, shape: SHAPE, grandKeys, GRAND_ORDER, allowed, dress, raw, tables: T, VERSION: 'world v1' };
  }
  const api = { make };
  root.WORLD3MC = api; if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
