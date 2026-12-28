/* 3MC - the open world, THE PAGE: what the player sees and touches.
   It decides nothing. The engine (adventure.js) decides and remembers, the telling (adventure_text.js) finds the words; this file shows them,
   and hands back what was chosen or typed, with a die. Kept in this browser only: three tales at most, each with its words, and the switches
   of this page. Nothing is sent anywhere. The other files of the game are heavy, so they are fetched after the first screen stands.
   Everything a player typed, and every word of the land, is written as text, never as markup. */
(function () {
  'use strict';
  const root = window, doc = document, me = doc.currentScript, $ = (id) => doc.getElementById(id);
  const HERE = me && me.src ? me.src.replace(/[^/]*$/, '') : '', FILES = ((me && me.getAttribute('data-files')) || '').split(/\s+/).filter(Boolean);
  const KEY = { games: 'adventure3mc.games.v1', save: 'adventure3mc.save.v1.', tale: 'adventure3mc.tale.v1.', set: 'adventure3mc.settings.v1', quick: 'adventure3mc.quick.v1.', away: 'adventure3mc.away.v1', graves: 'adventure3mc.graves.v1', char: '3mc.character.v1', chars: '3mc.characters.v1' };
  const KEPT = 3, SHOWN = 7, OLD = 40, SVG = 'http://www.w3.org/2000/svg';

  /* ---------- 1. small tools ---------- */
  // an element: el('p', 'you', 'text') or el('div', 'row', [child, child], { title: '...' })
  function el(tag, cls, kids, at) {
    const e = doc.createElement(tag); if (cls) e.className = cls;
    if (kids != null) for (const k of Array.isArray(kids) ? kids : [kids]) if (k != null && k !== false) e.append(k.nodeType ? k : String(k));
    if (at) for (const k in at) { if (k.slice(0, 2) === 'on') e[k] = at[k]; else if (at[k] === true) e.setAttribute(k, ''); else if (at[k] != null && at[k] !== false) e.setAttribute(k, at[k]); }
    if (tag === 'button' && !e.getAttribute('type')) e.type = 'button'; return e;
  }
  // a word in a sentence that can be touched (a button would not break over two lines)
  const word = (text, go, id) => el('span', 'word', text, { role: 'button', tabindex: '0', 'data-word': id || null, onclick: go, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } } });
  const empty = (e) => { while (e.firstChild) e.removeChild(e.firstChild); return e; };
  const cap = (s) => { s = String(s == null ? '' : s); const i = s.search(/[A-Za-zÀ-ÿ]/); return i < 0 || i > 2 ? s : s.slice(0, i) + s.charAt(i).toUpperCase() + s.slice(i + 1); };
  const dot = (s) => { s = String(s || '').trim(); return !s || /[.!?\u201d"]$/.test(s) ? s : s + '.'; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const minus = (n) => (n < 0 ? '\u2212' + -n : String(n)), signed = (n) => (n < 0 ? '\u2212 ' + -n : '+ ' + n);
  const get = (k) => { try { return root.localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { root.localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  const del = (k) => { try { root.localStorage.removeItem(k); } catch (e) { /* nothing kept */ } };
  const read = (k, other) => { try { const v = JSON.parse(get(k)); return v && typeof v === 'object' ? v : other; } catch (e) { return other; } };
  const tab = { get: (k) => { try { return root.sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { if (v == null) root.sessionStorage.removeItem(k); else root.sessionStorage.setItem(k, v); } catch (e) { /* no matter */ } } };
  const media = (q) => { try { return root.matchMedia(q).matches; } catch (e) { return false; } };
  const calm = () => media('(prefers-reduced-motion: reduce)'), touch = () => media('(pointer: coarse)');
  // a die for the engine: a number from 0 up to 1, from the browser's own source of chance
  const POOL = root.crypto && root.crypto.getRandomValues ? new Uint32Array(32) : null; let left = 0;
  const die = () => { if (!POOL) return Math.random(); if (!left) { root.crypto.getRandomValues(POOL); left = POOL.length; } return POOL[--left] / 4294967296; };
  const one = (list) => list[Math.floor(die() * list.length)];
  // a small steady wobble for each id: the hand that draws the map
  const wobble = (id) => { let h = 2166136261; for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000; }; };

  const ICON = {
    door: 'M5 21V10.5a7 7 0 0 1 14 0V21M12 3.6V21M3 21h18M9.6 13.2v1.4M14.4 13.2v1.4',
    map: 'M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20zM9 4v13.5M15 6.5V20', people: 'M9 11.4a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4zM2.6 20c.2-3.7 2.8-6 6.4-6s6.2 2.3 6.4 6M15.6 4.6a3.4 3.4 0 0 1 0 6.4M17.6 14.6c2.3.7 3.7 2.6 3.8 5.4',
    jobs: 'M6.5 3.5h11v17l-2.8-2-2.7 2-2.7-2-2.8 2zM9.3 8h5.4M9.3 11.5h5.4M9.3 15h3', pack: 'M8 8V6.6a4 4 0 0 1 8 0V8M5.4 8h13.2l1.1 12.2H4.3zM9.4 12.6h5.2v3.4H9.4z', sheet: 'M12 3.2 5 5.6v5.9c0 4.6 3 7.7 7 9.3 4-1.6 7-4.7 7-9.3V5.6zM12 3.2v17.6M5.2 11.2h13.6',
    gear: 'M4 7.5h9M17.4 7.5H20M4 16.5h2.6M11 16.5h9M15.2 5.3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM8.8 14.3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z', send: 'M4 12h14.5M12.5 5.5 19 12l-6.5 6.5', close: 'M6 6l12 12M18 6 6 18', save: 'M5 4.5h11.2L19.5 8v11.5h-15zM8 4.8v4.7h7.2V4.8M8 19.3v-6h8v6', load: 'M6.2 8.6A7.4 7.4 0 1 1 4.6 13M6.4 4.2v4.6h4.6', fill: 'M17 17 7 7M7 14.5V7h7.5', plus: 'M12 5v14M5 12h14', less: 'M5 12h14', here: 'M12 8.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6zM12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3'
  };
  function icon(name, cls) { const s = doc.createElementNS(SVG, 'svg'), p = doc.createElementNS(SVG, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ico' + (cls ? ' ' + cls : '')); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICON[name]); s.append(p); return s; }

  let noteTimer = 0, noteTill = 0;
  function note(text, act, ms) {
    if (!text && Date.now() < noteTill) return; ms = ms || (act ? 14000 : 5200); noteTill = text && act ? Date.now() + ms : 0;          // a warning stays its time, even when the tale goes on
    const n = $('note'); root.clearTimeout(noteTimer); empty(n); n.hidden = !text; if (!text) return; n.append(el('span', '', text)); if (act) n.append(el('button', 'plain', act.name, { onclick: () => { noteTill = 0; note(''); act.go(); } }));
    noteTimer = root.setTimeout(() => { n.hidden = true; }, ms);
  }

  /* ---------- 2. the switches of this page ---------- */
  const SET = Object.assign({ guide: true, size: 2, told: {}, voice: { on: false, kind: 'ollama', url: 'http://localhost:11434', model: '' } }, read(KEY.set, {}));
  if (!SET.told || typeof SET.told !== 'object') SET.told = {};
  const VOICED = !!(me && me.hasAttribute('data-voice')); if (!VOICED || !SET.voice || typeof SET.voice !== 'object') SET.voice = { on: false, kind: 'ollama', url: 'http://localhost:11434', model: '' };          // the voice is an extra: it shows only when the script tag carries data-voice
  const keepSet = () => put(KEY.set, JSON.stringify(SET));
  function dress() { doc.body.setAttribute('data-size', String(SET.size)); doc.body.classList.toggle('guided', !!SET.guide); }

  /* ---------- 3. the heavy files, after the first screen ---------- */
  let W = null, D = null, U = null, A = null, fetched = null, failed = '';
  function fetchAll() {
    if (fetched) return fetched; failed = '';
    fetched = Promise.all(FILES.map((f) => new Promise((ok, no) => {
      const may = f.slice(-1) === '?', name = may ? f.slice(0, -1) : f, s = doc.createElement('script'); s.src = HERE + name; s.async = false; s.onload = () => ok(name); s.onerror = () => { s.remove(); if (may) return ok(null); failed = name; no(new Error(name)); }; doc.head.append(s);
    }))).then(() => { parts(); (root.requestIdleCallback || root.setTimeout)(() => { try { if (U.warm) U.warm(true); } catch (e) { /* it warms up at the first line */ } }, root.requestIdleCallback ? { timeout: 4000 } : 900); const late = me && me.getAttribute('data-late'); if (late) { const s = doc.createElement('script'); s.src = HERE + late; doc.head.append(s); } return true; });          // the reader makes its tables while nobody waits
    fetched.catch(() => { fetched = null; }); return fetched;
  }
  function parts() {
    const S = root.SEED3MC, N = root.NAMES3MC, data = root.CAMPAIGN_DATA, rules = root.RULES3MC;
    W = root.WORLD3MC.make({ seed: S, names: N, campaign: root.CAMPAIGN3MC, data }); D = root.DELVE3MC.make({ seed: S, names: N, data, rules }); U = root.UNDERSTAND3MC;
    const fight = root.PLAY3MC && root.PLAY3MC.duel; A = root.ADVENTURE3MC.make({ seed: S, W, D, U, duel: fight || null, roll: root.Roll3MC, rules, data, powers: root.PLAYPOWERS3MC, abilities: root.ABILITIES3MC, engine: root.Engine3MC ? root.Engine3MC.make(rules) : null });
  }
  const language = () => (root.LANG3MC && root.LANG3MC.lang ? root.LANG3MC.lang() : 'en');
  const teller = (seed, memory, salt) => { const t = root.ADVTEXT3MC.make({ lang: language(), seed: root.SEED3MC, game: salt ? seed + '\u001f' + salt : seed }); if (memory && t.memory) t.memory(memory); return t; };

  /* ---------- 4. the tales kept in this browser ---------- */
  const shelf = () => { const b = read(KEY.games, {}); return { order: Array.isArray(b.order) ? b.order.filter((x) => b.games && b.games[x]) : [], games: b.games && typeof b.games === 'object' ? b.games : {} }; };
  const lineOf = (b) => [b.where, 'day ' + b.day + (b.part ? ', ' + b.part : ''), b.name + ', level ' + b.level].filter(Boolean).join(' \u00b7 ');
  function drop(id) { const b = shelf(); delete b.games[id]; b.order = b.order.filter((x) => x !== id); del(KEY.save + id); del(KEY.tale + id); del(KEY.quick + id); put(KEY.games, JSON.stringify(b)); }
  // ---- for the first page: begin. Who walks, how far, what is open, how it ended: a short line beside each kept tale, so that no other page has to load the game
  function forHome(v) {
    const said = (G.tale.length ? G.tale[G.tale.length - 1].parts : []).filter((p) => p.s), c = Object.assign({}, G.char && G.char.scores ? G.char : null, A.toCreator ? A.toCreator(G.S).character : null); c.name = c.name || G.name;
    return { at: Date.now(), mode: v.mode, how: v.over ? v.over.how : null, jobs: (v.threads || []).filter((x) => /^(taken|tried)$/.test(x.state)).length, points: v.points || 0, road: v.road ? (v.road.words || 'the road') + (v.road.said ? ' to ' + v.road.said : '') : null, deep: v.room ? v.room.place : null, last: v.mode === 'over' && said.length ? said[said.length - 1].s : null, char: c };
  }
  // ---- for the first page: end
  function keep() {
    if (!G) return; const v = G.view, b = shelf(), text = A.save(G.S);
    b.games[G.id] = { seed: G.seed, name: G.name, level: v.level || 1, where: v.place ? v.place.name : '', day: v.day, part: v.part, over: v.mode === 'over' }; Object.assign(b.games[G.id], forHome(v)); b.order = [G.id].concat(b.order.filter((x) => x !== G.id)); G.text = text;
    for (const id of b.order.splice(KEPT)) { delete b.games[id]; del(KEY.save + id); del(KEY.tale + id); del(KEY.quick + id); }
    let ok = put(KEY.save + G.id, text) && put(KEY.games, JSON.stringify(b));
    while (!ok && b.order.length > 1) { drop(b.order.pop()); ok = put(KEY.save + G.id, text) && put(KEY.games, JSON.stringify(b)); }          // no room: the oldest tale makes place
    let turns = G.tale; while (!put(KEY.tale + G.id, JSON.stringify({ v: 1, turns, memory: G.T.memory ? G.T.memory() : null, aim: G.aim, dots: G.dots, char: G.char || null })) && turns.length > 4) turns = turns.slice(Math.ceil(turns.length / 2));
    if (!ok && !G.refused) { G.refused = true; note('This browser does not keep the tale. Save it to a file.', { name: 'Save', go: toFile }); }
  }
  function take(id) {                               // a kept tale, back from the shelf
    const b = shelf().games[id], text = get(KEY.save + id); if (!b || !text) return null; const t = read(KEY.tale + id, {});
    return open({ id, seed: b.seed, name: b.name, text, tale: t });
  }
  function open(o) {
    const S = (o.quick && A.quickload ? A.quickload : A.load)(o.text), t = o.tale || {}; const g = { id: o.id || 'g' + Date.now().toString(36), seed: String(o.seed), name: o.name, S, text: o.text, T: teller(String(o.seed), t.memory, S.salt), tale: Array.isArray(t.turns) ? t.turns : [], aim: t.aim || null, dots: t.dots || {}, char: t.char || null };
    return g;
  }

  /* ---------- 5. who walks ---------- */
  function readChar(t) {                            // the text of a character file, or null
    let d = null; try { d = typeof t === 'string' ? JSON.parse(t) : t; } catch (e) { return null; }
    const c = d && d.character && typeof d.character === 'object' ? d.character : d; return c && typeof c === 'object' && c.scores && typeof c.scores === 'object' && c.aspects ? c : null;
  }
  const blank = (c) => !String(c.name || '').trim() && !c.main && !c.people;
  function mine() {                                 // the characters of the creator, kept in this browser
    const out = [], seen = {}; const add = (c) => { if (!c || blank(c)) return; const k = JSON.stringify(c); if (seen[k]) return; seen[k] = 1; out.push({ id: 'mine' + out.length, char: c, name: String(c.name || '').trim() || 'Unnamed', gist: aboutChar(c) }); };
    add(readChar(get(KEY.char))); const l = read(KEY.chars, []); if (Array.isArray(l)) l.forEach((x) => add(readChar(x && x.text))); return out;
  }
  function aboutChar(c) {
    const s = Object.keys(c.scores || {}).filter((k) => c.scores[k] > 0).sort((a, b) => c.scores[b] - c.scores[a]).slice(0, 3).map((k) => k + ' ' + c.scores[k]).join(', '), k = c.classes ? c.classes.apex || c.classes.advanced || c.classes.base : null;
    return ['level ' + (c.level || 1) + (k ? ' ' + k : ''), s].filter(Boolean).join(', ');
  }
  const readyMade = (era) => { const l = root.ADVFOLK3MC || []; return l.filter((f) => !era || f.char.era === era).map((f) => ({ id: f.id, char: f.char, name: f.char.name, gist: f.gist, says: f.says, ready: true })); };
  const WORDS = ['amber apple ash barley birch bone brass broom candle clay copper cork crow drum ember fern flint fog frost glass grain harbour hazel heron honey', 'ink iron ivy kettle ladder lamp lantern leather lime linen maple marsh milk mint moss needle nettle oak oar olive orchard owl paper pebble pepper', 'pine pipe plum pond quill rain reed ribbon river rope rust saddle salt sand shell silver slate smoke snow spoon stone storm straw thistle thread', 'thorn thumb tin tide torch turnip velvet vinegar wagon walnut water wax wheat whistle willow window wine winter wolf wool yarn yellow'].join(' ').split(' ');
  const newSeed = () => { const a = one(WORDS); let b = a; while (b === a) b = one(WORDS); return a + ' ' + b + ' ' + (2 + Math.floor(die() * 97)); };

  /* ---------- 6. the first screen ---------- */
  let gift = null, who = null, landOf = '';
  function giftSeed() { const m = /[#&]s=([^&]*)/.exec(root.location.hash || ''); if (!m) return null; try { return decodeURIComponent(m[1].replace(/\+/g, ' ')).slice(0, 60) || null; } catch (e) { return null; } }
  function beginScreen() {
    G = null; closeDrawer(true); tab.set('adventure3mc.open', null); $('game').hidden = $('bar').hidden = true; $('begin').hidden = false; doc.body.classList.remove('playing', 'fighting');
    const b = shelf(), top = b.order[0]; gift = giftSeed();
    $('goOn').hidden = !top; if (top) $('goOnWhere').textContent = lineOf(b.games[top]);
    $('walk').classList.toggle('lit', !top); $('friend').hidden = !gift; if (gift) $('friend').textContent = 'This link leads to one land: ' + gift + '.';
    $('walkName').textContent = gift ? 'Walk into this land' : 'Walk into the world'; $('walkSays').textContent = gift ? 'A traveller is drawn for you.' : 'A traveller and a land are drawn for you.';
    const more = empty($('keptList')); $('kept').hidden = b.order.length < 2; b.order.slice(1).forEach((id) => more.append(el('button', 'plain wide', lineOf(b.games[id]), { onclick: () => goOn(id) })));
    sky(null);
  }
  function wait(button, go) {                       // runs at once when the game is there; else the slab says that it is on its way
    if (A) return go(); const s = button.querySelector('small'), was = s ? s.textContent : ''; button.classList.add('waiting'); if (s) s.textContent = 'The land is being drawn\u2026';
    fetchAll().then(() => { button.classList.remove('waiting'); if (s) s.textContent = was; go(); }, () => { button.classList.remove('waiting'); if (s) s.textContent = was; note('A part of the game did not come: ' + failed + '. Check your connection, then tap again.'); });
  }
  const eraOf = (seed) => { try { return W.header(seed).era; } catch (e) { return ''; } };
  function walk() { const seed = gift || newSeed(), l = readyMade(eraOf(seed)), f = one(l.length ? l : readyMade()) || null; start(seed, f ? f.char : null); }
  function goOn(id) { try { const g = take(id); if (!g) throw new Error('empty'); play(g, false); } catch (e) { note('That tale does not open any more.'); beginScreen(); } }
  function choosing(on) {
    const p = $('pick'); p.hidden = !on; $('choose').setAttribute('aria-expanded', String(on)); if (!on) return; if (!$('seed').value) $('seed').value = gift || newSeed(); folkList(); landLine();
    try { p.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }); } catch (e) { /* the list stands below */ }
  }
  function folkList() {
    const box = empty($('folk')), own = mine(), era = landOf, ready = readyMade(era), list = own.concat(who && who.file ? [who] : [], ready); if (!who || !list.some((x) => x.id === who.id)) who = list[0] || null;
    const group = (name, l) => { if (!l.length) return; if (name) box.append(el('p', 'quiet', name)); l.forEach((f) => box.append(el('button', 'folk', [el('b', '', f.name), el('small', '', cap(f.gist)), f.says ? el('small', 'says', f.says) : null], { role: 'radio', 'aria-checked': String(!!who && who.id === f.id), 'data-id': f.id, onclick: () => { who = f; folkList(); enterLine(); const b = box.querySelector('[data-id="' + f.id + '"]'); if (b) b.focus({ preventScroll: true }); } }))); };
    group(own.length ? 'Yours, from the creator' : '', own); if (who && who.file) group('From a file', [who]); group(own.length ? 'Ready-made' : '', ready); if (!list.length) box.append(el('p', 'quiet', 'The ready-made ones are on their way.')); enterLine();
  }
  function enterLine() { $('enterAs').textContent = who ? 'As ' + who.name : ''; }
  function landLine() {
    const v = $('seed').value.trim(), p = empty($('land')); $('maker').href = 'creator.html'; if (!v) return; if (!A) { p.append('The land is being drawn\u2026'); fetchAll().then(landLine, () => {}); return; }
    let h = null; try { h = W.header(v); } catch (e) { return; } p.append(el('b', '', h.land.name), ' ', el('span', 'quiet', '\u201c' + h.land.meaning + '\u201d. ' + h.era + '.'), ' ', h.land.text);
    if (landOf !== h.era) { landOf = h.era; if (who && who.ready) who = null; folkList(); } $('maker').href = 'creator.html?era=' + encodeURIComponent(h.era) + '&seed=' + encodeURIComponent(v) + '&from=adventure';
  }
  function start(seed, char) {
    let S = null; seed = String(seed).trim() || newSeed(); const name = char && String(char.name || '').trim() || 'The traveller', graves = read(KEY.graves, []);
    try { S = A.begin({ seed, salt: Math.random().toString(36).slice(2, 10), char: char ? JSON.parse(JSON.stringify(char)) : null, name, rng: die, graves: Array.isArray(graves) ? graves.filter((g) => g && g.seed === seed) : [] }); } catch (e) { note('This land could not be opened (' + e.message + ').'); return; }
    play(tale0(S, seed, name, char), true);
  }
  const tale0 = (S, seed, name, char) => ({ id: 'g' + Date.now().toString(36), seed, name, S, text: '', T: teller(seed, null, S.salt), tale: [], aim: null, dots: {}, char: char || null });

  /* ---------- 7. the game on the page ---------- */
  let G = null, busy = false, still = 0, asked = null, moreOpen = false;
  function play(g, fresh) {
    G = g; asked = null; moreOpen = false; look(); $('begin').hidden = true; $('game').hidden = $('bar').hidden = false; doc.body.classList.add('playing'); empty($('tale'));
    if (fresh) { const f = firstFacts(); G.first = true; addTurn(tell(f, null)); keep(); }
    draw(true); tab.set('adventure3mc.open', G.id); try { root.history.replaceState(null, '', '#s=' + encodeURIComponent(G.seed)); } catch (e) { /* the address stays */ }
    if (fresh) { root.scrollTo(0, 0); if (!touch()) LINE.focus({ preventScroll: true }); } else toNew(true);
  }
  if ($('makeOne')) $('makeOne').onclick = () => { root.location.href = 'creator.html?from=adventure#new'; };
  const firstFacts = () => (A.last ? A.last(G.S) : A.first ? A.first(G.S) : []);
  function look() { G.view = A.view(G.S); G.moves = A.moves(G.S) || []; G.says = {}; }
  const label = (m) => { if (G.says[m.id]) return G.says[m.id]; let s = ''; try { s = G.T.label(m, G.view); } catch (e) { /* the engine's own words stand */ } s = cap(s || m.label || m.id); for (const k in G.says) if (G.says[k] === s) { s = cap(m.label || m.id); break; } return (G.says[m.id] = s); };      // the words of a move come from the telling, once for each scene

  // one step of the game: a move of the list, or words
  function step(id, words, by) {
    if (!G || busy || Date.now() < still) return; note(''); closeDrawer(true); hints(null); const before = G.view, m = id ? G.moves.find((x) => x.id === id) : null, named = m ? label(m) : by && by.as || id, line = words || named; let r = null;
    try { r = id ? A.do(G.S, id, die) : by && by.act && A.act ? A.act(G.S, by.act, die) : A.say(G.S, words || by.as, die); if (!r || !Array.isArray(r.facts)) throw new Error('no answer'); look(); } catch (e) { G.S = A.load(G.text); look(); draw(false); note('That did not work (' + e.message + '). The tale is as it was.'); if (root.console) root.console.warn(e); return; }
    asked = r.ask ? { text: r.ask.text || String(r.ask), moves: r.ask.moves || [], choices: r.ask.choices || [], verb: r.ask.verb || '', words: words || '' } : null; moreOpen = false; if (asked && !r.facts.length) { draw(false); if (words) { LINE.value = ''; past.push(words); } toQuestion(); return; }
    const show = (parts) => { busy = false; doc.body.classList.remove('waiting'); const t = tell(r.facts, before, parts); if (!r.facts.length && m && m.detail) t.parts = [{ s: dot(cap(String(m.detail).replace(/^.*?\. /, ''))), tone: 'plain', roll: null }]; t.you = line; t.typed = !!words; if (words && m) t.read = 'Read as: ' + named + '.'; if (!m && r.read && r.read.sure != null && r.read.sure < 0.6 && r.facts.length) t.read = readAs(r); if (m && m.odds != null) t.odds = m.odds; addTurn(t); marks(r.facts); draw(false); keep(); toNew(false); };
    if (SET.voice.on && root.VOICE3MC && r.facts.length) { busy = true; doc.body.classList.add('waiting'); root.VOICE3MC.tell(r.facts, Object.assign(voiceOf(), { plain: (f) => G.T.plain(f, G.view) })).then((s) => { show(s); if (!s && !tired && root.VOICE3MC.tired()) { tired = true; note('The voice is too slow on this computer today. The game goes on in its own words.'); } }, () => show(null)); } else show(null);
  }
  function toQuestion() { still = Date.now() + 200; const q = $('question').getBoundingClientRect(), t = $('top').offsetHeight; if (q.top < t + 6 || q.bottom > root.innerHeight - $('bar').offsetHeight - 160) root.scrollBy({ top: q.top - t - 40, behavior: calm() ? 'auto' : 'smooth' }); if (!touch()) LINE.focus({ preventScroll: true }); }
  const readAs = (r) => { const f = r.facts.find((x) => x.verb), a = r.read.acts && r.read.acts[0], v = (f && f.verb) || (a && a.verb); return v ? 'Read as: ' + v + '.' : null; };

  // facts -> what the tale shows: a heading when you come somewhere, paragraphs, each with its dice before it
  function tell(facts, before, spoken) {
    const v = G.view, t = { n: v.n || G.tale.length, day: v.day, part: v.part, parts: [] }, b = facts.find((f) => f.k === 'begin'), a = facts.find((f) => f.k === 'arrive'); let l = [];
    try { l = G.T.tell(facts, v) || []; } catch (e) { l = facts.map((f) => { try { return G.T.plain(f, v); } catch (x) { return f.text; } }).filter(Boolean); if (root.console) root.console.warn(e); }
    l = l.map((p) => (typeof p === 'string' ? { text: p } : p)).filter((p) => p && p.text);
    if (b) t.at = { name: b.land.name, sub: b.era }; else if (v.room && (!before || !before.room || before.room.id !== v.room.id)) t.at = { name: cap(v.room.name), sub: before && before.room ? null : cap(v.room.place || v.place.name), room: true };
    else if (a) t.at = { name: v.place.name, sub: [v.place.label, 'day ' + v.day + ', ' + v.part].join(' \u00b7 ') };
    if (t.at && !v.room && v.place) { const g = terrain({ x: +String(v.place.id).slice(2).split(',')[0], y: +String(v.place.id).split(',')[1] }); t.pic = { first: !(v.place.visits > 1), at: { seed: G.seed + ' ' + v.place.id, kind: v.place.kind, ground: v.place.ground || g.ground, size: g.size, river: !!g.river, coast: (v.place.ground || g.ground) === 'coast', era: (v.land && v.land.era) || v.era || (b && b.era) || '', hour: v.hour, weather: v.weather && v.weather.key, ruined: !!v.place.fallen, happening: (v.place.happening && v.place.happening.key) || null } }; }
    if (b) { const i = l.map((p) => p.text.indexOf(b.land.name) >= 0).lastIndexOf(true); if (i > 0) l.unshift(Object.assign(l.splice(i, 1)[0], { tone: 'lore' })); }
    if (spoken) l = [{ text: spoken, tone: 'plain' }]; const rolls = facts.filter((f) => f.roll && f.roll.me && f.roll.me.length), used = [];
    l.forEach((p) => { const r = p.roll && p.roll.me ? p.roll : null; let f = null; if (r) { f = rolls.find((x) => used.indexOf(x) < 0 && same(x.roll, r)) || rolls.find((x) => used.indexOf(x) < 0) || null; if (f) used.push(f); } t.parts.push({ s: p.text, tone: p.tone || 'plain', roll: r ? small(r, f) : null }); });
    rolls.forEach((f) => { if (used.indexOf(f) < 0) { const r = small(f.roll, f), at = t.parts.find((p) => !p.roll && !r.done); if (at && rolls.length === 1) at.roll = r; else t.parts.push({ s: null, roll: r }); } });
    if (!t.parts.some((p) => p.s)) { const w = facts.map((f) => { try { return f.text || G.T.plain(f, v); } catch (e) { return f.text; } }).filter((s) => s && !/^Something happens/.test(s)); if (w.length || !t.parts.length) t.parts.push({ s: w.slice(0, 3).join(' ') || 'Nothing comes of it.', tone: 'plain', roll: null }); }          // a move that the telling has no words for yet
    const g = facts.some((f) => f.k === 'guide') ? null : guide(facts); if (g) t.guide = g; return t;
  }
  const same = (a, b) => a && b && a.mine === b.mine && a.theirs === b.theirs && a.score === b.score && String(a.me) === String(b.me);
  function small(r, f) { const n = f && f.names, foe = f && (f.whom || f.who), q = n && foe && n[foe] ? n[foe].said : null; const ids = {}; (r.why || []).forEach((w) => { if (w.id && n && n[w.id]) ids[w.id] = n[w.id].said; }); return Object.assign({}, r, { q: r.vs === 'world' ? null : q || null, out: f ? f.out : null, ids, score: r.score || (f && f.k === 'blow' && !f.who ? BLOW[f.verb] : null) || null, foe: !!(f && f.k === 'blow' && f.who), fight: !!(f && /^(blow|fight_say)$/.test(f.k)) }); }
  const BLOW = { strike: 'Your blow', aim: 'Your aim', shoot: 'Your shot', throw: 'Your throw', threaten: 'Your threat', talk: 'Your words', flee: 'Your legs', grapple: 'Your grip' };

  // the first time that a rule shows, the Guide says it in one line
  const RULES = [
    ['roll', (f) => f.roll && f.roll.vs !== 'world', 'A roll is a d20 and a number of yours, against a d20 and a number of theirs. The higher total wins.'],
    ['world', (f) => f.roll && f.roll.vs === 'world', 'Against a door or a cliff there is no second die: you must reach its Difficulty.'],
    ['win10', (f) => f.k === 'try' && f.out === 'win10', 'A win by 10 or more brings one thing that nobody asked for.'], ['loss10', (f) => f.k === 'try' && f.out === 'loss10', 'A loss by 10 or more costs something that stays.'], ['tie', (f) => f.out === 'tie', 'A tie goes to the one who resists.'],
    ['two', (f) => f.roll && f.roll.adv, 'Two dice were rolled for you. With help the higher counts, against the odds the lower.'],
    ['job', (f) => f.k === 'thread_taken', 'A job can be done in any way you think of. Its days are counted, and Jobs shows them.'], ['heard', (f) => f.k === 'thread_heard', 'You may say no. The world goes on, and the job finds its own end.'],
    ['down', (f, l) => f.k === 'down' && !l.some((x) => x.k === 'death'), 'At 0 Health Points you are Down. Who stands over you decides what comes next, and you seldom wake with what you had.'], ['noise', (f) => f.k === 'noise', 'Noise is counted down here. At 4 everything knows where you are.'], ['marks', (f) => f.k === 'marks' && f.n > 0, 'What you carry to its end brings marks: more against bad odds, through a long chain, or at a real cost. Kills never count.'],
    ['level', (f) => f.k === 'level', 'Your points are spent in the creator: open Sheet.'], ['choice', (f) => f.k === 'choice', 'What happens to it now is yours to say, and nothing here is the right answer.']
  ];
  function guide(facts) { if (!SET.guide) return null; for (const [k, is, text] of RULES) if (!SET.told[k] && facts.some((f) => is(f, facts))) { SET.told[k] = 1; keepSet(); return text; } return null; }

  // what changed since a drawer was last opened gets a small light on its button
  function marks(facts) { const d = G.dots; facts.forEach((f) => { if (/^(meet|follow|saved)$/.test(f.k)) d.people = 1; if (/^(thread_|twist|choice|clue|stake)/.test(f.k)) d.jobs = 1; if (/^(take|steal)$/.test(f.k) || (f.k === 'trade' && f.how === 'bought') || (f.k === 'find' && f.thing)) d.pack = 1; if (/^(arrive|sign|happening|map)$/.test(f.k)) d.map = 1; if (/^(level|hurt)$/.test(f.k) && (f.k === 'level' || f.mark)) d.sheet = 1; }); }

  /* the tale */
  function addTurn(t) { G.tale.push(t); }
  function draw(all) {
    top(); const box = $('tale'), from = Math.max(0, G.tale.length - OLD); if (all) { box.setAttribute('aria-live', 'off'); empty(box); G.from = from; for (let i = from; i < G.tale.length; i++) box.append(turnOf(G.tale[i])); root.setTimeout(() => box.setAttribute('aria-live', 'polite'), 60); }
    else { const have = box.childElementCount, want = G.tale.length - G.from; for (let i = have; i < want; i++) box.append(turnOf(G.tale[G.from + i])); while (box.childElementCount > OLD * 2) { box.firstChild.remove(); G.from++; } }
    [].forEach.call(box.children, (e) => e.classList.remove('last')); if (box.lastElementChild) box.lastElementChild.classList.add('last'); $('older').hidden = !G.from; shutOld();
    touchWords(); fightStrip(); sceneLine(); choices(); bar(); quickBar(); sky(G.view); room(); float();
  }
  function turnOf(t) {
    const a = el('article', 'turn' + (t.at ? ' new' : ''), null, { 'data-n': G.tale.indexOf(t) + 1 }); if (t.you) a.append(el('p', 'you' + (t.typed ? ' typed' : ''), t.typed ? '\u201c' + t.you + '\u201d' : dot(t.you))); if (t.read) a.append(el('p', 'quiet read', t.read));
    if (t.at) a.append(el(t.at.room ? 'h4' : 'h3', 'at', [el('span', '', t.at.name), t.at.sub ? el('small', '', t.at.sub) : null])); const pic = t.pic ? drawn(t) : null; if (pic) a.append(pic);
    t.parts.forEach((p) => { if (p.roll) a.append(rollOf(p.roll, t.odds)); if (p.s) a.append(el('p', 'say tone-' + (p.tone || 'plain'), blood(p.s))); }); if (t.guide) a.append(el('p', 'guide', t.guide)); if (t.saved) a.append(el('p', 'saved', t.saved)); return a;
  }
  // the drawing of a place, 16 to 9, in a frame of stone; there is none as long as nobody draws. A phone shuts it after the first look; a tap on its name opens it again
  function drawn(t) {
    const D3 = root.SCENE3MC, o = t.pic && t.pic.at; if (!D3 || !D3.place || !o) return null; const box = el('div', 'plate2'), d = el('details', 'sight', [el('summary', '', el('span', '', 'The view')), box], { open: !t.looked && (t.pic.first || !media('(max-width: 699px)')) || null }); let done = false;
    const go = () => {
      if (done || !d.open) return; done = true;
      try { if (D3.show) { D3.show(box, { at: o }); return; } const s = D3.place(o); if (typeof s !== 'string' || s.indexOf('<svg') < 0) throw new Error('no picture'); box.append(el('img', '', null, { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s), alt: 'A drawing of ' + (t.at.name || 'this place'), width: 1200, height: 675, decoding: 'async' })); } catch (e) { d.remove(); if (root.console) root.console.warn(e); }
    };
    d.addEventListener('toggle', go); go(); return d;
  }
  function shutOld() { if (!media('(max-width: 699px)')) return; const l = $('tale').children; for (let i = 0; i < l.length - 1; i++) { const d = l[i].querySelector('.sight[open]'); if (d) d.open = false; } for (let i = 0; i < G.tale.length - 1; i++) if (G.tale[i].pic) G.tale[i].looked = 1; }
  const WHY = { fits: 'it is one of the ways of the job', edge: 'what you did just before', help: '{x} helps', tool: '{x}', dark: 'the dark', weather: 'the weather', mood: 'what {x} thinks of you', secret: 'what you know about {x}', fear: 'what {x} is afraid of', home: 'this is work you know', ability: '{x}', tired: 'you are tired', weak: 'your wounds', repeat: 'you have tried this before', armour: 'your armour', untrained: 'you were never taught this', fright: 'you are afraid', scene: 'the place itself' };
  const reasons = (r, bad) => (r.why || []).filter((w) => !!w.bad === bad).map((w) => { const x = w.name || (r.ids && r.ids[w.id]) || ''; const s = WHY[w.k]; return !s || (s.indexOf('{x}') >= 0 && !x) ? null : s.replace('{x}', x); }).filter(Boolean);
  const kept = (r, v) => { const l = r[v] || []; return l.length < 2 ? l[0] : (v === 'me' ? r.adv : r.tadv || 0) < 0 ? Math.min.apply(null, l) : Math.max.apply(null, l); };
  const over1 = (r, foe) => { const v = foe ? (r.theirs || 0) - (r.tnum || 0) - (kept(r, 'them') || 0) : (r.mine || 0) - (r.num || 0) - (kept(r, 'me') || 0); return v ? ' ' + signed(v) : ''; };
  function rollWords(r) { const by = Math.abs(r.by || 0); if (r.foe) return cap(r.q || 'They') + ': ' + kept(r, 'me') + ' ' + signed(r.num || 0) + over1(r) + ' against your ' + r.theirs + ', ' + (r.win ? 'hit by ' : 'missed by ') + by; const end = r.win ? (by ? 'won by ' + by : 'just enough') : by ? 'lost by ' + by : 'a tie, and it goes to them'; return (r.score || 'Chance') + ' ' + kept(r, 'me') + ' ' + signed(r.num || 0) + over1(r) + ' against ' + r.theirs + ': ' + end; }
  function rollOf(r, odds) {
    const d = el('details', 'roll ' + (r.win !== !!r.foe ? 'won' : 'lost')), dice = (l, k) => el('span', 'dice', (l || []).map((v, i) => el('i', 'die' + (l.length > 1 && i !== l.indexOf(k) ? ' off' : ''), v)));
    d.append(el('summary', '', el('span', '', rollWords(r))));
    d.addEventListener('toggle', () => { if (!d.open || d.childElementCount > 1) return; const box = el('div', 'reckon'), side = (name, l2, k, num, sum, won, more) => box.append(el('div', 'side' + (won ? ' won' : ''), [el('small', '', name), dice(l2, k), el('span', 'sum', k + ' ' + signed(num || 0) + (more || '') + ' = ' + sum)]));
      const other = cap(r.q || 'The other side'); side(r.foe ? other : r.score && r.score.slice(0, 5) === 'Your ' ? r.score : 'You' + (r.score ? ' \u00b7 ' + r.score + (r.build ? ' and ' + r.build : '') : ''), r.me, kept(r, 'me'), r.num, r.mine, r.win, over1(r));
      if (r.vs === 'world' || !(r.them || []).length) box.append(el('div', 'side' + (r.win ? '' : ' won'), [el('small', '', 'Difficulty'), el('span', 'sum big', r.theirs)])); else side(r.foe ? 'Your answer' : other, r.them, kept(r, 'them'), r.tnum, r.theirs, !r.win, over1(r, true));
      const l = [], good = reasons(r, false), bad = reasons(r, true); if (r.adv) l.push('Two dice, and the ' + (r.adv > 0 ? 'higher' : 'lower') + ' counts.'); if (good.length) l.push('For you: ' + good.join('; ') + '.'); if (bad.length) l.push('Against you: ' + bad.join('; ') + '.'); if (r.die) l.push('A ' + r.die + ' was spent.'); if (r.fight && r.step < 0) l.push('Each further blow of a turn has 5 less.'); if (r.fight && r.step > 0) l.push('An opening gives 5 more.'); if (r.nat === 20) l.push('A natural 20 always wins.'); if (r.nat === 1) l.push('A natural 1 always fails.');
      const by = Math.abs(r.by || 0); l.push(r.fight && by >= 10 ? 'By 10 or more: the one who lost it stands open.' : by >= 10 ? (r.win ? 'Won by 10 or more: it brings something extra.' : 'Lost by 10 or more: it costs something that stays.') : by ? 'The higher total wins.' : r.win ? 'Exactly enough.' : 'A tie goes to the one who resists.'); const o = r.odds != null ? r.odds : odds; if (o != null) l.push('The chance was ' + Math.round(o * 100) + ' in 100.'); d.append(box, el('p', 'quiet', l.join(' '))); });
    return d;
  }
  function older() { const box = $('tale'), y = doc.documentElement.scrollHeight, n = Math.max(0, G.from - OLD), f = doc.createDocumentFragment(); box.setAttribute('aria-live', 'off'); for (let i = n; i < G.from; i++) f.append(turnOf(G.tale[i])); box.prepend(f); G.from = n; $('older').hidden = !n; root.scrollBy(0, doc.documentElement.scrollHeight - y); root.setTimeout(() => box.setAttribute('aria-live', 'polite'), 60); }

  // the newest move begins at the top of the reading room; the room below it is made long enough for that
  function room() { const t = $('tale').lastElementChild, n = $('after'); if (!t) return; const free = root.innerHeight - $('top').offsetHeight - $('bar').offsetHeight + 4; n.style.minHeight = Math.max(0, free - t.offsetHeight - $('before').offsetHeight - ($('say').offsetHeight || 0)) + 'px'; }
  function toNew(at) { const t = $('tale').lastElementChild; if (!t) return; const y = Math.max(0, t.getBoundingClientRect().top + root.scrollY - $('top').offsetHeight - 6); still = Date.now() + 320; try { root.scrollTo({ top: y, behavior: at || calm() ? 'auto' : 'smooth' }); } catch (e) { root.scrollTo(0, y); } if (!touch() && G.view.mode !== 'over') $('words').focus({ preventScroll: true }); }

  // while the end of the text is still below, the line to type in floats above the bar
  let afloat = null;
  function float() { if (afloat || !root.IntersectionObserver) return; afloat = new root.IntersectionObserver((l) => { const e = l[l.length - 1]; $('game').classList.toggle('afloat', !e.isIntersecting && e.boundingClientRect.top > 0); }, { rootMargin: '0px 0px -' + ($('bar').offsetHeight + 8) + 'px 0px' }); afloat.observe($('after')); }

  /* the thin line on top */
  function top() {
    const v = G.view, p = Math.max(0, Math.min(100, Math.round(100 * v.hp / (v.hpMax || 1)))); $('tName').textContent = v.room ? cap(v.room.name) : v.road ? 'On the road' : v.place ? v.place.name : ''; $('tWhen').textContent = 'Day ' + v.day + ', ' + v.part;
    $('tHp').textContent = v.hp; { const b = $('tBar'), n = Math.max(v.hp > 0 ? 1 : 0, Math.round(p / 10)); if (b.childElementCount !== 10) { empty(b); for (let i = 0; i < 10; i++) b.append(el('u')); } [].forEach.call(b.children, (u, i) => u.classList.toggle('on', i < n)); b.className = (p <= 30 ? 'low' : p <= 60 ? 'half' : 'well') + (G.hpWas !== undefined && v.hp < G.hpWas ? ' hit' : ''); $('tHp').className = b.className; G.hpWas = v.hp; } $('tSelf').setAttribute('aria-label', 'Health Points ' + v.hp + ' of ' + v.hpMax + ', ' + v.coins + ' ' + (v.coinWord || 'coins')); $('tCoins').textContent = v.coins + ' ' + (v.coins === 1 ? String(v.coinWord || 'coins').replace(/s$/, '') : v.coinWord || 'coins');
  }
  const names = (l, n) => { const a = l.slice(0, n).map((p) => p.short || p.name); if (l.length > n) return a.join(', ') + ' and ' + (l.length - n) + ' more'; return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || ''; };
  const half = (n) => (n === 1 ? 'half a day' : n === 2 ? 'a day' : n / 2 + ' days');
  function sceneText(v) {
    if (v.mode === 'talk') { const p = v.people.find((x) => x.id === v.with); return p ? 'You are talking with ' + (p.short || p.name) + ' the ' + p.trade + '.' + (p.moodWord ? ' ' + (p.she ? 'She' : 'He') + ' ' + p.moodWord + '.' : '') : ''; }
    if (v.mode === 'fight' || v.mode === 'over' || v.mode === 'down') return ''; if (v.held) return 'You are held here' + (v.held.price ? ', and the way out costs ' + v.held.price + ' ' + (v.coinWord || 'coins') : '') + '.';
    if (v.road) { const t = v.road.said || placeName(v.road.to); return cap((v.road.words || 'on the road') + (t ? ' to ' + t : '') + (v.road.left ? ', ' + half(v.road.left) + ' to go' : '')) + '.' + (v.people.some((q) => q.follows) ? ' With you: ' + names(v.people.filter((q) => q.follows), 3) + '.' : '') + (v.people.some((q) => !q.follows) ? ' Before you: ' + names(v.people.filter((q) => !q.follows), 3) + '.' : ''); }
    if (v.room) return [v.room.known + (v.room.known === 1 ? ' room seen' : ' rooms seen') + (v.room.of ? ' of ' + v.room.of : ''), v.light === 'dark' ? 'in the dark' : v.light === 'dim' ? 'in dim light' : 'in good light', 'noise ' + (v.noise || 0) + ' of 4'].join(', ').replace(/^./, (c) => c.toUpperCase()) + '.' + (v.people.length ? ' Here: ' + names(v.people, 3) + '.' : '');
    return v.people.length ? 'Here: ' + names(v.people, 4) + '.' : 'Nobody is here but you.';
  }
  function placeName(id) { try { const b = W.brief(G.seed, +id.slice(2).split(',')[0], +id.split(',')[1]); return b.said || b.name; } catch (e) { return ''; } }
  // the one thing to do now, always in sight; a tap goes there
  function blood(s) {                               // health is told by colour: 8 \u2665, red when it goes, green when it comes
    const out = [], re = /(\d+) Health Points?/g; let at = 0, m; while ((m = re.exec(s))) { const before = s.slice(at, m.index), all = s.slice(Math.max(0, m.index - 60), m.index + 70); if (before) out.push(before); out.push(el('span', /\b(back|heals?|better|gain|return|mend|get)\b/i.test(all) && !/\b(costs?|gone|go with|poorer|less|lost|takes?)\b/i.test(all) ? 'hpGain' : 'hpLoss', m[1] + ' \u2665', { 'aria-label': m[0] })); at = m.index + m[0].length; }
    if (!out.length) return s; if (at < s.length) out.push(s.slice(at)); return out;
  }
  function nowLine() {
    const b = $('now'), n = G.view.now; if (!b) return; if (!n || !n.text || asked) { b.hidden = true; return; } empty(b); b.hidden = false; b.append(el('small', '', 'Chapter ' + n.chapter + ' \u00b7 ' + n.name), el('b', '', n.text)); const go = n.place && G.view.mode === 'place' ? goTo : null; b.disabled = !go; b.onclick = go ? () => go(n.place) : null; b.title = go ? 'Go there' : '';
  }
  function sceneLine() { nowLine(); const v = G.view, p = empty($('scene')), t = sceneText(v); const l = v.mode === 'fight' || v.mode === 'over' ? [] : v.marks || []; p.hidden = !t && !l.length; if (t) p.append(el('span', '', t)); l.forEach((m) => p.append(' ', el('span', 'mark', m))); const q = $('question'); q.hidden = !asked; q.textContent = asked ? asked.text : ''; }

  /* the offered moves: small, under the line to type in */
  const RISK = ['', 'a small risk', 'a real risk', 'a deadly risk'], GROUPS = ['Jobs', 'People', 'Things', 'Ways', 'Your abilities', 'Other ideas', 'Rest and time', 'The fight'];
  function groupOf(m) { const a = m.act || {}, t = String(a.target || ''); if (a.verb === 'cast') return 4; if (m.why === 'fight') return 7; if (m.why === 'rest') return 6; if (m.why === 'thread') return 0; if (m.why === 'person') return 1; if (m.why === 'way') return 3; if (m.why === 'thing') return 2; if (m.why === 'odd') return 5; return t.charAt(0) === 'n' ? 1 : t.charAt(0) === 'p' ? 3 : 2; }
  function slab(m, n) {
    const kids = [n ? el('span', 'num', n, { 'aria-hidden': 'true' }) : null, el('span', 'act', label(m))], side = el('span', 'marks');
    if (SET.guide && m.odds != null) side.append(el('span', 'odds', Math.round(m.odds * 100) + '%', { title: m.score ? m.score + (m.build ? ' and ' + m.build : '') : null }));
    if (m.risk) side.append(el('span', 'risk r' + m.risk, [el('i'), m.risk > 1 ? el('i') : null, m.risk > 2 ? el('i') : null], { role: 'img', 'aria-label': RISK[m.risk], title: cap(RISK[m.risk]) })); if (side.firstChild) kids.push(side); if (m.detail) kids.push(el('small', '', m.detail));
    return el('button', 'way why-' + (m.why || 'thing'), kids, { 'data-id': m.id, onclick: () => step(m.id) });
  }
  function choices() {
    const box = empty($('choices')), rest = empty($('rest')), v = G.view; let list = G.moves; rest.hidden = true; box.className = v.mode === 'fight' && list.some((m) => m.detail) ? 'two' : '';
    if (v.mode === 'over') { overSlabs(box); $('say').hidden = true; return; } $('say').hidden = false;
    if (asked) {                                    // which one? the names, or the moves that it could mean
      const other = () => box.append(el('button', 'way other', el('span', 'act', 'Something else'), { onclick: () => { asked = null; sceneLine(); choices(); room(); } })); list = G.moves.filter((m) => asked.moves.indexOf(m.id) >= 0);
      if (list.length) { list.forEach((m, i) => box.append(slab(m, i + 1))); other(); return; } if (asked.choices.length) { const a = asked; a.choices.slice(0, 8).forEach((c, i) => box.append(el('button', 'way', [el('span', 'num', i + 1, { 'aria-hidden': 'true' }), el('span', 'act', cap(c.name))], { onclick: () => { still = 0; step(null, a.verb ? a.verb + ' ' + c.name : a.words + ' ' + c.name); } }))); other(); return; }
    }
    const go = aimMove(), n = list.length <= SHOWN + 1 ? list.length : SHOWN, first = list.slice(0, n), others = list.slice(n); let k = 0;
    if (go && v.mode === 'place') { const i = first.indexOf(go); if (i >= 0) first.splice(i, 1); else { const j = others.indexOf(go); if (j >= 0) others.splice(j, 1); others.unshift(first.pop()); } first.unshift(go); }
    first.filter(Boolean).forEach((m) => { const b = slab(m, ++k); if (m === go) b.classList.add('aim'); box.append(b); });
    if (others.length) box.append(el('button', 'way more', [el('span', 'act', moreOpen ? 'Fewer' : 'More'), el('span', 'marks', String(others.length))], { id: 'moreBtn', 'aria-expanded': String(moreOpen), 'aria-controls': 'rest', onclick: () => { moreOpen = !moreOpen; choices(); room(); const b = $('moreBtn'); if (b) b.focus({ preventScroll: true }); } }));
    if (moreOpen) { rest.hidden = false; GROUPS.forEach((name, i) => { const l = others.filter((m) => groupOf(m) === i); if (l.length) rest.append(el('div', 'group', [el('h4', '', name), el('div', 'ways', l.map((m) => slab(m)))])); }); }
  }

  /* the end of a tale */
  function overSlabs(box) {
    const dead = !!(G.view.over && G.view.over.how === 'dead'), q = quickOf(G), way = (name, go, lit, more) => box.append(el('button', 'way' + (lit ? ' lit' : ''), el('span', 'act', [name, more ? el('small', '', more) : null]), { onclick: go })); box.className = 'ended';
    if (q) way('Load your last save', quickLoad, true, cap(quickAt(q)) + '.');
    if (dead) way('Let it stand: another hero, the same world', anotherHero); way('Tell my tale', () => openDrawer('tale'), !q); if (!dead) way('Another hero, the same world', anotherHero);
    way('Another land', () => { gift = null; try { root.history.replaceState(null, '', root.location.pathname + root.location.search); } catch (e) { /* the address stays */ } walk(); }); way('Home', () => { root.location.href = 'index.html'; }); if (dead) bury(true);
  }
  function anotherHero() {
    const l = readyMade(eraOf(G.seed)).filter((x) => x.name !== G.name), c = l.length ? JSON.parse(JSON.stringify(one(l).char)) : null; if (!c || !A.heir || !G.view.over || G.view.over.how !== 'dead') { start(G.seed, c); return; }
    let S = null; try { S = A.heir(G.S, { char: c, name: c.name, rng: die }); } catch (e) { S = null; if (root.console) root.console.warn(e); } if (S) play(tale0(S, G.seed, c.name, c), true); else start(G.seed, c);          // the world goes on as the dead one left it
  }
  // the dead leave a grave in their land; a tale that goes back to its last save takes the grave away again
  function bury(on) { if (!A.grave || !!G.dots.grave === on) return; const l = read(KEY.graves, []), other = (Array.isArray(l) ? l : []).filter((g) => g && g.id !== G.id); try { const g = on ? A.grave(G.S) : null; if (on && !g) return; put(KEY.graves, JSON.stringify((g ? other.concat([Object.assign({ id: G.id }, g)]) : other).slice(-30))); G.dots.grave = on ? 1 : 0; keep(); } catch (e) { /* no grave */ } }

  /* a quick save and the way back to it: one for each tale. The line in the tale stands where it was made */
  const quickOf = (g) => { if (g.quick === undefined) { const q = read(KEY.quick + g.id, null); g.quick = q && q.text ? q : null; } return g.quick; };
  const quickAt = (q) => 'day ' + q.day + ', ' + q.part + (q.where ? ', ' + q.where : '');
  const memoryOf = (g) => (g.T.memory ? g.T.memory() : null);
  function quickSave() {
    if (!G || busy || G.view.mode === 'over') return; const v = G.view, last = G.tale[G.tale.length - 1]; if (!last) return; G.tale.forEach((x) => { delete x.saved; });
    const q = { v: 1, day: v.day, part: v.part, where: v.room ? v.room.name : v.road ? 'on the road' : v.place ? 'at ' + (v.place.said || v.place.name) : '', n: v.n || 0 }; last.saved = 'Saved here: day ' + q.day + ', ' + q.part + '.';
    Object.assign(q, { text: A.quicksave ? A.quicksave(G.S) : A.save(G.S), turns: G.tale.slice(), memory: memoryOf(G), aim: G.aim, dots: Object.assign({}, G.dots), char: G.char || null }); G.quick = q;
    let turns = q.turns, ok = false; while (!(ok = put(KEY.quick + G.id, JSON.stringify(Object.assign({}, q, { turns })))) && turns.length > 4) turns = turns.slice(Math.ceil(turns.length / 2)); keep();
    [].forEach.call($('tale').querySelectorAll('.saved'), (e) => e.remove()); if ($('tale').lastElementChild) $('tale').lastElementChild.append(el('p', 'saved', last.saved)); room(); quickBar(); if (ok) note('Saved: ' + quickAt(q) + '.', null, 2200); else note('Saved until this page closes: this browser keeps nothing.');
  }
  function quickLoad() {
    if (!G || busy) return; const q = quickOf(G); if (!q) { note('There is no quicksave yet. The key is S, or the first of the two stones on top.'); return; }
    if (G.view.mode === 'over') bury(false); const was = { text: A.save(G.S), turns: G.tale, memory: memoryOf(G), aim: G.aim, dots: G.dots, char: G.char || null };
    backTo(q); note('Back to ' + quickAt(q) + '.', { name: 'Undo', go: () => backTo(was) }, 9000);
  }
  function backTo(o) { const g = open({ id: G.id, seed: G.seed, name: G.name, text: o.text, quick: true, tale: { turns: (o.turns || []).slice(), memory: o.memory, aim: o.aim, dots: Object.assign({}, o.dots), char: o.char } }); g.quick = G.quick; g.refused = G.refused; closeDrawer(true); hints(null); LINE.value = ''; $('say').hidden = false; play(g, false); keep(); }
  function quickBar() { const q = G && quickOf(G), s = $('qSave'), l = $('qLoad'); s.disabled = !G || G.view.mode === 'over'; l.disabled = !q; l.lastElementChild.lastElementChild.textContent = q ? 'day ' + q.day + ', ' + q.part : ''; const w = q ? 'Load the quicksave: ' + quickAt(q) : 'No quicksave yet'; l.setAttribute('aria-label', w); l.title = w + ' (key L)'; }

  /* ---------- 8. the line to type in: the first thing under the tale ---------- */
  const LINE = $('words'); let shownHints = [], pickAt = -1, past = [], pastAt = 0;
  function complete(text) { try { return (U.complete(text, G.view.scene, 4) || []).filter((s) => s && s.trim() !== text.trim()); } catch (e) { return []; } }
  // does this line say a whole move, or does it wait for a word more?
  function whole(s) { try { const r = U.read(s, G.view.scene); return r.acts && r.acts.length > 0 && !r.ask && (r.sure == null || r.sure >= 0.5) && !/\b(to|at|with|about|the|a|on|in|for|from|behind|past)\s*$/i.test(s); } catch (e) { return false; } }
  function hints(list) {                            // while you type, whole lines stand where the offered moves were
    const box = empty($('hints')), on = !!list; shownHints = list || []; pickAt = -1; box.hidden = !on; $('after').classList.toggle('typing', on); LINE.setAttribute('aria-expanded', String(shownHints.length > 0)); LINE.removeAttribute('aria-activedescendant'); if (!on) return;
    shownHints.forEach((s, i) => box.append(el('li', '', [el('span', 'line1', s), el('button', 'fill', icon('fill'), { tabindex: '-1', 'aria-label': 'Put it in the line: ' + s, onclick: (e) => { e.stopPropagation(); fill(s); } })], { role: 'option', id: 'hint' + i, 'aria-selected': 'false', onpointerdown: (e) => e.preventDefault(), onclick: () => { if (whole(s)) say(s); else fill(s); } })));
    if (!shownHints.length) box.append(el('li', 'free', 'Any words will do.', { role: 'presentation' }));
  }
  const typing = () => hints(LINE.value.trim() ? complete(LINE.value) : null);
  function fill(s) { LINE.value = whole(s) || /\s$/.test(s) ? s : s + ' '; LINE.focus({ preventScroll: true }); try { LINE.setSelectionRange(LINE.value.length, LINE.value.length); } catch (e) { /* no matter */ } typing(); }
  function choose(d) { const n = shownHints.length; if (!n) return; pickAt = pickAt < 0 ? (d > 0 ? 0 : n - 1) : pickAt + d; if (pickAt >= n || pickAt < 0) pickAt = -1; [].forEach.call($('hints').children, (li, i) => li.setAttribute('aria-selected', String(i === pickAt))); if (pickAt >= 0) LINE.setAttribute('aria-activedescendant', 'hint' + pickAt); else LINE.removeAttribute('aria-activedescendant'); }
  function recall(d) { if (!past.length) return; pastAt = Math.max(0, Math.min(past.length, pastAt + d)); LINE.value = past[pastAt] || ''; typing(); }
  const nth = (n) => { const b = $('choices').querySelectorAll('.way')[n - 1]; if (b) b.click(); return !!b; };
  function say(text) {
    const s = String(text == null ? LINE.value : text).replace(/\s+/g, ' ').trim(); if (!s || !G || G.view.mode === 'over') { LINE.focus(); return; } LINE.value = ''; hints(null); if (/^[1-9]$/.test(s) && nth(+s)) return; if (/^(quick ?)?save[.!]?$/i.test(s)) { quickSave(); return; } if (/^((quick ?)?load|reload)[.!]?$/i.test(s)) { quickLoad(); return; }
    if (past[past.length - 1] !== s) past.push(s); if (past.length > 40) past.shift(); pastAt = past.length; if (touch()) LINE.blur(); still = 0;
    const low = s.toLowerCase().replace(/[.!]$/, ''), m = G.moves.find((x) => label(x).toLowerCase() === low || String(x.label).toLowerCase() === low); if (m) return step(m.id);
    const V = root.VOICE3MC; let sure = true; if (SET.voice.on && V) { try { const r = U.read(s, G.view.scene); sure = r.acts.length > 0 && !r.ask && r.sure >= 0.6; } catch (e) { sure = false; } } if (sure) return step(null, s);
    busy = true; doc.body.classList.add('waiting'); const l = G.moves.slice(0, 24); V.choose(s, l.map((x) => x.label), Object.assign(voiceOf(), { scene: sceneText(G.view) })).then((n) => n, () => 0).then((n) => { busy = false; doc.body.classList.remove('waiting'); if (n > 0 && l[n - 1]) step(l[n - 1].id, s); else step(null, s); });
  }
  // on a phone the keyboard takes half of the screen: the line goes up, so that four whole lines fit between it and the keys
  function seat() { const vv = root.visualViewport; if (!vv || !G || doc.activeElement !== LINE || !touch()) return; $('game').classList.add('seated'); const r = $('say').getBoundingClientRect(), low = r.bottom + 4 * 48 + 8 - (vv.offsetTop + vv.height), room2 = r.top - $('top').offsetHeight - 10; if (low > 2) root.scrollBy(0, Math.min(low, Math.max(0, room2))); }

  /* ---------- 9. words that can be touched ---------- */
  function known() {                                // the names of what is here, as they may stand in a sentence
    const v = G.view, m = new Map(), add = (id, l) => l.forEach((s) => { s = String(s || '').replace(/^(the|a|an) /i, '').trim(); if (s.length > 2 && !m.has(s.toLowerCase())) m.set(s.toLowerCase(), id); });
    v.people.forEach((p) => add(p.id, [p.name, p.short])); (v.foes || []).forEach((f) => add(f.id, [f.name])); (v.things || []).forEach((t) => add(t.id, [t.name, t.said])); (v.features || []).forEach((f) => add(f.id, [f.name])); (v.ways || []).forEach((w) => add(w.to, [w.name, w.said])); return m;
  }
  function touchWords() {
    [].forEach.call($('tale').querySelectorAll('.word'), (b) => { b.replaceWith(b.textContent); }); if (!G || G.view.mode === 'over' || G.view.mode === 'fight') return; const m = known(), last = $('tale').lastElementChild; if (!m.size || !last) return; last.normalize();
    const rx = new RegExp('(^|[^A-Za-z\u00c0-\u00ff])(' + Array.from(m.keys()).sort((a, b) => b.length - a.length).map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-z\u00c0-\u00ff])', 'i'), used = {};
    [].forEach.call(last.querySelectorAll('.say'), (p) => { let n = p.firstChild; while (n) { const x = n.nodeType === 3 ? rx.exec(n.data) : null; if (!x) { n = n.nextSibling; continue; } const id = m.get(x[2].toLowerCase()), at = x.index + x[1].length, tail = n.splitText(at); if (used[id]) { n = tail.length > x[2].length ? tail.splitText(x[2].length) : null; continue; } used[id] = 1; const after = tail.length > x[2].length ? tail.splitText(x[2].length) : null; tail.replaceWith(word(x[2], () => openDrawer('peek', id), id)); n = after; } });
  }

  /* ---------- 10. the drawers ---------- */
  const DRAWERS = { map: ['Map', mapPage], people: ['People', peoplePage], jobs: ['Jobs', jobsPage], pack: ['Pack', packPage], sheet: ['Sheet', sheetPage], set: ['Settings', setPage], tale: ['The tale so far', talePage], peek: ['', peekPage] }, BAR = ['map', 'people', 'jobs', 'pack', 'sheet'];
  let drawer = null, opener = null;
  function bar() {
    const b = $('bar'); if (!b.firstChild) { b.append(el('a', 'tab', [icon('door'), el('span', '', 'Home')], { href: 'index.html', title: 'Home: your tale waits' })); } if (b.children.length < 2) BAR.forEach((k) => b.append(el('button', 'tab', [icon(k), el('span', '', DRAWERS[k][0])], { 'data-tab': k, 'aria-expanded': 'false', 'aria-controls': 'drawer', onclick: () => openDrawer(k) })));
    [].forEach.call(b.querySelectorAll('[data-tab]'), (t) => { const k = t.getAttribute('data-tab'); t.setAttribute('aria-expanded', String(drawer === k)); t.classList.toggle('lit', !!(G && G.dots[k]) && drawer !== k); });
  }
  function openDrawer(name, arg) {
    if (!G) return; if (drawer === name && arg === undefined) { closeDrawer(); return; } const was = drawer; if (!was) { opener = doc.activeElement; try { root.history.pushState({ drawer: 1 }, ''); } catch (e) { /* no history */ } }
    drawer = name; delete G.dots[name]; $('dName').textContent = DRAWERS[name][0]; empty($('dTools')); const d = $('drawer'), b = empty($('dBody')); d.className = 'is-' + name; d.hidden = $('veil').hidden = false; $('adv').setAttribute('inert', ''); doc.body.classList.add('drawn');
    try { DRAWERS[name][1](b, arg); } catch (e) { b.append(el('p', 'quiet', 'Nothing to show here yet.')); if (root.console) root.console.warn(e); } b.scrollTop = 0; bar(); if (name !== 'map' || !was) d.focus({ preventScroll: true });
  }
  function closeDrawer(quiet) {
    if (!drawer) return; const k = drawer; drawer = null; $('drawer').hidden = $('veil').hidden = true; $('adv').removeAttribute('inert'); doc.body.classList.remove('drawn'); if (G) bar();
    try { if (root.history.state && root.history.state.drawer) root.history.back(); } catch (e) { /* no history */ } const to = BAR.indexOf(k) >= 0 ? doc.querySelector('[data-tab="' + k + '"]') : opener && opener.isConnected ? opener : null; if (!quiet && to) to.focus({ preventScroll: true });
  }
  const chip = (text, cls) => el('span', 'chip' + (cls ? ' ' + cls : ''), text), act = (text, go, cls) => el('button', 'plain' + (cls ? ' ' + cls : ''), text, { onclick: go });
  const moodChip = (p) => (p.moodWord ? chip(p.moodWord.replace(/^(is|has) /, ''), p.mood < 0 ? 'bad' : p.mood > 0 ? 'good' : '') : null);
  const placeLink = (q) => (q && q.id ? word(q.said || q.name, () => openDrawer('map', q.id)) : null);

  function peoplePage(b) {
    const here = {}; G.view.people.forEach((p) => { here[p.id] = p; }); const l = (A.people(G.S) || []).slice(); if (!l.length) { b.append(el('p', 'quiet', 'You know nobody yet. Somebody is never far.')); return; }
    const rank = (p) => (here[p.id] ? 0 : p.dead ? 9 : p.thread ? 1 : p.follows ? 1 : 2); l.sort((x, y) => rank(x) - rank(y) || Math.abs(y.mood || 0) - Math.abs(x.mood || 0)); let was = null;
    l.forEach((p) => {
      const g = here[p.id] ? 'Here' : p.dead ? 'Dead' : 'Elsewhere'; if (g !== was) { b.append(el('h3', '', g)); was = g; } const c = el('article', 'card' + (p.dead ? ' gone' : ''), [el('h4', '', [p.name, ' ', moodChip(p)]), el('p', 'quiet', [cap(p.trade || ''), !here[p.id] && p.place ? ', ' : null, !here[p.id] ? placeLink(p.place) : null, p.follows ? '. Walks with you' : null, '.'])]);
      const job = p.thread ? journal().find((j) => j.id === p.thread) : null; if (job && job.want) c.append(el('p', '', job.want)); if (p.owes) c.append(el('p', '', p.owes === true ? (p.she ? 'She' : 'He') + ' owes you something.' : 'Between you: ' + dot(p.owes))); if (p.promise) c.append(el('p', '', 'You promised: ' + dot(p.promise)));
      if (p.told && p.told.length) c.append(el('details', '', [el('summary', '', p.told.length === 1 ? 'What you were told' : 'What you were told, ' + p.told.length + ' things'), el('ul', '', p.told.map((t) => el('li', '', t)))]));
      if (here[p.id] && !p.dead) c.append(el('p', 'pair', act('Speak or do something', () => openDrawer('peek', p.id)))); b.append(c);
    });
  }
  const placeOf = (q) => (q && q.id ? placeLink(q) : String(q || ''));
  const journal = () => { try { return A.journal(G.S) || []; } catch (e) { return []; } };
  const STATE = { heard: 'Heard', taken: 'Taken', tried: 'Taken', done: 'Done', kept: 'Done', betrayed: 'Done', failed: 'Too late', lapsed: 'Too late' }, ENDS = { brought: 'You brought it.', given_back: 'You gave it back.', sold: 'You sold it.', kept: 'You kept it.', truth: 'You told the truth.', let_go: 'You let it go.', destroyed: 'You destroyed it.', lapsed: 'It ended without you.', lost: 'It was lost.', dead: 'Somebody died.', broken: 'It broke.' };
  function jobsPage(b, only) {
    const l = journal(); if (!l.length) { b.append(el('p', 'quiet', 'Nobody has asked you for anything yet. Ask someone what they want.')); return; }
    const grand = l.filter((j) => j.grand); if (grand.length) { b.append(el('h3', '', 'What moves this land')); grand.forEach((j) => b.append(job(j))); }
    ['Taken', 'Heard', 'Done', 'Too late'].forEach((s) => { const x = l.filter((j) => !j.grand && STATE[j.state] === s); if (!x.length) return; b.append(el('h3', '', s)); x.sort((p, q) => (p.left == null ? 999 : p.left) - (q.left == null ? 999 : q.left)).forEach((j) => b.append(job(j))); });
    function job(j) {
      const open = !j.end, s = STATE[j.state], c = el('article', 'card' + (open ? '' : ' gone'), [el('h4', '', [j.title || j.want, ' ', open && j.left != null ? chip(j.left === 0 ? 'today' : j.left === 1 ? '1 day left' : j.left + ' days left', j.left < 4 ? 'bad' : '') : null])]); if (only === j.id) c.classList.add('aim');
      if (j.want && j.want !== j.title) c.append(el('p', '', j.want)); if (open && j.why) c.append(el('p', 'soft', j.why)); if (j.giver || j.where) c.append(el('p', 'quiet', [j.giver ? 'For ' + j.giver.name : null, j.giver && j.where ? ', at ' : j.where ? 'At ' : null, placeLink(j.where), '.']));
      if (open && j.stolen) c.append(el('p', '', [j.stolen.name + ' has it now, and is at ', placeOf(j.stolen.place), '.'])); else if (open && j.lead) c.append(el('p', '', [j.lead.name + ' may know more, at ', placeOf(j.lead.place), '.']));
      const k = j.knows || []; if (open && k.length) c.append(el('p', '', 'Last you learned: ' + k[k.length - 1])); if (open && j.keeps && j.keeps.length) c.append(el('ul', '', j.keeps.map((x) => el('li', x.done ? 'lost' : '', [cap(x.name) + ', in ', word(x.where, () => openDrawer('map', x.place))])))); if (j.end) c.append(el('p', '', [ENDS[j.end.how] || '', j.end.day ? ' Day ' + j.end.day + '. ' : ' ', j.end.text || ''].join('').trim())); const w = (j.ways || []).filter((x) => x.text);
      if (open && (w.length || k.length > 1 || j.reward)) c.append(el('details', '', [el('summary', '', 'All that you know'), k.length > 1 ? el('ul', '', k.slice(0, -1).map((t) => el('li', '', t))) : null, w.length ? el('p', 'quiet', 'Ways that may lead there:') : null, w.length ? el('ul', '', w.map((x) => el('li', x.lost ? 'lost' : '', [x.text, SET.guide && x.score ? ' (' + x.score + ')' : null]))) : null, j.reward ? el('p', '', 'What you are paid: ' + dot(j.reward)) : null]));
      const to = j.next || j.where; if (open && to && s === 'Taken' && G.view.place.id !== to.id && G.view.mode !== 'fight') c.append(el('p', 'pair', act('Go to ' + (to.said || 'that place'), () => goTo(to.id)))); return c;
    }
  }
  const PERKS = { bed: 1, house: 'A house of your own.', table: 'A place at a table where nobody asks for money.', mount: 'Something to ride, which shortens the roads.', dog: 'A dog that hears before you do.', name: 'Somebody who will swear that you were elsewhere.', song: 'A song with your name in it.', favour: 'A favour, from people who have power.', debt: 'Somebody who owes you.', teach: 'A trick that you were taught.' };
  const DO = { potion: ['drink'], scroll: ['read'], food: ['eat'], book: ['read'], armour: ['wear'], shield: ['wear'], weapon: ['wield'], rune: ['use'], tool: ['use'], key: ['use'], relic: ['use'], treasure: ['examine'] };
  function packPage(b) {
    const p = A.pack(G.S), l = p.items || []; b.append(el('p', 'purse', [el('b', '', String(p.coins)), ' ' + (p.coinWord || 'coins')])); if (!l.length) { b.append(el('p', 'quiet', 'Your pack is empty. The world is not.')); return; } const folk = G.view.people.filter((x) => !x.asleep), can = G.view.mode !== 'over' && G.view.mode !== 'fight' && G.view.mode !== 'down';
    if (p.perks && p.perks.length) p.perks = p.perks.map((x) => PERKS[x.how] && (x.how === 'bed' ? 'A bed is kept for you' + (x.place && x.place.length ? ' in ' + x.place.slice(-3).join(', ') : '') + '.' : PERKS[x.how])).filter(Boolean); if (p.perks && p.perks.length) b.append(el('h3', '', 'Yours, and in no bag'), el('ul', '', p.perks.map((x) => el('li', '', x)))); if (l.length) b.append(el('h3', '', 'What you carry'));
    l.forEach((t) => {
      const name = String(t.name), c = el('article', 'card', [el('h4', '', [cap(name), ' ', t.worn ? chip('worn') : null, t.thread ? chip('for a job', 'good') : null]), t.look ? el('p', 'soft', t.look) : null, t.does ? el('p', '', t.does) : null, t.price ? el('p', 'quiet', 'Worth about ' + t.price + '.') : null]);
      if (can) { const row = el('p', 'pair'), verbs = (DO[t.kind] || ['use']).filter((v) => !(t.worn && /wear|wield/.test(v))); verbs.forEach((v) => row.append(act(cap(v), () => typed(v, t)))); if (folk.length) row.append(act('Give', () => { if (folk.length === 1) return typed('give', t, folk[0]); const q = c.querySelector('.whom'); if (q) { q.remove(); return; } c.append(el('div', 'whom', [el('p', 'quiet', 'To whom?')].concat(folk.slice(0, 8).map((x) => act(x.short || x.name, () => typed('give', t, x)))))); })); row.append(act('Drop', () => typed('drop', t))); c.append(row); } b.append(c);
    });
  }
  function typed(verb, t, whom) {                    // "give the dagger to Hawi", with the ids of the thing and of the person
    const s = verb + ' the ' + t.name + (whom ? ' to ' + (whom.short || whom.name) : ''); let a = null; closeDrawer(true); still = 0;
    if (A.act) try { const r = U.read(s, G.view.scene); if (r.acts && r.acts[0]) a = Object.assign({}, r.acts[0], { target: t.id, second: whom ? whom.id : r.acts[0].second }); } catch (e) { a = null; }
    if (a) step(null, null, { act: a, as: cap(s) }); else step(null, s);
  }
  const ASPECT = { Body: ['Agility', 'Stamina', 'Strength'], Mind: ['Awareness', 'Insight', 'Resilience'], Spirit: ['Charisma', 'Conviction', 'Fortune'] };
  function sheetPage(b) {
    const s = A.sheet(G.S), c = s.char || {}, n = {}; (s.scores || []).forEach((x) => { n[x.name] = x.n; }); b.append(el('p', 'who', [el('b', '', s.name), ' ', 'level ' + s.level, c.people ? ', ' + String(c.people).replace(/\s*\(.*$/, '') : '', c.background ? ', ' + c.background : '']), el('p', '', ['Health Points ' + s.hp + ' of ' + s.hpMax, s.marks && s.marks.length ? '. ' : '.', (s.marks || []).map((m) => el('span', 'mark', m)), s.tired ? ' You are tired.' : ''].reduce((a, x) => a.concat(x), [])));
    { const md = G.view ? G.view.mode : '', busy = /^(fight|down|over)$/.test(md), pt = s.points > 0; b.append(el('button', 'door' + (pt && !busy ? ' lit' : ''), [el('b', '', pt ? (s.points === 1 ? 'Spend 1 point' : 'Spend ' + s.points + ' points') : 'Change your hero'), el('small', '', md === 'over' ? 'This tale is told. A new hero begins from the first page.' : busy ? 'Not in the middle of a fight. After it, this door opens.' : pt ? 'In the creator, where anything else can be changed too. Your tale waits here.' : 'Scores, class, abilities, weapon, name: all of it, in the creator. Your tale waits here.')], busy ? { 'aria-disabled': 'true', style: 'opacity:.55' } : { id: 'heroDoor', onclick: toCreator })); } if (s.next && s.next.need) b.append(el('div', 'grow', [el('span', '', 'Marks for the next level: ' + (s.next.have || 0) + ' of ' + s.next.need), el('i', 'life', el('u', '', null, { style: 'width:' + Math.min(100, Math.round(100 * (s.next.have || 0) / s.next.need)) + '%' }))]));
    b.append(el('div', 'aspects', Object.keys(ASPECT).map((a) => el('section', c.main === a ? 'main' : '', [el('h4', '', [a, c.aspects ? el('b', '', String(c.aspects[a] || 0)) : null]), el('dl', '', ASPECT[a].reduce((l, k) => l.concat([el('dt', '', k), el('dd', '', minus(n[k] || 0))]), []))]))));
    const bt = Object.keys(s.builds || {}).filter((k) => s.builds[k]); if (bt.length) b.append(el('h3', '', 'Build types'), el('p', '', bt.map((k) => k + ' ' + s.builds[k]).join(', ') + '.')); const gear = [c.weapon ? 'a ' + c.weapon + ' weapon' : null, c.armour && c.armour !== 'None' ? c.armour + ' armour' : null, c.shield ? 'a ' + c.shield + ' shield' : null].filter(Boolean); if (gear.length) b.append(el('h3', '', 'Trained in'), el('p', '', cap(gear.join(', ')) + '.'));
    if ((s.abilities || []).length) { b.append(el('h3', '', 'Abilities')); s.abilities.forEach((x) => b.append(el('article', 'card slim', [el('h4', '', [x.name, ' ', x.ready === true ? chip('ready', 'good') : x.ready === false ? chip('not now') : x.ready ? chip(String(x.ready)) : null]), x.does ? el('p', 'soft', x.does) : null]))); }
    const with_ = (s.companions || []).map((id) => { const p = typeof id === 'string' ? (A.people(G.S) || []).find((x) => x.id === id) : id; return p ? p.name : null; }).filter(Boolean); if (with_.length) b.append(el('h3', '', 'Who walks with you'), el('p', '', with_.join(', ') + '.'));
  }

  /* one thing, touched */
  function peekPage(b, id) {
    const v = G.view, kind = String(id).charAt(0), p = v.people.find((x) => x.id === id), f = (v.foes || []).find((x) => x.id === id), t = (v.things || []).concat(v.features || []).find((x) => x.id === id), w = (v.ways || []).find((x) => x.to === id), name = p ? p.short || p.name : f ? f.name : t ? t.name : w ? w.name : placeName(id) || 'This'; $('dName').textContent = cap(p ? p.name : name); const lines = [];
    if (p) b.append(el('p', '', [cap(p.trade) + (p.folk ? ', ' + p.folk : '') + '. ', moodChip(p)]), el('p', 'soft', dot(p.look) + (p.doing ? ' ' + (p.she ? 'She' : 'He') + ' ' + dot(p.doing) : ''))); else if (f) b.append(el('p', 'soft', dot(cap([f.size, f.kind].filter(Boolean).join(', '))) + (f.doing ? ' ' + dot(cap(f.doing)) : ''))); else if (t && t.look) b.append(el('p', 'soft', t.look));
    if (w || (!p && !f && !t && kind === 'p')) { if (w) b.append(el('p', '', cap(w.label || 'a place') + ' to the ' + w.dir + ', ' + (w.days ? days(w.days) + ' ' : '') + 'by ' + w.road + '.'), w.danger ? el('p', 'soft', w.danger) : null); b.append(el('p', 'pair', [act('Go there', () => goTo(id)), act('On the map', () => openDrawer('map', id))])); }
    const have = {}, l = G.moves.filter((m) => { const a = m.act || {}; return a.target === id || a.second === id || a.topic === id; }).filter((m) => { have[(m.act || {}).verb] = 1; return !(w && m.act.verb === 'go'); }); const add = (verb, text) => { if (!have[verb]) lines.push(text); };
    if (p) { add('talk', 'talk to ' + name); add('ask', 'ask ' + name + ' for news'); add('examine', 'look closely at ' + name); add('follow', 'follow ' + name); } else if (f) { add('talk', 'talk to the ' + name); add('sneak', 'sneak past the ' + name); add('examine', 'look closely at the ' + name); } else if (t) { add('examine', 'look closely at the ' + name); if (String(id).charAt(0) === 'i') add('take', 'take the ' + name); else add('search', 'search the ' + name); }
    b.append(el('div', 'ways', l.map((m) => slab(m)).concat(lines.map((s) => el('button', 'way', el('span', 'act', cap(s)), { onclick: () => { closeDrawer(true); still = 0; step(null, s); } })))));
    if (p || f || t) b.append(el('p', 'pair', act('Say it in your own words', () => { closeDrawer(true); const q = $('words'); q.value = p ? 'tell ' + name + ' ' : name + ' '; q.focus(); if (!p) try { q.setSelectionRange(0, 0); } catch (e) { /* no matter */ } typing(); })));
  }
  const days = (n) => { const r = Math.round(n * 2) / 2; return r <= 0.5 ? 'half a day' : r === 1 ? 'a day' : r === 1.5 ? 'a day and a half' : r + ' days'; };

  /* the way to a place, along the roads that are known */
  function path(id) {
    const m = A.map(G.S), from = m.here, next = {}, cost = { [from]: 0 }, back = {}, open = [from]; (m.roads || []).forEach((r) => { (next[r.a] = next[r.a] || []).push([r.b, r.days || 1]); (next[r.b] = next[r.b] || []).push([r.a, r.days || 1]); });
    while (open.length) { open.sort((a, b) => cost[a] - cost[b]); const x = open.shift(); if (x === id) { const p = [x]; let y = x; while (y !== from) { y = back[y]; p.unshift(y); } return { steps: p, days: cost[id] }; } (next[x] || []).forEach(([y, d]) => { const c = cost[x] + d; if (cost[y] === undefined || c < cost[y]) { cost[y] = c; back[y] = x; if (open.indexOf(y) < 0) open.push(y); } }); } return null;
  }
  const goMove = (id) => G.moves.find((m) => m.act && m.act.target === id && /^(go|travel|back)$/.test(m.act.verb)) || null;
  function aimMove() { if (!G.aim) return null; if (G.view.place && G.view.place.id === G.aim && !G.view.road) { G.aim = null; return null; } if (G.view.mode !== 'place') return null; const p = path(G.aim); return p && p.steps.length > 1 ? goMove(p.steps[1]) : null; }
  function goTo(id) { closeDrawer(true); still = 0; const m = goMove(id); if (m) { G.aim = null; return step(m.id); } if (A.heir) { G.aim = null; return step('go:' + id, null, { as: 'Go to ' + (placeName(id) || 'that place') }); } const p = path(id), q = p && p.steps.length > 1 ? goMove(p.steps[1]) : null; if (q) { G.aim = id; return step(q.id); } step(null, 'go to ' + (placeName(id) || 'that place')); }

  /* ---------- 11. the map: ink on dark stone ---------- */
  const U_ = 108, V_ = 96, INK = '#ece2cc', GOLD = '#d8b45c', EMBER = '#f0a35e', BLUE = '#8fb0be', DARK = '#17110b';
  // a sign for each kind of place, drawn around 0,0 in a square of 32
  const SIGN = {
    city: 'M-14 10V-3h6v-6l4-5 4 5v3h5v-7l3-4 3 4v23zM-14 10h28M-4-3v3M3 0v3M9-3v3M-2 10V5h4v5', town: 'M-13 10V0l5-5 5 5v10zM-3 10V3l5-9 5 9v7zM7 10V3l4-4 4 4v7M-15 10h31', village: 'M-12 9V2l5-5 5 5v7zM1 9V3l5-5 5 5v6zM-14 9h28', harbour: 'M0-12v20M-5-7H5M-10 0c0 6 4 9 10 9s10-3 10-9M-13 3l3-4 4 3M13 3l-3-4-4 3M0-12a2 2 0 1 1 .1 0', market: 'M-12-3 -9-10H9l3 7zM-12-3c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0M-10 1v9M10 1v9M-10 6h20',
    camp: 'M-12 9 0-10 12 9zM-4 9l4-9 4 9M0-10l2-3M0-10l-2-3', inn: 'M-11 10V-1L0-10 11-1v11zM-3 10V3h6v7M11-4h4v5h-4M-7 1h3M4 1h3', keep: 'M-11 10V-10h4v3h4v-3h6v3h4v-3h4V10zM-3 10V3c0-4 6-4 6 0v7', tower: 'M-5 10V-6h10V10zM-7-6h14v-3h-3v-3h-2v3h-4v-3h-2v3h-3zM-1-1h2v4h-2z', temple: 'M-13-3 0-12 13-3zM-10-3v11M-4-3v11M4-3v11M10-3v11M-13 9h26', shrine: 'M-6 10V0c0-8 12-8 12 0v10zM-9 10H9M0-1v6M-2 1h4', mine: 'M-12 10V-1C-12-13 12-13 12-1v11M-6 10V1h12v9M-9-13 9-4M9-13-9-4',
    quarry: 'M-14 10h6V4h6v-6h6v-6h7M-2 10h5V5h6v5zM10 4V-8', wreck: 'M-14 2c4 8 22 9 27-3-6 3-12 3-15 2zM-2 1-7-13M-6-10 5-4M4 8l5 3M-13 9l3 2', ruin: 'M-12 10V-5l3 2 2-6 2 4v15M1 10V0l3-3 2 4 3-7 3 5v11M-14 10h28M-3 10V7h2v3', cave: 'M-14 10C-13-4-7-11 0-11S13-4 14 10zM-6 10C-6 1 6 1 6 10z', barrow: 'M-14 9C-10-7 10-7 14 9zM-3 9V3h6v6M-9-3l-2-3M9-3l2-3M0-6v-4', bridge: 'M-14 3C-8-7 8-7 14 3M-14 3v5M14 3v5M-7-2v6M0-5v8M7-2v6M-14 3h28', ford: 'M-13-4c4-4 8 4 13 0s9 4 13 0M-13 6c4-4 8 4 13 0s9 4 13 0M-6 1h.1M0 1h.1M6 1h.1', heart: 'M0 10V3M0 3C-8 5-12-1-8-5-10-11-2-15 1-11 7-14 12-8 9-4 12 1 6 5 0 3zM-10 10h20',
    marsh: 'M-13 5h9M-1 5h14M-8 9H7M-8 5c0-5-2-7-4-9M-8 5c0-6 1-8 3-11M5 5c0-5-2-7-3-10M5 5c0-6 2-8 4-9', battlefield: 'M-11-10 9 10M11-10-9 10M-11 4l5 5M11 4 6 9M-13-10h4M13-10H9', prison: 'M-11 10V-9h22v19zM-6-9v19M0-9v19M6-9v19M-11 0h22', observatory: 'M-11 9C-11-5 11-5 11 9zM1-2 9-12l3 3-8 8M-14 9h28', pass: 'M-15 9-7-9l5 10M15 9 7-9 2 1M-3 9c0-5 6-4 4-9', beacon: 'M-5 10-3-3h6l2 13zM-4-6h8M0-6c-5-3-1-6 0-9 1 3 5 6 0 9M-12-9l4 1M12-9 8-8', hermitage: 'M-7 9V1L0-5l7 6v8zM-2 9V5h4v4M0-5v-6c4 0 4-3 7-3M-11 9h22', farm: 'M-12 9V-1l6-6 6 6V9zM3 9c0-6 2-9 2-12M7 9c0-6 1-9 3-12M11 9c0-5 1-7 3-9M-8 9V3h4v6',
    stones: 'M-12 10V-5l4-2 1 17M-2 10l1-19 4 1 1 18M8 10l1-13 4 2v11M-14 10h28', crossroads: 'M0 10V-12M-1-10h11l3 3-3 3H-1M1-2h-11l-3 3 3 3H1M-5 10H5', spring: 'M0-11C5-4 7-2 7 2a7 7 0 0 1-14 0c0-4 2-6 7-13zM-13 10c4-3 7 2 13 0s9 2 13 0', mill: 'M-6 10-4-3h8l2 13zM0-3-10-11M0-3 10-11M0-3-9 6M0-3 9 6M-12-9l4-4M12-9 8-13', toll: 'M-12 10V-4h7v14M-12-4l3.5-4 3.5 4M-5-1 13-5M13-5v3M4 10V-2', gallows: 'M-9 10V-12H6v5M-9-5l6-7M6-7a2.5 2.5 0 1 1-.1 5 2.5 2.5 0 0 1 .1-5M-13 10h9', graveyard: 'M-12 9V1c0-5 8-5 8 0v8zM2 9V-4M-2-1h8M8 9V3c0-4 6-4 6 0v6M-15 9h30', saltworks: 'M-13 9-6-5 1 9zM0 7l6-10 8 12H1M-15 9h30M-6-5v3', orchard: 'M-7 9V1M-7 1a5 5 0 1 1 .1 0M7 9V1M7 1a5 5 0 1 1 .1 0M-13 9h26M-8-4h.1M6-5h.1M9-3h.1',
    water: 'M-13-5c4-4 8 4 13 0s9 4 13 0M-13 2c4-4 8 4 13 0s9 4 13 0M-13 9c4-4 8 4 13 0s9 4 13 0', islet: 'M-9 4C-6-3 6-3 9 4zM0-1c0-5 2-7 1-10M1-11c-3-2-6 0-7 2M1-11c3-2 6-1 7 2M-14 9c4-3 8 3 13 0s9 3 15 0', shoal: 'M-12 4c4-3 8 3 12 0s8 3 12 0M-7-2l3-5 3 5zM3-3l2-4 3 4M-9 10c3-3 6 3 9 0s6 3 9 0', plain: 'M-10 6c1-4 0-6-1-8M-8 6c1-4 2-6 4-8M0 8c1-4 0-6-1-8M2 8c1-4 2-6 4-8M9 4c0-3 0-5-1-7M11 4c0-3 1-5 3-6', wood: 'M-9 9V5M-15 5l6-13 6 13zM6 10V6M-1 6 6-10 13 6z', hills: 'M-15 7C-11-4-3-4 1 7M-3 0C1-9 10-8 14 7', dunes: 'M-15 5C-9-6-4-4-1 5M-6-1C0-9 7-7 14 6M-11 9c5-2 9-2 14 0', crag: 'M-13 10-5-11 1 1l4-6 8 15zM-5-11l1 8 3 3M5-5l1 5'
  };
  const TICK = { hills: 'm-7 3q6-9 13 0', mountain: 'm-6 4 6-11 6 11m-7-6 2 3', forest: 'm0 4v-4m-4 0 4-9 4 9z', marsh: 'm-7 0h13m-10 3h7m-4-3v-5m3 5v-4', desert: 'm-6 1h.1m5-3h.1m5 3h.1m-6 2h.1', plain: 'm-3 2-1-5m3 5v-6m3 6 1-5', coast: 'm-3 2-1-5m3 5v-6m3 6 1-5', sea: 'm-9 0q4-4 9 0t9 0' };
  const KEYS = [['here', '<circle class="ring" r="6"/>', 'you'], ['job', '<path class="flag" d="M-5 8V-7l10 4-10 4"/>', 'a job'], ['sign', '<path class="fire" d="M0 7c-8-1-7-8-2-13 0 4 2 4 2 0 4 4 7 12 0 13z"/>', 'something goes on'], ['dim', '<text class="ask" y="6" text-anchor="middle">?</text>', 'only heard of']];
  let zoom = 1, byHand = false;
  function terrain(p) { try { return W.brief(G.seed, p.x, p.y); } catch (e) { return {}; } }
  function mapPage(b, sel) {
    const m = A.map(G.S); let deep = !!m.deep && sel === undefined; const head = m.deep ? el('div', 'seg', [el('button', '', 'The rooms', { onclick: () => { deep = true; show(); } }), el('button', '', 'The land', { onclick: () => { deep = false; show(); } })]) : null, box = el('div', 'mapbox', null, { tabindex: '0', role: 'group', 'aria-label': 'Map' }), legend = el('p', 'legend quiet', null, { 'aria-hidden': 'true' }), info = el('div', 'mapinfo', null, { 'aria-live': 'polite' }), tools = el('div', 'maptools', [el('button', '', icon('less'), { 'aria-label': 'Smaller', onclick: () => size(-1) }), el('button', '', icon('plus'), { 'aria-label': 'Larger', onclick: () => size(1) }), el('button', '', icon('here'), { 'aria-label': 'Where you are', onclick: () => centre(m.here) })]);
    $('dTools').append(tools); if (head) b.append(head); b.append(el('div', 'mapwrap', box), legend, info); const at = {}; let made = null, picked = sel || null;
    const large = () => { const r = Math.min((box.clientWidth - 6) / made.w, (box.clientHeight - 6) / made.h); return r >= 1.7 ? 1.7 : r >= 1.3 ? 1.3 : 1; };          // as large as the room allows, until the player says otherwise
    function size(d) { const l = [0.62, 0.8, 1, 1.3, 1.7]; byHand = true; zoom = l[Math.max(0, Math.min(l.length - 1, l.indexOf(zoom) + d))]; const c = [box.scrollLeft + box.clientWidth / 2, box.scrollTop + box.clientHeight / 2], was = made ? made.w * (+box.getAttribute('data-zoom') || 1) : 1; fit(); const k = made ? made.w * zoom / was : 1; box.scrollLeft = c[0] * k - box.clientWidth / 2; box.scrollTop = c[1] * k - box.clientHeight / 2; }
    function fit() { const s = box.querySelector('svg'); if (!s || !made) return; s.style.width = Math.round(made.w * zoom) + 'px'; s.style.height = Math.round(made.h * zoom) + 'px'; box.setAttribute('data-zoom', String(zoom)); }
    function centre(id) { const q = at[id]; if (!q) return; box.scrollLeft = q[0] * zoom - box.clientWidth / 2; box.scrollTop = q[1] * zoom - box.clientHeight / 2; }
    function show() {
      if (head) [].forEach.call(head.children, (x, i) => x.setAttribute('aria-pressed', String((i === 0) === deep))); tools.hidden = legend.hidden = deep; empty(info); box.className = 'mapbox ' + (deep ? 'rooms' : 'land');
      if (deep) { box.innerHTML = String(m.deep.svg || ''); made = null; info.append(el('h3', '', cap(m.deep.name || 'The deep place')), el('p', 'quiet', G.view.room ? sceneText(G.view) : '')); return; }
      made = land(m, at); box.innerHTML = made.svg; legend.innerHTML = KEYS.filter((k) => made.used[k[0]]).map((k) => '<span><svg viewBox="-9 -9 18 18" class="ico key">' + k[1] + '</svg>' + k[2] + '</span>').join(''); if (!byHand) zoom = large(); fit(); [].forEach.call(box.querySelectorAll('[data-p]'), (g) => { const go = () => { if (!moved) pick(g.getAttribute('data-p')); }; g.addEventListener('click', go); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); moved = false; go(); } }); }); centre(picked && at[picked] ? picked : m.here); pick(picked && at[picked] ? picked : m.here, true);
    }
    // on a desk the map is dragged with the mouse; a finger scrolls it by itself
    let from = null, moved = false; box.addEventListener('pointerdown', (e) => { moved = false; if (e.pointerType === 'mouse' && e.button === 0) from = [e.clientX, e.clientY, box.scrollLeft, box.scrollTop]; }); box.addEventListener('pointermove', (e) => { if (!from) return; const x = e.clientX - from[0], y = e.clientY - from[1]; if (Math.abs(x) + Math.abs(y) > 5) moved = true; if (moved) { box.scrollLeft = from[2] - x; box.scrollTop = from[3] - y; } }); ['pointerup', 'pointerleave', 'pointercancel'].forEach((k) => box.addEventListener(k, () => { from = null; }));
    function pick(id, quiet) {
      const p = m.places.find((x) => x.id === id); if (!p) return; picked = id; [].forEach.call(box.querySelectorAll('[data-p]'), (g) => g.classList.toggle('on', g.getAttribute('data-p') === id)); empty(info); const here = id === m.here, jobs = journal().filter((j) => !j.end && ((j.next && j.next.id === id) || (j.where && j.where.id === id))), r = here ? null : path(id);
      info.append(el('h3', '', [p.name, ' ', el('small', '', p.label || '')])); const l = [here ? 'You are here.' : p.known === 'seen' ? (p.visits > 1 ? 'You have been here ' + p.visits + ' times.' : 'You have been here.') : 'You have only heard of it.']; if (r && r.days) l.push(cap(days(r.days)) + ' away' + (r.steps.length > 2 ? ', by ' + r.steps.slice(1, -1).map(placeName).join(' and ') : '') + '.'); info.append(el('p', 'quiet', l.join(' ')));
      const saysOf = (x) => (x && x.text ? x.text : typeof x === 'string' && / /.test(x) ? x : null), told = [saysOf(p.happening), saysOf(p.sign)].filter(Boolean); told.forEach((x) => info.append(el('p', '', x))); if (!told.length && (p.sign || p.happening)) info.append(el('p', '', p.happening ? 'This place is not what it was.' : 'Somebody\u2019s plan has passed through here.')); if (p.fallen) info.append(el('p', '', 'The way down has fallen in.')); jobs.forEach((j) => info.append(el('p', '', ['A job: ', word(j.title || j.want, () => openDrawer('jobs', j.id))])));
      if (!here && !/^(fight|down|over)$/.test(G.view.mode)) info.append(el('p', 'pair', act(G.aim === id ? 'Go on there' : 'Go there', () => goTo(id), 'lit'))); if (!quiet) info.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    }
    show(); root.requestAnimationFrame(() => { if (!deep) centre(picked || m.here); });
  }
  const wrap = (s, n) => { const out = []; String(s).split(' ').forEach((w) => { const i = out.length - 1; if (i >= 0 && (out[i] + ' ' + w).length <= n) out[i] += ' ' + w; else out.push(w); }); return out.length > 3 ? [out[0], out[1], out.slice(2).join(' ')] : out; };
  const n1 = (v) => String(Math.round(v * 10) / 10);
  function land(m, at) {                            // the known land as one picture: { svg, w, h }; at[id] = where each place stands on it
    const P = m.places, by = {}; P.forEach((p) => { by[p.id] = p; }); const xs = P.map((p) => p.x), ys = P.map((p) => p.y), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), M = 74, w = Math.max(340, (x1 - x0) * U_ + 2 * M), h = Math.max(300, (y1 - y0) * V_ + 2 * M + 8), ox = (w - (x1 - x0) * U_) / 2, oy = (h - (y1 - y0) * V_) / 2 - 6;
    const spot = (x, y, id) => { const q = wobble(id || 'p:' + x + ',' + y); return [ox + (x - x0) * U_ + (q() - 0.5) * 20, oy + (y - y0) * V_ + (q() - 0.5) * 14]; }; P.forEach((p) => { at[p.id] = spot(p.x, p.y, p.id); }); const wet = [], ticks = [], roads = [], places = [], info = {}, ground = (x, y) => { const k = x + ',' + y; if (!(k in info)) info[k] = terrain({ x, y }); return info[k]; }, used = {};
    // water: the sea beyond a shore that you know, and the rivers from place to place
    const waves = (x, y, n, seed) => { const q = wobble(seed); for (let i = 0; i < n; i++) { const a = x + (q() - 0.5) * U_ * 0.84, b = y + (q() - 0.5) * V_ * 0.84; wet.push('<path d="M' + n1(a) + ' ' + n1(b) + TICK.sea + '"/>'); } };
    P.forEach((p) => {
      const g = ground(p.x, p.y), c = at[p.id]; if (g.ground === 'sea') waves(c[0], c[1], p.known === 'seen' ? 5 : 3, 'w' + p.id); else if (p.known === 'seen' && g.ground === 'coast') [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy]) => { if (!by['p:' + (p.x + dx) + ',' + (p.y + dy)] && ground(p.x + dx, p.y + dy).ground === 'sea') waves(c[0] + dx * U_ * 0.62, c[1] + dy * V_ * 0.66, 3, 'c' + p.id + dx); });
      if (g.river && W.raw && W.raw.height) { let low = null; [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy]) => { try { const z = W.raw.height(G.seed, p.x + dx, p.y + dy); if (z < W.raw.height(G.seed, p.x, p.y) && (!low || z < low[0])) low = [z, p.x + dx, p.y + dy]; } catch (e) { /* no height */ } }); if (low) { const e = at['p:' + low[1] + ',' + low[2]] || spot(low[1], low[2]), q = wobble('r' + p.id), s = [c[0] + 15, c[1] - 14], t = by['p:' + low[1] + ',' + low[2]] ? [e[0] + 15, e[1] - 14] : [(s[0] + e[0] + 15) / 2, (s[1] + e[1] - 14) / 2], k1 = [s[0] + (t[0] - s[0]) * 0.33 + (q() - 0.5) * 34, s[1] + (t[1] - s[1]) * 0.33 + (q() - 0.5) * 34], k2 = [s[0] + (t[0] - s[0]) * 0.67 + (q() - 0.5) * 34, s[1] + (t[1] - s[1]) * 0.67 + (q() - 0.5) * 34]; wet.unshift('<path class="river" d="M' + s.map(n1).join(' ') + 'C' + k1.concat(k2, t).map(n1).join(' ') + '"/>'); } }
      if (p.known === 'seen' && TICK[g.ground] && g.ground !== 'sea') { const q = wobble('t' + p.id); for (let i = 0, k = 0; i < 26 && k < 6; i++) { const a = (q() - 0.5) * U_ * 0.94, b = (q() - 0.5) * V_ * 0.94; if (Math.abs(a) < 36 && b > -24 && b < 46) continue; k++; ticks.push('<path d="M' + n1(c[0] + a) + ' ' + n1(c[1] + b) + TICK[g.ground] + '"/>'); } }
    });
    const edge = (p, dx, dy) => { const low = 24 + wrap(p.name, 14).length * 13.5, x = Math.abs(dx) || 0.01, y = Math.abs(dy) || 0.01, side = Math.min(25 / x, (dy > 0 ? 27 : 25) / y); return dy > 0 && x / y < 0.9 ? Math.min(0.6, low / y) : Math.min(0.45, side); };
    (m.roads || []).forEach((r) => { const a = at[r.a], b = at[r.b]; if (!a || !b) return; const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, q = wobble([r.a, r.b].sort().join('')), k = (q() - 0.5) * 34, s = edge(by[r.a], dx, dy), e = edge(by[r.b], -dx, -dy), cx = (a[0] + b[0]) / 2 - dy / d * k, cy = (a[1] + b[1]) / 2 + dx / d * k; if (s + e > 0.94) return; roads.push('<path class="road ' + (/^(paved|track|path|wild|boat)$/.test(r.kind) ? r.kind : 'track') + (r.known === 'heard' ? ' dim' : '') + '" d="M' + n1(a[0] + dx * s) + ' ' + n1(a[1] + dy * s) + 'Q' + n1(cx) + ' ' + n1(cy) + ' ' + n1(b[0] - dx * e) + ' ' + n1(b[1] - dy * e) + '"/>'); });
    const jobs = {}; if (m.goals) m.goals.forEach((g) => { jobs[g.place] = 1; }); else journal().forEach((j) => { if (j.where && !j.end && STATE[j.state] === 'Taken') jobs[j.where.id] = 1; });
    P.forEach((p) => {
      const c = at[p.id], here = p.id === m.here, dim = p.known !== 'seen', t = wrap(p.name, 14), y = 25; let s = '<g class="place' + (dim ? ' dim' : '') + (here ? ' here' : '') + '" data-p="' + esc(p.id) + '" role="button" tabindex="0" aria-label="' + esc(p.name + ', ' + (p.label || '') + (here ? ', you are here' : dim ? ', only heard of' : '')) + '" transform="translate(' + n1(c[0]) + ' ' + n1(c[1]) + ')"><rect class="hit" x="-46" y="-28" width="92" height="' + (56 + t.length * 13) + '"/>';
      if (here) { s += '<circle class="ring" r="22.5"/>'; used.here = 1; } s += '<path class="sign" d="' + (SIGN[p.kind] || 'M-6-6h12V6h-12z') + '"/>'; if (dim) { s += '<text class="ask" x="17" y="-7">?</text>'; used.dim = 1; } if (jobs[p.id]) { s += '<path class="flag" d="M-19-6v-17l12 4.5-12 5"/>'; used.job = 1; } if (p.sign || p.happening) { s += '<path class="fire" d="M20-8c-7-1-6-7-2-10 0 3 2 3 2 0 3 3 5 9 0 10z"/>'; used.sign = 1; }
      t.forEach((l, i) => { s += '<text y="' + (y + i * 13.5) + '">' + esc(l) + '</text>'; }); places.push(s + '</g>');
    });
    return { w, h, used, svg: '<svg xmlns="' + SVG + '" viewBox="0 0 ' + n1(w) + ' ' + n1(h) + '" role="group" aria-label="The land you know"><g class="wet">' + wet.join('') + '</g><g class="ticks">' + ticks.join('') + '</g>' + roads.join('') + places.join('') + '<path class="north" d="M' + n1(w - 24) + ' 40V14m-5 8 5-9 5 9"/><text class="north" x="' + n1(w - 24) + '" y="55">N</text></svg>' };
  }

  /* ---------- 12. a fight ---------- */
  function fightStrip() {
    const v = G.view, on = v.mode === 'fight', box = empty($('fight')), f = v.fight || {}; box.hidden = !on; doc.body.classList.toggle('fighting', on); if (!on) return; const pips = (n, of) => el('span', 'pips', Array.from({ length: of }, (x, i) => el('i', i < n ? 'on' : '')), { role: 'img', 'aria-label': n + ' of ' + of + ' actions left' });
    box.append(el('div', 'row you', [el('b', '', 'You'), f.max ? pips(f.act, f.max) : null, f.round ? el('small', '', 'round ' + f.round) : null].concat((f.me || v.marks || []).map((c) => el('span', 'mark', c)), (f.pools || []).filter((p) => p.max > 0).map((p) => el('small', '', p.name + ' ' + p.left)))));
    (f.foes || v.foes || []).map((e) => ({ name: e.name || e.kind, hp: e.hp, max: e.max || e.hpMax, n: e.n, near: e.near, c: e.c || [], off: e.tgt === false, out: !!e.out || (!!e.state && e.state !== 'stands'), state: e.state })).filter((e, i, l) => !e.out || l.length < 2).forEach((e) => box.append(el('div', 'row foe' + (e.off ? ' off' : ''), [el('b', '', cap(e.name)), e.n > 1 ? el('small', '', '\u00d7' + e.n) : null, e.max ? el('i', 'life', el('u', '', null, { style: 'width:' + Math.max(0, Math.round(100 * e.hp / e.max)) + '%' })) : null, e.max ? el('span', '', e.hp + ' of ' + e.max) : null, e.near === true ? el('small', '', 'near') : e.near === false ? el('small', '', 'far') : null].concat(e.c.map((c) => el('span', 'mark', c))))));
  }

  /* ---------- 13. the tale told, the files, the switches ---------- */
  const link = () => root.location.href.split('#')[0].split('?')[0] + '#s=' + encodeURIComponent(G.seed);
  function chronicle() {                             // the paragraphs of the whole tale
    const v = G.view; let f = [], l = []; try { f = A.tale(G.S) || []; l = (G.T.tale ? G.T.tale(f, v) : f.map((x) => G.T.plain(x, v))).map((x) => (typeof x === 'string' ? x : x.text)).filter(Boolean); } catch (e) { if (root.console) root.console.warn(e); }
    if (l.length >= Math.min(6, f.length)) return paras(l);
    const seen = {}, out = l.slice(0, 1); let day = 0; f.forEach((x) => { const u = x.turn || 0, t = G.tale.find((y) => y.n === u); if (!t || seen[u]) return; seen[u] = 1; const p = t.parts.filter((q) => q.s && q.tone !== 'lore')[0]; if (!p) return; out.push((t.day !== day ? 'Day ' + t.day + '. ' : '') + p.s); day = t.day; }); return out.concat(l.slice(1).slice(-1));          // few words of its own: what was told on the days that counted
  }
  const paras = (l) => { const out = []; l.forEach((s, i) => { if (i % 3 === 0) out.push(s); else out[out.length - 1] += ' ' + s; }); return out; };
  function talePage(b) {
    const v = G.view, over = v.mode === 'over', l = chronicle(), head = [G.name + ' in ' + v.land.name, 'Level ' + v.level + ', day ' + v.day + '. The seed of the land: ' + G.seed + '.']; if (over) $('dName').textContent = 'The tale of ' + G.name; b.append(el('div', 'chron', [el('h3', '', head[0])].concat(l.map((s) => el('p', '', s)), [el('p', 'quiet', head[1])])));
    const text = [head[0]].concat(l, [head[1], 'Walk the same land: ' + link()]).join('\n\n'); b.append(el('p', 'pair', [act('Copy the tale', (e) => copy(text, e.currentTarget), 'lit'), act('Copy the link', (e) => copy(link(), e.currentTarget)), root.navigator && root.navigator.share ? act('Send it', () => { root.navigator.share({ title: head[0], text: l.join('\n\n'), url: link() }).catch(() => {}); }) : null, act('Print the whole tale', printAll), act('Save to a file', toFile)]), el('p', 'quiet', 'The link opens this same land for a friend. What you did in it stays with you.'));
  }
  function copy(text, b) { const was = b.textContent, done = (w) => { b.textContent = w; root.setTimeout(() => { b.textContent = was; }, 1600); }, by = () => { const t = el('textarea', 'away', null, { 'aria-hidden': 'true' }); t.value = text; doc.body.append(t); t.select(); let ok = false; try { ok = doc.execCommand('copy'); } catch (e) { ok = false; } t.remove(); done(ok ? 'Copied' : 'Not allowed here'); }; try { root.navigator.clipboard.writeText(text).then(() => done('Copied'), by); } catch (e) { by(); } }
  function printAll() { closeDrawer(true); const box = $('tale'); if (G.from) { const f = doc.createDocumentFragment(); for (let i = 0; i < G.from; i++) f.append(turnOf(G.tale[i])); box.prepend(f); G.from = 0; $('older').hidden = true; } root.setTimeout(() => root.print(), 60); }
  function toFile() {
    const text = JSON.stringify({ game: '3MC adventure', version: 1, seed: G.seed, name: G.name, save: A.save(G.S), tale: { turns: G.tale, memory: G.T.memory ? G.T.memory() : null, aim: G.aim, dots: {}, char: G.char || null } }), a = el('a', '', null, { download: ('3mc ' + G.name + ' ' + G.view.land.name + ' day ' + G.view.day).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.json' });
    try { const u = root.URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.href = u; doc.body.append(a); a.click(); a.remove(); root.setTimeout(() => root.URL.revokeObjectURL(u), 4000); note('The tale is in a file.'); } catch (e) { note('This browser would not write the file.'); }
  }
  function fromFile(input, done) { const f = input.files && input.files[0]; input.value = ''; if (!f) return; const r = new root.FileReader(); r.onload = () => done(String(r.result)); r.onerror = () => note('That file could not be read.'); r.readAsText(f); }
  function loadTale(text) { const go = () => { try { const d = JSON.parse(text); if (!d || typeof d.save !== 'string') throw new Error('no tale'); const g = open({ seed: d.seed, name: String(d.name || 'The traveller').slice(0, 60), text: d.save, tale: d.tale }); play(g, false); keep(); note('The tale is back.'); } catch (e) { note('That file holds no tale of this game.'); } }; if (A) go(); else fetchAll().then(go, () => note('A part of the game did not come: ' + failed + '.')); }
  function toggle(name, on, go) { return el('button', 'plain switch', [el('span', '', name), el('b', '', on ? 'on' : 'off')], { 'aria-pressed': String(on), onclick: go }); }
  function setPage(b) {
    const again = () => { empty(b); setPage(b); }, sizes = ['Small', 'Middle', 'Large'], V = SET.voice; b.append(toggle('Guide', SET.guide, () => { SET.guide = !SET.guide; keepSet(); dress(); choices(); again(); b.querySelector('.switch').focus(); }), el('p', 'quiet', 'Shows the chance of each choice in per cent, and says each rule once, the first time it matters. It never changes a die.'));
    b.append(el('h3', '', 'Size of the words'), el('div', 'seg', sizes.map((s, i) => el('button', '', s, { 'aria-pressed': String(SET.size === i + 1), onclick: () => { SET.size = i + 1; keepSet(); dress(); again(); b.querySelectorAll('.seg button')[i].focus(); } })))); const q = quickOf(G); b.append(el('h3', '', 'This tale'), el('p', 'quiet', (q ? 'Quicksave: ' + quickAt(q) + '. ' : 'No quicksave yet. ') + 'The two stones on top save and load.' + (touch() ? '' : ' Keys, outside the line: S and L.')), el('div', 'ways', [act('Tell my tale', () => openDrawer('tale')), act('Save to a file', toFile), act('Load a tale from a file', () => $('gameFile').click()), act('Another traveller, another land', () => beginScreen()), act('Home', () => { root.location.href = 'index.html'; })]));
    const end = G.moves.find((m) => /^(tale:end|end:stop)$/.test(m.id)); if (end) b.lastChild.append(act('Let the tale end here', () => step(end.id)));
    if (VOICED) { const box = el('div', '', 'One moment\u2026'), d = el('details', '', [el('summary', '', V.on ? 'A second voice: on' : 'A second voice, on your own computer'), box], { open: V.on || null }), fill = () => needVoice().then((v) => v.panel(box, { V, keep: keepSet, lang: language, phone: touch() && Math.min(root.screen.width, root.screen.height) < 620, title: (s) => { d.firstChild.textContent = s; } }), () => { box.textContent = 'This part of the game did not come. Try again when you are online.'; }); d.addEventListener('toggle', () => { if (d.open) fill().then(() => d.scrollIntoView({ block: 'start' })); }, { once: true }); if (V.on) fill(); b.append(d); }
    b.append(el('p', 'quiet', G.refused ? 'This browser does not keep the tale. Save it to a file. Nothing is sent anywhere.' : 'Everything is kept in this browser only. Nothing is sent anywhere.'));
  }
  function needVoice() { if (root.VOICE3MC) return Promise.resolve(root.VOICE3MC); return new Promise((ok, no) => { const s = doc.createElement('script'); s.src = HERE + 'voice.js'; s.onload = () => (root.VOICE3MC ? ok(root.VOICE3MC) : no(new Error('voice'))); s.onerror = no; doc.head.append(s); }); }
  if (VOICED && SET.voice.on) needVoice().catch(() => { /* the game keeps its own words */ });
  let tired = false; const voiceOf = () => ({ kind: SET.voice.kind, url: SET.voice.url, model: SET.voice.model, lang: language() });

  /* ---------- 14. to the creator and back, when there are points to spend ---------- */
  function toCreator() {
    if (/^(fight|down|over)$/.test(G.view ? G.view.mode : '')) { note('Not in the middle of a fight. After it, the creator is open to you.'); return; }
    const whole1 = A.toCreator ? A.toCreator(G.S) : { character: (A.sheet(G.S) || {}).char }, c = Object.assign(JSON.parse(JSON.stringify((G.char && G.char.scores ? G.char : null) || {})), whole1.character || whole1); c.name = c.name || G.name; const now = readChar(get(KEY.char)), text = JSON.stringify({ game: '3MC \u00c6viternus Edition', version: 1, character: c }, null, 1);
    if (now && !blank(now) && now.name !== c.name) { let l = read(KEY.chars, []); if (!Array.isArray(l)) l = []; const t = get(KEY.char); if (!l.some((x) => x && x.text === t)) { let n = 1; l.forEach((x) => { n = Math.max(n, (parseInt(String(x && x.id).slice(1), 10) || 0) + 1); }); l.push({ id: 'c' + n, name: now.name || 'Unnamed', text: t }); put(KEY.chars, JSON.stringify(l)); } }
    keep(); if (!put(KEY.char, text) || !put(KEY.away, JSON.stringify({ id: G.id, name: c.name, level: c.level }))) { note('This browser keeps nothing, so the creator cannot take your character.'); return; } root.location.href = 'creator.html?from=adventure';
  }
  function fromCreator() {
    const a = read(KEY.away, null); if (!a || !a.id) return false; const c = readChar(get(KEY.char)); del(KEY.away); let g = null; try { g = take(a.id); } catch (e) { g = null; } if (!g) return false; let changed = false, why = ''; const set = A.fromCreator || A.setChar, same = !!c && c.level === a.level && (c.name === a.name || c.name === a.now), mid = /^(fight|down)$/.test((g.S && g.S.mode) || '');
    if (same && a.bad) why = 'Your hero was not finished in the creator, so your tale kept the one it had. Open Sheet to go back and finish.'; else if (same && mid) why = 'Not in the middle of a fight: your tale kept the hero it had. After the fight, open Sheet to change it.';
    else if (same && set) { try { changed = set.call(A, g.S, c, a.left) !== false; } catch (e) { changed = false; } } if (changed) { g.char = c; if (c.name) g.name = String(c.name).slice(0, 40); } play(g, false); if (changed) { look(); keep(); draw(true); toNew(true); note('Your character is back, with what you chose.'); } else if (why) note(why, null, 9000); return true;
  }

  /* ---------- 15. the sky in the windows follows the hour and the weather of the game ---------- */
  const SKY = { clear: 'clear', cloud: 'cloudy', rain: 'rain', storm: 'storm', wind: 'partly', fog: 'fog', heat: 'clear', cold: 'overcast', snow: 'snow', dust: 'overcast' }; let skyWas = '', skyTry = 0;
  function sky(v) {
    const s = root.SKY3MC; if (!s || !s.force || !s.views || !s.views.length) { if (skyTry++ < 20) root.setTimeout(() => sky(G && G.view), 500); return; } const h = v ? Math.floor((v.hour || 0) * 2) / 2 : 0, k = v ? [v.day, h, v.weather && v.weather.key].join() : ''; if (k === skyWas) return; skyWas = k;
    try { s.force(v ? { date: new Date(2001, 1, 12 + (v.day % 30), Math.floor(h), (h % 1) * 60), wx: SKY[v.weather && v.weather.key] || 'partly' } : {}); } catch (e) { /* the sky stays as it is */ }
  }

  /* ---------- 16. keys: 1 to 7 choose, letters go to the line, Esc closes ---------- */
  const isField = (e) => !!e && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) && !/^(button|checkbox|radio|file)$/.test(e.type || '');
  function keys(e) {
    if (G && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 's') { e.preventDefault(); quickSave(); return; }
    if (e.ctrlKey || e.altKey || e.metaKey || e.isComposing) return; const field = isField(e.target);
    if (G && !field && !e.shiftKey && !e.repeat && /^[sl]$/i.test(e.key)) { e.preventDefault(); if (e.key.toLowerCase() === 's') quickSave(); else quickLoad(); return; }          // outside a field: S saves, L loads
    if (e.key === 'Escape') { if (!$('hints').hidden) { LINE.value = ''; hints(null); e.preventDefault(); } else if (drawer) { closeDrawer(); e.preventDefault(); } else if (field) e.target.blur(); return; } if (!G || drawer || (field && e.target !== LINE)) return;
    if (/^[1-9]$/.test(e.key) && (!field || !LINE.value)) { if (nth(+e.key) || !field) e.preventDefault(); return; } if (field || G.view.mode === 'over') return;
    if (e.key.length === 1 && /[a-zA-Z\u00c0-\u00ff"']/.test(e.key) && !(e.shiftKey && e.key.toLowerCase() === 'l')) { LINE.focus({ preventScroll: true }); try { $('say').scrollIntoView({ block: 'nearest' }); } catch (x) { /* no matter */ } }
  }
  function lineKeys(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { const d = e.key === 'ArrowDown' ? 1 : -1; e.preventDefault(); if (shownHints.length && pastAt === past.length) choose(d); else if (d < 0 || pastAt < past.length) recall(d); else if (!LINE.value) hints(complete('')); return; }
    if (e.key === 'Tab' && !e.shiftKey && shownHints.length && LINE.value) { e.preventDefault(); fill(shownHints[Math.max(0, pickAt)]); }
  }

  /* ---------- 17. arrival ---------- */
  $('gear').append(icon('gear')); $('qSave').prepend(icon('save')); $('qLoad').prepend(icon('load')); $('qSave').onclick = quickSave; $('qLoad').onclick = quickLoad; $('send').append(icon('send')); $('dClose').append(icon('close')); dress();
  $('goOn').onclick = () => { const id = shelf().order[0]; wait($('goOn'), () => goOn(id)); }; $('walk').onclick = () => wait($('walk'), walk); $('choose').onclick = () => { fetchAll().then(folkList, () => {}); choosing($('pick').hidden); }; $('another').onclick = () => { $('seed').value = newSeed(); landLine(); }; let slow = 0; $('seed').oninput = () => { root.clearTimeout(slow); slow = root.setTimeout(landLine, 180); };
  $('enter').onclick = () => wait($('enter'), () => start($('seed').value, who ? who.char : null)); $('fromFile').onclick = () => $('charFile').click(); $('loadGame').onclick = () => $('gameFile').click(); $('gameFile').onchange = (e) => fromFile(e.target, loadTale);
  $('charFile').onchange = (e) => fromFile(e.target, (t) => { const c = readChar(t); if (!c) { note('That file holds no character of the creator.'); return; } who = { id: 'file', file: true, char: c, name: String(c.name || '').trim() || 'Unnamed', gist: aboutChar(c) }; folkList(); });
  $('older').onclick = older; $('gear').onclick = () => openDrawer('set'); $('tPlace').onclick = () => openDrawer('map'); $('tSelf').onclick = () => openDrawer('sheet'); $('dClose').onclick = () => closeDrawer(); $('veil').onclick = () => closeDrawer();
  $('say').onsubmit = (e) => { e.preventDefault(); const s = pickAt >= 0 ? shownHints[pickAt] : null; if (s && !whole(s)) fill(s); else say(s); }; LINE.oninput = () => { pastAt = past.length; typing(); }; LINE.onkeydown = lineKeys; LINE.onfocus = () => { if (LINE.value) typing(); if (touch()) $('game').classList.add('seated'); root.setTimeout(seat, 320); };
  LINE.onblur = () => root.setTimeout(() => { if (doc.activeElement !== LINE) { hints(null); $('game').classList.remove('seated'); } }, 160); if (root.visualViewport) root.visualViewport.addEventListener('resize', seat);
  doc.addEventListener('keydown', keys); root.addEventListener('popstate', () => { if (drawer) closeDrawer(true); }); root.addEventListener('resize', () => { if (G) room(); }); root.addEventListener('hashchange', () => { if (!G) beginScreen(); });
  try { root.history.scrollRestoration = 'manual'; } catch (e) { /* no matter */ } if (root.LANG3MC && root.LANG3MC.on) root.LANG3MC.on(() => { if (G) { G.T = teller(G.seed, G.T.memory ? G.T.memory() : null, G.S && G.S.salt); choices(); } });
  root.addEventListener('pageshow', (e) => { if (e.persisted && read(KEY.away, null) && A) fromCreator(); });
  // ---- for the first page: begin. It sends a player here with a wish: go on with a tale, or from its quicksave; an heir for a dead one; a hero to walk in with, or simply a walk; a tale from a file
  const wish = /^#(go|slot|heir|as|walk|file)\b=?([^&]*)/.exec(root.location.hash || ''); let wished = ''; try { wished = wish ? decodeURIComponent(wish[2]) : ''; } catch (e) { /* a broken address wishes for nothing */ }
  const goesOn = !!wish && /^(go|slot)$/.test(wish[1]);
  function grant() {
    const w = wish[1]; if (w === 'go' || w === 'heir') { goOn(wished); if (w === 'heir' && G && G.view.mode === 'over') anotherHero(); return; }
    if (w === 'slot') { goOn(wished.replace(/^\w+\./, '')); if (G && /^quick\./.test(wished)) quickLoad(); return; }
    if (w === 'file') { const t = tab.get('3mc.file'); tab.set('3mc.file', null); if (t) loadTale(t); else note('No file came with you. Give it here once more.'); return; }
    const l = read(KEY.chars, []), x = Array.isArray(l) ? l.find((y) => y && y.id === wished) : null, g = shelf().games[wished], c = w === 'as' ? readChar(wished === 'now' ? get(KEY.char) : x ? x.text : g ? g.char || read(KEY.tale + wished, {}).char : null) : null; if (!c) return walk();
    let s = gift || newSeed(); for (let i = 0; !gift && i < 60 && c.era && eraOf(s) !== c.era; i++) s = newSeed(); start(s, c);
  }
  // ---- for the first page: end
  const openNow = tab.get('adventure3mc.open'); beginScreen(); const back = read(KEY.away, null), here = back && back.id ? back.id : openNow;
  // the same tab comes back (a reload, or the way home from the creator): straight on, without a tap
  const hero1 = back && wish && wish[1] === 'as' && wished === 'now' ? readChar(get(KEY.char)) : null, home1 = !!hero1 && !!shelf().games[back.id] && hero1.name === back.name && hero1.level === back.level;
  if (wish && !home1 && !(back && back.id === wished && wish[1] === 'go')) wait(goesOn && shelf().order.length ? $('goOn') : $('walk'), grant);
  else if (here && shelf().games[here] && (!gift || gift === shelf().games[here].seed)) { $('begin').classList.add('coming'); fetchAll().then(() => { if (!fromCreator()) goOn(here); }, () => {}).then(() => $('begin').classList.remove('coming')); }
  else { const later = () => fetchAll().catch(() => {}); if (root.requestIdleCallback) root.requestIdleCallback(later, { timeout: 900 }); else root.setTimeout(later, 300); }
})();
