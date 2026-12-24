/* 3MC - open tables on the page for friends: the list that moves by itself, the seats, the host. The list and the line are live.js (LIVE3MC.lobby).
   No word of a stranger is ever shown: a table is announced in numbers and told in words of our own data; a player is called by the class; what one says is a ready-made line;
   an own move is one of a list; and a game that holds any other word is not taken. */
(function () {
'use strict';
const LIVE = window.LIVE3MC, WORDS = window.LIVETEXT3MC, GAME = 1, SEATS = 4, READY = 3, KEYV = 'coop3mc.tables', KEYO = 'coop3mc.live.own';
const T = {
  head: 'Open tables', about: 'Tables where anybody may sit down. One tap, and you play with people from anywhere.', show: 'Show the open tables', host: 'Open a table', hide: 'Close the list',
  honest: 'Public meeting points help the browsers find each other. They see your internet address and a scrambled greeting, never the game. The players at your table see your address too. Nothing is kept anywhere but in your browsers.',
  honest2: 'At an open table you sit down with people you do not know, and they will see your internet address too.',
  watching: 'Watching for open tables.', connecting: 'Looking for the meeting points\u2026', blocked: 'The meeting points cannot be reached right now. This page keeps trying.', none: 'No open table right now. Open one: it will show here for others.', open: ' open now.',
  sitAs: 'You sit down as ', made: 'a ready-made character', own: 'the character you chose', other: 'Another one', sitting: 'Sitting down\u2026', closed: 'That table just closed',
  why: { gone: 'That table just closed.', closed: 'That table just closed.', full: 'The last seat was just taken.', away: 'The host has sent this browser away from that table.', silent: 'That host does not answer. Try another table.', line: 'No direct line to that table came about. Try another one, or play by links with friends.' },
  mineT: 'Your table is open', theirT: 'You sit at an open table', back: 'Going back to the table\u2026', alone: 'It is in the list now. Keep this page open, and others will sit down.', shut: 'The table is closed to newcomers.', starts: 'The tale begins when you press Start, or by itself when every seat is taken.', waits: 'The tale begins when the host starts it, or by itself when every seat is taken.', stands: 'The host is away. You may start the tale.',
  start: 'Start the tale', seats: 'Seats', close: 'Close the table to newcomers', reopen: 'Open the table to newcomers', up: 'Stand up and leave', out: 'Send away', sure: 'Really? That browser cannot come back', free: 'a free seat', say: 'Say it', pick: 'say something', nobody: 'Nobody is here to hear it.',
  ownPick: 'What you do', ownAbout: 'At an open table the moves are ready-made. Your score decides how well it goes.', keep: ' is not here. The seat is kept for ten minutes.', lost: ' has left the seat. Anybody at the table may play this turn.', begins: 'The tale begins\u2026'
};
let X = null, B = null, C = null, P = null, $ = null, el = null, D = null, L = () => null, E = null, CLASSES = [], NAMES = null, PEOPLE = null, W = null, V = null, U = null, made = null, sitting = '', waiting = null, near = null, fullAt = 0, drawn = '';

// ---------- characters and names, all from the game's own data
const engine = () => E || (E = window.Engine3MC.make(window.RULES3MC));
function peoples() { if (!PEOPLE) { PEOPLE = new Set(['']); const p = window.CAMPAIGN_DATA.peoples; for (const k in p) p[k].peoples.forEach(x => PEOPLE.add(x.people)); } return PEOPLE; }
function ready(cls, level) { const p = engine().preset(cls, { level: level }); return p && p.level ? p : null; }
function classOf(input, c) {                      // the class it was made with; a character without a class is taken for the one of the base classes that is closest to it
  const r = input && input.character && typeof input.character === 'object' ? input.character : input, k = r && r.classes ? r.classes.apex || r.classes.advanced || r.classes.base : '', i = CLASSES.indexOf(k); if (i >= 0) return i;
  if (!near) near = window.RULES3MC.classes.filter(x => x.step === 'base').map(x => ({ i: CLASSES.indexOf(x.name), p: ready(x.name, 5) })).filter(x => x.p);
  const len = v => Math.sqrt(v.reduce((s, x) => s + x * x, 0)) || 1, vec = s => P.SCORES.map(n => Math.max(0, s[n] || 0)), a = vec(c.scores), la = len(a); let best = near[0], top = -1;
  near.forEach(x => { const b = vec(x.p.scores), s = a.reduce((t, v, j) => t + v * b[j], 0) / la / len(b) + (c.weapon && x.p.weapon === c.weapon ? 0.15 : 0); if (s > top) { top = s; best = x; } }); return best.i;
}
function seatOf(input, isMade) { const c = P.character(input), i = classOf(input, c), a = C.cut(c); a[0] = CLASSES[i]; if (a.length > 11 && !peoples().has(a[11])) a[11] = ''; return { c: i, l: c.level, x: C.cut(C.uncut(a)), made: isMade }; }
function hold(level) {                            // what this browser sits down with: the character it holds, else a ready-made one of the level of the table
  B.pickChar(); const s = B.at(), c = P.character(s.charIn); if (s.charSource !== 'none' && c.from !== 'default') return seatOf(s.charIn, false);
  const base = window.RULES3MC.classes.filter(x => x.step === 'base').map(x => x.name), want = Math.max(READY, Math.min(30, level || READY)); if (!made) made = base[Math.floor(Math.random() * base.length)];
  let p = ready(made, want); if (!p || p.level > want + 1) { const fit = base.map(n => ready(n, want)).filter(q => q && q.level === want); if (fit.length) p = fit[Math.floor(Math.random() * fit.length)]; } return seatOf({ character: p || ready('Rogue', READY) }, true);
}
const fitsSeat = d => { try { const c = C.uncut(d.x); return d.c < CLASSES.length && d.l <= 30 && c.level === d.l && c.name === CLASSES[d.c] && peoples().has(c.people || ''); } catch (e) { return false; } };
const fitsRow = r => r.langs >= 1 && r.langs <= C.LANGS && r.who.concat(r.take ? [r.take] : []).every(w => w[0] < CLASSES.length && w[1] <= 30);
function names(q) { const n = {}; return q.map(s => { const k = CLASSES[s.c] || 'Stranger', i = n[k] || 0; n[k] = i + 1; return WORDS.name(k, i); }); }
function build(sheet) {                            // the game of a table: the names by the classes, the characters as they came
  const n = names(sheet.q), who = i => Object.assign(C.uncut(sheet.q[i].x), { name: n[i] }); let g = C.start(String(sheet.s), n, who(0)); for (let i = 1; i < n.length; i++) g = C.join(g, i, who(i)); return g;
}
function plain(g) {                                // true when every word in a game is one of ours
  if (!NAMES) { NAMES = new Set(); CLASSES.forEach(c => { for (let i = 0; i < 4; i++) NAMES.add(WORDS.name(c, i)); }); }
  if (!/^\d{1,9}$/.test(g.s) || !g.n.every((n, i) => NAMES.has(n) && g.c[i] && g.c[i][0] === n && peoples().has(g.c[i][11] || '')) || g.m.some(m => m.c === 'own' && WORDS.moves.indexOf(m.t) < 0)) return false;
  return true;
}
const lands = new Map(); function land(seed, langs) { const k = seed + '|' + langs; let a = lands.get(k); if (!a) { const x = B.about(String(seed), langs); a = { name: x.start, era: x.era }; if (lands.size > 300) lands.clear(); lands.set(k, a); } return a; }
const and = l => X.and(l), whoText = w => CLASSES[w[0]] + ', level ' + w[1], mean = l => Math.max(1, Math.ceil(l.reduce((s, w) => s + w[1], 0) / l.length));

// ---------- the list. A row keeps its place from the first moment to the last; new ones come at the end; one that leaves stays, grey, until no finger and no focus is on it
let R = new Map(), pressed = false, shifted = 0, later = null, queue = [], unseen = new Set(), seenAt = 0;
function visit(on) { try { if (on) sessionStorage.setItem(KEYV, '1'); else sessionStorage.removeItem(KEYV); } catch (e) {} }
const chosen = () => { try { return sessionStorage.getItem(KEYV) === '1'; } catch (e) { return false; } };
function openList() {
  if (W) return; visit(true); U.box.hidden = false; U.shut.hidden = true; say(''); whoAmI(); seenAt = 0; state('connecting');
  W = LIVE.lobby.watch({ game: GAME, fits: fitsRow, onRows: rows, onStatus: state });
}
function closeList(keep) { if (!keep) visit(false); if (W) { W.close(); W = null; } queue = []; R.forEach(r => r.e.remove()); R.clear(); unseen.clear(); U.box.hidden = true; U.shut.hidden = false; U.news.hidden = true; count(); }
function state(s) { if (s === 'asleep') return; if (s === 'watching' && !seenAt) { seenAt = Date.now(); setTimeout(count, 1600); } X.put(U.state, s === 'watching' ? T.watching : s === 'blocked' ? T.blocked : T.connecting); count(); }
function count() { const n = [...R.values()].filter(r => !r.off).length; X.put(U.count, n ? n + T.open : W && seenAt && Date.now() - seenAt > 1500 ? T.none : ''); }
function say(t) { X.put(U.say, t); }
function whoAmI() { const h = hold(READY); U.who.textContent = ''; U.who.append(T.sitAs, el('b', '', WORDS.name(CLASSES[h.c], 0)), ', level ' + h.l + ' (' + (h.made ? T.made : T.own) + ').'); U.other.hidden = !h.made; }
function rowText(r) {
  const d = r.row, l = land(d.seed, d.langs), min = Math.floor((Date.now() - d.since) / 60000), all = d.who.concat(d.take ? [d.take] : []);
  X.put(r.a, r.off ? T.closed : l.name + ', ' + l.era); X.put(r.b, r.off ? '' : 'Level ' + mean(all) + ' \u00b7 ' + d.who.length + ' of ' + d.seats + ' seats taken \u00b7 ' + (d.play ? 'in play' : 'waiting' + (min < 1 ? '' : ' for ' + (min < 120 ? min + ' min' : Math.floor(min / 60) + ' hours'))));
  X.put(r.c, r.msg && !(r.off && r.msg === T.why.gone) ? r.msg : r.off ? '' : d.play ? 'You would go on as the ' + whoText(d.take) + '.' : 'At the table: ' + d.who.map(w => CLASSES[w[0]] + ' ' + w[1]).join(', ') + '.');
}
function add(d) { const e = X.btn('', 'way', () => tap(d.id)), r = { id: d.id, e: e, row: d, off: false, a: el('span', 'act'), b: el('span', 'lab'), c: el('span', 'lab who') }; e.append(r.a, r.b, r.c); e.dataset.id = d.id; R.set(d.id, r); rowText(r); U.list.insertBefore(e, U.news); return r; }
const busy = r => pressed || r.e.matches(':focus-visible'), below = e => e.offsetTop + 24 > U.list.scrollTop + U.list.clientHeight;
function newer() { unseen.forEach(id => { const r = R.get(id); if (!r || r.off || !below(r.e)) unseen.delete(id); }); const n = unseen.size; U.news.hidden = !n; if (n) X.put(U.news, n + ' new ' + (n === 1 ? 'table' : 'tables')); }      // the line for new rows that are out of sight
function rows(list) {
  if (!W) return; const now = new Map(list.map(d => [d.id, d])); if (!later) later = setTimeout(tidy, 2600);
  R.forEach(r => { const d = now.get(r.id); if (d) { r.row = d; if (r.off) { r.off = 0; r.e.style.height = ''; r.e.classList.remove('liveOff'); r.e.removeAttribute('aria-disabled'); } rowText(r); } else if (!r.off && r.id !== sitting) { r.off = Date.now(); r.e.style.height = r.e.offsetHeight + 'px'; r.e.classList.add('liveOff'); r.e.setAttribute('aria-disabled', 'true'); rowText(r); } }); newer();
  queue = list.filter(d => !R.has(d.id)); if (!R.size) queue.sort((a, b) => a.since - b.since); fill(); count();
}
function fill() {                                  // some at a time: each new row draws its land from the seed
  if (!queue.length || !W) return; let n = 0; while (queue.length && n < 6) { const d = queue.shift(); if (!R.has(d.id)) { add(d); if (Date.now() - seenAt > 4000) unseen.add(d.id); n++; } } newer(); count(); if (queue.length) setTimeout(fill, 40);
}
function tidy() {                                  // takes the grey rows away, when nobody is touching the list
  clearTimeout(later); later = null; if (!W) return; let more = false; R.forEach(r => { if (!r.off) return; if (busy(r) || Date.now() - r.off < 2400) { more = true; return; } const top = U.list.scrollTop, over = r.e.offsetTop + r.e.offsetHeight <= top + 1, h = r.e.offsetHeight + 10; r.e.remove(); R.delete(r.id); if (over) U.list.scrollTop = top - h; else shifted = Date.now(); });
  if (more) later = setTimeout(tidy, 900);
}
function tap(id) {
  const r = R.get(id); if (!r || sitting) return; if (r.off) { say(T.why.gone); return; } if (Date.now() - shifted < 450) return;      // the rows have just moved: this tap was meant for another one
  sit(r);
}
async function sit(r) {
  const w = W, d = r.row; sitting = d.id; say(T.sitting); r.msg = T.sitting; rowText(r); r.e.setAttribute('aria-busy', 'true'); const h = hold(d.take ? d.take[1] : mean(d.who)); let got = null, why = '';
  try { got = await w.sit(d.id, { mark: await LIVE.lobby.mark(own(), d), c: h.c, l: h.l }); } catch (e) { why = e.why || 'silent'; }
  sitting = ''; r.e.removeAttribute('aria-busy'); if (w !== W) return;
  if (!got) { const m = r.msg = T.why[why] || T.why.silent; say(m); rowText(r); rows(w.rows()); setTimeout(() => { if (r.msg === m) { r.msg = ''; rowText(r); } }, 6000); return; }      // the table can have left the list while we knocked
  if (X.shared()[got.name] && X.shared()[got.name].h) X.apart(got.name, {});      // a table that another tab of this browser holds: here sits somebody else
  say(''); closeList(true); X.save(got.name, { s: got.secret, m: 'live', q: got.ticket, me: { c: h.c, l: h.l, x: h.x }, n: null, t: null, g: null }); sitDown(got.name);
}
function own() { let k = B.get(KEYO); if (!k || !/^[0-9A-Za-z]{22}$/.test(k)) { k = LIVE.lobby.own(); B.set(KEYO, k); } return k; }      // a number of this browser. It never leaves it: a table only sees what is made from it and from that table

// ---------- a table: before the tale, everybody who sits there sees this
function sitDown(n) { X.fn.home(); V = null; waiting = null; fullAt = 0; drawn = ''; B.show(''); $('homeP').hidden = true; D.table.hidden = false; X.connect(n); view(); B.top(); }
async function hostTable(b) {
  if (b) b.disabled = true; B.note(''); const v = $('seed').value.trim(), seed = /^\d{1,9}$/.test(v) ? Number(v) : Math.floor(Math.random() * 1e9), h = hold(READY); let t;
  try { t = await LIVE.fresh(true); } catch (e) { if (b) b.disabled = false; B.note(X.T.noload); return; } if (b) b.disabled = false;
  closeList(true); X.save(t.name, { s: t.secret, k: t.key, h: 1, m: 'live', me: { c: h.c, l: h.l, x: h.x }, z: seed, n: SEATS }); sitDown(t.name);
}
function sheet(v) {                                // the seats have changed, or somebody came or went
  const l = L(), first = !V || !V.sheet || !v.sheet || V.sheet.r !== v.sheet.r; V = v; if (first && v.sheet) X.save(l.n, { t: v.sheet, q: v.mine >= 0 ? null : (X.all()[l.n] || {}).q || null });
  if (l.raw) l.peers = l.raw.map(TAB.clean); if (!l.k && waiting) begin(waiting);
  if (l.k && v.mine >= 0) { const s = B.at(), keep = [v.mine].concat(s.me.filter(i => i !== v.mine && v.sheet.q[i] && v.sheet.q[i].f)); if (s.g && s.me.join() !== keep.join()) { B.put({ me: keep, focus: s.st && keep.indexOf(s.st.turn) >= 0 ? s.st.turn : v.mine }); X.page.keep(); X.page.draw(); } }
  X.bar(); if (l.k) X.page.hands();
}
function full() { const l = L(); fullAt = Date.now(); setTimeout(() => { if (L() === l && fullAt && !l.k) begin1(); }, 1800); view(); }      // every seat is taken and everybody is here
function begin1() { const l = L(); let g = null; const s = l.h.start(t => { g = build(t); return C.key(g); }); if (!s || !g) return; l.k = C.key(g); X.save(l.n, { g: l.k, t: s }); enter(g, [s.q.findIndex(q => q.u === l.h.id())]); X.push(); }
function begin(x) {                                // the game of this table, and no other: the host has named it in the sheet of the seats
  const l = L(), s = V && V.sheet; if (!s || !s.p || V.mine < 0 || C.key(x) !== s.k) { waiting = x; l.k = null; X.save(l.n, { g: null }); return; } waiting = null; l.k = C.key(x); X.save(l.n, { g: l.k }); enter(x, [V.mine]);
}
function enter(g, me) { D.table.hidden = true; X.fn.enter(g, me, false); X.bar(); X.page.hands(); }
function no(why) { const l = L(); if (!l) return; const n = l.n; X.stop(); X.save(n, { m: 'links', q: null }); X.page.home(); B.note(T.why[why] || T.why.closed); if (chosen()) openList(); }
function view() {
  const l = L(), on = !!l && l.open && !l.k; D.table.hidden = !on; place(on); if (!on) return; const v = V, s = v && v.sheet, blocked = l.st === 'blocked';
  if (!l.host && (blocked || Date.now() - l.at > 45000) && (!v || v.mine < 0)) { no('line'); return; }
  const key = JSON.stringify([v, l.st, l.why, fullAt > 0]); if (key === drawn) return; drawn = key; X.put(D.tabT, l.host ? T.mineT : T.theirT); const line = D.tabL; line.textContent = '';
  if (s) { const a = land(s.s, s.l); line.append(el('b', '', a.name), ', ' + a.era + '. Level ' + mean(s.q.map(q => [q.c, q.l])) + '.'); }
  const here = v ? v.here.filter(Boolean).length : 0; X.put(D.tabN, blocked ? X.T.why[l.why] : !s || v.mine < 0 ? (l.st === 'connecting' ? T.connecting : T.back) : fullAt > 0 && s.q.length === s.n ? T.begins : !s.o ? T.shut + ' ' + (v.chief ? T.starts : T.waits) : v.host ? (s.q.length < 2 ? (v.listed ? T.alone : T.connecting) : T.starts) : v.chief ? T.stands : T.waits);
  const ul = D.tabQ; ul.textContent = ''; if (s) { const n = names(s.q); s.q.forEach((q, i) => { const li = el('li', 'card'), t = el('span'); t.append(el('b', '', n[i]), ', level ' + q.l + (i === v.mine ? ' (you)' : '') + (i === v.boss ? ', the host' : '') + (v.here[i] ? '' : ', away')); li.append(t); if (v.host && i !== v.boss) li.append(out(i, T.out)); ul.append(li); }); for (let i = s.q.length; i < s.n; i++) ul.append(el('li', 'small', T.free)); }
  const b = D.tabB; b.textContent = ''; if (s && v.chief) { const go = X.btn(T.start, '', begin1); go.disabled = here < 2; go.id = 'tabStart'; b.append(go); }
  if (s && v.host) { const r = el('div', 'row'); r.setAttribute('role', 'group'); r.setAttribute('aria-label', T.seats); [2, 3, 4].forEach(n => { const x = X.btn(n + ' seats', 'ghost', () => l.h.seats(n)); x.style.flex = '1'; x.setAttribute('aria-pressed', String(s.n === n)); x.disabled = n < s.q.length; r.append(x); }); b.append(r, X.btn(s.o ? T.close : T.reopen, 'ghost', () => l.h.shut(s.o === 1))); }
  b.append(X.btn(T.up, 'ghost', leave));
}
function leave() { const l = L(); if (!l) return; const n = l.n; if (l.h.up) l.h.up(); X.stop(); X.save(n, { m: 'links' }); X.page.home(); if (chosen()) openList(); }
function out(i, text) { const b = X.btn(text, 'ghost', () => { if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = T.sure; return; } const l = L(); l.h.out(i).then(a => { const e = X.all()[l.n]; X.save(l.n, { b: ((e && e.b) || []).concat(a).slice(-40) }); }); }); return b; }
function place(on) { const to = on ? D.table : D.live; if (D.say.parentNode !== to) { if (on) D.table.append(D.said, D.say); else D.live.insertBefore(D.said, D.more), D.live.insertBefore(D.say, D.more); } if (on) { D.say.hidden = false; if (D.pick.hidden) TAB.own(true); } }

// ---------- while the tale runs
const seatHere = i => !!(V && V.here[i]);
const TAB = {
  line(n, e, calls, ok) { const l = L(); l.at = Date.now(); const me = e.me || hold(READY); return LIVE.lobby.table(Object.assign({ name: n, secret: e.s, host: !!e.h, sheet: e.t || null, ticket: e.q || '', me: { c: me.c, l: me.l, x: me.x }, game: GAME, seed: e.z, langs: C.LANGS, seats: e.n || SEATS, lines: WORDS.lines.length, fits: fitsSeat, onTable: ok(sheet), onFull: ok(full), onNo: ok(no) }, calls)); },
  gone() { V = null; waiting = null; fullAt = 0; drawn = ''; D.table.hidden = true; place(false); D.said.textContent = ''; TAB.own(false); },
  clean(p) { const i = V && V.sheet ? V.sheet.q.findIndex(q => q.u === p.id) : -1; return { id: p.id, here: p.here, how: p.how, other: p.other, p: i >= 0 && V.sheet.p ? [i] : [], m: 'live' }; },
  mine: i => !V || V.mine < 0 || V.mine === i,      // my own seat, and not one whose turns I play
  where(i) { if (seatHere(i)) return 'here'; const q = V && V.sheet && V.sheet.q[i], p = q && L().peers.find(x => x.id === q.u); return p && p.how === 'lost' && !q.f ? 'lost' : ''; },
  plain: plain, begin: begin, no: no, view: view, host: hostTable, words: T.honest2,
  come(t, e) { X.stop(); X.hideDoor(); if (e && (e.k || e.q)) { X.save(t.name, { m: 'live' }); sitDown(t.name); return; } X.fn.home(); B.show(''); D.table.hidden = false; drawn = ''; X.put(D.tabT, X.T.doorT); D.tabL.textContent = ''; X.put(D.tabN, ''); D.tabQ.textContent = ''; const h = hold(READY), b = D.tabB; b.textContent = ''; b.append(X.btn('Sit down as ' + WORDS.name(CLASSES[h.c], 0) + ', level ' + h.l, '', () => { X.save(t.name, { s: t.secret, m: 'live', me: { c: h.c, l: h.l, x: h.x } }); sitDown(t.name); }), el('p', 'small', T.honest + ' ' + T.honest2)); try { history.replaceState(null, '', LIVE.address(t)); } catch (z) {} },
  heard(x, from) { const i = V && V.sheet ? V.sheet.q.findIndex(q => q.u === from) : -1; if (i < 0 || !WORDS.lines[x]) return; X.tell(WORDS.lines[x], names(V.sheet.q)[i]); if (document.hidden) X.sign(true); },
  speak() { const l = L(), x = Number(D.pick.value); if (!l || !WORDS.lines[x] || !V || V.mine < 0) return; if (!l.peers.some(p => p.here)) { X.tell(T.nobody); return; } if (l.h.say(x)) X.tell(WORDS.lines[x], names(V.sheet.q)[V.mine]); },
  own(on) {                                        // the words of an own move: typed among friends, picked at an open table
    D.word.hidden = on; D.pick.hidden = !on; X.put(D.say.querySelector('button'), on ? T.say : X.T.say); const t = $('ownText'), lab = t.closest('label'); lab.hidden = on; D.ownL.hidden = !on; if (on && $('own').hidden === false) { t.value = D.ownPick.value; X.put($('ownAbout'), T.ownAbout); }
  },
  more(box) {
    const l = L(), s = V && V.sheet, key = JSON.stringify(V); if (!s || D.more.dataset.key === key) return; D.more.dataset.key = key; box.textContent = ''; const n = names(s.q); if (V.host) { if (s.q.some(q => q.f)) box.append(X.btn(s.o ? T.close : T.reopen, 'ghost', () => l.h.shut(s.o === 1))); s.q.forEach((q, i) => { if (i !== V.boss && !q.f) box.append(out(i, T.out + ' ' + n[i])); }); } box.append(X.btn(T.up, 'ghost', leave));
  },
  hands() {                                        // instead of a link: nothing while the next player is here, else who may play the turn
    const s = B.at(), h = $('hand'); $('foot').hidden = true; const t = s.st.turn, n = s.st.names[t], q = V && V.sheet && V.sheet.q[t]; if (s.focus === t || !q || !s.me.length || seatHere(t) && s.me.indexOf(t) < 0) { h.hidden = true; return; } h.hidden = false; h.textContent = '';
    if (!q.f && s.me.indexOf(t) < 0) { h.append(el('p', '', n + T.keep)); return; } h.append(el('p', '', n + T.lost)); const d = el('div', 'stack'); d.append(X.btn(X.T.turnFor + n, '', () => { B.put({ me: s.me.indexOf(t) < 0 ? s.me.concat(t) : s.me, focus: t }); X.page.keep(); X.page.draw(); X.page.hands(); B.top(); })); h.append(d);
  }
};

function make() {
  const add = (id, tag, cls, text) => { const e = el(tag, cls, text); e.id = id; return e; }; U = {};
  U.card = add('tables', 'section', 'card'); U.shut = el('div'); U.shut.append(el('p', '', T.about), X.btn(T.show, '', openList), el('p', 'small', T.honest + ' ' + T.honest2)); U.shut.children[1].id = 'tabShow'; U.shut.children[1].style.width = '100%';
  U.box = add('tabBox', 'div'); U.box.hidden = true; U.state = add('tabState', 'p'); U.who = add('tabWho', 'p'); U.other = X.btn(T.other, 'ghost', () => { made = null; whoAmI(); }); U.other.id = 'tabOther'; U.host = X.btn(T.host, '', hostTable); U.host.id = 'tabHost'; const hide = X.btn(T.hide, 'ghost', () => closeList()); hide.id = 'tabHide';
  U.say = add('tabSay', 'p', 'best'); U.say.setAttribute('role', 'status'); U.count = add('tabCount', 'p'); U.count.setAttribute('aria-live', 'polite'); U.list = add('tabList', 'div', 'card tables'); U.list.setAttribute('role', 'group'); U.list.setAttribute('aria-label', T.head); U.news = X.btn('', '', () => { const r = R.get([...unseen][0]); if (r) U.list.scrollTo({ top: r.e.offsetTop - 8 }); }); U.news.id = 'tabNew'; U.news.hidden = true;
  const b = el('div', 'row'); b.id = 'tabRow'; b.append(U.host, U.other); U.list.append(U.count, U.news); U.box.append(U.state, U.who, b, U.list, U.say, hide); U.card.append(el('h2', '', T.head), U.shut, U.box); $('mineBox').parentNode.insertBefore(U.card, $('mineBox'));
  U.list.addEventListener('pointerdown', () => { pressed = true; }); const lift = () => { if (pressed) setTimeout(() => { pressed = false; }, 80); }; ['pointerup', 'pointercancel', 'blur'].forEach(n => window.addEventListener(n, lift)); U.list.addEventListener('scroll', newer);
  setInterval(() => { if (W && !document.hidden) R.forEach(r => { if (!r.off) rowText(r); }); }, 15000); setInterval(() => { const l = L(); if (l && l.open && !l.k) view(); }, 5000);
  // the table itself
  D.table = add('table', 'section', 'card hand'); D.table.hidden = true; D.tabT = el('p', 'big'); D.tabL = el('p'); D.tabN = add('tabNow', 'p'); D.tabN.setAttribute('role', 'status'); D.tabQ = el('ul', 'seats'); D.tabB = el('div', 'stack'); D.table.append(D.tabT, D.tabL, D.tabN, D.tabQ, D.tabB); $('choice').parentNode.insertBefore(D.table, $('choice'));
  D.pick = add('livePick', 'select'); D.pick.setAttribute('aria-label', T.pick); WORDS.lines.forEach((t, i) => { const p = el('option', '', t); p.value = i; D.pick.append(p); }); D.say.insertBefore(D.pick, D.say.firstChild); D.pick.hidden = true;
  D.ownL = el('label'); D.ownPick = add('ownPick', 'select'); WORDS.moves.forEach(t => { const p = el('option', '', t); p.value = t; D.ownPick.append(p); }); D.ownL.append(el('span', '', T.ownPick), D.ownPick); D.ownL.hidden = true; const lab = $('ownText').closest('label'); lab.parentNode.insertBefore(D.ownL, lab); D.ownPick.onchange = () => { $('ownText').value = D.ownPick.value; };
  $('moves').addEventListener('submit', () => { const l = L(); if (l && l.open) $('ownText').value = D.ownPick.value; }, true);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && W) whoAmI(); });
}
window.COOPTABLES3MC = { TEXT: T, attach(x) { X = x; B = x.B; C = x.C; P = x.P; $ = x.$; el = x.el; D = x.D; L = x.live; CLASSES = window.RULES3MC.classes.map(c => c.name); if (!window.Engine3MC || !LIVE.lobby) return null; make(); setTimeout(() => { if (chosen() && !L() && !$('home').hidden) openList(); }, 0); return TAB; }, build: build, plain: plain, names: names };
})();
