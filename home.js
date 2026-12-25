/* 3MC - the first page: the last hero played stands in the niche, a tick says solo or coop, and three buttons go on from there: Continue, New, Load.
   It reads what this browser keeps: the creator's heroes, and the short line that each game leaves about itself when it saves. It writes one thing, the tick; it sends nothing,
   and it loads none of the games: each button is an address that opens its game at the right place. Everything a player typed is written as text, never as markup. */
(function () {
  'use strict';
  const root = window, doc = document, me = doc.currentScript, $ = (id) => doc.getElementById(id);

  /* ---------- 1. what this browser keeps ---------- */
  const KEY = { home: '3mc.home.v1', now: '3mc.character.v1', saved: '3mc.characters.v1', worlds: 'adventure3mc.games.v1', save: 'adventure3mc.save.v1.', tale: 'adventure3mc.tale.v1.', seed: 'play3mc.save.v1', seedLine: 'play3mc.about.v1', friends: 'coop3mc.games.v1', live: 'coop3mc.live.v1', file: '3mc.file' };
  const WORLDS = 3;                                 // so many tales the open world keeps; a fourth one pushes the oldest out
  let shut = false;
  const get = (k) => { try { return root.localStorage.getItem(k); } catch (e) { shut = true; return null; } };
  const read = (k) => { try { const v = JSON.parse(get(k)); return v && typeof v === 'object' ? v : null; } catch (e) { return null; } };
  const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : null), list = (v) => (Array.isArray(v) ? v : []), txt = (v) => (typeof v === 'string' ? v.trim() : ''), num = (v, d) => (isFinite(Number(v)) && v !== null && v !== '' ? Number(v) : d), enc = encodeURIComponent;
  function sheet(t) { let d = t; if (typeof t === 'string') { try { d = JSON.parse(t); } catch (e) { return null; } } d = obj(d); return d ? obj(d.character) || d : null; }          // the text of a saved character, or the character itself
  const somebody = (c) => !!c && !!(txt(c.name) || txt(c.main) || txt(c.people)), whole = (c) => !!c && !!obj(c.scores) && !!obj(c.aspects) && !!obj(c.classes);

  /* ---------- 2. words ---------- */
  const NUMBER = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'], count = (n, one, more) => (NUMBER[n] || String(n)) + ' ' + (n === 1 ? one : more);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1), low = (s) => s.charAt(0).toLowerCase() + s.slice(1), dot = (s) => (!s || /[.!?\u201d\u2026]$/.test(s) ? s : s + '.'), an = (s) => (/^[aeiou]/i.test(s) ? 'an ' : 'a ') + s;
  const and = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
  const called = (h) => { const w = h.name.split(/\s+/); return /^(the|a|an|old|young|little|big|sir|lady|lord|dame|master|unnamed)$/i.test(w[0]) ? h.name : w[0]; };          // what one calls a hero: Mara, but The traveller
  // one of a people, in a word or two: "Wood Elf", "Ironfoot Dwarf", "Satyr", "Mutant Goblin"
  function people(c) {
    const p = txt(c.people), k = txt(c.kind).replace(/\s*\([^)]*\)\s*$/, ''), of = (r) => { const a = String(r || '').split('|'); return a[0] ? people({ people: a[0], kind: a[1] || '' }) : ''; }; if (!p) return '';
    if (/^Humans?$/.test(p)) return 'Human'; if (/^Mutants/.test(p)) return ('Mutant ' + of(c.race)).trim(); if (/^Variants/.test(p)) return ('Variant ' + of(c.race)).trim(); if (/^Hybrids/.test(p)) return 'Hybrid';
    if (/^Dwarves/.test(p)) return k ? k + (/dwarf$/i.test(k) ? '' : ' Dwarf') : 'Dwarf'; if (/^Elementals/.test(p)) return k ? k + ' Elemental' : 'Elemental'; if (/^Beastfolk/.test(p)) return k && k !== 'Another beast' ? k : 'Beastfolk';
    return (k || p.replace(/\s*\([^)]*\)\s*$/, '').split(/,\s*/)[0]).replace(/(ian|ic|Grey|Goblin|Kobold|Orc|Troll|Gnome|gnome|Leprechaun)s$/, '$1').replace(/^Fairies$/, 'Fairy');
  }
  const rank = (c) => { const k = obj(c.classes) || {}; return txt(k.apex) || txt(k.advanced) || txt(k.base); };
  function about(h) { const p = people(h.char), k = rank(h.char), b = txt(h.char.background); return cap([[p, k].filter(Boolean).join(' '), !k && b ? 'once ' + an(low(b)) : '', 'level ' + h.level].filter(Boolean).join(', ')) + '.'; }
  // when a tale was last played, by the calendar of the player
  function ago(t) { if (!t) return ''; const d = new Date(t), n = new Date(), day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()), k = Math.round((day(n) - day(d)) / 864e5); return 'Played ' + (k <= 0 ? 'today' : k === 1 ? 'yesterday' : k < 15 ? k + ' days ago' : 'on ' + d.toLocaleDateString(doc.documentElement.lang || 'en', k < 330 ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' })) + '.'; }

  /* ---------- 3. the kept tales: the open world and the campaign from a seed (solo), the tale with friends (coop) ----------
     each: of, kind, id, name, level, char, at (when it was kept), over, dead, goes (the small line of Continue), more (one line more in the list), href (straight to where it stopped) */
  const lastSaid = (turns) => { for (let i = list(turns).length - 1; i >= 0; i--) { const p = list(turns[i] && turns[i].parts).filter((x) => x && txt(x.s)); if (p.length) return txt(p[p.length - 1].s); } return ''; };
  const when = (g) => { const d = num(g.day, 0); return d ? 'day ' + d + (txt(g.part) ? ', ' + txt(g.part) : '') : ''; };
  function fromWorlds() {
    const b = read(KEY.worlds), G = b && obj(b.games); if (!G) return []; const ids = list(b.order).concat(Object.keys(G)).filter((id, i, l) => typeof id === 'string' && l.indexOf(id) === i && obj(G[id]) && get(KEY.save + id));
    return ids.map((id, nth) => {
      const g = G[id], over = !!g.over, old = !obj(g.char) || (over && (g.how == null || g.last == null)), t = old ? read(KEY.tale + id) || {} : {}, s = over && g.how == null ? read(KEY.save + id) || {} : {};          // a tale saved before the short line was: a look into the tale itself
      const c = obj(g.char) || obj(t.char) || {}, how = over ? txt(g.how) || txt((obj(s.over) || {}).how) || 'stopped' : '', jobs = num(g.jobs, 0), points = num(g.points, 0), place = txt(g.where), last = over ? txt(g.last) || lastSaid(t.turns) : '';
      const at = txt(g.road) ? 'On ' + (/^(a|the|an) /.test(low(txt(g.road))) ? low(txt(g.road)) : 'the road') : txt(g.deep) ? 'In ' + low(txt(g.deep)) : place, now = g.mode === 'fight' ? 'in the middle of a fight' : g.mode === 'down' ? 'down, and being counted' : '';
      return { of: 'solo', kind: 'world', id, nth, name: txt(g.name), level: num(g.level, 1), char: c, at: num(g.at, parseInt(id.slice(1), 36) || 0), over, dead: how === 'dead', day: num(g.day, 0), points, place, last,
        goes: [over ? place : at, when(g), over ? '' : now].filter(Boolean).join(', '), more: over ? (how === 'dead' ? last : 'The tale is told.') : [jobs ? count(jobs, 'job', 'jobs') + ' open.' : '', points ? count(points, 'point', 'points') + ' to spend.' : ''].filter(Boolean).join(' '), href: 'adventure.html#go=' + enc(id) };
    });
  }
  // the saves beside a tale: the quicksave, and what the game keeps by itself. Each is a key of its own that ends with the name of the tale
  function slots(g) {
    if (g.kind !== 'world') return []; const out = []; try { for (let i = 0; i < root.localStorage.length; i++) { const m = /^adventure3mc\.(\w+)\.v1\.(.+)$/.exec(root.localStorage.key(i)); if (!m || m[2] !== g.id || /^(save|tale)$/.test(m[1])) continue; const q = read(m[0]); if (q && typeof q.text === 'string' && q.day) out.push({ word: m[1], name: m[1] === 'quick' ? 'Quicksave' : 'The last safe place', goes: [when(q), txt(q.where)].filter(Boolean).join(', '), href: 'adventure.html#slot=' + enc(m[1] + '.' + g.id) }); } } catch (e) { /* no saves to read */ }
    return out.sort((a, b) => (a.word === 'quick' ? -1 : b.word === 'quick' ? 1 : a.word < b.word ? -1 : 1));
  }
  function fromSeed() {
    const s = read(KEY.seed), c = s && obj(s.char); if (!c || typeof s.seed !== 'string') return []; const a0 = read(KEY.seedLine), a = a0 && a0.seed === s.seed && a0.name === c.name ? a0 : {}, over = s.phase === 'end', of = num(a.of, 5), n = Math.min(num(s.at, 0) + 1, of), it = 'The campaign of \u201c' + s.seed.slice(0, 40) + '\u201d';
    const end = txt((obj(s.end) || {}).kind) || txt(a.end), step = 'encounter ' + n + ' of ' + of;
    return [{ of: 'solo', kind: 'seed', id: 'seed', name: txt(c.name), level: num(c.level, 1), char: whole(obj(a.char)) ? a.char : c, at: num(a.at, 0), over, step, goes: it + (over ? '' : ', ' + step), more: over ? 'Over: ' + (end || 'an ending') + '.' : txt(a.zone) ? 'At ' + txt(a.zone) + '.' : '', href: 'play.html#go' }];
  }
  function fromFriends() {
    const b = read(KEY.friends), G = b && obj(b.games), L = obj(read(KEY.live)) || {}; if (!G) return [];
    return list(b.order).filter((k) => obj(G[k])).map((k) => {
      const r = G[k], a = obj(r.about) || {}; let o = null; try { o = JSON.parse(r.t); } catch (e) { return null; } const own = list(r.me)[0], names = list(o && o[4]).map(txt), all = list(o && o[5]), c = all[own]; if (!Array.isArray(o) || !Array.isArray(c) || !txt(c[0])) return null;
      const others = names.filter((n, i) => i !== own), wait = names.filter((n, i) => !all[i]), over = !!txt(a.end), live = Object.keys(L).some((n) => obj(L[n]) && L[n].g === k && L[n].m === 'live');
      const by = list(a.mates).filter(obj), mates = by.length ? by : all.filter((x, i) => i !== own && Array.isArray(x)).map((x) => ({ name: txt(x[0]), level: num(x[1], 1), people: txt(x[11]) }));
      const goes = 'With ' + and(others) + (over ? '' : wait.length ? '. Waiting for ' + and(wait) : (live ? ', live' : '') + (num(a.of, 0) ? ', encounter ' + a.n + ' of ' + a.of : '') + (a.mine ? '. Your turn' : txt(a.turn) ? '. ' + a.turn + '\u2019s turn' : ''));
      return { of: 'coop', kind: 'friends', id: k, name: txt(c[0]), level: num(c[1], 1), char: whole(obj(a.char)) ? a.char : { name: c[0], level: c[1], people: txt(c[11]) }, at: num(r.at, 0), over, mates, goes, more: over ? 'Over: ' + a.end + '.' : '', href: 'coop.html#my=' + enc(k) };
    }).filter(Boolean);
  }
  function fromCreator() {
    const out = [], add = (ref, t) => { const c = sheet(t); if (somebody(c)) out.push({ ref, char: c, name: txt(c.name), level: num(c.level, 1) }); };
    add('now', get(KEY.now)); list(read(KEY.saved)).slice().reverse().forEach((x) => { if (x && typeof x.id === 'string') add(x.id, x.text); }); return out;
  }
  const tales = () => fromWorlds().concat(fromSeed(), fromFriends()).map((g, i) => [g, i]).sort((a, b) => b[0].at - a[0].at || a[1] - b[1]).map((x) => x[0]);

  /* one hero = one name of one people. The last one played comes first; a grave stays a grave, even when the same name walks again */
  function heroes(T) {
    const all = [], same = (h, x) => !!x.name && h.name.toLowerCase() === x.name.toLowerCase() && (!txt(h.char.people) || !txt(x.char.people) || txt(h.char.people) === txt(x.char.people));
    (T || tales()).forEach((g) => { const h = g.dead ? null : all.find((x) => !x.dead && same(x, g)); if (h) { h.games.push(g); if (!whole(h.char) && whole(g.char)) h.char = g.char; } else all.push({ key: g.kind + ':' + g.id, name: g.name, level: g.level, char: g.char, dead: !!g.dead, games: [g], sheets: [] }); });
    fromCreator().forEach((s) => { const h = all.find((x) => !x.dead && same(x, s)) || all.find((x) => same(x, s)); if (h) { h.sheets.push(s); if (!whole(h.char)) h.char = Object.assign({}, s.char, { level: h.level }); } else all.push({ key: s.ref, name: s.name, level: s.level, char: s.char, dead: false, games: [], sheets: [s] }); });
    all.forEach((h) => { h.name = h.name || 'Unnamed'; h.game = h.games.find((g) => !g.over) || h.games[0] || null; if (h.game) h.level = h.game.level; h.refs = h.sheets.map((s) => s.ref).concat(h.games.map((g) => g.id), h.games.map((g) => g.kind + ':' + g.id)); }); return all;
  }
  // the hero as the creator and the games find him: his own there, else the one that walks in the open world
  const refOf = (h) => { const w = h.games.find((g) => g.kind === 'world' && whole(g.char)); return h.game && h.game.kind === 'world' && w ? w.id : h.sheets.length ? h.sheets[0].ref : w ? w.id : null; };

  /* ---------- 4. the picture ---------- */
  function el(tag, cls, kids, at) { const e = doc.createElement(tag); if (cls) e.className = cls; [].concat(kids == null ? [] : kids).forEach((k) => { if (k != null && k !== '') e.append(k.nodeType ? k : String(k)); }); if (at) for (const k in at) if (at[k] != null) e.setAttribute(k, at[k]); return e; }
  const drawn = (c, o) => { try { const t = doc.createElement('div'); t.innerHTML = root.FIGURE3MC.hero(c, o); return t.querySelector('svg'); } catch (e) { return null; } };          // the figure as an element, or nothing at all when it is not there
  const full = (h) => drawn(Object.assign({}, h.char, { level: h.level }), { height: '100%', light: 'left' });
  const svg = (cls, box, inner) => { const d = doc.createElement('div'); d.innerHTML = '<svg class="' + cls + '" viewBox="' + box + '" aria-hidden="true">' + inner + '</svg>'; return d.firstChild; };
  // grass at the foot of the stone: blades of many heights, always the same ones
  const blades = (n, seed, tall, dark, light) => { let r = seed, s = ''; const next = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const x = 240 * (i + next()) / n, edge = Math.min(1, Math.min(x, 240 - x) / 34), h = (5 + next() * tall) * (0.35 + 0.65 * edge), b = (next() - 0.5) * 9, w = 1.1 + next(); s += '<path d="M' + (x - w).toFixed(1) + ' 30Q' + (x + b * 0.3).toFixed(1) + ' ' + (30 - h * 0.6).toFixed(1) + ' ' + (x + b).toFixed(1) + ' ' + (30 - h).toFixed(1) + 'Q' + (x + b * 0.4 + w).toFixed(1) + ' ' + (30 - h * 0.5).toFixed(1) + ' ' + (x + w).toFixed(1) + ' 30z" fill="' + (next() < 0.4 ? light : dark) + '"/>'; } return s; };
  function grave(h) {
    const g = h.game || {}, long = h.name.length > 24 ? ' tight' : '';
    return [el('div', 'grave', [el('h1', 'n' + long, h.name, { id: 'name' }), el('span', 'd', [g.place || null, g.place && g.day ? el('br') : null, g.day ? 'day ' + g.day : null])]),
      svg('turf', '0 0 240 30', '<ellipse cx="120" cy="29" rx="112" ry="4" fill="#0c0906"/>' + blades(74, 77, 15, '#171b0e', '#262b16') + blades(58, 4711, 10, '#2a2e18', '#45462a')),
      svg('candle', '0 0 24 46', '<ellipse cx="12" cy="43" rx="10" ry="2.6" fill="#0a0705"/><path d="M7 24h10v18H7z" fill="#cdbb92"/><path d="M13 24h4v18h-4z" fill="#8f7c57"/><path d="M12 24v-4" stroke="#1a120c" stroke-width="1.4"/><g class="flame"><path d="M12 4c5 7 5 10 3.4 13.4a4 4 0 0 1-6.800 0C7 14 7 11 12 4z" fill="#ff9a3c"/><path d="M12 10c2.400 4 2 5.600 1.300 7.200a1.700 1.700 0 0 1-2.600 0C10 15.600 9.600 14 12 10z" fill="#ffe9b0"/></g>')];
  }
  const smallGrave = () => svg('', '0 0 60 80', '<path d="M12 76V30C12 10 48 10 48 30v46z" fill="#4c4032"/><path d="M12 76V30C12 10 48 10 48 30l-4 2C44 17 17 17 17 32v44z" fill="#8d7a5e"/><path d="M22 38h16M22 46h16M25 54h10" stroke="#1a130d" stroke-width="2.400"/><path d="M5 78l3-8 3 7 3-11 4 11 4-7 3 7 5-10 4 9 4-6 4 7 5-10 3 10 4-7 3 8z" fill="#2a2e18"/>');
  const hole = (h) => el('span', 'hole', h && h.dead ? smallGrave() : null, { 'aria-hidden': 'true', 'data-of': h && !h.dead ? h.key : null });          // a small niche; its figure comes when the rest stands
  // the words stand first; the figures come with their own file, a moment later, and fill the places that wait for them: the big one at once, the small ones one by one
  const SMALL = {}; let filling = false;
  function pictures() {
    const fig = $('figure'), t = now && taleOf(now); if (!root.FIGURE3MC) return;
    if (now && !now.dead && !fig.firstChild) {
      const f = full(now), m = kind === 'coop' && t ? t.mates.slice(0, 3).map((c, i) => { const s = drawn(c, { height: '100%', light: i === 1 ? 'right' : 'left', stand: false, label: txt(c.name) }); return s ? el('span', 'mate m' + (i + 1), s) : null; }).filter(Boolean) : []; if (f) fig.append(f); m.reverse().forEach((x) => $('view').append(x));
    }
    if (filling) return; filling = true; const next = () => {
      const p = [].find.call(doc.querySelectorAll('.hole[data-of]'), (x) => !x.firstChild && !x.dataset.done); if (!p) { filling = false; return; } p.dataset.done = 1; const h = ALL.find((x) => x.key === p.getAttribute('data-of'));
      if (h) { const k = h.key + '|' + h.level, s = SMALL[k] || (SMALL[k] = drawn(Object.assign({}, h.char, { level: h.level }), { height: 92, small: true, label: '' })); if (s) p.append(s.cloneNode(true)); } root.requestAnimationFrame(next);
    }; next();
  }
  // what is seen behind the hero: the sky of the site, which stone.js brings, joined by the niche as soon as it is there
  let skyIn = false;
  function sky() {
    const box = $('view'); let tries = 0; const join = () => { const K = root.SKY3MC; if (skyIn && K && K.views && K.views.some((v) => v.box === box)) return; if (K && K.attach && K.views && K.views.length) { [].forEach.call(box.querySelectorAll('canvas'), (c) => c.remove()); K.attach(box, 'band'); skyIn = true; if (K.refresh) K.refresh(); } else if (tries++ < 40) root.setTimeout(join, 150); }; join();
  }
  if (root.matchMedia) { const m = root.matchMedia('(min-width: 1100px)'), again = () => root.setTimeout(() => { skyIn = false; sky(); }, 60); if (m.addEventListener) m.addEventListener('change', again); }          // stone.js builds its windows anew: the niche joins again
  // and under the sky the land of the hero's people, with the place of the old trade in it, cut in lines by the file that the tag of this script names (data-land).
  // It comes late and by itself, drawn in a second thread: the hero never waits for it, and without the file there is the sky alone
  const LAND = (me && me.getAttribute('data-land')) || ''; let landOf = '', drawer = null;
  function second() {                               // the second thread: it reads the file and draws; this page only gets the picture
    if (drawer !== null) return drawer; drawer = false; try {
      const at = me.src.replace(/[^/]*$/, ''), w = new root.Worker(root.URL.createObjectURL(new root.Blob(['importScripts(' + JSON.stringify(at + 'seed.js') + ',' + JSON.stringify(at + LAND) + ');onmessage=function(e){var s="";try{s=SCENE3MC.landscape(e.data.o)}catch(x){}postMessage({k:e.data.k,s:s})}'], { type: 'text/javascript' })));
      w.onmessage = (e) => { const d = e.data || {}; if (!d.s || d.k !== landOf) return; const i = new root.Image(), u = root.URL.createObjectURL(new root.Blob([d.s], { type: 'image/svg+xml' })); i.alt = ''; i.className = 'land'; i.decoding = 'async'; i.onload = () => { root.URL.revokeObjectURL(u); root.setTimeout(() => i.classList.add('here'), 30); }; i.src = u; $('view').append(i); };
      w.onerror = (e) => { if (e.preventDefault) e.preventDefault(); drawer = false; }; drawer = w; } catch (e) { drawer = false; } return drawer;
  }
  function land(h) {
    const c = h ? h.char : {}, o = { people: txt(c.people), kind: txt(c.kind), race: txt(c.race), mutation: txt(c.mutation), parents: list(c.parents), size: txt(c.size), background: txt(c.background), era: txt(c.era), seed: '' }, k = o.people || o.background ? JSON.stringify(o) : '', line = root.navigator && root.navigator.connection; if (k === landOf) return; landOf = k;
    [].forEach.call($('view').querySelectorAll('.land'), (i) => { i.classList.remove('here'); root.setTimeout(() => i.remove(), 700); }); if (!k || !LAND || (line && line.saveData)) return;
    (root.requestIdleCallback ? (f) => root.requestIdleCallback(f, { timeout: 1500 }) : (f) => root.setTimeout(f, 500))(() => { if (landOf !== k) return; const w = second(); if (w) w.postMessage({ k, o }); });
  }

  /* ---------- 5. the first screen ---------- */
  let ALL = [], TALES = [], now = null, kind = 'solo';
  const plain = { slab: $('slab').innerHTML };        // the words of the empty door, as they stand in the page
  const taleOf = (h) => { const l = h.games.filter((g) => g.of === kind); return l.find((g) => !g.over) || l[0] || null; };          // the hero's last tale of the kind that is ticked
  // the tale that makes room when one more begins in the open world: the one kept longest ago
  function oldest() { const l = TALES.filter((g) => g.kind === 'world'); return l.length < WORLDS ? null : l.reduce((a, b) => (b.nth > a.nth ? b : a)); }
  const room = () => { const g = oldest(); return g && !g.over ? '. The oldest tale makes room: ' + (g.name || 'Unnamed') : ''; };
  // who stands in the niche: the hero of the last tale of this kind that can go on; a grave when that tale ended there; else the last one played, or made
  function front() {
    const l = TALES.filter((g) => g.of === kind), g = l[0] && l[0].dead ? l[0] : l.find((x) => !x.over) || l[0]; return (g && ALL.find((h) => h.games.indexOf(g) >= 0)) || ALL.find((h) => !h.dead) || ALL[0] || null;
  }
  // the first button: where it goes, its big word, and the small line of what it goes on with
  function goesOn(h) {
    const g = h && taleOf(h), what = g ? 'another' : TALES.some((t) => t.of === kind) ? 'a' : 'your first', ref = h && !h.dead ? refOf(h) : null;
    if (h && h.dead && kind === 'solo') return ['adventure.html#heir=' + enc(h.game.id), 'Continue', 'An heir of ' + called(h) + ' walks on, in the same world' + room()]; if (g && !g.over) return [g.href, 'Continue', g.goes];
    if (kind === 'coop') return ['coop.html#with' + (ref ? '=' + enc(ref) : ''), 'Begin ' + what + ' tale with friends', (ref ? 'As ' + called(h) + '. ' : '') + 'One link for them, sent once']; if (!h) return ['adventure.html#walk', 'Begin ' + what + ' tale', 'A traveller and a land are drawn for you' + room()];
    return ref ? ['adventure.html#as=' + enc(ref), 'Begin ' + what + ' tale with ' + called(h), 'An open world, drawn from a word' + room()] : ['play.html', 'Begin another campaign', 'From a new seed'];
  }
  function show(h) {
    now = h; const fig = $('figure'), slab = $('slab'), g = h && (h.dead ? h.game : taleOf(h)), ref = h && refOf(h), on = goesOn(h), links = []; doc.body.classList.toggle('met', !!h); doc.body.classList.toggle('coop', kind === 'coop'); fig.textContent = ''; [].forEach.call($('view').querySelectorAll('.mate'), (x) => x.remove());
    if (!h) { slab.innerHTML = plain.slab; if (shut) $('who').textContent = 'This browser keeps nothing: a hero made here is gone when the page closes.'; }
    else if (h.dead) { fig.append(...grave(h)); slab.textContent = ''; if (g.last) slab.append(el('p', 'last', g.last)); slab.append(el('p', '', about(h), { id: 'who' })); }
    else { slab.textContent = ''; slab.append(el('h1', h.name.length > 30 ? 'longer' : h.name.length > 19 ? 'long' : '', h.name, { id: 'name' }), el('p', '', about(h), { id: 'who' })); }
    const go = $('go'); go.setAttribute('href', on[0]); go.firstElementChild.textContent = on[1]; go.lastElementChild.textContent = on[2]; go.classList.toggle('says', on[1] !== 'Continue');
    if (g && g.over) links.push([h.dead ? 'The last page' : 'Read how it ended', g.href]); if (ref) links.push(['The sheet', 'creator.html#sheet=' + enc(ref)]);
    if (ref && !h.dead) links.push([g && g.points ? 'Spend ' + (g.points === 1 ? 'a point' : NUMBER[g.points] ? low(NUMBER[g.points]) + ' points' : g.points + ' points') : 'Change something', 'creator.html#change=' + enc(ref)]); if (!links.length) links.push(['Make a hero', 'creator.html#new']);
    $('more').textContent = ''; links.forEach((x) => $('more').append(el('a', '', x[0], { href: x[1] }))); sky(); land(h); others(); pictures();
  }
  function others() {                               // the other heroes, each in a small niche: a touch brings one to the big one
    const rest = ALL.filter((h) => h !== now), box = $('shelf'), at = box.scrollLeft; box.textContent = ''; $('others').hidden = !rest.length; if (!rest.length) return;
    rest.slice(0, 24).forEach((h) => { const b = el('button', '', [hole(h), el('b', '', h.name), el('small', '', h.dead ? 'a grave' : 'level ' + h.level)], { type: 'button', 'data-hero': h.key }); b.onclick = () => { address('#hero=' + enc(h.key)); swap(() => show(h)); }; box.append(el('li', '', b)); }); box.scrollLeft = at;
  }
  const calm = () => !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches), address = (h) => { try { root.history.replaceState(null, '', h || root.location.pathname + root.location.search); } catch (e) { /* the address stays */ } };
  function swap(f, stay) {                          // one goes, the other comes
    if (!stay) try { root.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); } catch (e) { root.scrollTo(0, 0); } if (calm()) return f(); $('figure').classList.add('turn'); root.setTimeout(() => { f(); $('figure').classList.remove('turn'); }, 200);
  }
  function tick(k, keep) { kind = k; const r = doc.querySelector('#kind input[value=' + k + ']'); if (r) r.checked = true; if (keep) try { root.localStorage.setItem(KEY.home, JSON.stringify({ kind: k, at: Date.now() })); } catch (e) { /* not remembered */ } }
  [].forEach.call(doc.querySelectorAll('#kind input'), (r) => { r.onchange = () => { tick(r.value, true); address(''); const h = front(); if (h === now) show(h); else swap(() => show(h), true); }; });

  /* ---------- 6. New and Load: one stone that comes up over the page. The way back of the browser closes it ---------- */
  const panel = $('panel'), BUTTON = { new: 'bNew', load: 'bLoad' }; let open = '';
  const way = (cls, href, name, more, id) => el('a', 'stone ' + cls, [el('b', '', name), more ? el('small', '', more) : null], { href, id });
  function choice(h) {                              // one who may go
    const l = el('label', 'folk', [el('input', '', null, { type: 'radio', name: 'who', value: h ? h.key : '' }), h ? hole(h) : el('span', 'hole lone', '?', { 'aria-hidden': 'true' }), el('b', '', h ? h.name : 'A traveller'), el('small', '', h ? 'level ' + h.level : 'drawn for you')]); return l;
  }
  function newPanel(box) {
    const alive = ALL.filter((h) => !h.dead && refOf(h)), solo = kind === 'solo', folk = el('div', 'folks', null, { role: 'radiogroup', 'aria-label': 'Who goes?' }); let who = alive.indexOf(now) >= 0 ? now : alive[0] || null;
    alive.slice(0, 24).forEach((h) => folk.append(choice(h))); if (solo || !alive.length) folk.append(choice(null)); folk.append(el('a', 'folk', [el('span', 'hole lone', '+', { 'aria-hidden': 'true' }), el('b', '', 'A new one'), el('small', '', 'in the creator')], { href: 'creator.html#new' }));
    const last = oldest(), seed = TALES.find((g) => g.kind === 'seed' && !g.over);
    const a = solo ? way('lit', '', 'Adventure', 'An open world, drawn from a word. Go anywhere, try anything.', 'kindA') : way('lit', '', 'One link for friends', 'You send it once. Every screen moves by itself.', 'kindA'), b = solo ? way('', '', 'Campaign', 'Five encounters from any word, in one sitting.', 'kindB') : way('', '', 'An open table', 'Anybody may sit down: you play with people you do not know.', 'kindB');
    if (solo && last) a.append(el('small', 'room', 'Three tales are kept. The oldest makes room: ' + (last.name || 'Unnamed') + ', ' + last.goes + '.')); if (solo && seed) b.append(el('small', 'room', 'It takes the place of the one you have: ' + (seed.name || 'Unnamed') + ', ' + seed.step + '.'));
    const word = el('input', '', null, { id: 'word', type: 'text', maxlength: 60, autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', placeholder: 'any word or number', 'aria-label': 'The word it is drawn from' }), own = el('details', 'word', [el('summary', '', 'From a word of your own'), word, el('small', '', 'The same word always draws the same ' + (solo ? 'land.' : 'tale.'))]);
    const aim = () => { const r = who ? '=' + enc(refOf(who)) : '', w = word.value.trim(), s = w ? '&s=' + enc(w) : ''; a.setAttribute('href', solo ? 'adventure.html#' + (who ? 'as' + r : 'walk') + s : 'coop.html#with' + r + s); b.setAttribute('href', solo ? 'play.html' + (w ? '?seed=' + enc(w) : '') + '#with' + r : 'coop.html#table' + r); };
    [].forEach.call(folk.querySelectorAll('input'), (i) => { i.checked = i.value === (who ? who.key : ''); i.onchange = () => { who = ALL.find((h) => h.key === i.value) || null; aim(); }; }); word.oninput = aim; word.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); a.click(); } }; aim();
    if (solo) box.append(way('lit', 'creator.html?from=adventure#new', 'Create a hero', 'Make somebody of your own, then walk in as them.', 'makeHero')); box.append(el('h3', '', solo ? 'Or somebody you have' : 'Who goes?'), folk, el('h3', '', solo ? 'Where to?' : 'With whom?'), el('div', 'kinds', [a, b]), own); const on = folk.querySelector('input:checked'); if (on) root.requestAnimationFrame(() => { try { folk.scrollLeft = on.parentNode.offsetLeft - (folk.clientWidth - on.parentNode.offsetWidth) / 2; } catch (e) { /* no matter */ } });
  }
  function loadPanel(box) {
    const l = TALES.filter((g) => g.of === kind), ul = el('ul', 'tales'); if (!l.length) box.append(el('p', 'quiet', kind === 'solo' ? 'No tale of yours is kept in this browser yet.' : 'No tale with friends is kept in this browser yet.'));
    l.forEach((g) => {
      const h = ALL.find((x) => x.games.indexOf(g) >= 0), small = slots(g), rows = []; if (g.dead) rows.push(way('slot lit', 'adventure.html#heir=' + enc(g.id), 'An heir walks on', 'Another hero, the same world'));
      small.forEach((s) => rows.push(way('slot', s.href, s.name, cap(s.goes))));
      ul.append(el('li', g.dead ? 'gone' : g.over ? 'told' : '', [el('a', 'stone tale', [hole(h), el('span', 'says', [el('b', '', h.name), el('span', '', cap(g.goes)), el('small', '', [g.more, g.dead ? '' : ago(g.at)].filter(Boolean).join(' '))])], { href: g.href, 'data-tale': g.kind + ':' + g.id }), rows.length ? el('div', 'slots', rows) : null]));
    });
    box.append(ul); const said = el('p', 'quiet', '', { id: 'fileSays', role: 'status' }), pick = el('input', '', null, { type: 'file', id: 'file', accept: '.json,.txt,application/json,text/plain', hidden: '' }), b = el('button', 'stone', el('b', '', 'From a file'), { type: 'button', id: 'fromFile' }); b.onclick = () => pick.click();
    pick.onchange = () => { const f = pick.files && pick.files[0]; pick.value = ''; if (!f) return; const r = new root.FileReader(); r.onload = () => take(String(r.result), said); r.onerror = () => { said.textContent = 'That file could not be read.'; }; r.readAsText(f); };
    const foot = el('div', 'files', [b, pick]); if (kind === 'coop') { const t = el('input', '', null, { type: 'text', id: 'paste', placeholder: 'or paste a link here', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Paste a link here' }); t.oninput = () => { if (/#(g|live)=\S{8}/.test(t.value)) take(t.value, said); }; foot.append(t); } box.append(foot, said);
  }
  // a text from outside: a tale of the open world, an exported campaign, a character, or a link of friends. It is carried to the page that can read it, inside this tab
  function take(t, said) {
    let d = null; const m = /#((?:g|live)=[^\s"'<>]+)/.exec(t); try { d = obj(JSON.parse(t)); } catch (e) { d = null; } said.textContent = ''; if (!d && m) { root.location.href = 'coop.html#' + m[1]; return; }
    const c = d && sheet(d), to = !d ? '' : typeof d.save === 'string' ? 'adventure.html#file' : Array.isArray(d.steps) && d.seed != null ? 'play.html#file' : c && obj(c.scores) ? 'creator.html#file' : ''; if (!to) { said.textContent = 'That holds no tale and no hero of this game.'; return; }
    const go = () => { try { root.sessionStorage.setItem(KEY.file, t); } catch (e) { said.textContent = 'This browser could not carry that file over: it is too large, or nothing may be kept here.'; return; } root.location.href = to; }, camp = to.indexOf('play') === 0, was = camp ? TALES.find((g) => g.kind === 'seed' && !g.over) : to.indexOf('adventure') === 0 ? oldest() : null; if (!was) return go();
    said.append((camp ? 'One campaign is kept at a time. This one takes the place of ' : 'Three tales are kept. The oldest makes room: ') + (was.name || 'Unnamed') + ', ' + (camp ? was.step : was.goes) + '. '); const y = el('button', 'stone', el('b', '', 'Take it'), { type: 'button', id: 'takeIt' }); y.onclick = go; said.append(y);
  }
  function fill() { const box = $('panelBody'), at = panel.scrollTop; box.textContent = ''; $('panelName').textContent = open === 'new' ? (kind === 'solo' ? 'A new tale' : 'A new tale with friends') : kind === 'solo' ? 'Your tales' : 'Your tales with friends'; (open === 'new' ? newPanel : loadPanel)(box); panel.scrollTop = at; pictures(); }
  function up(which) { open = which; fill(); if (!panel.hasAttribute('open')) { if (panel.showModal) panel.showModal(); else { panel.setAttribute('open', ''); panel.setAttribute('role', 'dialog'); } } panel.scrollTop = 0; $('panelName').focus({ preventScroll: true }); }
  function down() { const was = open; open = ''; if (panel.close) { if (panel.hasAttribute('open')) panel.close(); } else panel.removeAttribute('open'); if (was && !panel.close) $(BUTTON[was]).focus(); }
  function away() { if (!open) return; if (root.history.state && root.history.state.panel) root.history.back(); else { address(''); down(); } }
  Object.keys(BUTTON).forEach((k) => { $(BUTTON[k]).onclick = () => { try { root.history.pushState({ panel: k }, '', '#' + k); } catch (e) { /* it opens all the same */ } up(k); }; });
  $('shut').onclick = away; panel.addEventListener('cancel', (e) => { e.preventDefault(); away(); }); panel.addEventListener('close', () => { if (open) away(); }); panel.addEventListener('click', (e) => { if (e.target === panel) away(); });

  /* ---------- 7. arrival ---------- */
  // the address may ask: #hero=.. for the niche, #solo and #coop for the tick, #new and #load for the panel
  function draw() {
    shut = false; try { TALES = tales(); ALL = heroes(TALES); } catch (e) { TALES = []; ALL = []; if (root.console) root.console.warn(e); } get(KEY.home); const h = root.location.hash || '', m = /^#(\w+)(?:=(.+))?$/.exec(h) || [], was = read(KEY.home) || {}, last = TALES[0]; let ask = null;
    if (m[1] === 'solo' || m[1] === 'coop') { tick(m[1], true); address(''); } else tick(last && (!was.kind || last.at > num(was.at, 0)) ? last.of : was.kind === 'coop' ? 'coop' : 'solo');          // the tick stands as it was left, or where the last tale was played
    if (m[1] === 'hero' && m[2]) try { ask = decodeURIComponent(m[2]); } catch (e) { ask = null; } show((ask && ALL.find((x) => x.key === ask || x.refs.indexOf(ask) >= 0)) || front()); doc.documentElement.classList.remove('coming'); if (m[1] === 'new' || m[1] === 'load') up(m[1]); else if (open) down();
  }
  if (!root.FIGURE3MC) { const s = doc.querySelector('script[src*="figures.js"]'), f = $('figure'); if (s) { f.classList.add('turn'); s.addEventListener('load', () => { pictures(); root.requestAnimationFrame(() => root.requestAnimationFrame(() => f.classList.remove('turn'))); }); s.addEventListener('error', () => f.classList.remove('turn')); } }
  draw(); root.addEventListener('pageshow', (e) => { if (e.persisted) draw(); }); root.addEventListener('storage', () => { if (!open) draw(); });
  root.addEventListener('popstate', () => { const m = /^#(new|load)$/.exec(root.location.hash); if (m) up(m[1]); else if (open) down(); }); root.addEventListener('hashchange', () => { if (/^#(hero=|solo$|coop$)/.test(root.location.hash)) draw(); });
  root.HOME3MC = { heroes, tales, slots, draw, get hero() { return now; }, get kind() { return kind; } };
})();
