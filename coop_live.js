/* 3MC - live play on the page for friends. It lays its own steps around the functions of coop_page.js; the game, its rules and its links stay what they are.
   The line itself is live.js. What a friend sends is read by the game's own reader, exactly as a link is, and everything is shown as text, never as markup. */
(function () {
'use strict';
const LIVE = window.LIVE3MC, KEYL = 'coop3mc.live.v1', KEYT = 'coop3mc.live.tab', KEYG = 'coop3mc.games.v1', KEPT = 24, SAID = 30;
const T = {
  live: 'Play live (one link)', liveLab: 'Send one link, once. After that every screen moves by itself.',
  links: 'Play by links (one for each turn)', linksLab: 'You send a new link after each turn. It works on every network.',
  how: '4. How to play', whoSits: 'who can sit down', friends: 'Friends only (one link)', everyone: 'Open to everyone', table: 'Open a table', tableLab: 'It shows in the list of open tables until every seat is taken. No typed name is shown there.',
  honest: 'Before the first connection: public meeting points help the browsers find each other. They see your internet address and a scrambled greeting, never the game. Your friends\u2019 browsers see your address too. Nothing is kept anywhere but in your browsers. Some work, school and mobile networks block a direct line. The links still work there.',
  wait: 'Getting ready\u2026', noload: 'A part of the page could not be loaded. Reload the page, or play by links.',
  doorT: 'You are invited to a live game', doorA: 'Press the button, then pick your name. Every screen moves by itself, and this link stays the same for the whole game.',
  doorTab: 'This table is open in another tab of this browser.', here: 'Go on in this tab', other1: 'Join here as somebody else', aside: 'That table goes on in another tab of this browser.',
  doorWait: 'Nobody who has the game is here yet. This page waits, and goes on by itself when a friend opens the game.', doorBlocked: 'Ask your friend for a link of the turn instead. It holds the whole game and works on every network.',
  odd: 'Somebody is there, but your link does not fit. Ask for the link again, and copy all of it.',
  connecting: 'Looking for the meeting points\u2026', waiting: 'Nobody else is here yet.', alone: 'Nobody else is here now.', liveNow: 'Live.', lost: 'The line is broken. This page tries again by itself.',
  why: {
    webrtc: 'This browser does not allow a direct line. The links still work.', load: 'A part of the page could not be loaded. Reload the page. The links still work.', meeting: 'No meeting point answers: this network may block them. This page keeps trying, and the links still work.',
    direct: 'You found each other, but this network does not allow a direct line. This page keeps trying, and the links still work.', full: 'Four browsers are at this table already, and it holds no more.', away: 'The host has sent this browser away from the table.'
  },
  other: 'A friend has another version of this page. Reload both pages.', kept: 'Your moves are kept on this device. They go over by themselves when you both have this page open.',
  linkT: 'Send this one link to your friends', linkA: 'Once is enough. It is the same link for everybody and for the whole game.', linkB: 'Keep this page open until they are in. After that every browser has the game.',
  close: 'Close the table to newcomers', reopen: 'Open the table to newcomers', closed: 'The host has closed that table to newcomers.', again: 'Play live again', offer: 'Play live from here (one link)', toLinks: 'Change this game to links', byLinks: 'This game goes by links now: the turn travels in a link.', listens: 'This page still listens. If the host goes live again, it follows.',
  say: 'Say', sayTo: 'say something to the others', more: 'This table', leave: 'Stop playing live here', asLink: 'Send the turn as a link instead', turnFor: 'Play this turn for ', heldYou: ' (you play the turns)', held: ' (a friend plays the turns)', who: 'Who are you?', look: 'I only look',
  same: 'Two moves were made for {name} at the same moment. This one counts: ', took: ' was taken by a friend a moment before you. Choose another name.', bad: 'Something came in that this page cannot read. Your game is unchanged.'
};
let B = null, C = null, P = null, $ = null, el = null, fn = null, L = null, D = null, title = '', mark = false, asking = false, TAB = null;      // L: the live table in hand. TAB: coop_tables.js, for tables that are open to everyone
const and = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);

// ---------- what this browser keeps for its live tables: the secret, the key it is known by, the game, how it is played
let mem = null, own = {}; try { own = JSON.parse(sessionStorage.getItem(KEYT)) || {}; } catch (e) {}      // own: the tables at which this tab sits as somebody else than the first tab of this browser
function shared() { let s = null; try { s = JSON.parse(B.get(KEYL)); } catch (e) {} return s && typeof s === 'object' && !Array.isArray(s) ? s : mem || {}; }
const all = () => Object.assign(shared(), own), second = n => !!own[n];
function apart(n, x) { own[n] = Object.assign({ w: Date.now() }, x); try { sessionStorage.setItem(KEYT, JSON.stringify(own)); } catch (e) {} }
// is this table open in another tab of this browser? The tab that sits there holds a lock with its name, which the browser itself answers for, also when that tab sleeps; and the tabs can talk to each other. Nobody outside hears it
let wire = null; const LOCK = n => KEYT + '.' + n;
try { wire = new BroadcastChannel(KEYT); wire.addEventListener('message', e => { const d = e.data; if (!d || !L || second(L.n)) return; if (d.ask === L.n) wire.postMessage({ here: L.n }); else if (d.leave === L.n) { fn2.home(); B.note(T.aside); } }); } catch (e) {}
function hold(n) { let done = false, free = null; if (!second(n)) try { navigator.locks.request(LOCK(n), { mode: 'shared' }, () => (done ? undefined : new Promise(ok => { free = ok; }))).catch(() => {}); } catch (e) {} return () => { done = true; if (free) free(); }; }
async function elsewhere(n) {
  const held = async () => (await navigator.locks.query()).held.some(l => l.name === LOCK(n)); let h = null; try { h = await held(); } catch (e) {} if (h === false) return false; if (!wire) return h === true;
  return new Promise(ok => { const f = e => { if (e.data && e.data.here === n) end(true); }, end = x => { wire.removeEventListener('message', f); clearTimeout(t); clearInterval(c); ok(x); }, t = setTimeout(() => end(h === true), h ? 1500 : 700), c = h ? setInterval(() => held().then(x => { if (!x) end(false); }, () => {}), 200) : 0; wire.addEventListener('message', f); wire.postMessage({ ask: n }); });      // a page that is just being loaded again can still hold its own old lock for a moment
}
function save(n, x) {
  const s = second(n) ? own : shared(), e = s[n] && typeof s[n] === 'object' ? s[n] : (s[n] = {}); for (const k in x) { if (x[k] === null) delete e[k]; else e[k] = x[k]; } e.w = Date.now(); if (s === own) { apart(n, e); return e; }
  Object.keys(s).sort((a, b) => (s[b].w || 0) - (s[a].w || 0)).slice(KEPT).forEach(k => { delete s[k]; }); mem = s; B.set(KEYL, JSON.stringify(s)); return e;
}
function ofGame(k) { const s = all(); return Object.keys(s).filter(n => s[n] && s[n].g === k && s[n].s).sort((a, b) => (s[b].w || 0) - (s[a].w || 0))[0] || null; }

// ---------- small parts of the page
function btn(text, cls, f) { const b = el('button', cls || '', text); b.type = 'button'; b.onclick = () => f(b); return b; }
function way(b, act, lab) { b.textContent = ''; b.append(el('span', 'act', act), el('span', 'lab', lab)); return b; }
function put(e, text) { if (e.textContent !== text) e.textContent = text; }
function copyTo(b, text) {
  const was = b.dataset.was || (b.dataset.was = b.textContent), done = w => { b.textContent = w; setTimeout(() => { b.textContent = was; }, 1800); };
  const plain = () => { let t = b.parentNode.querySelector('textarea'); if (!t) { t = el('textarea'); t.readOnly = true; t.setAttribute('aria-label', 'the link'); b.parentNode.append(t); } t.value = text; t.focus(); t.select(); done('Select it and copy'); };
  try { navigator.clipboard.writeText(text).then(() => done('Copied'), plain); } catch (e) { plain(); }
}
const link = () => B.base() + LIVE.address({ name: L.n, secret: L.s });
function invite(box, head, more) {                // the box with the one link
  box.textContent = ''; box.append(el('p', 'big', head)); more.forEach(t => { if (t) box.append(el('p', '', t)); }); const s = el('div', 'stack'), url = link(), g = B.at().g;
  const text = 'Play with us live! It is a short tale' + (g ? ' for ' + g.n.length + ' friends' : '') + '. Open this link and keep it: it is the same one for the whole game.';
  if (navigator.share) { const a = btn('Share the link', '', () => { try { navigator.share({ title: '3MC: play with friends', text: text, url: url }).catch(() => {}); } catch (e) {} }); a.dataset.do = 'share-live'; s.append(a); }
  const b = btn('Copy the link', navigator.share ? 'ghost' : '', x => copyTo(x, url)); b.dataset.do = 'copy-live'; const c = btn('Copy as text', 'ghost', x => copyTo(x, text + '\n' + url)); c.dataset.do = 'text-live'; s.append(b, c); box.append(s); return s;
}

// ---------- the line
const mine = () => { const s = B.at(); return { p: s.me.slice(), y: L ? L.stand.filter(i => s.me.indexOf(i) >= 0) : [], m: L && L.links ? 'links' : 'live' }; };      // who plays here, for the others. y: the names it only stands in for, while their owner is away
function connect(n) {
  const e = all()[n]; stop(); L = { n: n, s: e.s, k: e.g || null, host: !!e.h, open: LIVE.isOpen(n), peers: [], st: 'connecting', why: '', odd: '', links: false, force: false, no: {}, bad: 0, last: '', stand: Array.isArray(e.y) ? e.y.slice(0, 4) : [], free: () => {}, h: null }; const me = L;
  const ok = f => (...a) => { if (L === me) f(...a); };
  const calls = { key: e.k, away: e.b, onKey: k => save(n, { k: k }), onPeers: ok(peers), onState: ok(take), onSay: ok(heard), onStatus: ok((st, x) => { L.st = st; L.why = x.why; L.odd = x.odd; if (x.why === 'away') { save(n, { m: 'links' }); if (L.open && TAB) { TAB.no('away'); return; } } bar(); fn2.hands(); }) };
  L.h = L.open ? TAB.line(n, e, calls, ok) : LIVE.open(Object.assign({ game: n, secret: e.s, me: mine(), max: 4, onNote: ok((x, from) => { if (x && x.no === 'closed' && from === LIVE.hostOf(n) && !L.host) { save(n, { m: 'links' }); fn2.home(); B.note(T.closed); } }) }, calls));
  L.free = hold(n); if (wire && !second(n)) wire.postMessage({ leave: n }); if (L.k) push(null); address(); bar();
}
function stop() { if (!L) return; const l = L; L = null; l.free(); if (l.h) l.h.leave(); if (TAB) TAB.gone(); bar(); }
function address() { if (L && !L.links) try { history.replaceState(null, '', LIVE.address({ name: L.n, secret: L.s })); } catch (e) {} }
function push(to) {                                // the game in hand goes to everybody, or to those named (null = to nobody: it is only kept for those who come)
  const s = B.at(), l = L; if (!l || !s.g || C.key(s.g) !== l.k) return; const g = s.g; C.toText(g).then(t => { if (L !== l || B.at().g !== g) return; l.last = t; if (!to) l.h.send(t, 'game', to); else { l.h.send(t, 'game', null); to.forEach(id => l.h.send(t, 'game', id)); } });
}
const hostHere = () => L.peers.find(p => p.here && p.id === LIVE.hostOf(L.n));
function clean(p) { if (L.open) return TAB.clean(p); const s = B.at(), n = s.g ? s.g.n.length : 4, m = p.me && typeof p.me === 'object' ? p.me : {}, seats = l => (Array.isArray(l) ? l : []).filter((i, k, a) => Number.isInteger(i) && i >= 0 && i < n && a.indexOf(i) === k); return { id: p.id, here: p.here, how: p.how, other: p.other, p: seats(m.p), y: seats(m.y), m: m.m === 'links' ? 'links' : 'live' }; }
function peers(list) {
  L.raw = list; L.peers = list.map(clean); guard(); const h = hostHere(); if (h && !L.host) { const was = L.links; L.links = h.m === 'links'; if (was !== L.links) { if (L.links) tell(T.byLinks); fn2.makeLink(); } }
  giveBack(); bar(); who(); fn2.hands();
}
function standIn(i) {                              // this browser plays for somebody who is away, until that one is back
  const s = B.at(); if (L.stand.indexOf(i) < 0) { L.stand.push(i); save(L.n, { y: L.stand }); } B.put({ me: s.me.concat(i), focus: i }); fn2.keep(); fn2.draw(); fn2.hands(); B.top();
}
function giveBack() {                              // the owner of a name is back: it is his again. When two stand in for the same one, one of them stays
  const s = B.at(), l = L.stand.filter(i => L.peers.some(p => p.here && p.p.indexOf(i) >= 0 && (p.y.indexOf(i) < 0 || p.id < L.h.id()))); if (!l.length || !s.g) return;
  L.stand = L.stand.filter(i => l.indexOf(i) < 0); save(L.n, { y: L.stand.length ? L.stand : null }); const me = s.me.filter(i => l.indexOf(i) < 0); B.put({ me: me, focus: s.st && me.indexOf(s.st.turn) >= 0 ? s.st.turn : me.length ? me[0] : -1 }); fn2.keep(); fn2.draw(); fn2.makeLink();
}
function next() {                                  // two names in this browser, and one of them only stands in: nothing has to be passed on
  const s = B.at(); if (!s.st || s.st.phase === 'end' || s.focus === s.st.turn || s.me.indexOf(s.st.turn) < 0 || !L.open && L.stand.indexOf(s.st.turn) < 0 && L.stand.indexOf(s.focus) < 0) return;
  B.put({ focus: s.st.turn }); fn2.keep(); fn2.draw(); fn2.hands(); B.top();
}

// ---------- what comes from a friend: read, compared, put together
const better = (a, b) => (a.m.length !== b.m.length ? a.m.length > b.m.length : C.pack(a) < C.pack(b));      // the same answer on every device
function take(text, from, kind) {
  if (kind !== 'game' || typeof text !== 'string' || text === L.last) return; let x; try { x = C.read(text).game; } catch (e) { L.bad++; if (L.bad === 2) tell(T.bad); return; }
  const s = B.at(), k = C.key(x);
  if (L.open && !TAB.plain(x)) return;             // at an open table every word must come from our own lists
  if (!L.k) {                                      // the first time: the game comes in at the door. If this browser had it already, by links, the two are compared
    L.k = k; save(L.n, { g: k }); if (L.open) { TAB.begin(x); return; } const r = B.record(k); let old = null; if (r && !second(L.n)) try { old = C.unpack(r.t); } catch (e) {} hideDoor(); fn.enter(old || x, old && Array.isArray(r.me) ? r.me : [], false); if (old) settle(old, x, from); else push(null); after(); return;
  }
  if (k !== L.k || !s.g || C.key(s.g) !== k || asking) return; settle(s.g, x, from);
}
function settle(mineG, x, from) {
  const how = C.relate(mineG, x), at = how.at;
  if (how.how === 'same') return;
  if (how.how === 'newer') { apply(x); pass(from); return; }
  if (how.how === 'older') { push([from]); return; }
  if (how.how === 'join') { apply(C.merge(mineG, x)); push(); return; }
  if (at < 0) {                                    // two characters for one player
    if (mineG.m.length || x.m.length) { if (better(x, mineG)) { apply(x); pass(from); } else push([from]); return; }
    const c = mineG.c.map((a, i) => { const b = x.c[i]; return a && b ? (JSON.stringify(a) <= JSON.stringify(b) ? a : b) : a || b; }), g = Object.assign({}, mineG, { c: c }), s = B.at(), gone = s.me.filter(i => JSON.stringify(c[i]) !== JSON.stringify(mineG.c[i]));
    if (gone.length) B.put({ me: s.me.filter(i => gone.indexOf(i) < 0) }); apply(g); push(); if (gone.length) B.note(g.n[gone[0]] + T.took); return;
  }
  const winner = better(x, mineG) ? x : mineG, drop = mineG.m.length - at;
  if (winner === mineG) { push([from]); return; }
  if (drop > 1) { const t = C.pack(x); if (L.no[t] || asking) return; L.no[t] = 1; asking = true; B.ask2('Two versions of this game.', 'On this device: ' + C.moveLine(mineG, at + 1) + ' ' + B.moves(mineG), 'From a friend: ' + C.moveLine(x, at + 1) + ' ' + B.moves(x), 'Keep the one on this device', 'Take the one of your friend', mineG, x, B.at().me); return; }
  apply(x); pass(from); tell(T.same.replace('{name}', moverAt(x, at)) + C.moveLine(x, at + 1));
}
function moverAt(g, i) { const st = C.replay(Object.assign({}, g, { m: g.m.slice(0, i) })); return st.names[st.turn] || ''; }
function pass(from) { push(L.peers.filter(p => p.here && p.id !== from).map(p => p.id)); }      // for a friend that the sender cannot reach
function apply(x) {                                // the new state on the page, without a jump
  const was = [].map.call($('lines').children, e => e.textContent), before = B.at(), started = !before.st && C.full(x), turn = before.st ? before.st.turn : -1; B.put({ g: x });
  const s = B.at(), on = s.st && s.me.indexOf(s.st.turn) >= 0; B.put({ focus: on ? s.st.turn : s.me.indexOf(s.focus) >= 0 ? s.focus : s.me.length ? s.me[0] : -1 }); fn2.keep(); fn2.draw(); fn2.makeLink();
  if (started) B.top(); else { const kids = [].slice.call($('lines').children); let i = 0; while (i < was.length && kids[i] && kids[i].textContent === was[i]) i++; kids.slice(i).forEach(e => e.classList.add('liveNew')); }
  if (document.hidden) sign(true);
  else if (on && turn !== s.st.turn && !started && !typing()) { const e = $('turnT'); try { const y = e.getBoundingClientRect().top - 180; if (y < 0 || y > innerHeight * 0.6) window.scrollBy({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } catch (x2) {} }
}
const typing = () => { const a = document.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); };
function sign(on) { if (mark === on) return; mark = on; if (on) title = document.title; document.title = on ? '\u25cf ' + title : title; }

// ---------- the bar at the top: who is here, whose turn it is, a line to say something
function where(i) {                                // 'you', 'here', 'lost' (the line broke), '' (away) or 'held' (away, and somebody here plays the turns)
  const s = B.at(); if (s.me.indexOf(i) >= 0) return (L.open ? TAB.mine(i) : L.stand.indexOf(i) < 0) ? 'you' : 'held'; if (L.open) return TAB.where(i); const p = L.peers.filter(x => x.p.indexOf(i) >= 0);
  return p.some(x => x.here && x.y.indexOf(i) < 0) ? 'here' : p.some(x => x.here) ? 'held' : p.some(x => x.how === 'lost') ? 'lost' : '';
}
const real = p => p.p.filter(i => p.y.indexOf(i) < 0);      // the names of a friend, without those he only stands in for
function bar() {
  if (!D) return; const s = B.at(); D.live.hidden = !(L && s.g); offer(); if (TAB) TAB.view(); if (!L || !s.g) return door(); D.say.hidden = !L.open && !L.peers.some(p => p.here); const n = s.g.n, by = { you: [], here: [], lost: [], held: [], '': [] }; n.forEach((x, i) => { const w = where(i); by[w].push(x + (w === 'you' ? ' (you)' : w === 'held' ? (s.me.indexOf(i) >= 0 ? T.heldYou : T.held) : '')); });
  const nameless = L.peers.filter(p => p.here && !p.p.length).length, here = by.you.concat(by.here); let t = here.length ? 'Here: ' + and(here) + '.' : '';
  if (s.st && !s.me.length) t += ' You look on.'; if (nameless) t += ' ' + (s.st ? (nameless === 1 ? 'One more looks on.' : nameless + ' more look on.') : nameless === 1 ? 'One more has not picked a name yet.' : nameless + ' more have not picked a name yet.');
  const free = C.free(s.g), out = by[''].filter(x => free.every(i => n[i] !== x)).concat(by.held), un = free.filter(i => where(i) !== 'you').map(i => n[i]);
  if (by.lost.length) t += ' The line to ' + and(by.lost) + ' is broken.'; if (out.length) t += ' Not here: ' + and(out) + '.'; if (un.length) t += ' Still to join: ' + and(un) + '.';
  put(D.who, t.trim()); const over = s.st && s.st.phase === 'end';
  put(D.now, (L.links ? T.byLinks : L.st === 'live' ? T.liveNow : L.st === 'waiting' ? (L.peers.length ? T.alone : T.waiting) : L.st === 'connecting' ? T.connecting : L.st === 'lost' ? T.lost : T.why[L.why] || '') + (s.st && !over ? ' It is the turn of ' + s.st.names[s.st.turn] + '.' : over ? ' The tale is over.' : ''));
  put(D.how, L.peers.some(p => p.other) ? T.other : L.links ? (L.host ? '' : T.listens) : (L.st === 'waiting' || L.st === 'lost') && s.st && !over ? T.kept : ''); more();
}
function more() {
  if (L.open) return TAB.more(D.btns); const s = B.at(), key = [L.n, L.links, L.host, L.st === 'blocked', L.peers.filter(p => p.here).map(p => p.id + real(p)).join()].join('|'); if (D.more.dataset.key === key) return; D.more.dataset.key = key; const b = D.btns; b.textContent = '';
  b.append(btn('Copy the one link', 'ghost', x => copyTo(x, link()))); if (L.host && !L.links) { const shut = !!(all()[L.n] || {}).c; b.append(btn(T.toLinks, 'ghost', toLinks), btn(shut ? T.reopen : T.close, 'ghost', () => newcomers(shut))); }
  if (L.host) L.peers.filter(p => p.here).forEach(p => { const l = real(p), who = l.length && s.g ? and(l.map(i => s.g.n[i])) : 'the one without a name', x = btn('Send away ' + who, 'ghost', () => { if (!x.dataset.sure) { x.dataset.sure = '1'; x.textContent = 'Really send away ' + who + '? That browser cannot come back.'; return; } L.h.away(p.id).then(ok => { if (ok) { const e = all()[L.n]; save(L.n, { b: (e.b || []).concat(p.id).slice(-20) }); tell('You have sent away ' + who + '.'); } }); }); b.append(x); });
  b.append(btn(T.leave, 'ghost', () => { save(L.n, { m: 'links' }); stop(); fn2.draw(); fn2.makeLink(); }));
}
function tell(text, name) { const p = el('p', name ? '' : 'small'); if (name) p.append(el('b', '', name + ': '), text); else p.append(text); D.said.append(p); while (D.said.children.length > SAID) D.said.firstChild.remove(); D.said.scrollTop = D.said.scrollHeight; }
function heard(x, from) { if (L.open) return TAB.heard(x, from); const p = L.peers.find(q => q.id === from), s = B.at(); if (typeof x !== 'string') return; const l = p ? real(p) : []; tell(x, l.length && s.g ? and(l.map(i => s.g.n[i])) : 'Somebody'); if (document.hidden) sign(true); }
function speak() { if (L && L.open) return TAB.speak(); const s = B.at(), t = LIVE.words(D.word.value); if (!t || !L) return; if (!L.peers.some(p => p.here)) { tell('Nobody is here to hear it.'); return; } if (L.h.say(t)) { const l = s.me.filter(i => L.stand.indexOf(i) < 0); tell(t, l.length && s.g ? and(l.map(i => s.g.n[i])) : 'You'); D.word.value = ''; } }

// ---------- live, by links, and back
function start() {                                 // this game goes live: at the table it had, or at a new one
  const s = B.at(), k = C.key(s.g), n = ofGame(k); B.note(''); if (n) { save(n, { m: 'live' }); connect(n); fn2.draw(); return Promise.resolve(true); }
  return LIVE.fresh(false).then(t => { const now = B.at(); if (!now.g || C.key(now.g) !== k) return false; save(t.name, { s: t.secret, k: t.key, g: k, m: 'live', h: 1 }); connect(t.name); fn2.draw(); return true; }, () => { B.note(T.noload); return false; });
}
function guard() {                                 // the host has closed the table: whoever was not here before is asked to go, and sent away when nothing happens
  if (!L.host || L.open) return; const e = all()[L.n]; if (!e || !e.c) { return; } L.peers.forEach(p => { if (!p.here || e.c.indexOf(p.id) >= 0) return; L.h.note({ no: 'closed' }, p.id); const l = L; setTimeout(() => { const q = L === l && L.peers.find(x => x.id === p.id), n = all()[l.n]; if (q && q.here && n && n.c && n.c.indexOf(p.id) < 0) l.h.away(p.id); }, 8000); });
}
function newcomers(open) { save(L.n, { c: open ? null : L.peers.filter(p => p.here || p.p.length).map(p => p.id) }); D.more.dataset.key = ''; bar(); }
function toLinks() { L.links = true; save(L.n, { m: 'links' }); L.h.me(mine()); const l = L; bar(); setTimeout(() => { if (L === l) { stop(); fn2.draw(); fn2.makeLink(); } }, 400); }
function offer() {                                 // the button that takes a game by links to a live line: for the one who made it, and for everybody whose game was live before
  const s = B.at(), can = !!s.g && !L && !(s.st && s.st.phase === 'end') && (s.me.indexOf(0) >= 0 || !!ofGame(C.key(s.g))); D.offer.hidden = !can; if (can) put(D.offerT, ofGame(C.key(s.g)) ? T.again : T.offer);
}

// ---------- the door: a live link was opened, and the game is not here yet
let invited = null;
function door() { if (!D) return; const on = !!invited; D.door.hidden = !on; if (!on) return; D.doorGo.hidden = !!L; D.doorA.hidden = !!L || !D.doorTab.hidden; put(D.doorNow, !L ? '' : L.odd === 'secret' ? T.odd : L.st === 'connecting' ? T.connecting : L.st === 'blocked' ? T.why[L.why] + ' ' + (L.why === 'away' ? '' : T.doorBlocked) : L.st === 'live' ? T.liveNow : T.doorWait); }
function hideDoor() { invited = null; D.door.hidden = true; }
const address0 = t => { try { history.replaceState(null, '', LIVE.address(t)); } catch (e) {} };
function showDoor(t, on, tab) {                    // tab: the way on when the table is open in another tab: here instead of there, or here as one more person
  stop(); fn2.home0(); invited = t; B.show(''); D.door.hidden = false; D.doorTab.hidden = D.doorTwo.hidden = !tab; D.doorIn.hidden = !!tab; if (tab) { D.doorTwo.firstChild.onclick = tab.here; D.doorTwo.lastChild.onclick = tab.other; } address0(t); if (on) { save(t.name, { s: t.secret, m: 'live' }); connect(t.name); } door(); B.top();
}

// ---------- a friend whose name this browser does not know yet, in a tale that has begun
function who() {
  const s = B.at(), on = !!L && !L.open && !!s.st && s.st.phase !== 'end' && !s.me.length && !s.asked && !$('game').hidden; D.ask.hidden = !on; if (!on) return; $('ask').hidden = true;
  const key = s.g.n.map((n, i) => where(i)).join(); if (D.ask.dataset.key === key) return; D.ask.dataset.key = key; D.askB.textContent = '';
  s.g.n.forEach((n, i) => { const w = where(i); D.askB.append(btn('I am ' + n + (w === 'here' ? ' (here on another screen)' : ''), w === 'here' ? 'ghost' : '', () => { B.put({ me: [i], focus: i }); fn2.keep(); L.h.me(mine()); fn2.draw(); B.top(); })); }); D.askB.append(btn(T.look, 'ghost', () => { B.put({ asked: true }); fn2.draw(); }));
}
function after() { const s = B.at(); if (TAB) TAB.own(!!L && L.open); if (L && !L.open && s.g) { const m = JSON.stringify(mine()); if (L.told !== m) { L.told = m; L.h.me(mine()); } } bar(); who(); }

// ---------- the page's own functions, with the live steps around them
const fn2 = {
  home0() { fn.home(); },
  home() { stop(); hideDoor(); asking = false; fn.home(); bar(); },
  enter(x, me, opened, reload, whom) {
    const k = C.key(x); if (L && L.k && L.k !== k) stop(); asking = false; hideDoor(); fn.enter(x, me, opened && !L, reload, whom); if (L && !L.k) { L.k = k; save(L.n, { g: k }); } if (L) push(); after();
  },
  open(text, reload) { const m = /(?:^|#)(live=.*)$/.exec(String(text)); if (m) return come('#' + m[1], reload); fn.open(text, reload); },
  arrive(reload) { if (/^#live=/.test(location.hash)) return come(location.hash, reload); stop(); hideDoor(); fn.arrive(reload); bar(); },
  lobby() { fn.lobby(); const s = B.at(); if (L && !L.links) { if (!s.me.length) put($('lobP'), 'A short tale for ' + s.g.n.length + ' friends, live. You take turns, and every screen moves by itself. Tap your name, look at your character, then tap Join.'); } after(); },
  draw() { fn.draw(); after(); },
  hands() {
    const s = B.at(); if (L && L.open && s.st && s.st.phase !== 'end') return TAB.hands(); if (!L || !s.g || L.links || L.force || L.st === 'blocked') { fn.hands(); return; }
    if (!s.st) { const box = $('lobSend'); box.hidden = !s.me.length; if (!s.me.length) return; const key = 'live' + L.n; if (box.dataset.key !== key || !box.querySelector('[data-do=copy-live]')) { box.dataset.key = key; invite(box, T.linkT, [T.linkA, T.linkB]); } return; }
    const h = $('hand'), foot = $('foot'), over = s.st.phase === 'end'; foot.hidden = true; if (over) { if (L.open) L.h.over(); h.hidden = false; h.textContent = ''; h.append(el('p', '', 'Everybody who is here sees this ending.')); const d = el('div', 'stack'); d.append(btn('A new game', '', () => { $('seed').value = B.fresh(); fn2.home(); })); h.append(d); return; }
    const n = s.st.names[s.st.turn], w = where(s.st.turn); if (s.me.indexOf(s.st.turn) >= 0 && s.focus !== s.st.turn) { h.hidden = false; h.textContent = ''; const d = el('div', 'stack'); d.append(btn('Pass the phone to ' + n, '', () => { B.put({ focus: s.st.turn }); fn2.keep(); fn2.draw(); fn2.hands(); B.top(); })); h.append(el('p', 'big', 'It is the turn of ' + n + '.'), d); return; }
    if (w === 'here' || w === 'you' || w === 'held' || !s.me.length) { h.hidden = true; return; } h.hidden = false; h.textContent = ''; h.append(el('p', 'big', 'It is the turn of ' + n + ', and ' + n + ' is not here.'), el('p', '', T.kept)); const d = el('div', 'stack'); d.append(btn('Copy the one link again', '', b => copyTo(b, link())), btn(T.asLink, 'ghost', () => { L.force = true; fn2.hands(); }), btn(T.turnFor + n, 'ghost', () => standIn(s.st.turn))); h.append(d);
  },
  go(m) { const ok = fn.go(m); if (ok && L) { L.force = false; push(); after(); next(); } return ok; },
  makeLink() { const r = fn.makeLink(); return r && r.then ? r.then(() => { address(); }) : r; },
  // a second tab at the same table writes the game, but never who plays in the first one
  keep() { const k = C.key(B.at().g), was = B.record(k), me = was && Array.isArray(was.me) ? was.me.slice() : [], r = fn.keep(), n = Object.keys(own).find(x => own[x].g === k); if (n) { save(n, { p: B.at().me.slice() }); r.me = me; B.set(KEYG, JSON.stringify(B.kept())); } return r; },
  forget(k) { fn.forget(k); const s = shared(); let n = 0; for (const x in s) if (s[x] && s[x].g === k) { delete s[x]; n++; } if (n) { mem = s; B.set(KEYL, JSON.stringify(s)); } }
};
function come(text, reload, sure) {                       // a live link: a game this browser knows goes on, any other one waits at the door
  let t; try { t = LIVE.read(text); } catch (z) { fn2.home(); B.note(z.message); return; } if (!t) { fn2.home(); return; }
  if (!second(t.name) && shared()[t.name] && !sure) { stop(); fn2.home0(); B.show(''); address0(t); elsewhere(t.name).then(yes => { if (yes) showDoor(t, false, { here: () => come(text, reload, true), other: () => { apart(t.name, { s: t.secret, m: 'live' }); come(text, false, true); } }); else come(text, reload, true); }); return; }
  const e = all()[t.name], r = e && e.s === t.secret && e.g ? B.record(e.g) : null; let x = null; if (r) try { x = C.unpack(r.t); } catch (z) {}
  if (!x && TAB && LIVE.isOpen(t.name)) return TAB.come(t, e && e.s === t.secret ? e : null);
  if (!x) return showDoor(t, !!(e && e.s === t.secret && e.m === 'live')); stop(); hideDoor(); fn.enter(x, second(t.name) ? e.p || [] : Array.isArray(r.me) ? r.me : [], false, reload); save(t.name, { m: 'live' }); connect(t.name); fn2.draw();
}

// ---------- the parts that this file adds to the page
function build() {
  D = {}; const add = (id, tag, cls, text) => { const e = el(tag, cls, text); e.id = id; return e; };
  D.live = add('live', 'section', 'card'); D.live.hidden = true; D.live.setAttribute('aria-label', 'the live table'); D.who = add('liveWho', 'p'); D.who.setAttribute('role', 'status'); D.now = add('liveNow', 'p'); D.how = add('liveHow', 'p', 'small'); D.said = add('liveSaid', 'div'); D.said.setAttribute('role', 'log'); D.said.setAttribute('aria-live', 'polite');
  D.say = add('liveSay', 'form', 'row'); D.word = add('liveWord', 'input'); D.word.maxLength = 140; D.word.autocomplete = 'off'; D.word.setAttribute('aria-label', T.sayTo); D.word.placeholder = T.sayTo; const go = el('button', 'ghost', T.say); go.type = 'submit'; D.say.append(D.word, go); D.say.onsubmit = e => { e.preventDefault(); speak(); };
  D.more = add('liveMore', 'details'); D.btns = el('div', 'liveBtns'); D.more.append(el('summary', '', T.more), D.btns); D.live.append(D.who, D.now, D.how, D.said, D.say, D.more);
  D.door = add('liveDoor', 'section', 'card hand'); D.door.hidden = true; D.doorNow = add('liveDoorNow', 'p'); D.doorNow.setAttribute('role', 'status'); D.doorGo = el('div', 'stack'); D.doorIn = btn(T.live, '', () => showDoor(invited, true)); D.doorIn.id = 'liveIn'; D.doorTwo = el('div', 'stack'); D.doorTwo.append(btn(T.here, ''), btn(T.other1, '')); D.doorTwo.firstChild.id = 'liveHere'; D.doorTwo.lastChild.id = 'liveOther'; D.doorTwo.hidden = true; D.doorGo.append(D.doorIn, D.doorTwo, el('p', 'small', T.honest)); D.doorTab = el('p', 'best', T.doorTab); D.doorTab.hidden = true; D.doorA = el('p', '', T.doorA); D.door.append(el('p', 'big', T.doorT), D.doorTab, D.doorA, D.doorGo, D.doorNow);
  D.ask = add('liveAsk', 'section', 'card hand'); D.ask.hidden = true; D.askB = el('div', 'stack'); D.ask.append(el('p', 'big', T.who), D.askB);
  D.offer = add('liveOffer', 'details'); D.offer.hidden = true; D.offerT = el('summary', '', T.offer); const o = el('div', 'stack'); o.append(btn(T.live, '', b => { b.disabled = true; start().then(() => { b.disabled = false; }); }), el('p', 'small', T.honest)); o.firstChild.id = 'liveFrom'; D.offer.append(D.offerT, o);
  const main = $('choice').parentNode; main.insertBefore(D.live, $('choice')); main.insertBefore(D.door, $('choice')); main.insertBefore(D.ask, $('choice')); main.insertBefore(D.offer, $('homeP'));
  // the two ways to play, at the end of the first page
  const make = $('make'), box = make.parentNode, live = btn('', 'way', b => (D.all ? TAB.host(b) : playLive(b))); live.id = 'makeLive'; D.howT = el('h2', '', T.how); D.pickWho = el('div', 'row'); D.pickWho.id = 'liveFor'; D.pickWho.hidden = true; D.pickWho.setAttribute('role', 'group'); D.pickWho.setAttribute('aria-label', T.whoSits);
  D.honest = el('p', 'small', T.honest); D.honest2 = el('p', 'small'); D.makeLive = live; box.parentNode.insertBefore(D.howT, box); box.parentNode.insertBefore(D.pickWho, box); box.insertBefore(live, make); box.insertBefore(D.honest, make); box.insertBefore(D.honest2, make); make.className = 'way ghost'; way(make, T.links, T.linksLab); everyone(false);
}
function everyone(on) { D.all = on; [].forEach.call(D.pickWho.children, (b, i) => b.setAttribute('aria-pressed', String((i === 1) === on))); way(D.makeLive, on ? T.table : T.live, on ? T.tableLab : T.liveLab); D.honest2.hidden = !on; }      // who may sit down: friends (one link), or everybody (the list)
function playLive(b) {
  const names = [].map.call($('names').querySelectorAll('input'), i => i.value); B.note(''); let x; try { x = C.start($('seed').value || B.fresh(), names, B.at().charIn); } catch (e) { B.note(e.message); return; }
  b.disabled = true; LIVE.net().then(() => { b.disabled = false; fn2.enter(x, [0], false); return start(); }, () => { b.disabled = false; B.note(T.noload); });
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) sign(false); });

window.COOPLIVE3MC = {
  TEXT: T,
  attach(b) {
    if (!LIVE || !b || !b.C || !b.C.start) return null; B = b; C = b.C; P = b.P; $ = b.$; el = b.el; fn = b.fn; build();
    if (window.COOPTABLES3MC && window.LIVETEXT3MC) TAB = window.COOPTABLES3MC.attach({ B: B, C: C, P: P, $: $, el: el, D: D, T: T, fn: fn, page: fn2, live: () => L, all: all, save: save, apart: apart, shared: shared, btn: btn, way: way, put: put, and: and, connect: connect, stop: stop, tell: tell, bar: bar, sign: sign, push: push, hideDoor: hideDoor });
    if (TAB) { D.pickWho.append(btn(T.friends, 'ghost', () => everyone(false)), btn(T.everyone, 'ghost', () => everyone(true))); D.pickWho.hidden = false; D.honest2.textContent = TAB.words; everyone(false); }
    return fn2;
  }
};
})();
