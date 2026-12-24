/* 3MC - the open world: THE DEEP PLACES and THE THINGS, version 1.
   A deep place is drawn from the seed: who made it, what went wrong, who lives there now, and the rooms that follow from that.
   One place in thirty breaks the pattern (twist): it moves, it is a trick, they want you to stay for supper, and so on.
   Nothing is kept here: the same seed and the same id give the same answer, in any order of asking.
   DELVE3MC.make({seed, names, data, rules}) -> D. Words: delve_data.js. */
(function (root) {
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];
  const an = (s) => (/^[aeiou]/i.test(s) && !/^(one-|uni|use|eu)/i.test(s) ? 'an ' : 'a ') + s;
  const list = (s) => (s || '').split(/[,;]/).map((w) => w.trim()).filter(Boolean);
  const lines = (s) => s.trim().split('\n').map((l) => l.split('~').map((p) => p.trim()));

  function make(o) {
    const S = o.seed, N = o.names, C = o.data, R = o.rules || null, X = o.text || root.DELVEDATA3MC;
    if (!S || !C || !X) throw new Error('DELVE3MC.make needs seed, data and delve_data.js');
    const ceil = (lv) => Number(C.ceiling[String(clamp(lv, 1, 30))]);                       // the ceiling of a level, from the rulebook
    // one named draw of the seed opens a stream of small numbers, and what follows comes from that draw alone (fast on a phone: no big numbers after the first)
    const from = (seed, name) => {
      let a = S.draw(seed, name, 4294967296) | 0;
      const f = (n) => { if (!(n >= 1)) throw new Error('nothing to draw from: ' + name); const lim = 4294967296 - (4294967296 % n); for (;;) { a = (a + 0x6d2b79f5) | 0; let z = Math.imul(a ^ (a >>> 15), 1 | a); z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z; z = (z ^ (z >>> 14)) >>> 0; if (z < lim) return z % n; } };
      f.pick = (a) => a[f(a.length)]; f.odds = (a, b) => f(b) < a;
      f.mix = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = f(i + 1); const t = b[i]; b[i] = b[j]; b[j] = t; } return b; };
      return f;
    };
    // ---- the tables, read once
    const ERA = (e) => { const s = String(e || ''); return /^F/i.test(s) ? 'F' : /^C/i.test(s) ? 'C' : 'A'; };
    const W = {
      F: { lights: 'torches', chain: 'plaited rope', plainchain: 'rope' }, A: { lights: 'lamps', chain: 'chain', plainchain: 'chain' }, C: { lights: 'lamps', chain: 'steel cable', plainchain: 'cable' }
    };
    const fill = (s, m) => s.replace(/\{(\w+)\}/g, (_, k) => { if (m[k] === undefined) throw new Error('no word for ' + k); return m[k]; });
    // a line may begin with the eras it is for ("AC~..."), or with w~ for a wet room
    const eraLine = (l) => { const m = /^([FACw]+)~(.*)$/.exec(l); return m ? { eras: m[1] === 'w' ? 'FAC' : m[1], wet: m[1] === 'w', text: m[2] } : { eras: 'FAC', wet: false, text: l }; };
    const blocks = (t, make) => { const o2 = {}; let cur = null; for (const l of t.trim().split('\n')) { if (l.startsWith('# ')) cur = o2[l.slice(2)] = make(); else cur.add(l); } return o2; };
    const ROOMS = {}; { let T = null;
      for (const l of X.rooms.trim().split('\n')) {
        if (l[0] === '>') { T.looks.push(l.slice(2)); continue; }
        const p = l.split('~').map((x) => x.trim());
        T = ROOMS[p[0]] = { kind: p[0], name: p[1], light: Number(p[2]), near: p[3], looks: [], features: p.slice(4).map((f) => {
          const q = f.split('|').map((x) => x.trim()), r = (q[5] || '').split(' '), c = /^([a-z]+)([>^*]?)(!?)$/.exec(q[4]);
          return { name: q[0], words: list(q[1]), look: q[2], use: q[3], does: c[1], to: c[2] || (c[1] === 'move' ? '>' : ''), surprise: !!c[3], score: r[0] || null, difficulty: r[1] ? Number(r[1]) : null }; }) };
      } }
    // a look that names a thing brings that thing with it
    { const stem = (w) => w.replace(/s$/, ''), dull = /^(wall|floor|water|roof|door|stone|rock|light|air|earth|line|hole)$/, bag = (t) => new Set(t.toLowerCase().split(/[^a-z']+/).map(stem));
      for (const T of Object.values(ROOMS)) { const names = T.features.map((f) => { const last = stem(f.name.toLowerCase().split(' ').pop()); return [last].concat(f.words.map(stem).filter((x) => !dull.test(x))); }); T.named = T.looks.map((l) => { const w = bag(l); return names.map((z, j) => (z.some((x) => w.has(x)) ? j : -1)).filter((j) => j >= 0); }); } }
    const SORT = {}; for (const p of lines(X.sort)) for (const k of p[1].split(' ')) SORT[k] = p[0];                    // dry rooms are not named there
    const TRAIL = blocks(X.trail, () => ({ add(l) { (this[l[0]] = this[l[0]] || []).push(l.slice(2)); } }));
    const LOOK = {}; for (const k in X.looks) { const a = X.looks[k].map(eraLine); LOOK[k] = {}; for (const e of 'FAC') LOOK[k][e] = a.filter((x) => x.eras.includes(e)).map((x) => x.text); }
    const HABITS = blocks(X.habits, () => ({ D: [], N: [], M: [], Q: [], B: [], L: [], H: '', F: '', add(l) { const p = l.split('~'); if (p[2]) this[p[0]].push({ act: p[1].replace(/\W/g, ''), many: p[1].includes('+'), group: p[1].includes('!'), text: p[2] }); else if (p[0] === 'L') this.L.push(p[1]); else this[p[0]] = p[1]; } }));
    const TEN = lines(X.tenants).map((p) => ({ id: p[0], eras: p[1], homes: p[2].replace(/^- ?/, '').split(' '), not: p[2][0] === '-', kind: p[3], sizes: p[4].split(','), folk: p[5] === '1', mind: { 0: 'b', 1: 'f' }[p[5]] || p[5],
      one: p[6], many: p[7], food: p[8], traces: p[9].split('|'), leader: p[10], greet: p[11], rude: p[12], after: p[13], h: HABITS[p[0]] }));
    const DOING = lines(X.doing).map((p) => ({ when: p[0], minds: p[1], act: p[2], text: p[3] }));
    const WANTS = lines(X.wants).map((p, i) => ({ i, who: p[0], eras: p[1], type: p[2], thing: p[3], look: p[4], want: p[5], gives: p[6] }));
    const SOULS = lines(X.souls).map((p) => ({ eras: p[0], type: p[1], who: p[2], look: p[3], need: p[4], tells: p[5] }));
    const ODDITIES = lines(X.oddities).map((p) => ({ eras: p[0], look: p[1], words: list(p[2]) }));
    const NOTHING = lines(X.nothing).map((p) => ({ eras: p[0], text: p[1] }));
    const TWISTS = X.twists.map((z) => Object.assign({}, z, { signs: z.signs.map(eraLine) }));
    const TRAPS = lines(X.traps).map((p) => ({ id: p[0], eras: p[1], name: p[2], signs: p[3].split('|'), hit: p[4], stop: p[5], turn: p[6], force: p[7], leaves: p[8], words: list(p[9]), guards: p[10].split('|') }));
    const DOORTRAPS = { F: ['netfall', 'smoke', 'beesack', 'snare'], A: ['netfall', 'smoke', 'crossbow', 'gasjar', 'chestneedle'], C: ['netfall', 'turret', 'crusherdoor', 'gasvent', 'sonic'] };
    const WAYSIN = lines(X.waysin).map((p) => ({ eras: p[0], inside: p[1], outside: p[2], ask: p[3], up: p[4] === 'u' }));
    const NAMED = [];                                                                       // one-word roots of the old languages, for people
    for (const L of C.names.languages) for (const t of L.things) if (/^[a-z]{3,7}$/i.test(t.form)) NAMED.push({ name: cap(t.form), meaning: t.meaning });
    const TRICKS = C.tables.beasts.tricks.map((t) => t.trick).filter((t) => !/^One weakness/.test(t));
    const PLACED = { chestneedle: '-', crusherdoor: '-', cartrun: 'adit cartway winchroom orechute tallyroom crusher', mirrorlight: 'lensroom planets darkroom chartstore glassroom greateye starporch', liftfall: 'staircore loaddock control powerroom', oilstair: 'turnstair wetstair cellarsteps templesteps processional barrels choir', powdertrail: 'powder gundeck hold crusher props castfloor', magnet: 'canteen workbay meltcore rollers powerroom foodcourt kitchen', logfall: '*F', rollstone: 'crawlway sledgeway spoil forecourt cartway corbel handwall saltgallery processional longroom rootstair', gasvent: 'lobby director canteen topfloor memoryroom cinema cleanroom thawroom greeter', floorplate: '*', beesack: '*' };   // some traps need their own room; "-" = only on a door
    const WEAK = ['There is no place to hide where it lives, and it knows it.', 'Too much light or noise, and it is lost for a moment.', 'There is one food it cannot refuse: it takes its whole next turn.', 'It always goes round by the left.', 'It will not cross running water.', 'It will not step on ash.'];

    // ======== the plan: rooms on a grid of three columns, floor under floor; loops, never a corridor ========
    function flow(n, adj, s, t) {                                                            // two ways that share no room but the first and the last
      const next = new Array(n).fill(-1), prev = new Array(n).fill(-1);                      // rooms used by the first way
      const bfs = () => {
        const seen = new Map(), q = [[s, 0]]; seen.set(s * 2, null);                         // state: room*2 + (1 = came in against the flow)
        while (q.length) {
          const [u, m] = q.shift();
          const go = (v, mode) => { const k = v * 2 + mode; if (!seen.has(k)) { seen.set(k, u * 2 + m); q.push([v, mode]); } };
          const on = u !== s && next[u] >= 0;
          if (u === s || !on || m === 1) for (const v of adj[u]) if (next[u] !== v && v !== s) {
            if (v === t) return { end: u * 2 + m, seen };
            go(v, 0);
          }
          if (on && prev[u] !== s) go(prev[u], 1);                                           // step back along the first way
        }
        return null;
      };
      for (let round = 0; round < 2; round++) {
        const r = bfs(); if (!r) return round;
        const seq = [t]; let k = r.end; while (k !== null) { seq.push(k >> 1); k = r.seen.get(k); }
        seq.reverse();
        if (round === 0) { for (let i = 0; i + 1 < seq.length; i++) { if (seq[i] !== s) next[seq[i]] = seq[i + 1]; if (seq[i + 1] !== t) prev[seq[i + 1]] = seq[i]; } next.first = seq[1]; } else {
          const E = new Map();                                                               // edges of both ways, a pair of opposite steps cancels
          const add = (a, b) => { const back = b + '>' + a; if (E.has(back)) E.delete(back); else E.set(a + '>' + b, [a, b]); };
          let u = s, v = next.first; for (;;) { add(u, v); if (v === t) break; u = v; v = next[u]; }
          for (let i = 0; i + 1 < seq.length; i++) add(seq[i], seq[i + 1]);
          const step = {}; for (const [a, b] of E.values()) (step[a] = step[a] || []).push(b);
          return step[s].map((x) => { const w = [s, x]; while (w[w.length - 1] !== t) w.push(step[w[w.length - 1]][0]); return w; }).sort((a, b) => a.length - b.length);
        }
      }
      return 1;
    }
    function distances(n, adj, s, shut) {
      const d = new Array(n).fill(-1), q = [s]; d[s] = 0;
      while (q.length) { const u = q.shift(); for (const v of adj[u]) if (d[v] < 0 && !(shut && shut(u, v))) { d[v] = d[u] + 1; q.push(v); } }
      return d;
    }
    function plan(r, n, F) {
      for (let tries = 0; tries < 60; tries++) {
        const sizes = new Array(F).fill(Math.floor(n / F)); for (let i = 0; i < n % F; i++) sizes[F - 1 - i]++;
        if (F === 3 && n >= 11 && r.odds(1, 2)) { sizes[0]--; sizes[1]++; }
        const cell = [], pos = {};
        sizes.forEach((k, f) => {
          const rows = Math.min(k, Math.ceil(k / 3) + 1), have = [];
          const put = (y, x) => { pos[f + ',' + y + ',' + x] = cell.length; have.push(cell.length); cell.push({ f, y, x }); };
          put(0, r(3));
          while (have.length < k) {
            const free = new Map();
            for (const i of have) for (const [dy, dx] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
              const y = cell[i].y + dy, x = cell[i].x + dx, id = f + ',' + y + ',' + x;
              if (y >= 0 && y < rows && x >= 0 && x < 3 && pos[id] === undefined) free.set(id, [y, x]);
            }
            const c = r.pick([...free.values()]); put(c[0], c[1]);
          }
        });
        const near = [];                                                                    // rooms side by side
        cell.forEach((c, i) => { for (const [dy, dx] of [[0, 1], [1, 0]]) { const j = pos[c.f + ',' + (c.y + dy) + ',' + (c.x + dx)]; if (j !== undefined) near.push([i, j]); } });
        const up = new Array(n).fill(0).map((_, i) => i), find = (i) => (up[i] === i ? i : (up[i] = find(up[i])));
        const adj = new Array(n).fill(0).map(() => []), edges = [];
        const join = (a, b, stair) => { edges.push({ a, b, stair: !!stair }); adj[a].push(b); adj[b].push(a); up[find(a)] = find(b); };
        for (const [a, b] of r.mix(near)) if (find(a) !== find(b) || r.odds(tries > 25 ? 9 : 5, 10)) join(a, b);
        let ok = true;
        for (let f = 0; f + 1 < F; f++) {
          const A = r.mix(cell.map((c, i) => i).filter((i) => cell[i].f === f)), B = r.mix(cell.map((c, i) => i).filter((i) => cell[i].f === f + 1));
          if (A.length < 2 || B.length < 2) { ok = false; break; }
          join(A[0], B[0], true); join(A[1], B[1], true);
          if (f + 2 < F && n >= 12 && r.odds(1, 3)) { const Z = cell.map((c, i) => i).filter((i) => cell[i].f === f + 2); join(A[2 % A.length], r.pick(Z), true); }
        }
        if (!ok) continue;
        const tops = cell.map((c, i) => i).filter((i) => cell[i].f === 0 && cell[i].y === 0), s = r.pick(tops), d = distances(n, adj, s);
        const deep = cell.map((c, i) => i).filter((i) => cell[i].f === F - 1 && i !== s).sort((a, b) => d[b] - d[a]);
        for (const t of deep.slice(0, 3)) {
          if (d[t] < (n >= 9 ? 3 : 2)) continue;
          const two = flow(n, adj, s, t); if (Array.isArray(two)) return { cell, edges, adj, s, t, d, two, tries };
        }
      }
      return null;
    }

    // ======== a deep place ========
    const KINDS = X.kinds;
    const ALSO = [[/tomb|crypt|grave|burial/, 'barrow'], [/ship|hulk/, 'wreck'], [/islet|shore|coast|harbou?r|port/, 'wreck drowned sewer'], [/librar|data|record/, 'archive'], [/jail|cell|detention|dungeon/, 'prison'], [/bank|treasury/, 'vault'], [/factory|forge|smelt/, 'foundry'], [/lab|bunker/, 'laboratory'], [/clinic|sleep/, 'coldsleep'],
      [/city|town|village|district|bridge|toll|market|shop|arcade|hall/, 'sewer cellar vault archive mall station drowned stores saltpit'], [/keep|castle|fort|palisade|tower block/, 'cellar prison vault downtower laboratory barrow'], [/mill|farm/, 'cellar foundry saltpit'], [/drain|canal/, 'sewer'], [/tower|beacon/, 'downtower observatory barrow'], [/well/, 'downtower cellar temple'], [/nest|swarm/, 'hive'], [/shrine|altar|chapel|stones/, 'temple'], [/subway|rail|metro/, 'station'],
      [/observ/, 'observatory temple'], [/root|tree|wood|forest/, 'rootmaze hive barrow laboratory'], [/ice|glacier/, 'icecave wreck'], [/salt|pit|quarry/, 'saltpit flintmine mine foundry'], [/crag|hill|mountain/, 'icecave mine flintmine painted barrow observatory wreck'], [/cave|hollow/, 'painted icecave rootmaze sewer']];   // what else a place may be called, and what may lie under it
    const kindsOf = (era) => { const e = ERA(era), out = []; for (const k of KINDS) if (k.eras.includes(e) && !out.includes(k.id)) out.push(k.id); return out; };
    function kindFor(r, kind, e) {
      const fit = KINDS.filter((k) => k.eras.includes(e));
      if (kind) { const w = String(kind).toLowerCase(), k = fit.find((x) => x.id === w) || fit.find((x) => x.noun.includes(w) || w.includes(x.id)) ; if (k) return k; const may = ALSO.filter((z) => z[0].test(w)).map((z) => z[1].split(' ')).flat(), under = fit.filter((x) => may.includes(x.id)); if (under.length) return r.pick(under); }
      return r.pick(fit);
    }
    function howMany(r, size) {
      if (typeof size === 'number' && size >= 5) return Math.min(14, Math.floor(size));
      const s = String(size === undefined ? '' : size).toLowerCase();
      const k = /^(1|s|poor|hamlet|village)/.test(s) ? 0 : /^(3|4|l|b|h|g|co|city)/.test(s) ? 2 : /^(2|m|town)/.test(s) ? 1 : r(3);
      return k === 0 ? 5 + r(3) : k === 1 ? 8 + r(3) : 11 + r(4);
    }
    const fits = (t, e, kind) => t.eras.includes(e) && (t.homes[0] === '*' || (t.not ? !t.homes.includes(kind) : t.homes.includes(kind)));
    const hard = (r, lv, more) => clamp(10 + 5 * Math.floor(lv / 10) + (more || 0) + (r.odds(1, 3) ? 5 : 0), 5, 25);
    const say = (s, n) => s.replace(/\[([^\]/]*)\/([^\]]*)\]/g, (_, a, b) => (n === 1 ? a : b));

    function delve(seed, placeId, opts) {
      const q = opts || {}, pid = String(placeId), at = pid.replace(/^p:/, ''), e = ERA(q.era), lv = clamp(Math.floor(q.level || 1), 1, 30);
      const key = 'delve ' + pid + ' ', r = from(seed, key + 'plan');
      const K = kindFor(r, q.kind, e), n = howMany(r, q.size);
      let F = n >= 11 ? 2 + r(2) : n >= 8 ? 1 + r(2) : n >= 6 && r.odds(1, 4) ? 2 : 1; F = Math.min(F, K.floors);
      let P = null, m = n; while (!P && F > 0) { P = plan(r, m, F); if (!P) F--; }
      const { cell, edges, s, t, two } = P, w = W[e];
      const rid = (i) => 'r:' + at + ':' + i;
      const story = from(seed, key + 'story'), made = story.pick(K.made), which = story(K.wrong.length), wrong = K.wrong[which];
      const domain = story.pick(['Storm', 'Light', 'Fire', 'Water', 'Earth', 'Dream', 'Order', 'Luck', 'Nature']);
      const name = N ? N.placeName(seed, key + 'name', C.names) : { name: '', meaning: '' };

      // ---- which room is which: the kind's own rooms keep their order from the door to the heart, the others fall between
      const rr = from(seed, key + 'rooms'), own = [...new Set(K.mid.split(' '))], gen = K.bare ? [] : X.pools[K.gen].split(' ').filter((x) => !own.includes(x));
      const need = n - 2, takeGen = Math.min(gen.length, Math.max(need - own.length, Math.round(need * 0.35)));
      const mids = rr.mix(own).slice(0, need - takeGen).map((x) => [x, (own.indexOf(x) + rr(100) / 100) / own.length]).concat(rr.mix(gen).slice(0, takeGen).map((x) => [x, rr(100) / 100]));
      mids.sort((a, b) => a[1] - b[1]);
      const order = cell.map((_, i) => i).filter((i) => i !== s && i !== t).map((i) => [i, P.d[i] + cell[i].f * 2 + rr(90) / 100]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
      const kindAt = {}; kindAt[s] = K.inn; kindAt[t] = rr.pick(K.goal.split(' ')); order.forEach((i, j) => { kindAt[i] = mids[j][0]; });
      const rows = []; let top = 0; for (let f = 0; f < F; f++) { rows.push(top); top += (Math.max(...cell.filter((c) => c.f === f).map((c) => c.y)) + 1) * 72 + 34; }
      const leadTo = new Map(), wantFind = (T) => T.features.findIndex((f) => f.does === 'find');
      const feature = (i, T, j) => { const f = T.features[j], id = rid(i) + ':f' + j; if (f.to) leadTo.set(id, f.to); return Object.assign({ id, name: fill(f.name, w), words: [...new Set([...fill(f.name, w).toLowerCase().split(' '), ...f.words.map((x) => fill(x, w))])].filter((x) => x.length > 2),
        look: fill(f.look, w).replace(/^(It|They) /, 'The ' + fill(f.name, w) + ' '), use: fill(f.use, w), does: f.does, roll: f.score ? { score: f.score, difficulty: f.difficulty } : null }, f.surprise ? { surprise: true } : {}); };
      const rooms = cell.map((c, i) => {
        const T = ROOMS[kindAt[i]], g = from(seed, rid(i) + ' room'), wd = 92 + g(5) * 3, ht = 40 + g(4) * 4;
        const li = g(T.looks.length), show = T.named[li].slice(), many = Math.max(show.length, g.odds(1, 3) ? 4 : 3);           // what the look names, and others up to three or four
        for (const j of g.mix(T.features.map((_, j2) => j2))) { if (show.length >= many) break; if (show.includes(j) || (T.features[j].does === 'find' && (i === s || show.some((z) => T.features[z].does === 'find')))) continue; show.push(j); }
        return { id: rid(i), name: T.name, kind: T.kind, floor: c.f, look: fill(T.looks[li], w), words: T.name.toLowerCase().replace(/[^a-z' ]/g, '').split(' ').filter((x) => x.length > 2),
          x: 6 + c.x * 112 + g(Math.max(1, 105 - wd)), y: rows[c.f] + 26 + c.y * 72 + g(Math.max(1, 57 - ht)), w: wd, h: ht, light: T.light,
          features: show.sort((a, b) => a - b).map((j) => feature(i, T, j)), foes: [], trap: null, treasure: [], secret: null, holds: [] };
      });
      const R1 = (i) => rooms[i], idx = (id) => Number(id.split(':').pop());

      // ---- the doors. Way 1 can be walked with the keys that lie on this side of it; way 2 is hidden or hard; one way back opens from the far side
      const dr = from(seed, key + 'doors'), A = two[0], B = two[1], onWay = (w2, x) => { for (let i = 0; i + 1 < w2.length; i++) if ((w2[i] === x.a && w2[i + 1] === x.b) || (w2[i] === x.b && w2[i + 1] === x.a)) return i; return -1; };
      edges.forEach((x) => { x.kind = null; });
      const wayB = edges.filter((x) => onWay(B, x) >= 0).sort((x, y) => onWay(B, x) - onWay(B, y)), wayA = edges.filter((x) => onWay(A, x) >= 0).sort((x, y) => onWay(A, x) - onWay(A, y));
      const hardOne = wayB[wayB.length > 2 ? 1 + dr(wayB.length - 1) : dr(wayB.length)]; hardOne.kind = dr.pick(['hidden', 'hidden', 'barred', 'trapped']); hardOne.tough = true;
      if (hardOne.kind === 'barred') hardOne.from = B[onWay(B, hardOne) + 1];                // barred from the inner side
      const spare = edges.filter((x) => !x.kind && onWay(A, x) < 0 && onWay(B, x) < 0);
      const back = spare.filter((x) => Math.abs(P.d[x.a] - P.d[x.b]) >= 1 || x.stair).sort((x, y) => Math.max(P.d[y.a], P.d[y.b]) - Math.max(P.d[x.a], P.d[x.b]))[0];
      const shut = (u, v) => { const x = edges.find((z) => (z.a === u && z.b === v) || (z.a === v && z.b === u)); return !!(x.kind === 'hidden' || x.kind === 'locked' || (x.kind === 'barred' && x.from !== u)); };
      const keepsAll = (x, kind, fromSide) => { const o1 = x.kind, o2 = x.from; x.kind = kind; x.from = fromSide; const d = distances(n, P.adj, s, shut); const good = d.filter((v) => v < 0).length === 0; if (!good) { x.kind = o1; x.from = o2; } return good; };
      let shortcut = null;
      if (back) { const deep = P.d[back.a] > P.d[back.b] ? back.a : back.b; if (keepsAll(back, 'barred', deep)) { shortcut = back; back.tough = false; } }
      const locks = [], canLock = (x) => {                                                   // a lock needs two rooms on this side, the first room not counted
        x.kind = 'locked'; const d = distances(n, P.adj, s, shut), side = d.map((v, i) => (v > 0 && i !== t ? i : -1)).filter((i) => i >= 0);
        if (side.length < (n <= 6 ? 1 : 2)) { x.kind = null; return null; } return side; };
      const tryLock = (list2) => { for (const x of list2) { if (x.kind) continue; const side = canLock(x); if (side) { locks.push(x); return true; } } return false; };
      if (n >= 7 ? dr.odds(4, 5) : dr.odds(1, 3)) tryLock(wayA.slice().reverse());
      if (n >= 10) tryLock(dr.mix(edges.filter((x) => !x.kind && !x.stair && onWay(A, x) < 0)));
      for (const x of edges) if (!x.kind) {
        const z = dr(20);
        if (z < 11) x.kind = 'open'; else if (z < 16) x.kind = 'stuck'; else if (z < 18) x.kind = 'trapped'; else if (onWay(A, x) >= 0 || !keepsAll(x, 'hidden')) x.kind = 'open';
      }
      // ---- who lives there now
      const tr = from(seed, key + 'tenants'), ask = q.tenant === undefined || q.tenant === null ? '' : String(q.tenant), power = /^f:/.test(ask) ? ask : null;
      const all = TEN.filter((x) => fits(x, e, K.id));
      const local = K.id === 'hive' ? all.filter((x) => x.homes.includes('hive') && !x.not && x.homes.length === 1) : all;
      const byAsk = (pool) => pool.filter((x) => (power ? x.folk : ask ? x.kind.toLowerCase() === ask.toLowerCase() || x.id === ask || x.many === ask.toLowerCase() || x.one === ask.toLowerCase() : true));
      const tw = from(seed, key + 'twist'), wish1 = typeof q.twist === 'string' ? TWISTS.find((z) => z.id === q.twist) : null, folkFirst = (a) => (wish1 && wish1.folk && a.some((x) => x.folk) ? a.filter((x) => x.folk) : a);
      const some = byAsk(local).length ? byAsk(local) : byAsk(all).length ? byAsk(all) : local.length ? local : all, first = tr.pick(folkFirst(wish1 && wish1.folk && !ask && !some.some((x) => x.folk) ? all : some));
      // the pattern broken: q.twist names one, null or false forbids it, nothing leaves it to luck
      const nook = order.filter((i) => R1(i).features.some((f) => f.does === 'find')), canTwist = (z) => z && z.eras.includes(e) && (!z.folk || first.folk) && (z.id !== 'again' || nook.length > 0);
      let TW = null; if (wish1) TW = canTwist(wish1) ? wish1 : null; else if (q.twist === undefined && tw.odds(1, 30)) TW = tw.pick(TWISTS.filter(canTwist));
      const is = (id) => !!TW && TW.id === id, nameN = NAMED[tw(NAMED.length)].name, forIt = (T) => TW && TW.doing && TW.doing[T.mind] && (T === first || !TW.folk) ? TW.doing[T.mind] : null;
      const byKind = (o2) => { const ks = Object.keys(o2), k = ks.find((z) => { const p = z.split(' '), l = p[p.length - 1], era1 = /^[FAC]$/.test(l) && p.length > 1; return p.includes(K.id) && (!era1 || l === e); }) || ks.find((z) => /^[FAC]+$/.test(z) && z.includes(e)); return o2[k]; };
      const second = n >= 9 ? tr.pick(all.filter((x) => x.id !== first.id && x.kind !== first.kind && x.folk !== first.folk).concat(all.filter((x) => x.id !== first.id && x.kind !== first.kind)).slice(0, 24)) : null;
      const most = Math.floor(n * 0.4), foeRooms = clamp(Math.round(n * (0.26 + tr(13) / 100)), 2, most);
      const leadAt = n >= 7 && tr.odds(1, 3) && !is('surprise') ? A[A.length - 2] === s ? t : A[A.length - 2] : t;
      const free = order.filter((i) => i !== leadAt), camp = [leadAt];
      const byWay = tr.mix(free).sort((a, b) => (B.includes(a) ? 1 : 0) - (B.includes(b) ? 1 : 0));   // the first group on way 1, the second on way 2
      const secondRooms = second ? byWay.slice().reverse().slice(0, foeRooms >= 4 ? 2 : 1) : [];
      const groups1 = byWay.filter((i) => !secondRooms.includes(i)).slice(0, Math.max(0, foeRooms - 1 - secondRooms.length)), firstRooms = is('surprise') ? [] : groups1;
      const person = NAMED[tr(NAMED.length)], usedDoing = new Set(), usedRow = new Set(), usedAt = { day: new Set(), night: new Set(), meal: new Set(), quarrel: new Set() }, LETTER = { day: 'D', night: 'N', meal: 'M', quarrel: 'Q' };
      const group = (i, T, no, leader) => {
        const g = from(seed, rid(i) + ' foes ' + no);
        let k = leader ? 1 : T.kind === 'Juggernaut' || T.kind === 'Ambusher' ? 1 + (T.folk && g.odds(1, 2) ? 1 : 0) : T.kind === 'Herbivore' ? 2 + g(3) : T.kind === 'Charger' ? 1 + g(2) : T.sizes[0] === 'Tiny' ? 1 : 1 + g(3);
        if (lv <= 2 && k > 2 && T.kind !== 'Herbivore') k = 2;
        const big = T.sizes.filter((z) => z !== 'Colossal' || (leader && lv >= 10)), size = leader ? big[big.length - 1] : lv >= 4 && g.odds(1, 3) ? big[Math.min(1, big.length - 1)] : big[0];
        const many = k > 1 ? NUM[k] + ' ' + T.many : an(T.one), called = leader ? g.pick([T.leader].concat(T.h.L)) : null, ld = leader ? fill(called, { N: person.name }) : null, short = ld ? ld.split(',')[0] : null;
        const who = leader ? short : many;
        const line = (d) => ({ act: d.act, doing: cap(say(d.text.replace(/\{S\}/g, who), k)), watch: watchOf(d.act) }), bent = forIt(T), tiny = T.sizes[0] === 'Tiny';
        const own = (w2) => { const a = T.h[LETTER[w2]].filter((d) => (k > 1 || !d.many) && !(leader && d.group)); if (!leader || w2 === 'quarrel') return a; const b = T.h.B.filter((d) => (d.act === 'sleeping' ? 'night' : d.act === 'eating' ? 'meal' : 'day') === w2); return a.concat(b, b).length ? a.concat(b, b) : T.h.B; };
        const plain = (w2) => (w2 === 'quarrel' && k === 1 ? [] : DOING.filter((d) => d.when === w2[0] && d.minds.includes(T.mind) && !(tiny && /foot|backs|heads|eyes/.test(d.text))));
        const choose = (w2) => { const seen = usedAt[w2], a = bent ? bent.map((x) => ({ act: TW.act, text: x })) : own(w2), b = bent && TW.act === 'sleeping' ? plain('night').filter((d) => d.act === 'sleeping') : plain(w2);
          let pool = (!bent && b.length && g.odds(1, 6)) || !a.length ? b : a; if (!pool.length) return null; if (!pool.some((d) => !seen.has(d.text))) pool = a.concat(b).some((d) => !seen.has(d.text)) ? a.concat(b) : pool; const left = pool.filter((d) => !seen.has(d.text)), d = g.pick(left.length ? left : pool); seen.add(d.text); return line(d); };
        const hours = { day: choose('day') }; if (is('asleep')) hours.night = hours.meal = hours.day; else { hours.night = choose('night'); hours.meal = choose('meal'); const row = bent ? null : choose('quarrel'); if (row) { let h = g(12); while (usedRow.has(h) && usedRow.size < 12) h = (h + 1) % 12; usedRow.add(h); hours.quarrel = row; hours.row = 9 + h; } }
        const z = g(20), dice = [z < 8 ? 'day' : z < 14 ? 'night' : z < 18 ? 'meal' : 'quarrel', 'day', 'night', 'meal'].filter((x) => hours[x]), at1 = dice.find((x) => !usedDoing.has(hours[x].doing)) || dice[0], base = q.hour === undefined || q.hour === null ? hours[at1] : now({ hours }, q.hour); usedDoing.add(base.doing);
        return Object.assign({ id: rid(i) + ':b' + no, kind: T.kind, level: clamp(leader ? lv + 1 : k > 1 ? lv - 1 : lv, 1, 30), size: size === 'Tiny' ? 'Miniscule, Tiny' : size, n: k,
          name: leader ? short : k > 1 ? T.many : T.one, folk: T.folk, group: T.id, act: base.act, doing: base.doing, watch: base.watch, hours, heard: ((bent && TW.heard && (TW.heard[T.mind] || TW.heard.all)) || [T.h.H, T.h.F]).map((x) => cap(say(x.replace(/\{S\}/g, who), k))),
          trick: g.pick(TRICKS.filter((x) => k > 2 || x !== 'Kin close by')), weakness: g.pick(WEAK), words: [...new Set((short || T.one).toLowerCase().split(/[^a-z']+/).concat(T.one.split(' '), T.many.split(' ')))].filter((x) => x.length > 2 && x !== 'the') },
          TW && TW.friendly && T === first ? { friendly: true } : {}, leader ? { leader: true, title: ld, called: /\{N\}/.test(called) } : {});
      };
      const chief = group(leadAt, first, 0, true); R1(leadAt).foes.push(chief);
      for (const i of firstRooms) R1(i).foes.push(group(i, first, 0, false));
      if (is('surprise')) groups1.slice(0, 3).forEach((_, j) => R1(t).foes.push(group(t, first, j + 1, false)));
      for (const i of secondRooms) R1(i).foes.push(group(i, second, 0, false));
      const busy = new Set([leadAt, ...firstRooms, ...secondRooms]);
      // what the leader wants
      const wantsOf = (who) => WANTS.filter((x) => x.eras.includes(e) && x.who === who && (second || !/the others took/.test(x.want))), ownWants = wantsOf(first.id), wish = TW && TW.want && first.folk ? { type: 'd', want: TW.want[0], gives: fill(TW.want[1], { N: nameN }) } : tr.pick(ownWants.length && tr.odds(4, 5) ? ownWants : wantsOf(first.mind));
      const Lname = first.folk ? chief.name : 'It', wantAt = wish.type === 't' ? (secondRooms.length ? secondRooms[0] : tr.pick(order.filter((i) => i !== leadAt).length ? order.filter((i) => i !== leadAt) : [leadAt])) : null;
      const wantId = wantAt === null ? null : 'i:' + rid(wantAt) + ':q' + wish.i; if (wantId) R1(wantAt).treasure.push(wantId);
      const leader = { room: rid(leadAt), foe: chief.id, name: chief.name, title: chief.title, greet: first.greet, rude: first.rude, after: first.after, meaning: chief.called ? person.meaning : null,
        want: { text: cap(fill(wish.want, { L: Lname, N: nameN })), type: wish.type === 't' ? 'thing' : 'deed', thing: wantId, name: wish.thing || null, room: wantId ? rid(wantAt) : null, gives: wish.gives }, talk: { score: 'Charisma', difficulty: TW && TW.friendly ? 5 : hard(tr, lv), withWant: TW && TW.friendly ? 5 : 10 } }; delete chief.called;

      // ---- keys: each lies where it can be reached with its own door shut
      const kr = from(seed, key + 'keys'), usedLever = new Set(); let keyNo = 0;
      const doorId = (x) => 'd:' + at + ':' + edges.indexOf(x);
      const shutNow = new Set(locks), region = () => distances(n, P.adj, s, (u, v) => { const x = edges.find((z) => (z.a === u && z.b === v) || (z.a === v && z.b === u)); return x.kind === 'hidden' || shutNow.has(x) || (x.kind === 'barred' && x.from !== u); });
      for (let guard = 0; shutNow.size && guard < 6; guard++) {
        const d = region(); let x = [...shutNow].find((z) => (d[z.a] >= 0) !== (d[z.b] >= 0)) || [...shutNow].find((z) => d[z.a] >= 0) || [...shutNow][0];
        const side = d.map((v, i) => (v > 0 && i !== t ? i : -1)).filter((i) => i >= 0);
        if (!side.length) { x.kind = 'stuck'; shutNow.delete(x); locks.splice(locks.indexOf(x), 1); continue; }
        const far = kr.mix(side).sort((a, b) => ((A.includes(a) ? 1 : 0) - (A.includes(b) ? 1 : 0)) || (d[b] - d[a])), room = far[0], id = doorId(x), z = kr(6);
        const type = z < 3 ? 'key' : z < 5 ? 'lever' : 'word';
        const kd = { type, door: id, room: rid(room), id: null };
        if (type === 'key') { kd.id = 'i:' + rid(room) + ':k' + (keyNo++); kd.mark = markOf(seed, kd.id); R1(room).treasure.push(kd.id); }
        if (type === 'lever') { const lvname = kr.pick(X.levers[e].filter((z2) => !usedLever.has(z2))); usedLever.add(lvname); kd.id = rid(room) + ':lever' + edges.indexOf(x); kd.name = lvname;
          R1(room).features.push({ id: kd.id, name: lvname.replace(/^an? /, '').split(' ').slice(0, 3).join(' ').replace(/ (with|behind|under|that|on)( .*)?$/, ''), words: lvname.split(' ').filter((q2) => q2.length > 3 && !/^(with|behind|under|that|when|its|stand|good|wooden)$/.test(q2)).concat('lever'), look: 'You notice ' + lvname + '.', use: kr.pick(['You work it, and far off a heavy thing moves.', 'It goes over with a knock, and something answers further in.', 'It takes both hands; then you hear a door let go.']), does: 'open', roll: null, opens: id }); }
        if (type === 'word') { kd.word = kr.pick(X.words[e].filter((z2) => !usedLever.has(z2))); usedLever.add(kd.word); kd.id = rid(room) + ':word' + edges.indexOf(x);
          R1(room).features.push({ id: kd.id, name: 'words on the wall', words: ['words', 'writing', 'wall', 'note'], look: fill(kr.pick(X.wordat[e]), { w: kd.word }), use: 'You learn it by heart. Some door will want it.', does: 'tell', roll: null, opens: id }); }
        x.key = kd; shutNow.delete(x);
      }

      // ---- the doors in words, and the ways through each
      const lr = from(seed, key + 'door words'), usedLook = new Set(), fresh = (a) => { const f = a.filter((x) => !usedLook.has(x)), v = lr.pick(f.length ? f : a); usedLook.add(v); return v; };
      const links = lr.mix(K.links), dirOf = (x) => { const a = cell[x.a], b = cell[x.b]; return a.f !== b.f ? (b.f > a.f ? 'down' : 'up') : a.y !== b.y ? (b.y > a.y ? 'south' : 'north') : b.x > a.x ? 'east' : 'west'; };
      const opp = { up: 'down', down: 'up', north: 'south', south: 'north', east: 'west', west: 'east' };
      let stairNo = 0; const nearOf = (i) => fill(ROOMS[R1(i).kind].near, w);                       // what is noticed of a room from next door
      const doors = edges.map((x) => {
        const id = doorId(x), kind = x.kind, ways = [], base = hard(lr, lv, x.tough ? 5 : 0), dir = dirOf(x), stair = x.stair ? links[stairNo++ % links.length] : null;
        const other = () => { const d2 = pathAvoiding(x); return d2; };
        const pathAvoiding = (z) => { const d2 = new Array(n).fill(-1), q3 = [z.a]; d2[z.a] = z.a; while (q3.length) { const u = q3.shift(); for (const v of P.adj[u]) { if ((u === z.a && v === z.b) || d2[v] >= 0) continue; const y = edges.find((k2) => (k2.a === u && k2.b === v) || (k2.a === v && k2.b === u)); if (y.kind === 'hidden' && z.kind !== 'hidden') continue; d2[v] = u; q3.push(v); } } if (d2[z.b] < 0) return null; let u = z.b; while (d2[u] !== z.a) u = d2[u]; return u; };
        const way = (how, score, difficulty, text, more) => ways.push(Object.assign({ how, score, difficulty, text }, more || {}));
        const beyond = P.d[x.a] > P.d[x.b] ? x.a : x.b, round = () => { const u = other(); if (u !== null && u !== x.b) { const nm = 'the ' + R1(u).name; way('round', null, null, fill(fresh(X.through.round), { r: nm, R: cap(nm) }), { through: rid(u) }); } };
        let look = fresh(X.doors[e][kind]), trap = null;
        if (kind === 'stuck') { way('force', 'Strength', base, fresh(X.through.force), { loud: true }); way('squeeze', 'Agility', clamp(base + 5, 5, 25), fresh(X.through.squeeze)); round(); }
        if (kind === 'locked') {
          const kd = x.key;
          if (kd.type === 'key') { look += ' ' + cap(kd.mark) + (/^(two|three)/.test(kd.mark) ? ' are' : ' is') + ' cut into it.'; way('key', null, null, fresh(X.through.key), { thing: kd.id }); }
          if (kd.type === 'lever') { look = fresh(X.farDoors[e]); way('lever', null, null, fresh(X.through.lever), { feature: kd.id }); }
          if (kd.type === 'word') { look = fresh(X.askDoors[e]); way('word', null, null, fresh(X.through.word), { feature: kd.id }); }
          way('force', 'Strength', clamp(base + 5, 5, 25), fresh(X.through.force), { loud: true });
          if (kd.type !== 'word') way('pick', 'Insight', base, fresh(X.through.pick));
          if (kd.type === 'word' || R1(beyond).foes.some((f) => f.folk)) way('talk', 'Charisma', base, fresh(X.through.talk));
          round();
        }
        if (kind === 'barred') { way('unbar', null, null, fresh(X.through.unbar), { from: rid(x.from) }); way('lift', 'Agility', base, fresh(X.through.lift)); way('force', 'Strength', clamp(base + 5, 5, 25), fresh(X.through.force), { loud: true }); round(); }
        if (kind === 'hidden') { way('search', 'Insight', base, fresh(X.through.search)); round(); }
        if (kind === 'trapped') {
          trap = trapFor(lr, lr.pick(DOORTRAPS[e]), id + ':t', lv, false); way('disarm', 'Insight', base, trap.stop.text, { trap: trap.id }); way('spring', 'Agility', clamp(base + 5, 5, 25), fresh(X.through.spring), { loud: true, trap: trap.id }); round();
        }
        if (stair) look = 'There is ' + stair + ' here.' + (kind === 'open' ? '' : ' ' + look);
        return { id, a: rid(x.a), b: rid(x.b), kind, look, dir, back: opp[dir], stair, key: x.key || null, from: x.from !== undefined && kind === 'barred' ? rid(x.from) : null, difficulty: kind === 'open' ? null : ways.reduce((v, z) => (z.difficulty ? Math.min(v, z.difficulty) : v), 25), ways, trap, beyond: { a: nearOf(x.b), b: nearOf(x.a) } };
      });

      // ---- traps in rooms: always with a sign, never in the first room, never on top of those who sleep there
      const pr = from(seed, key + 'traps'), nTraps = n <= 6 ? 1 : n <= 10 ? 1 + pr(2) : 2 + pr(2), usedTrap = new Set(doors.filter((d) => d.trap).map((d) => d.trap.kind));
      let deadly = 0;
      for (const i of pr.mix(order.filter((j) => !busy.has(j))).slice(0, nTraps)) {
        const pool = TRAPS.filter((x) => x.eras.includes(e) && !usedTrap.has(x.id) && (x.force !== 'X' || (lv >= 10 && !deadly)) && (!PLACED[x.id] || PLACED[x.id][0] === '*' ? PLACED[x.id] !== '*F' || e === 'F' : PLACED[x.id].split(' ').includes(R1(i).kind))), T = pr.pick(pool); usedTrap.add(T.id); if (T.force === 'X') deadly++;
        const near = [...busy].sort((a, b) => Math.abs(P.d[a] - P.d[i]) - Math.abs(P.d[b] - P.d[i]))[0];
        R1(i).trap = trapFor(pr, T.id, rid(i) + ':t', lv, true); R1(i).trap.turn.against = rid(near); if (is('again')) R1(i).trap.spot.difficulty = 5;
      }

      // ---- what lies there
      let runNo = 0; const gr = from(seed, key + 'treasure'), put = (i, letter) => { const id = 'i:' + rid(i) + ':' + (is('trick') && i !== t && letter !== 'o' ? 'z' : letter === 'n' ? '' : letter) + (runNo++); R1(i).treasure.push(id); return id; };
      const byRoom = { guardroom: 'wa', kitchen: 'f', galley: 'f', canteen: 'f', foodcourt: 'f', stacks: 'r', copyroom: 'r', bindery: 'r', firstshelf: 'r', pharmacy: 'p', stillroom: 'p', laboratory: 'p', workshop: 't', workbay: 't', lockers: 'at', bunkroom: 'at', trophies: 'w', laundry: 'a', offering: 'v', gravboat: 'yv', longbed: 'gv', strongroom: 'gv', depositrow: 'v', gatelodge: 'g', stores: 'f', larder: 'f', hearth: 't', frozencamp: 'ta', captains: 'vg', hold: 'gv', altar: 'yv', robing: 'a', property: 'v', intake: 'g', coldvault: 'pv', lostproperty: 'o', cage: 'gt', patterns: 't', alcove: 'at', guardring: 'v', honey: 'f', nutstore: 'f', saltgallery: 't' };
      put(t, gr.pick(['g', 'g', 'g', 'y'])); put(t, gr.pick(['c', 'v', 'c'])); if (is('trick') || is('surprise')) { put(t, 'v'); put(t, gr.pick(['g', 'y'])); }
      for (const i of order) {
        const h = byRoom[R1(i).kind];
        if (h && gr.odds(3, 5)) put(i, h[gr(h.length)]); else if (gr.odds(LOOSE, 20)) put(i, gr.pick(['n', 'n', 'n', 'c', 'c', 'v', 'g']));
        if (secondRooms.includes(i) && gr.odds(1, 2)) put(i, 'c');
      }
      if (!rooms.some((x) => x.treasure.some((z) => /:[gwas]\d+$/.test(z)))) put(order[gr(order.length)], 'g');
      const oddAt = gr.odds(1, 5) ? gr.pick(order) : null; const oddId = oddAt === null ? null : put(oddAt, 'o');
      // a search that finds nothing still says something: what was there, or what comes from next door (from behind a hidden door, if there is one)
      const usedNothing = new Set(), FROM = { up: 'from above', down: 'from below', north: 'from the north', south: 'from the south', east: 'from the east', west: 'from the west' };
      const emptySays = (rm, mine) => {
        if (mine.length && gr.odds(1, 2)) { const hid = mine.find((d) => d.kind === 'hidden'), d = hid && gr.odds(2, 3) ? hid : gr.pick(mine), f2 = FROM[d.a === rm.id ? d.dir : d.back]; return gr.pick(X.hints).replace('{from}', f2).replace('{F}', cap(f2)).replace('{N}', d.a === rm.id ? d.beyond.a : d.beyond.b); }
        const pool = NOTHING.filter((x) => x.eras.includes(e) && !usedNothing.has(x.text)), x = gr.pick(pool.length ? pool : NOTHING.filter((z) => z.eras.includes(e))); usedNothing.add(x.text); return x.text;
      };
      // a feature that hides something, opens something, or leads somewhere says which
      for (const rm of rooms) {
        const i = idx(rm.id), mine = doors.filter((d) => d.a === rm.id || d.b === rm.id);
        for (const f of rm.features) {
          if (f.opens) continue;
          if (f.does === 'find') { if (!rm.secret && i !== s && gr.odds(4, 5)) { rm.secret = { at: f.id, score: 'Insight', difficulty: Math.max(5, (f.roll ? f.roll.difficulty : hard(gr, lv)) - (is('upsidedown') ? 5 : 0)), text: f.use, thing: 'i:' + rm.id + ':' + gr.pick(['c', 'c', 'v', '', 'g', 'y']) + (runNo++) }; f.gives = rm.secret.thing; } else { f.gives = null; f.says = emptySays(rm, mine); } }
          if (f.does === 'open') { const d = mine.find((z) => z.kind === 'hidden') || mine.find((z) => z.kind === 'locked') || mine.find((z) => z.kind === 'barred') || mine.find((z) => z.kind === 'stuck'); if (d) f.opens = d.id; else f.leads = mine.length ? (mine[0].a === rm.id ? mine[0].b : mine[0].a) : null; }
          if (f.does === 'climb' || f.does === 'move') { const to = leadTo.get(f.id), d = mine.find((z) => z.stair) || mine.filter((z) => z.kind !== 'hidden').pop() || mine[0]; f.leads = to === '^' ? 'above' : to === '*' && i !== t ? rid(t) : to && d ? (d.a === rm.id ? d.b : d.a) : null; }   // null: only a high place
        }
      }

      // you have been here before: the best of it lies where you always hide things
      if (is('again')) { const rm = R1(nook[tw(nook.length)]), f = rm.features.find((x) => x.does === 'find'), k = R1(t).treasure.findIndex((z) => /:[gy]\d+$/.test(z)), was = k < 0 ? null : R1(t).treasure.splice(k, 1)[0];
        if (was) { if (rm.secret) R1(t).treasure.push('i:' + rid(t) + ':c' + (runNo++)); const id = 'i:' + rm.id + ':' + (/:y\d+$/.test(was) ? 'y' : 'g') + (runNo++); rm.secret = { at: f.id, score: 'Insight', difficulty: 5, text: f.use, thing: id }; f.gives = id; delete f.says; const mine = doors.filter((d) => d.a === rm.id || d.b === rm.id); rm.features.forEach((x) => { if (x.does === 'find' && x !== f && x.gives) { x.gives = null; x.says = emptySays(rm, mine); } }); } }

      // no two things of one name in one place
      { const had = new Set(); for (const rm of rooms) { const again = (id) => { if (/:[qkc]\d+$/.test(id)) return id; let v = id, g = 0, nm = thing(seed, v, lv, e).name; while (had.has(nm) && g++ < 9) { v = id.replace(/\d+$/, '') + (runNo++); nm = thing(seed, v, lv, e).name; } had.add(nm); return v; };
        rm.treasure = rm.treasure.map(again); if (rm.secret) { const v = again(rm.secret.thing); rm.features.forEach((f) => { if (f.gives === rm.secret.thing) f.gives = v; }); rm.secret.thing = v; } } }

      // ---- more ways in, found from inside or by asking in the world
      const wr = from(seed, key + 'ways in'), entrances = [{ id: 'e:' + at + ':0', to: rid(s), kind: 'main', known: true, look: fresh2(wr, K.mouth) + (TW ? ' ' + tw.pick(TW.mouth) : '') }], used2 = new Set();
      const extra = n >= 9 || !shortcut ? 1 + (n >= 9 && wr.odds(1, 2) ? 1 : 0) : 1;
      for (let j = 0; j < extra; j++) {
        const wantDeep = j === 0 && !shortcut, pool = order.filter((i) => !used2.has(i) && (wantDeep ? true : cell[i].f === 0)), cand = (pool.length ? pool : order).slice();
        const i = wantDeep ? cand.sort((a, b) => (P.d[b] - P.d[a]) || a - b)[0] : wr.pick(cand); if (i === undefined || used2.has(i)) continue; used2.add(i);
        const Vs = WAYSIN.filter((x) => x.eras.includes(e) && (cell[i].f === 0 || !x.up) && !entrances.some((y) => y.inside === x.inside)); if (!Vs.length) continue; const V = wr.pick(Vs);
        entrances.push({ id: 'e:' + at + ':' + (j + 1), to: rid(i), kind: 'found', known: false, inside: V.inside, look: V.outside, ask: V.ask, difficulty: hard(wr, lv) });
        R1(i).features.push({ id: rid(i) + ':out' + j, name: 'way out', words: ['way', 'out', 'daylight', 'hole', 'tunnel', 'hatch'], look: V.inside, use: 'It leads outside: ' + V.outside.charAt(0).toLowerCase() + V.outside.slice(1), does: 'open', roll: null, leads: 'e:' + at + ':' + (j + 1) });
      }

      // ---- somebody who should not be there: one place in four
      const sr = from(seed, key + 'soul'); let soul = null;
      const quiet = order.filter((i) => !busy.has(i) && !R1(i).trap);
      if (sr.odds(1, 4) && quiet.length && !is('asleep')) {
        const i = sr.pick(quiet), T = sr.pick(SOULS.filter((x) => x.eras.includes(e))), hid = doors.find((d) => d.kind === 'hidden'), lk = doors.find((d) => d.kind === 'locked'), tp = rooms.find((x) => x.trap);
        const nm = (id) => 'the ' + R1(idx(id)).name;
        const can = { way: hid && 'There is a way nobody uses, between ' + nm(hid.a) + ' and ' + nm(hid.b) + '.', door: lk && (lk.key.type === 'word' ? 'The words for the shut door are "' + lk.key.word + '".' : 'What opens the shut door is in ' + nm(lk.key.room) + '.'),
          trap: tp && 'Mind ' + nm(tp.id) + '. ' + tp.trap.sign, want: leader.want.room && 'What they want is ' + an(leader.want.name) + ', and it is in ' + nm(leader.want.room) + '.' };
        const tells = can[T.tells] || can.trap || can.way || can.door || can.want || 'The best way out is the way you came.';
        soul = { id: rid(i) + ':soul', room: rid(i), type: T.type, who: T.who, look: T.look, need: T.need, tells, words: T.who.split(' ').filter((x) => x.length > 2) }; R1(i).soul = soul;
      }

      // ---- what the world wants kept here goes deep, never in the first room
      const hr = from(seed, key + 'holds'), deepFirst = order.slice().sort((a, b) => P.d[b] - P.d[a]), calmRooms = deepFirst.filter((i) => !busy.has(i) && !R1(i).trap);
      (q.holds || []).forEach((h, j) => {
        const live = /^n:/.test(h), i = live ? (calmRooms[j % Math.max(1, Math.min(3, calmRooms.length))] !== undefined ? calmRooms[j % Math.max(1, Math.min(3, calmRooms.length))] : t) : j === 0 ? t : [t, ...deepFirst][hr(Math.min(4, deepFirst.length + 1))];
        R1(i).holds.push(h);
      });

      // ---- the story told by the rooms: marks of what went wrong, each in a room of its own sort; traces of who lives here; one thing out of place
      const tl = from(seed, key + 'telling'), marks = TRAIL[K.id + ' ' + K.eras + ' ' + which], usedMark = new Set(), told = new Set([t]), signs = [];
      const mark = (i, c) => { const a = (marks[c || SORT[R1(i).kind] || 'd'] || []).filter((x) => !usedMark.has(x)); if (!a.length) return false; const m = tl.pick(a); usedMark.add(m); told.add(i); R1(i).look += ' ' + m; return true; };
      if (TW) {                                                                              // the pattern broken: its own signs, from the first room on
        const pool = tl.mix(TW.signs.filter((x) => x.eras.includes(e))), calm = [s].concat(tl.mix(order.filter((i) => !busy.has(i))));
        for (const i of calm.slice(0, 7)) { const k = pool.findIndex((x) => !x.wet || SORT[R1(i).kind] === 'w'); if (k < 0) break; const x = pool.splice(k, 1)[0]; told.add(i); R1(i).look += ' ' + x.text; signs.push({ room: rid(i), text: x.text }); }
        const h = byKind(TW.heart); R1(t).look += ' ' + h; signs.push({ room: rid(t), text: h });
      } else {
        const inner = A.slice(1, -1), way = [...new Set([inner[0], inner[inner.length - 1], ...tl.mix(inner), ...tl.mix(B.slice(1, -1))])].filter((i) => i !== undefined && i !== s && i !== t); let left = n >= 8 ? 3 : 2;
        for (const i of way) if (left && mark(i)) left--;
        mark(t, 'h');
      }
      const traces = tl.mix(first.traces), tight = (i) => (SORT[R1(i).kind] === 's' ? 1 : 0), edgeRooms = tl.mix(order.filter((i) => !busy.has(i) && !told.has(i))).sort((a, b) => tight(a) - tight(b)); edgeRooms.slice(0, 2).forEach((i, j) => { if (traces[j]) R1(i).look += ' ' + traces[j]; });
      const sTr = second ? tl.pick(second.traces) : null; if (sTr && edgeRooms[2] !== undefined) R1(edgeRooms[2]).look += ' ' + sTr;
      const oddPool = ODDITIES.filter((x) => x.eras.includes(e)), odd = tl.pick(oddPool), oddRoom = edgeRooms.length > 3 ? edgeRooms[3] : tl.pick(order.filter((i) => !told.has(i)).length ? order.filter((i) => !told.has(i)) : order);
      R1(oddRoom).features.push({ id: rid(oddRoom) + ':odd', name: odd.words[0], words: odd.words, look: odd.look, use: tl.pick(LOOK['odd thing'][e]), does: 'tell', roll: null, odd: true });
      let twist = null;
      if (TW) {
        const dir = tw.pick(['north', 'south', 'east', 'west']), hours = is('moving') ? 12 + tw(37) : is('leaving') ? 6 + tw(9) : null;
        const extra = is('moving') ? 'In ' + hours + ' hours it will stand one place further ' + dir + '.' : TW.catch ? tw.pick(TW.catch) : TW.why ? tw.pick(TW.why) : null;
        twist = Object.assign({ id: TW.id, truth: fill(byKind(TW.truth), { N: nameN }), use: fill(TW.use, { N: nameN }), more: extra, signs, for: is('surprise') ? nameN : null }, is('moving') ? { dir, hours } : {}, is('leaving') ? { hours } : {}, is('asleep') ? { wakes: 2, you: { score: 'Resilience', difficulty: 10, text: TW.sleep } } : {}, TW.friendly ? { friendly: true } : {});
        if (TW.thing) { const p = TW.thing[e].split('|'); R1(t).features.push({ id: rid(t) + ':twist', name: p[0], words: list(p[1]), look: TW.thing.look, use: TW.thing.use, does: TW.thing.does, roll: null, twist: true }); }
      }
      const both = second && tl.pick(X.quarrel.filter((z) => z[2] !== 'food' || (first.mind !== 'm' && second.mind !== 'm'))), short = (z) => z.many.replace(/^swarms of (great )?/, '').replace(/^cat-sized /, ''), A2 = both && { A: short(first), B: short(second) };
      const tidy = (z) => cap(z.replace(/([.!?]) ([a-z])/g, (_, p, c2) => p + ' ' + c2.toUpperCase()));
      return {
        id: 'delve:' + pid, place: pid, kind: K.id, noun: K.noun, name: { name: name.name, meaning: name.meaning, full: 'the ' + K.noun + ' of ' + name.name }, era: { F: 'First Era', A: 'Age of Arcanus', C: 'Cyberverse' }[e], level: lv, ceiling: ceil(lv), floors: F,
        story: { made: fill(made, { domain }), wrong, now: cap(first.sizes[0] === 'Tiny' ? an(first.one) : first.many) + (first.sizes[0] === 'Tiny' ? ' lives' : ' live') + ' here now.', food: first.food, odd: { text: odd.look, room: rid(oddRoom) }, second: second ? cap(second.sizes[0] === 'Tiny' ? an(second.one) : second.many) + (second.sizes[0] === 'Tiny' ? ' has' : ' have') + ' the other side of it.' : null,
          quarrel: both ? { text: tidy(fill(both[0], A2)), use: tidy(fill(both[1], A2)) } : null, after: first.after },
        rooms, doors, entrances, entry: rid(s), goal: rid(t), leader, second: second ? { group: second.id, name: second.many, kind: second.kind, rooms: secondRooms.map(rid) } : null, tenant: { group: first.id, name: first.many, kind: first.kind, folk: first.folk, power },
        soul, oddThing: oddId, shortcut: shortcut ? { door: doorId(shortcut) } : { entrance: 'e:' + at + ':1' }, twist, ways: [A.map(rid), B.map(rid)], width: 340, height: top + 4
      };
    }
    const watchOf = (act) => (/sleeping|eating|quarrelling|digging|playing/.test(act) ? 'distracted' : act === 'listening' ? 'awake' : 'plain');
    // what a group is about at this hour (0 to 24), or once it has heard you (1 Suspected, 2 Found)
    function now(foe, hour, heard) {
      const h = heard === 2 || heard === 'Found' ? 2 : heard === 1 || heard === 'Suspected' ? 1 : 0; if (h && foe.heard) return { act: 'listening', doing: foe.heard[h - 1], watch: 'awake' };
      const z = foe.hours; if (!z || hour === undefined || hour === null) return { act: foe.act, doing: foe.doing, watch: foe.watch };
      const c = ((Number(hour) % 24) + 24) % 24; return (z.quarrel && Math.floor(c) === z.row ? z.quarrel : (c >= 7 && c < 8) || (c >= 12 && c < 13.5) || (c >= 18 && c < 20) ? z.meal : c >= 21.5 || c < 6 ? z.night : z.day) || z.day;
    }
    const fresh2 = (r, a) => r.pick(a);
    // things of one place differ from each other: the place gives the order, the number of the thing gives the choice
    const parts = (id) => { const s = String(id), tail = s.split(':').pop(), where = s.slice(0, -tail.length - 1); return { tail, num: parseInt(tail.replace(/^\D+/, ''), 10) || 0, home: /^i:r:/.test(s) ? where.replace(/:\d+$/, '') : where }; };
    const apartOf = (seed, id, what, a) => { const z = parts(id); return from(seed, z.home + ' ' + what).mix(a)[z.num % a.length]; };
    const markOf = (seed, id) => apartOf(seed, id, 'mark', X.marks);
    // a trap: attacks with d20 + the ceiling of its level; so many dice for each level, by how hard it hits (the rulebook's danger scaling)
    function trapFor(r, tid, id, lv, room) {
      const T = TRAPS.find((x) => x.id === tid), die = { M: ['d4', 'd6', 'd8'], D: ['d6', 'd8', 'd10'], X: ['d12', 'd20'] }[T.force], d = r.pick(die);
      return { id, kind: T.id, name: T.name, words: T.words.concat('trap'), sign: r.pick(T.signs), guards: r.pick(T.guards), hit: T.hit, level: lv, attack: 'd20+' + ceil(lv), bonus: ceil(lv), intensity: { M: 'Mundane', D: 'Dangerous', X: 'Deadly' }[T.force], damage: lv + d, leaves: T.leaves, deflect: false,
        spot: { score: 'Awareness', difficulty: hard(r, lv) }, stop: { score: 'Insight', difficulty: hard(r, lv), text: T.stop }, turn: { score: 'Insight', difficulty: hard(r, lv, 5), text: T.turn, against: null }, room: !!room };
    }

    // ======== the proof: walk it with nothing but what lies there ========
    function check(dv) {
      const bad = [], idx = new Map(dv.rooms.map((x, i) => [x.id, i])), n = dv.rooms.length, s = idx.get(dv.entry), t = idx.get(dv.goal), keys = [];
      const pass = (d, u, open, find) => d.kind === 'open' || d.kind === 'stuck' || d.kind === 'trapped' || (d.kind === 'hidden' && find) || (d.kind === 'locked' && open.has(d.id)) || (d.kind === 'barred' && (d.from === u || open.has(d.id)));
      const walk = (open, find, skip) => { const seen = new Set([dv.entry]), q = [dv.entry]; while (q.length) { const u = q.shift(); for (const d of dv.doors) { if (skip && skip.has(d.id)) continue; const v = d.a === u ? d.b : d.b === u ? d.a : null; if (!v || seen.has(v)) continue; if (pass(d, u, open, find)) { if (d.kind === 'barred') open.add(d.id); seen.add(v); q.push(v); } } } return seen; };
      const open = new Set(); let R0 = walk(open, false), more = true;
      while (more) { more = false; for (const d of dv.doors) if (d.kind === 'locked' && !open.has(d.id)) { if (!d.key) { bad.push(d.id + ' is locked and has no key'); open.add(d.id); continue; } if (R0.has(d.key.room)) { keys.push({ door: d.id, room: d.key.room, type: d.key.type }); open.add(d.id); more = true; } } R0 = walk(open, false); }
      for (const d of dv.doors) if (d.kind === 'locked' && !open.has(d.id)) bad.push(d.id + ' has its key out of reach');
      if (!R0.has(dv.goal)) bad.push('the goal is not reached with the keys that lie there');
      const every = walk(open, true); if (every.size !== n) bad.push('rooms out of reach: ' + (n - every.size));
      const adj = new Array(n).fill(0).map(() => []); for (const d of dv.doors) { const a = idx.get(d.a), b = idx.get(d.b); if (a === undefined || b === undefined) { bad.push('door to nowhere'); continue; } adj[a].push(b); adj[b].push(a); }
      const two = flow(n, adj, s, t); if (!Array.isArray(two)) bad.push('only one way to the goal');
      const isHard = (d) => d.kind === 'hidden' || d.kind === 'barred' || d.kind === 'trapped' || (d.kind === 'locked') || (d.difficulty || 0) >= 15;
      const along = (w) => { const out = []; for (let i = 0; i + 1 < w.length; i++) { const u = dv.rooms[w[i]].id, v = dv.rooms[w[i + 1]].id; out.push(dv.doors.find((d) => (d.a === u && d.b === v) || (d.a === v && d.b === u))); } return out; };
      if (Array.isArray(two) && !two.some((w) => along(w).some(isHard))) bad.push('neither way is hidden or hard');
      if (dv.doors.length < n) bad.push('no loop');
      const sc = dv.shortcut; if (sc.door ? !dv.doors.some((d) => d.id === sc.door && d.kind === 'barred') : !dv.entrances.some((x) => x.id === sc.entrance)) bad.push('no way back');
      for (const d of dv.doors) if (d.kind !== 'open' && d.ways.length < (d.kind === 'hidden' ? 1 : 2)) bad.push(d.id + ' has too few ways');
      const f = dv.rooms.filter((x) => x.foes.length).length; if (f > Math.floor(n * 0.4)) bad.push('foes in too many rooms');
      const first = dv.rooms[s]; if (first.foes.length || first.trap || first.treasure.length || first.holds.length) bad.push('the first room is not empty');
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = dv.rooms[i], b = dv.rooms[j]; if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) bad.push('rooms overlap: ' + a.id + ' ' + b.id); if (a.kind === b.kind) bad.push('the same room twice: ' + a.kind); }
      return { ok: !bad.length, problems: bad, ways: Array.isArray(two) ? two.map((w) => w.map((i) => dv.rooms[i].id)) : [], keys, reach: every.size, rooms: n, foeRooms: f, traps: dv.rooms.filter((x) => x.trap).length };
    }

    // ======== a room in words, for the one who stands in it ========
    function tell(dv, roomId, o2) {
      const q = o2 || {}, rm = dv.rooms.find((x) => x.id === roomId); if (!rm) return '';
      const out = [rm.look]; for (const f of rm.foes) out.push(now(f, q.hour, q.heard).doing); if (rm.soul) out.push(rm.soul.look);
      if (rm.trap && q.sharp) out.push(rm.trap.sign);
      if (!q.short) for (const f of rm.features) out.push(f.look);
      const ways = dv.doors.filter((d) => (d.a === roomId || d.b === roomId) && (d.kind !== 'hidden' || (q.found || []).includes(d.id)));
      for (const d of ways) { const dir = d.a === roomId ? d.dir : d.back; out.push(({ up: 'Up', down: 'Down', north: 'North', south: 'South', east: 'East', west: 'West' })[dir] + ': ' + d.look.charAt(0).toLowerCase() + d.look.slice(1) + (d.kind === 'open' && !d.stair && d.beyond ? ' From there: ' + (d.a === roomId ? d.beyond.a : d.beyond.b) + '.' : '')); }
      return out.join(' ');
    }

    // ======== the map: gold and ivory lines on nothing, only what has been seen ========
    const esc = (z) => String(z).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/[^\x20-\x7e]/g, '');
    const wob = (id) => { let h = 2166136261; for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000; }; };
    const n1 = (v) => String(Math.round(v * 10) / 10);
    function svg(dv, seen) {
      const all = !seen || seen === true, sIds = all ? new Set(dv.rooms.map((x) => x.id)) : new Set(Array.isArray(seen) ? seen : seen.rooms || [...seen]), here = seen && seen.here ? seen.here : null, foundDoors = new Set((seen && seen.doors) || []);
      const known = dv.rooms.filter((x) => sIds.has(x.id)), byId = new Map(dv.rooms.map((x) => [x.id, x]));
      const GOLD = '#d8b25a', IVORY = '#f1e7d0', out = [], over = [], GAP = 72;
      const showDoor = (d) => { const a = sIds.has(d.a), b = sIds.has(d.b); if (!a && !b) return false; return d.kind !== 'hidden' || all || foundDoors.has(d.id) || (a && b); };
      // floors, one under the other, cut to the rows that are seen
      const shiftY = {}; let y = 0; const floorsSeen = [...new Set(known.map((x) => x.floor))].sort((a, b) => a - b), rowTop = {}, FN = ['the first floor', 'the floor below', 'the lowest floor'];
      for (const f of floorsSeen) { const rs = known.filter((x) => x.floor === f), lo = Math.min(...rs.map((x) => x.y)), hi = Math.max(...rs.map((x) => x.y + x.h)); const head = dv.floors > 1 ? 30 : 16; shiftY[f] = y + head - lo; rowTop[f] = y + (dv.floors > 1 ? 14 : 0); y += head + (hi - lo) + 20; }
      const legendY = y, kinds = new Set();
      const box = (rm) => { const w = wob(rm.id), j = () => (w() - 0.5) * 3.4, x = rm.x, y0 = rm.y + shiftY[rm.floor], W2 = rm.w, H = rm.h; const p = [[x + j(), y0 + j()], [x + W2 / 2 + j(), y0 + j()], [x + W2 + j(), y0 + j()], [x + W2 + j(), y0 + H / 2 + j()], [x + W2 + j(), y0 + H + j()], [x + W2 / 2 + j(), y0 + H + j()], [x + j(), y0 + H + j()], [x + j(), y0 + H / 2 + j()]]; const pt = (z) => n1(z[0]) + ' ' + n1(z[1]);
        return 'M' + pt(p[0]) + ' Q' + pt(p[1]) + ' ' + pt(p[2]) + ' Q' + pt(p[3]) + ' ' + pt(p[4]) + ' Q' + pt(p[5]) + ' ' + pt(p[6]) + ' Q' + pt(p[7]) + ' ' + pt(p[0]) + 'Z'; };
      const line = (x1, y1, x2, y2, c, sw, more) => '<path d="M' + n1(x1) + ' ' + n1(y1) + ' L' + n1(x2) + ' ' + n1(y2) + '" stroke="' + c + '" stroke-width="' + sw + '"' + (more || '') + '/>';
      const sign = (kind, x, y0, vertical) => {                                              // the mark of a door, across the way
        const g = []; const L = (dx1, dy1, dx2, dy2, c, sw) => g.push(line(x + dx1, y0 + dy1, x + dx2, y0 + dy2, c || GOLD, sw || 1.8));
        const v = vertical; const bar = (off, len) => (v ? L(-len, off, len, off) : L(off, -len, off, len));
        if (kind === 'stuck') bar(0, 6); if (kind === 'barred') { bar(-2, 7); bar(2, 7); }
        if (kind === 'locked') { g.push('<rect x="' + n1(x - 5) + '" y="' + n1(y0 - 5) + '" width="10" height="10" rx="2" fill="#17120a" stroke="' + GOLD + '" stroke-width="1.6"/><circle cx="' + n1(x) + '" cy="' + n1(y0) + '" r="1.7" fill="' + IVORY + '"/>'); }
        if (kind === 'trapped') g.push('<path d="M' + n1(x) + ' ' + n1(y0 - 6) + ' L' + n1(x + 6) + ' ' + n1(y0 + 5) + ' L' + n1(x - 6) + ' ' + n1(y0 + 5) + 'Z" fill="#17120a" stroke="' + IVORY + '" stroke-width="1.5"/>');
        if (kind === 'hidden') g.push('<circle cx="' + n1(x) + '" cy="' + n1(y0) + '" r="4.5" fill="none" stroke="' + IVORY + '" stroke-width="1.5" stroke-dasharray="2 2"/>');
        return g.join(''); };
      let stairNo = 0; const stairs = [];
      for (const d of dv.doors) {
        if (!showDoor(d)) continue; const a = byId.get(d.a), b = byId.get(d.b), sa = sIds.has(d.a), sb = sIds.has(d.b);
        if (a.floor !== b.floor) { stairNo++; if (sa) stairs.push([a, stairNo, d.dir === 'down', d.kind, sb]); if (sb) stairs.push([b, stairNo, d.dir !== 'down', d.kind, sa]); continue; }
        kinds.add(d.kind);
        const dy = shiftY[a.floor], vertical = d.dir === 'south' || d.dir === 'north', dash = d.kind === 'hidden' ? ' stroke-dasharray="3 3"' : '';
        let x1, y1, x2, y2; if (vertical) { const lo = Math.max(a.x, b.x) + 12, hi = Math.min(a.x + a.w, b.x + b.w) - 12, x = lo + (hi - lo) * (0.2 + 0.6 * wob(d.id)()); x1 = x2 = x; const u = a.y < b.y ? a : b, l = u === a ? b : a; y1 = u.y + u.h; y2 = l.y; } else { const lo = Math.max(a.y, b.y) + 8, hi = Math.min(a.y + a.h, b.y + b.h) - 8, yy = lo + (hi - lo) * (0.2 + 0.6 * wob(d.id)()); y1 = y2 = yy; const u = a.x < b.x ? a : b, l = u === a ? b : a; x1 = u.x + u.w; x2 = l.x; }
        y1 += dy; y2 += dy;
        if (!sa || !sb) { const from2 = sa ? a : b, first = vertical ? from2.y + dy < Math.min(y1, y2) : from2.x < Math.min(x1, x2); if (vertical) { if (first) y2 = y1 + 13; else y1 = y2 - 13; } else if (first) x2 = x1 + Math.min(11, Math.max(6, x2 - x1 - 1)); else x1 = x2 - Math.min(11, Math.max(6, x2 - x1 - 1)); }
        const o3 = 3.2; out.push(vertical ? line(x1 - o3, y1, x2 - o3, y2, GOLD, 1.3, dash) + line(x1 + o3, y1, x2 + o3, y2, GOLD, 1.3, dash) : line(x1, y1 - o3, x2, y2 - o3, GOLD, 1.3, dash) + line(x1, y1 + o3, x2, y2 + o3, GOLD, 1.3, dash));
        over.push(sign(d.kind, (x1 + x2) / 2, (y1 + y2) / 2, vertical));
      }
      const perRoom = {};
      for (const rm of known) {
        const on = rm.id === here, w = box(rm); out.push('<path d="' + w + '" fill="' + (on ? '#d8b25a' : '#f1e7d0') + '" fill-opacity="' + (on ? '0.16' : '0.04') + '" stroke="' + (on ? IVORY : GOLD) + '" stroke-width="' + (on ? 2.2 : 1.6) + '"/>');
        const t2 = [], max = Math.floor((rm.w - 10) / 6.5); for (const wd of rm.name.split(' ')) { const last = t2.length - 1; if (last >= 0 && (t2[last] + ' ' + wd).length <= max) t2[last] += ' ' + wd; else t2.push(wd); }
        const mine = stairs.filter((z) => z[0] === rm), cx = rm.x + rm.w / 2, cy = rm.y + shiftY[rm.floor] + rm.h / 2 + 4 - (t2.length - 1) * 6.5 - (mine.length || on ? 4 : 0);
        t2.forEach((z, i) => over.push('<text x="' + n1(cx) + '" y="' + n1(cy + i * 13) + '" text-anchor="middle" font-size="12.5" fill="' + IVORY + '">' + esc(z) + '</text>'));
        if (rm.id === dv.entry) over.push('<path d="M' + n1(rm.x + 5) + ' ' + n1(rm.y + shiftY[rm.floor] - 7) + ' l5 6 l5 -6" stroke="' + IVORY + '" stroke-width="1.6"/>');
        mine.forEach((z, i) => { const bx = rm.x + 8 + i * 27, by = rm.y + shiftY[rm.floor] + rm.h - 9, dn = z[2]; over.push('<path d="M' + n1(bx) + ' ' + n1(by - (dn ? 5 : -3)) + ' l3.5 ' + (dn ? '8' : '-8') + ' l3.5 ' + (dn ? '-8' : '8') + '" stroke="' + GOLD + '" stroke-width="1.5"/><text x="' + n1(bx + 9) + '" y="' + n1(by + 4) + '" font-size="10.5" fill="' + GOLD + '">' + z[1] + '</text>'); });
        if (on) over.push('<circle cx="' + n1(rm.x + rm.w - 10) + '" cy="' + n1(rm.y + shiftY[rm.floor] + rm.h - 9) + '" r="3.6" fill="' + IVORY + '"/><circle cx="' + n1(rm.x + rm.w - 10) + '" cy="' + n1(rm.y + shiftY[rm.floor] + rm.h - 9) + '" r="6.4" stroke="' + IVORY + '" stroke-width="1.1"/>');
        perRoom[rm.id] = 1;
      }
      if (dv.floors > 1) for (const f of floorsSeen) out.push('<text x="6" y="' + n1(rowTop[f] + 2) + '" font-size="11.5" font-style="italic" fill="' + GOLD + '">' + FN[f === dv.floors - 1 && f > 0 ? 2 : f] + '</text>');
      // what the marks mean, only those that are on the map
      const items = [['stuck', 'stuck'], ['locked', 'locked'], ['barred', 'barred'], ['trapped', 'trapped'], ['hidden', 'hidden']].filter((z) => kinds.has(z[0])); let lx = 10, ly = legendY + 6;
      const word = (txt, x) => { over.push('<text x="' + n1(x) + '" y="' + n1(ly + 4) + '" font-size="11" fill="' + IVORY + '" fill-opacity="0.85">' + txt + '</text>'); };
      if (here && sIds.has(here)) { over.push('<circle cx="' + lx + '" cy="' + ly + '" r="3.2" fill="' + IVORY + '"/><circle cx="' + lx + '" cy="' + ly + '" r="5.8" stroke="' + IVORY + '" stroke-width="1"/>'); word('you are here', lx + 11); lx += 92; }
      for (const [k, txt] of items) { const wd = 24 + txt.length * 5.8; if (lx + wd > 336) { lx = 10; ly += 18; } over.push(sign(k, lx, ly, false)); word(txt, lx + 11); lx += wd; }
      if (stairs.length) { if (lx + 90 > 336) { lx = 10; ly += 18; } over.push('<path d="M' + (lx - 4) + ' ' + (ly - 4) + ' l3.5 8 l3.5 -8" stroke="' + GOLD + '" stroke-width="1.5"/>'); word('stair, by number', lx + 9); }
      const H = Math.ceil(ly + 16);
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 ' + H + '" width="100%" style="max-width:340px;height:auto" role="img" fill="none" stroke-linecap="round" stroke-linejoin="round" font-family="Georgia, serif"><title>' + esc('Map of ' + dv.name.full) + '</title>' + out.join('') + over.join('') + '</svg>';
    }

    // ======== THE THINGS ========
    const WEAPONS = lines(X.weapons).map((p) => ({ cls: p[0], base: p[1], dp: p[2] === '' ? null : Number(p[2]), ap: Number(p[3]), ep: Number(p[4]), die: p[5], F: list(p[6]), A: list(p[7]), C: list(p[8]) }));
    const ARMS = lines(X.armours).map((p) => ({ cls: p[0], zone: p[1], ap: Number(p[2]), agl: Number(p[3]), noisy: p[4] === '1', needs: p[5], F: p[6].split(';'), A: p[7].split(';'), C: p[8].split(';') }));
    const SHIELDS = lines(X.shields).map((p) => ({ cls: p[0], ap: Number(p[1]), ep: Number(p[2]), needs: p[3], F: p[4].split(';'), A: p[5].split(';'), C: p[6].split(';') }));
    const TOKENS = lines(X.tokens).map((p) => ({ name: p[0], cost: Number(p[1]) + 1, always: p[2] === 'a', does: p[3], word: p[4] }));
    const SPELLS = lines(X.spells).map((p) => ({ name: p[0], least: Number(p[1]), does: p[2], as: p[3], words: p[4].split(';') }));
    const RUNES = lines(X.runes).map((p) => ({ name: p[0], cost: Number(p[1]), does: p[2], word: p[3] }));
    const TOOLS = lines(X.tools).map((p) => ({ era: p[0], name: p[1], price: Number(p[2]), does: p[3], words: list(p[4]) }));
    const TREAS = lines(X.treasures).map((p) => ({ era: p[0], name: p[1], price: Number(p[2]), words: list(p[3]), detail: p[4] }));
    const FOODS = lines(X.foods).map((p) => ({ era: p[0], name: p[1], words: list(p[2]), detail: p[3] }));
    const ODDS = lines(X.odds).map((p) => ({ eras: p[0], name: p[1], look: p[2], does: p[3] })), PROPS = lines(X.props).map((p) => ({ era: p[0], name: p[1], look: p[2], does: p[3] }));
    const LOOSE = 5;                                                                          // of twenty rooms without a store of their own, so many have something lying about
    const BUDGET = [0, 4, 6, 9, 11, 14, 18];                                                 // Ability Points of an item level (workshop 3.3)
    const WCOST = { Fast: 1, 'Mid-Range': 3, Strong: 4, Ultra: 6, Mechanical: 3 };            // Ability Points of a weapon class (workshop 3.3); Mechanical as Mid-Range
    const levelOf = (lv) => clamp(1 + Math.floor((lv - 1) / 5), 1, 6);                       // the level of a magic thing: one step every five levels
    const MAT = ['plain', 'fine', 'master', 'legendary'];
    const step = (r, lv) => { let m = lv >= 30 ? 3 : lv >= 20 ? 2 : lv >= 10 ? 1 : 0; if (m && r.odds(1, 4)) m--; else if ([8, 9, 18, 19, 28, 29].includes(lv) && r.odds(1, 4)) m++; return m; };
    const worth = (m) => Math.pow(10, m);                                                    // one step of better work = ten times the price
    const LOW = { 1: '2 3 5 7 9 15 16 17 20 24 27 31 35 37 40 41 45 48 53 54 57 58 61 62'.split(' ').map(Number), 2: '1 4 8 10 11 13 14 19 22 25 26 30 33 34 38 42 44 46 47 49 55 56 59 60'.split(' ').map(Number), 3: '6 12 18 21 23 28 29 32 36 39 43 50 51 52 63 64'.split(' ').map(Number) };
    const SHARE = [['weapon', 14], ['armour', 15], ['shield', 6], ['potion', 14], ['scroll', 8], ['rune', 5], ['tool', 11], ['treasure', 16], ['relic', 5], ['food', 6]];
    const HINT = { w: 'weapon', a: 'armour', s: 'shield', p: 'potion', r: 'scroll', u: 'rune', t: 'tool', v: 'treasure', y: 'relic', f: 'food', k: 'key', q: 'wanted', o: 'odd', c: 'coins', z: 'prop' };
    const signed = (v) => (v > 0 ? '+' : '\u2212') + Math.abs(v);

    function coins(seed, id, level) { const d = S.dice(seed, id + ' coins', 10, 2); return (d[0] + d[1]) * clamp(Math.floor(level || 1), 1, 30); }
    function money(era, k) { const m = X.money[ERA(era)]; return k === undefined ? m[1] : k + ' ' + (k === 1 ? m[0] : m[1]); }

    function thing(seed, id, level, era) {
      const lv = clamp(Math.floor(level || 1), 1, 30), e = ERA(era), r = from(seed, id + ' thing'), tail = parts(id).tail, letter = /^[a-z]/.test(tail) ? tail[0] : '';
      const apart = (what, a) => apartOf(seed, id, what, a);
      let kind = HINT[letter];
      if (letter === 'g') { const z = r(20); kind = z < 8 ? 'armour' : z < 15 ? 'weapon' : z < 18 ? 'shield' : 'relic'; }
      if (!kind) { let z = r(100); for (const [k, w] of SHARE) { if (z < w) { kind = k; break; } z -= w; } }
      const out = (o3) => { const nm = o3.name.toLowerCase(); o3.id = id; o3.level = lv; o3.class = o3.class || null; o3.material = o3.material || null; o3.article = o3.article || (/(sleeves|guards|leggings|boots|greaves|gloves|gauntlets|vambraces|knuckles|claws|trousers|hose|dice)( of the .*)?$/.test(o3.name) && !/^pair/.test(o3.name) ? 'a pair of ' + o3.name : an(o3.name));
        o3.words = [...new Set([...(o3.words || []), ...nm.split(/[^a-z']+/), nm])].filter((x) => x.length > 2 && !/^(the|and|with|its|was|has|for|that|size|made)$/.test(x)); return o3; };
      const P = () => (N ? N.placeName(seed, id + ' of', C.names).name : 'the hills');

      if (kind === 'weapon' || kind === 'armour' || kind === 'shield') {
        const m = step(r, lv), fin = r.pick(X.finish[e][m]);
        let T, base, price, does, cls, o3 = { kind };
        if (kind === 'weapon') {
          const z = r(20), want = z < 5 ? 'Fast' : z < 11 ? 'Mid-Range' : z < 16 ? 'Strong' : z < 17 ? 'Ultra' : 'Mechanical';
          let pool = WEAPONS.filter((x) => x.cls === want && x[e].length); if (!pool.length) pool = WEAPONS.filter((x) => x.cls === 'Mid-Range' && x[e].length);
          T = r.pick(pool); base = r.pick(T[e]); cls = T.cls; price = 5 * WCOST[cls] * worth(m);
          Object.assign(o3, { base: T.base, die: T.die, dp: T.dp, ap: T.ap, ep: T.ep, bonus: m, hands: cls === 'Fast' || T.base === 'Pistol' || (cls === 'Mechanical' && /hand|sidearm|stun/.test(base)) ? 1 : cls === 'Mid-Range' ? '1 or 2' : 2 });
          does = cls + ' weapon' + (cls === 'Mid-Range' ? ', d8 in one hand or d10 in two' : ', ' + T.die) + (m ? ', ' + signed(m) + ' damage for its make' : '') + '.' + (T.dp === null ? '' : ' It Deflects at ' + T.dp + '.') + (T.ap || T.ep ? ' It gives ' + [T.ap && signed(T.ap) + ' Absorb', T.ep && signed(T.ep) + ' Evade'].filter(Boolean).join(' and ') + '.' : '') + (cls === 'Fast' ? ' It is Silent.' : '');
        } else if (kind === 'armour') {
          const z = r(10), want = z < 3 ? 'Light' : z < 7 ? 'Medium' : 'Heavy', zone = r.pick(['head', 'arms', 'torso', 'torso', 'legs']);
          T = ARMS.find((x) => x.cls === want && x.zone === zone); base = r.pick(T[e]); cls = want; price = 5 * T.ap * { Light: 1, Medium: 2, Heavy: 3 }[want] * worth(m);
          Object.assign(o3, { zone, ap: T.ap + m, agility: T.agl, noisy: T.noisy, needs: T.needs, bonus: m });
          does = want + ' armour for the ' + zone + ': ' + signed(T.ap + m) + ' Absorb there.' + (T.agl ? ' It costs ' + Math.abs(T.agl) + ' Agility.' : '') + (T.noisy ? ' It is noisy.' : '') + ' It needs ' + T.needs + '.';
        } else {
          T = r.pick([SHIELDS[0], SHIELDS[0], SHIELDS[1], SHIELDS[1], SHIELDS[2]]); base = r.pick(T[e]); cls = T.cls; price = 5 * T.ap * worth(m);
          Object.assign(o3, { ap: T.ap + m, ep: T.ep, deflect: T.ap, needs: T.needs, bonus: m });
          does = cls + ' shield: ' + signed(T.ap + m) + ' Absorb on all zones' + (T.ep ? ' and ' + signed(T.ep) + ' Evade' : '') + '. It Deflects at ' + T.ap + ', arrows too. It needs ' + T.needs + '.';
        }
        let name2 = base === 'sidearm' ? fin + ' ' + base : fin + ' ' + base, magical = false; const look = [];
        if (kind === 'weapon' && r(100) < 8 + Math.floor(lv * 1.5)) {                        // a magical weapon: the class, the dice and the kind of harm are all paid for in Ability Points
          const cursed = r.odds(1, 8), IL = levelOf(lv), bud = BUDGET[Math.min(6, IL + (cursed ? 1 : 0))], can2 = [];
          for (const p of X.power) for (const k of X.kindsOf) if (WCOST[cls] + p[0] + k[1] <= bud && (cls !== 'Ultra' || IL >= 3)) can2.push([p, k, WCOST[cls] + p[0] + k[1]]);
          const best = can2.reduce((a, x) => Math.max(a, x[2]), 0), opts2 = can2.filter((x) => x[2] > best - 3);          // as much power as the level pays for, or nearly
          if (opts2.length) { const [p, k, cost] = r.pick(opts2); const il = IL; magical = true;
            name2 = k[3] + ' ' + base; does += ' Each hit adds ' + p[1] + ' ' + k[0] + '; a critical hit or a win by 10 leaves ' + k[2].split(',')[0] + '.'; price += 100 * il * cost;
            Object.assign(o3, { itemLevel: il, points: cost, extra: { dice: p[1], kind: k[0], condition: k[2] } }); if (cursed) o3.cursed = curse(r, lv); }
        }
        if (m === 3 && !magical) { const p = P(); name2 = fin + ' ' + base + ' of ' + p; o3.article = 'the ' + name2; }
        look.push(o3.cursed ? r.pick(LOOK['cursed weapon'][e]) : apart('look', LOOK[kind === 'weapon' ? 'weapon' : 'armour'][e]));
        return out(Object.assign(o3, { name: name2, class: cls, material: MAT[m], price, does, magical, look: look[0], bearer: fill(apart('bearer', X.bearers[e]), { P: P() }), words: base.toLowerCase().split(/[^a-z]+/).concat(kind, T.base ? T.base.toLowerCase() : []) }));
      }
      if (kind === 'potion' || kind === 'scroll') {
        const most = levelOf(lv), pool = SPELLS.filter((x) => x.as.includes(kind === 'potion' ? 'p' : 's') && x.least <= most), T = apart(kind, pool), n = Math.max(T.least, most - r(2) < 1 ? 1 : most - r(2));
        const does = fill(T.does.replace(/\{(\d*)n\}/g, (_, k) => String((k ? Number(k) : 1) * n)), { arm: n >= 4 ? 'heavy' : n >= 2 ? 'medium' : 'light' }).replace(/^Gives back/, kind === 'potion' ? 'Gives back' : 'Gives an ally back');
        const col = T.words[0], vessel = r.pick((kind === 'potion' ? X.vessels : X.sheets)[e]);
        return out({ kind, class: 'Spell Level ' + n, spell: T.name, spellLevel: n, name: col + ' ' + vessel, look: r.pick(LOOK[kind][e]),
          price: 20 * n * n, does: T.name + ', Spell Level ' + n + '. ' + does + (kind === 'scroll' ? ' If your Insight is below ' + n + ', roll Resilience against chaos.' : ''), once: true, words: [kind, vessel.split(' ').pop(), col, ...T.name.toLowerCase().split(' ')] });
      }
      if (kind === 'rune') { const T = r.pick(RUNES), on = r.pick(X.runeon[e]); return out({ kind, class: T.name, name: T.word + ' rune on ' + an(on), magical: true, itemLevel: 1, points: T.cost, look: r.pick(LOOK.rune[e]), price: 100 * T.cost, does: 'Set it in a weapon, a shield or a piece of armour. ' + T.does, words: ['rune', T.word, on.split(' ')[0]] }); }
      if (kind === 'relic') {
        const cursed = r.odds(1, 7), IL = levelOf(lv), bud = BUDGET[Math.min(6, IL + (cursed ? 1 : 0))], pool = TOKENS.filter((x) => x.cost <= bud), top2 = pool.filter((x) => x.cost > BUDGET[Math.max(0, IL - 2)]), T = apart('token', top2.length ? top2 : pool), on = apart('trinket', X.trinkets[e]); const il = IL;
        return out({ kind, class: T.name, name: on + ' of the ' + T.word, magical: true, itemLevel: il, points: T.cost, charges: T.always ? null : il, material: null, price: 100 * il * T.cost, look: r.pick(LOOK[cursed ? 'cursed relic' : 'relic'][e]), does: T.name + ': ' + T.does.charAt(0).toLowerCase() + T.does.slice(1) + (T.always ? '' : ' It works ' + (il === 1 ? 'once' : il === 2 ? 'twice' : NUM[il] + ' times') + ' a day.'), bearer: fill(apart('bearer', X.bearers[e]), { P: P() }), words: [on.split(' ').pop(), 'token'], ...(cursed ? { cursed: curse(r, lv) } : {}) });
      }
      if (kind === 'tool') { const T = apart('goods', TOOLS.filter((x) => x.era === e)); return out({ kind, name: T.name, price: T.price, does: T.does, look: r.pick(LOOK.tool[e]), words: T.words, article: /^(coil|bundle|set|flask|bag|roll)|^glow|^bone needle/.test(T.name) && /strips$/.test(T.name) ? T.name : undefined }); }
      if (kind === 'food') { const T = apart('goods', FOODS.filter((x) => x.era === e)); return out({ kind, name: T.name, price: 1, does: 'One meal for one person.', look: T.detail, words: T.words, article: /^(half|four) /.test(T.name) ? T.name : undefined }); }
      if (kind === 'coins') { const k = coins(seed, id, lv); return out({ kind: 'treasure', class: 'money', name: money(era, k), article: money(era, k), amount: k, price: k, does: 'You add it to your own.', look: apart('look', LOOK.coins[e]), words: ['money', 'coins', 'shells', 'credits', 'purse'] }); }
      if (kind === 'treasure') { const T = apart('goods', TREAS.filter((x) => x.era === e)); return out({ kind, class: 'valuable', name: T.name, price: T.price * lv, does: apart('sale', LOOK.sale[e]), look: T.detail, words: T.words }); }
      if (kind === 'key') { const nm = apart('key', X.keys[e]), mk = markOf(seed, id); return out({ kind, class: 'key', name: nm, mark: mk, price: 0, look: cap(mk) + (/^(two|three)/.test(mk) ? ' are' : ' is') + ' cut into it. ' + r.pick(LOOK.key[e]), does: 'It opens the door that bears ' + mk + '.', door: null, words: [nm.split(' ').pop(), 'key', mk.replace(/^(an?|two|three) /, '')] }); }
      if (kind === 'wanted') { const T = WANTS[Number(tail.slice(1))] || WANTS[0]; return out({ kind: 'relic', class: 'wanted', name: T.thing || 'small bundle', price: 1, look: T.look || 'It is tied up, and somebody wants it.', does: 'It is worth little here, except to one.', words: (T.thing || 'bundle').split(' ') }); }
      if (kind === 'prop') { const T = apart('goods', PROPS.filter((x) => x.era === e)); return out({ kind: 'treasure', class: 'prop', prop: true, name: T.name, price: 0, look: T.look, does: T.does, words: T.name.toLowerCase().split(/[^a-z]+/) }); }
      const T = r.pick(ODDS.filter((x) => x.eras.includes(e))); return out({ kind: 'treasure', class: 'odd', odd: true, name: T.name, price: 0, look: T.look, does: T.does, words: T.name.toLowerCase().split(/[^a-z]+/), article: /^half/.test(T.name) ? T.name : undefined });
    }
    function curse(r, lv) { const pool = lv < 9 ? LOW[1] : lv < 20 ? LOW[1].concat(LOW[2]) : LOW[1].concat(LOW[2], LOW[3]); return r.pick(pool); }

    return { delve, check, svg, tell, now, thing, coins, money, kinds: kindsOf, twists: TWISTS.map((z) => z.id), VERSION: 'deep places and things, version 1',
      count: () => ({ kinds: new Set(KINDS.map((k) => k.id)).size, forms: KINDS.length, rooms: Object.keys(ROOMS).length, looks: Object.values(ROOMS).reduce((a, x) => a + x.looks.length, 0), surprises: Object.values(ROOMS).reduce((a, x) => a + x.features.filter((f) => f.surprise).length, 0), features: Object.values(ROOMS).reduce((a, x) => a + x.features.length, 0), tenants: TEN.length, habits: TEN.reduce((a, x) => a + 'DNMQB'.split('').reduce((b, c) => b + x.h[c].length, 0), 0), wants: WANTS.length, marks: Object.values(TRAIL).reduce((a, x) => a + 'dwsgbh'.split('').reduce((b, c) => b + (x[c] || []).length, 0), 0), souls: SOULS.length, oddities: ODDITIES.length, odds: ODDS.length, valuables: TREAS.length, foods: FOODS.length, twists: TWISTS.length, traps: TRAPS.length, stories: KINDS.reduce((a, k) => a + k.made.length * k.wrong.length, 0) }) };
  }
  const api = { make, VERSION: 'delve v1' };
  root.DELVE3MC = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
