/* 3MC - live play. The browsers of the players talk straight to each other; this file brings them together and keeps the line.
   No game is named in it: every game of this site can use it. Nothing here opens a connection before a page calls it, and the big part (live_net.js) is only read then.

   ONE TABLE, ONE LINK
   LIVE3MC.fresh(open)      a promise of { name, secret, key }. Name and secret make the link. The key stays in this browser: the others know it by that key.
   LIVE3MC.address(table)   '#live=<name>.<secret>'. The part after # is never sent to a site, and the secret never goes to a meeting point.
   LIVE3MC.read(text)       { name, secret } of the first such link in a text; null when there is none; an error with one plain sentence when it is cut or changed.
   LIVE3MC.open({ game, secret, key, me, max, size, lines, away, onPeers, onState, onSay, onNote, onStatus, onKey }) returns a line at once and connects by itself:
     game = the name of the table; me = small plain data that says who plays here; lines = how many ready-made lines there are, at a table where nobody may type.
     line.send(state, kind, to)  text or plain data. It is remembered and handed to everyone who comes later. kind names it when a game has more than one state.
     line.say(text or number)    up to 160 signs; with "lines" only a number passes, in both directions.
     line.note(data, to)         a small message that nobody remembers.
     line.me(data)  line.id()  line.peers()  line.status()  line.away(id)  line.leave()
     onPeers([{ id, me, here, how, since, other }])      onState(state, id, kind)      onSay(text or number, id)
     onStatus('connecting' | 'waiting' | 'live' | 'lost' | 'blocked', { why, odd })      why = 'webrtc', 'load', 'meeting', 'direct', 'full' or 'away'
   Everything that comes from a friend is data that the page must check and show as text. A message of another version, too big, too often or without sense is dropped here.

   OPEN TABLES (the list, the seats, the host): see LIVE3MC.lobby at the end. */
(function (root) {
'use strict';
const MEETING = {
  // The public meeting points (relays of the Nostr network). All of them are tried together, and one that answers is enough. To change them, change this list
  relays: [
    'wss://relay.primal.net',
    'wss://relay.nostr.net',
    'wss://relay.snort.social',
    'wss://relay.ditto.pub',
    'wss://nostr.data.haus',
    'wss://soloco.nl',
    'wss://nostr.azzamo.net'
  ],
  // They tell a browser how the outside sees it, so that a direct line can be laid
  stun: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302']
};
const V = 1, APP = '3mc-live-1', SAY_MAX = 160;
const GRACE = 2500, DIRECT = 20000, BLOCKED = 25000, AGAIN = 45000, SLEPT = 20000, KEEP = 600000;      // ms: a short gap, a line that does not come about, no meeting point, the next try, a page that slept, a kept seat
const HERE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
const CUT = 'This link is cut or changed. Ask for it again, and copy all of it.';
const enc = s => new TextEncoder().encode(s), sec = () => Math.floor(Date.now() / 1000), wait = ms => new Promise(r => setTimeout(r, ms));

// ---------- the big part, read once and only when it is needed
let loading = null;
function net() {
  if (root.LIVENET3MC) return Promise.resolve(root.LIVENET3MC);
  return loading || (loading = new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = HERE + 'live_net.js';
    const fail = () => { loading = null; s.remove(); no(new Error('load')); }; s.onload = () => (root.LIVENET3MC ? ok(root.LIVENET3MC) : fail()); s.onerror = fail; document.head.append(s);
  }));
}

// ---------- names, secrets and the link
const ABC = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
function rand(n) { let s = ''; while (s.length < n) for (const b of crypto.getRandomValues(new Uint8Array(n + 8))) if (b < 248 && s.length < n) s += ABC[b % 62]; return s; }      // 22 signs hold 131 bits
function ends(t) { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619) >>> 0; h = (h ^ (h >>> 13)) >>> 0; return ABC[h % 62] + ABC[Math.floor(h / 62) % 62]; }      // two signs that show a cut link
async function fresh(open) { const N = await net(), id = await N.createUserIdentity(); return { name: (open ? 'o' : 'f') + id.userId, secret: rand(22), key: N.exportUserIdentity(id) }; }
const address = t => '#live=' + t.name + '.' + t.secret + ends(t.name + t.secret), isOpen = name => name[0] === 'o', hostOf = name => name.slice(1);
function read(text) {
  const m = /#live=(.*)/.exec(String(text == null ? '' : text)); if (!m) return null;
  const n = /^([fo][0-9A-Za-z]{22})\.([0-9A-Za-z]{22})([0-9A-Za-z]{2})(?![0-9A-Za-z])/.exec(m[1]); if (!n || ends(n[1] + n[2]) !== n[3]) throw new Error(CUT);
  return { name: n[1], secret: n[2] };
}
const words = s => Array.from(String(s).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, SAY_MAX).join('');
const small = (x, max) => { try { return x === undefined || enc(JSON.stringify(x)).length <= max; } catch (e) { return false; } };

// ---------- a line: one table, everybody at it, and what was said last
function open(o) {
  const SIZE = Math.min(524288, o.size || 65536), kept = {}, users = new Map(), pcs = new Set(), on = (f, ...a) => { if (o[f]) try { o[f](...a); } catch (e) { console.error(e); } };
  let N = null, room = null, act = null, self = null, me = o.me === undefined ? null : o.me, left = false, busy = false, hard = '', soft = '', odd = '', now = 'connecting', told = '', begun = Date.now(), downAt = begun, tryAt = begun, hid = 0, turn = 0, early = 0, dirty = false;
  const list = () => [...users.values()].filter(u => u.me !== undefined).map(u => ({ id: u.id, me: u.me, here: u.here, how: u.how, since: u.since, other: u.other }));
  const some = () => [...users.values()].some(u => u.here && u.me !== undefined);
  const up = () => { try { return !!N && Object.values(N.getRelaySockets()).some(s => s.readyState === 1); } catch (e) { return false; } };
  function user(id) {
    let u = users.get(id); if (u) return u;
    if (users.size >= 40) for (const [k, v] of users) if (!v.here) { users.delete(k); break; }
    users.set(id, u = { id: id, me: undefined, here: false, how: '', since: Date.now(), other: false, going: 0, bye: false, pids: new Set(), may: 60, at: Date.now() }); return u;
  }
  function post(m, to) {                            // to: nothing = everybody, null = nobody, an id = that one
    if (!act || to === null) return; let target; if (to !== undefined) { const u = users.get(to); target = u ? [...u.pids] : []; if (!target.length) return; }
    try { act.send(m, target ? { target: target } : undefined).catch(() => {}); } catch (e) {}
  }
  const hello = () => ({ v: V, t: 'hello', me: me });

  // the library's own class of a direct line, watched: "met" is the moment when both sides had found each other
  const watched = () => class extends RTCPeerConnection { constructor(c) { super(c); this.met = 0; pcs.add(this); } setRemoteDescription(d) { if (!this.met) this.met = Date.now(); return super.setRemoteDescription(d); } close() { pcs.delete(this); return super.close(); } };

  async function join() {
    const run = ++turn; pcs.clear();
    if (typeof RTCPeerConnection !== 'function' || !root.crypto || !crypto.subtle) { hard = 'webrtc'; return tick(); }
    try { N = await net(); } catch (e) { hard = 'load'; return tick(); }
    try { if (!self) { self = o.key ? await N.importUserIdentity(o.key).catch(() => null) : null; if (!self) { self = await N.createUserIdentity(); on('onKey', N.exportUserIdentity(self)); } } } catch (e) { hard = 'webrtc'; return tick(); }
    if (left || run !== turn) return;
    try {
      room = N.joinRoom({ appId: APP, password: o.secret, identity: self, maxUsers: o.max || 4, use: [N.roles()], maxReceiveBytes: SIZE + 4096, relayConfig: { urls: MEETING.relays.slice(), warnOnRelayFailure: false }, rtcConfig: { iceServers: [{ urls: MEETING.stun.slice() }] }, rtcPolyfill: watched() }, o.game[0] + '~' + hostOf(o.game));
    } catch (e) { hard = 'load'; return tick(); }
    act = room.makeAction('m'); act.onReceive(c => c.byteLength <= SIZE); act.onMessage((d, c) => { if (!left && run === turn) got(d, c.userId); });
    room.onPeerJoin(c => {
      if (left || run !== turn) return; const u = user(c.userId); u.pids.add(c.peerId); u.going = 0; u.bye = false; u.how = 'live'; if (!u.here) { u.here = true; u.since = Date.now(); }
      soft = odd = ''; const a = [hello()].concat(Object.keys(kept).map(k => kept[k])); a.forEach(m => { try { act.send(m, { target: c.peerId }).catch(() => {}); } catch (e) {} }); dirty = true; tick();
    });
    room.onPeerLeave(c => { if (left || run !== turn) return; const u = user(c.userId); u.pids.delete(c.peerId); if (!u.pids.size && u.here) { u.going = Date.now(); if (u.how !== 'away') u.how = u.bye ? 'left' : 'lost'; } tick(); });
    room.onError(e => {
      if (left || run !== turn) return;
      if (e.code === 'banned') { hard = 'away'; const r = room; room = act = null; r.leave().catch(() => {}); } else if (e.code === 'room-full') { if (!some()) soft = 'full'; } else if (e.code === 'peer-connect-failed') { if (!some()) soft = 'direct'; }
      else if (e.code === 'decrypt-failed') { if (!some()) odd = 'secret'; } else if (e.code === 'identity-failed') hard = 'webrtc'; tick();
    });
    (o.away || []).forEach(id => { room.ban(id, { reason: 'away' }).catch(() => {}); }); tick();
  }
  // leave and come back at once: new sockets, a new greeting. For a page that slept, and for a line that did not come about
  async function again() {
    if (left || busy || !room) return; busy = true; const old = room; room = act = null; turn++; tryAt = Date.now();
    for (const u of users.values()) if (u.here) { u.pids.clear(); if (!u.going) u.going = Date.now(); if (u.how === 'live') u.how = 'lost'; }
    try { await old.leave(); } catch (e) {} busy = false; if (!left) join();
  }
  function got(d, id) {
    const u = user(id), t = Date.now(); u.may = Math.min(60, u.may + (t - u.at) * 0.006); u.at = t; if (u.may < 1) return; u.may--;      // sixty at once, then six a second
    if (!d || typeof d !== 'object' || Array.isArray(d) || typeof d.t !== 'string') { u.may -= 4; return; }
    if (d.v !== V) { if (!u.other) { u.other = true; if (u.me === undefined) u.me = null; dirty = true; tick(); } return; }
    if (d.t === 'hello') { if (small(d.me, 4096)) { u.me = d.me === undefined ? null : d.me; dirty = true; tick(); } }
    else if (d.t === 'state') { if (typeof d.k === 'string' && d.k.length <= 16) on('onState', d.x, id, d.k); }
    else if (d.t === 'say') { const x = spoken(d.x); if (x !== null) on('onSay', x, id); }
    else if (d.t === 'note') { if (small(d.x, 4096)) on('onNote', d.x, id); }
    else if (d.t === 'bye') u.bye = true;
  }
  const spoken = x => (o.lines ? (Number.isInteger(x) && x >= 0 && x < o.lines ? x : null) : typeof x === 'string' ? words(x) || null : null);

  function tick() {
    if (left) return; const t = Date.now(); for (const u of users.values()) {
      if (u.going && t - u.going >= GRACE) { u.going = 0; if (!u.pids.size) { u.here = false; u.since = t; dirty = true; } }
      if (u.here && u.me === undefined && t - u.since > 4000) { u.me = null; dirty = true; }      // somebody who says nothing about himself is shown all the same
    }
    const live = up(), here = some(); if (live) { downAt = 0; if (soft === 'meeting') soft = ''; } else if (!downAt) downAt = t;
    if (here) soft = odd = '';
    else if (!hard) {
      if (!soft || soft === 'meeting') for (const c of pcs) if (c.met && t - c.met > DIRECT && c.connectionState !== 'connected') soft = 'direct';
      if (!soft && downAt && t - Math.max(downAt, begun) > BLOCKED) soft = 'meeting';
      if ((soft === 'direct' || soft === 'full') && t - tryAt > AGAIN && !document.hidden) again();
      else if (!soft && live && early < 2 && self && self.userId !== hostOf(o.game) && t - tryAt > (early ? 40000 : 12000) && ![...pcs].some(c => c.met && !/closed|failed/.test(c.connectionState))) { early++; again(); }      // a guest who finds nobody greets a second and a third time; the library itself would wait for a minute
    }
    now = hard ? 'blocked' : here ? 'live' : soft ? 'blocked' : [...users.values()].some(u => !u.here && u.how === 'lost' && t - u.since < KEEP) ? 'lost' : live ? 'waiting' : 'connecting';
    const why = now === 'blocked' ? hard || soft : '', key = now + ' ' + why + ' ' + odd; if (dirty) { dirty = false; on('onPeers', list()); } if (key !== told) { told = key; on('onStatus', now, { why: why, odd: odd }); }
  }
  function wake(force) {
    if (left || document.hidden) return; const slept = hid ? Date.now() - hid : 0; hid = 0; if (!room || !(slept > SLEPT || force)) return tick();
    const l = [...users.values()].filter(u => u.pids.size); if (!l.length) return again(); const r = room;      // the lines of a page that slept can be dead without a sign: ask
    Promise.all(l.map(u => Promise.race([...u.pids].map(p => r.ping(p)).concat(wait(4000).then(() => { throw 0; }))).then(() => true, () => false))).then(a => { if (r === room && !a.some(Boolean)) again(); });
  }
  const bye = () => post({ v: V, t: 'bye' });
  const seen = () => { if (document.hidden) hid = Date.now(); else wake(); }, back = e => { if (e.persisted) again(); }, online = () => wake(true), stays = () => { bye(); setTimeout(() => { if (!left) again(); }, 2500); };      // the library leaves as soon as a page is about to close, so the farewell goes out before that; if the page is still here afterwards, it comes back
  const ears = [[document, 'visibilitychange', seen], [root, 'pagehide', bye], [root, 'pageshow', back], [root, 'online', online], [root, 'beforeunload', stays]]; ears.forEach(e => e[0].addEventListener(e[1], e[2]));
  const clock = setInterval(tick, 1000); setTimeout(join, 0);

  return {
    send(x, kind, to) { const k = kind || 'game', m = { v: V, t: 'state', k: k, x: x }; if (!small(m, SIZE)) return false; kept[k] = m; post(m, to); return true; },
    drop(kind) { delete kept[kind]; },
    say(x) { const s = spoken(x); if (s === null) return false; post({ v: V, t: 'say', x: s }); return true; },
    note(x, to) { if (!small(x, 4096)) return false; post({ v: V, t: 'note', x: x }, to); return true; },
    me(x) { me = x; post(hello()); },
    id: () => (self ? self.userId : ''), peers: list, status: () => ({ state: now, why: now === 'blocked' ? hard || soft : '', odd: odd }),
    away(id) { if (!room) return Promise.resolve(false); const u = user(id); return room.ban(id, { reason: 'away' }).then(() => { u.how = 'away'; u.here = false; u.going = 0; u.since = Date.now(); dirty = true; tick(); return true; }, () => false); },
    async leave() { if (left) return; bye(); left = true; clearInterval(clock); ears.forEach(e => e[0].removeEventListener(e[1], e[2])); const r = room; room = act = null; if (r) try { await r.leave(); } catch (e) {} }
  };
}

const api = { MEETING: MEETING, VERSION: V, CUT: CUT, SAY_MAX: SAY_MAX, net: net, fresh: fresh, address: address, read: read, isOpen: isOpen, hostOf: hostOf, words: words, open: open };
// ---------- OPEN TABLES. A table is announced by a small signed note at the same meeting points. The list only listens, and it opens no line to anybody.
// A knock at a table and its answer are sealed for one reader. Only who gets a seat gets the link of the table: so nobody in the list sees the address of anybody.
//   LIVE3MC.lobby.watch({ game, fits(row), onRows(rows), onStatus('connecting' | 'watching' | 'blocked' | 'asleep') }) -> { rows(), sit(id, { mark, c, l }), close() }
//     row = { id, seed, langs, seats, who: [[class, level]], free, play, take: [class, level] or null, since }      only numbers: every page makes the words from its own data
//   LIVE3MC.lobby.mark(own, row)      how a table knows a browser again: a number that fits this table only
//   LIVE3MC.lobby.table({ name, secret, key, host, sheet, ticket, me: { c, l, x }, game, seed, langs, seats, lines, away, fits(me), onTable(view), onFull, onNo(why), and the calls of LIVE3MC.open }) -> a line with
//     view(), start(make), shut(true or false), seats(n), out(seat) = send away, up() = stand up for good, over() = the tale has ended      make(sheet) gives the name of the game that begins, and only that game counts
//     view = { sheet, mine, host, chief, here, boss, listed }      sheet = { r, g, s, l, n, w, o, p, k, q: [{ u, c, l, x, f }] }: the seats, kept by the host. While the host is away, the first one at the table stands in for the start
const BEAT = 35000, GONE = 110000, LIFE = 120, ROWS = 60, NOTE = 1024, HOLD = 30000, AWOL = 15000, LONG = 30078, SHORT = 20078, KNOCK = 20079, TAG = '3mc-tables-1';
const HEX64 = /^[0-9a-f]{64}$/, HEX128 = /^[0-9a-f]{128}$/, SIGNS = n => new RegExp('^[0-9A-Za-z]{' + n + '}$'), int = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
const hex = b => Array.from(b, x => (x < 16 ? '0' : '') + x.toString(16)).join(''), unhex = s => Uint8Array.from(s.match(/../g) || [], x => parseInt(x, 16));
const hash = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', enc(s))), short = async (s, n) => Array.from(await hash(s), b => ABC[b % 62]).join('').slice(0, n);
const idOf = e => hash(JSON.stringify([0, e.pubkey, e.created_at, e.kind, e.tags, e.content]));
function pair(N) { const k = N.schnorr.keygen(); return { secret: k.secretKey, pub: hex(k.publicKey) }; }                       // a key for the notes: it lives as long as the page, not longer
async function sign(N, k, kind, tags, content, at) { const e = { pubkey: k.pub, created_at: at, kind: kind, tags: tags, content: content }, id = await idOf(e); e.id = hex(id); e.sig = hex(await N.schnorr.signAsync(id, k.secret)); return e; }
async function sealer(N, k, pub) {                // one key for two: nobody else can read what lies under it
  const base = await crypto.subtle.importKey('raw', N.getSharedSecret(k.secret, unhex('02' + pub)).slice(1, 33), 'HKDF', false, ['deriveKey']), key = await crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: enc(TAG), info: enc('knock') }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  return {
    async shut(x) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, enc(JSON.stringify(x)))); return hex(iv) + hex(c); },
    async read(t) { try { if (!/^(?:[0-9a-f]{2}){28,500}$/.test(t)) return null; const b = unhex(t), d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12)))); return d && typeof d === 'object' && d.v === V ? d : null; } catch (e) { return null; } }
  };
}

// a small client for the meeting points (their protocol is called NIP-01): one socket to each, opened again by itself, slower each time
function post(N, changed) {
  const lines = MEETING.relays.map(url => ({ url: url, ws: null, up: false, tries: 0, no: 0, timer: 0, short: false, mute: false, took: null })), asks = new Map(), known = new Set(); let shut = false, asleep = false, may = 160, mayAt = Date.now(), note = null, last = 0, farewell = null;
  const send = (l, m) => { if (l.up) try { l.ws.send(JSON.stringify(m)); } catch (e) {} };
  function dial(l) {
    clearTimeout(l.timer); if (shut || asleep || l.ws) return; let ws; try { ws = l.ws = new WebSocket(l.url); } catch (e) { return; } const slow = setTimeout(() => ws.close(), 9000);
    ws.onopen = () => { clearTimeout(slow); if (l.ws !== ws) return; l.up = true; l.tries = l.no = 0; l.mute = false; asks.forEach((a, id) => send(l, ['REQ', id, a.filter()])); hand(l); changed(); };
    ws.onmessage = e => { if (l.ws === ws && typeof e.data === 'string' && e.data.length <= 4096) hear(l, e.data); };
    ws.onclose = () => { clearTimeout(slow); if (l.ws !== ws) return; l.ws = null; l.up = false; l.tries++; if (!shut && !asleep) l.timer = setTimeout(() => dial(l), Math.min(90000, 1500 * Math.pow(2, Math.min(l.tries, 6))) * (0.75 + Math.random() / 2)); changed(); };
  }
  function hear(l, text) {
    let m; try { m = JSON.parse(text); } catch (e) { return; } if (!Array.isArray(m)) return; const a = asks.get(m[1]);
    if (m[0] === 'EVENT') { if (a) letter(m[1], a, m[2]); }
    else if (m[0] === 'OK' && m[2] === true) { if (note && note.ids[m[1]] && l.took !== note) { l.took = note; changed(); } }
    else if (m[0] === 'OK') { const k = note && note.ids[m[1]]; if (k && !/^(duplicate|rate-limited)/.test(String(m[3]))) { if (k === 'long' && !l.short) { l.short = true; hand(l); } else if (k === 'short') l.mute = true; } }      // a point that does not keep such notes still passes them on
    else if (m[0] === 'EOSE') { if (l.no) { l.no = 0; changed(); } }
    else if (m[0] === 'CLOSED' && a) { l.no = Math.min(6, l.no + 1); changed(); setTimeout(() => { if (asks.get(m[1]) === a) send(l, ['REQ', m[1], a.filter()]); }, 4000 * Math.pow(2, l.no)); }      // a point that refuses is asked again, slower each time
  }
  async function letter(id, a, e) {               // the cheap checks first, the signature last
    if (!e || typeof e !== 'object' || typeof e.content !== 'string' || e.content.length > NOTE || !HEX64.test(e.id) || !HEX64.test(e.pubkey) || !HEX128.test(e.sig) || !Number.isInteger(e.created_at) || a.kinds.indexOf(e.kind) < 0 || !Array.isArray(e.tags) || e.tags.length > 8 || enc(e.content).length > NOTE) return;
    const t = sec(); if (Math.abs(e.created_at - t) > LIFE || known.has(e.id) || (a.first && !a.first(e))) return;
    const n = Date.now(); may = Math.min(160, may + (n - mayAt) * 0.03); mayAt = n; if (may < 1) return; may--;
    const h = await idOf(e).catch(() => null); if (!h || hex(h) !== e.id || known.has(e.id)) return; known.add(e.id); if (known.size > 3000) for (const x of known) { known.delete(x); if (known.size <= 2000) break; }
    let ok = false; try { ok = await N.schnorr.verifyAsync(unhex(e.sig), h, unhex(e.pubkey)); } catch (x) {} if (!ok) known.delete(e.id); else if (!shut && asks.get(id) === a) a.got(e);
  }
  function hand(l) { if (!l.up || l.mute || !note) return; const n = note, k = l.short ? 'short' : 'long'; (n[k] || (n[k] = n.make(l.short ? SHORT : LONG))).then(e => { n.ids[e.id] = k; if (n === note) send(l, ['EVENT', e]); }, () => {}); }
  const cut = () => lines.forEach(l => { clearTimeout(l.timer); const w = l.ws; l.ws = null; l.up = false; if (w) { w.onopen = w.onmessage = w.onclose = null; try { w.close(); } catch (e) {} } });
  lines.forEach(dial);
  return {
    up: () => lines.filter(l => l.up && !l.no).length, taken: () => (note ? lines.filter(l => l.took === note).length : 0),
    ask(id, kinds, more, got, first) { const a = { kinds: kinds, got: got, first: first, filter: () => Object.assign({ kinds: kinds, since: sec() - LIFE - 10, limit: 200 }, more) }; asks.set(id, a); lines.forEach(l => send(l, ['REQ', id, a.filter()])); },
    drop(id) { if (asks.delete(id)) lines.forEach(l => send(l, ['CLOSE', id])); },
    tell(k, text, life, end) {                     // the note of a table: kept there until it expires. "end" is the note that takes it away, signed in advance, because a page that closes has no time to sign
      const at = last = Math.max(sec(), last + 1), make = (t, n, s) => kind => sign(N, k, kind, (kind === LONG ? [['d', TAG]] : []).concat([['t', TAG], ['expiration', String(n + s)]]), t, n);
      note = { ids: {}, make: make(text, at, life) }; lines.forEach(hand); farewell = null; if (end) { last = at + 1; const m = make(end, at + 1, life); Promise.all([m(LONG), m(SHORT)]).then(e => { farewell = e; }, () => {}); }
    },
    bye() { if (farewell) lines.forEach(l => send(l, ['EVENT', farewell[l.short ? 1 : 0]])); },
    async whisper(k, to, text) { const e = await sign(N, k, KNOCK, [['p', to], ['expiration', String(sec() + LIFE)]], text, sec()); lines.forEach(l => send(l, ['EVENT', e])); },
    sleep() { asleep = true; cut(); }, wake() { if (shut || !asleep) return; asleep = false; lines.forEach(l => { l.tries = 0; dial(l); }); }, close() { shut = true; cut(); asks.clear(); }
  };
}

// what a note says: numbers, and nothing else
function table(text) {
  let d; try { d = JSON.parse(text); } catch (e) { return null; } if (!d || typeof d !== 'object' || d.v !== V) return null; if (d.x === 1) return { gone: true };
  if (!int(d.g, 1, 99) || !int(d.s, 0, 999999999) || !int(d.l, 0, 999) || !int(d.n, 2, 4) || !int(d.w, 0, 9e9) || !int(d.p, 0, 1) || !SIGNS(10).test(d.i) || !Array.isArray(d.c) || d.c.length < 1 || d.c.length > d.n || !d.c.every(c => Array.isArray(c) && c.length === 3 && int(c[0], 0, 999) && int(c[1], 1, 99) && int(c[2], 0, 1))) return null;
  const spare = d.c.filter(c => c[2]); return { tid: d.i, game: d.g, seed: d.s, langs: d.l, seats: d.n, who: d.c.filter(c => !c[2]).map(c => [c[0], c[1]]), free: d.p ? spare.length : d.n - d.c.length, play: d.p === 1, take: d.p && spare.length ? [spare[0][0], spare[0][1]] : null, w: d.w };
}
function watch(o) {
  const rows = new Map(), over = new Map(), on = (f, ...a) => { if (o[f]) o[f](...a); }; let N = null, P = null, k = null, shut = false, failed = false, began = Date.now(), calm = 0, told = '', quiet = 0;
  const give = () => { if (!quiet) quiet = setTimeout(() => { quiet = 0; if (!shut) on('onRows', [...rows.values()]); }, 60); };
  function say() { if (shut) return; const s = document.hidden ? 'asleep' : P && P.up() ? 'watching' : failed || Date.now() - began > 9000 ? 'blocked' : 'connecting'; if (s !== told) { told = s; on('onStatus', s); } }
  function got(e) {
    const r = table(e.content), was = rows.get(e.pubkey); if (!r || was && e.created_at <= was.at || (over.get(e.pubkey) || 0) >= e.created_at) return;
    if (r.gone || r.free < 1 || r.game !== o.game || o.fits && !o.fits(r)) { over.delete(e.pubkey); over.set(e.pubkey, e.created_at); if (over.size > 500) over.delete(over.keys().next().value); if (rows.delete(e.pubkey)) give(); return; }      // closed, full or not for this page
    if (!was) { if (rows.size >= ROWS) return; for (const x of rows.values()) if (x.tid === r.tid) { if (Date.now() - x.last < BEAT + 8000) return; rows.delete(x.id); } }      // the same table under a new key: its host reloaded the page
    rows.set(e.pubkey, Object.assign(was || { id: e.pubkey, since: Date.now() - Math.max(0, Math.min(e.created_at - r.w, 864000)) * 1000 }, r, { at: e.created_at, last: was ? Date.now() : Math.min(Date.now(), e.created_at * 1000) })); give();
  }
  function sweep() { if (shut || document.hidden) return; say(); if (Date.now() < calm) return; let n = 0; for (const r of rows.values()) if (Date.now() - r.last > GONE) { rows.delete(r.id); n++; } if (n) give(); }      // silent for three beats
  function seen() { if (!P || shut) return; if (document.hidden) P.sleep(); else { calm = Date.now() + 4000; began = Date.now(); P.wake(); } say(); }
  document.addEventListener('visibilitychange', seen); const clock = setInterval(sweep, 2000);
  net().then(n => { if (shut) return; N = n; k = pair(N); P = post(N, say); if (document.hidden) P.sleep(); P.ask('tables', [LONG, SHORT], { '#t': [TAG] }, got, e => e.tags.some(t => Array.isArray(t) && t[0] === 't' && t[1] === TAG)); }, () => { failed = true; say(); }); say();
  return {
    rows: () => [...rows.values()], ready: () => !!P,
    async sit(id, me) {                            // knock, and wait for the answer of that host and of nobody else
      const no = w => { const e = new Error(w); e.why = w; return e; }; if (!P || !rows.has(id)) throw no('gone'); const box = await sealer(N, k, id), r = rand(8); let done; const answer = new Promise(ok => { done = ok; });
      P.ask('mine', [KNOCK], { '#p': [k.pub] }, async e => { const d = await box.read(e.content); if (d && d.r === r) done(d); }, e => e.pubkey === id);
      for (const ms of [3000, 4000, 5000, 6000]) { await P.whisper(k, id, await box.shut({ v: V, t: 'knock', r: r, m: me.mark, c: me.c, l: me.l })); const d = await Promise.race([answer, wait(ms)]); if (d) { P.drop('mine'); if (d.t === 'seat' && /^o/.test(d.n) && SIGNS(23).test(d.n) && SIGNS(22).test(d.s) && SIGNS(12).test(d.k)) return { name: d.n, secret: d.s, ticket: d.k }; throw no(['full', 'closed', 'away'].indexOf(d.w) >= 0 ? d.w : 'silent'); } if (shut) break; }
      P.drop('mine'); throw no('silent');
    },
    close() { if (shut) return; shut = true; clearInterval(clock); document.removeEventListener('visibilitychange', seen); if (P) P.close(); }
  };
}
const mark = (own, row) => short(own + '|' + row.tid, 16);

// a table with seats: the host keeps the sheet, everybody else has a copy
function sheetOf(x) {
  if (!x || typeof x !== 'object' || !int(x.r, 1, 1e9) || !int(x.g, 1, 99) || !int(x.s, 0, 999999999) || !int(x.l, 0, 999) || !int(x.n, 2, 4) || !int(x.w, 0, 9e9) || !int(x.o, 0, 1) || !int(x.p, 0, 1) || typeof x.k !== 'string' || !/^[\w.-]{0,40}$/.test(x.k) || !Array.isArray(x.q) || x.q.length < 1 || x.q.length > x.n) return null;
  const q = x.q.map(s => (s && typeof s === 'object' && SIGNS(22).test(s.u) && int(s.c, 0, 999) && int(s.l, 1, 99) && int(s.f, 0, 1) && small(s.x, 1500) ? { u: s.u, c: s.c, l: s.l, x: s.x, f: s.f } : null)); if (q.some(s => !s) || new Set(q.map(s => s.u)).size !== q.length) return null;
  return { r: x.r, g: x.g, s: x.s, l: x.l, n: x.n, w: x.w, o: x.o, p: x.p, k: x.k, q: q };
}
function tableAt(o) {
  const H = !!o.host, boss = hostOf(o.name), on = (f, ...a) => { if (o[f]) try { o[f](...a); } catch (e) { console.error(e); } }, held = new Map(), marks = new Map(), missing = new Map(), born = Date.now(), strangers = new Map(), stood = new Set(), sent = new Set((o.away || []).filter(x => x.length === 16));
  let T = sheetOf(o.sheet) || (H ? { r: 1, g: o.game, s: o.seed, l: o.langs, n: o.seats, w: sec(), o: 1, p: 0, k: '', q: [{ u: boss, c: o.me.c, l: o.me.l, x: o.me.x, f: 0 }] } : null), peers = [], P = null, N = null, k = null, tid = '', shown = false, soon = 0, done = false, left = false, told = false, was = '', hid = 0, listed = false;
  const line = open({ game: o.name, secret: o.secret, key: o.key, me: o.me, max: 4, size: o.size, lines: o.lines, away: (o.away || []).filter(x => x.length === 22), onKey: o.onKey, onSay: o.onSay, onStatus: o.onStatus,
    onPeers: l => { peers = l; if (!H && !told && o.ticket && here(boss)) { told = true; line.note({ k: o.ticket }, boss); } round(); on('onPeers', l); },
    onState: (x, from, kind) => { if (kind === 'table') given(x, from); else on('onState', x, from, kind); }, onNote: note });
  const me = () => (H ? boss : line.id()), here = u => u === me() || peers.some(p => p.id === u && p.here), gone = u => { if (here(u)) return false; const p = peers.find(q => q.id === u); return Date.now() - (p ? p.since : born) > AWOL; };
  const chief = () => { if (here(boss)) return boss; if (!T || !gone(boss)) return ''; const s = T.q.find(q => here(q.u)); return s ? s.u : ''; };
  const view = () => ({ sheet: T, mine: T ? T.q.findIndex(s => s.u === me()) : -1, host: H, chief: chief() === me(), here: T ? T.q.map(s => here(s.u)) : [], boss: T ? T.q.findIndex(s => s.u === boss) : -1, listed: listed });
  const tellAll = () => { const v = view(), key = JSON.stringify([v.sheet, v.mine, v.chief, v.here, v.listed]); if (key !== was) { was = key; on('onTable', v); } };
  function given(x, from) {
    const s = sheetOf(x); if (!s) return; const mineToo = H && T && !T.p && s.p === 1 && T.q.some(q => q.u === from);      // the others began while the host was away
    if (from === boss ? T && s.r < T.r : !(mineToo || !H && (!T ? s.q.some(q => q.u === from) : s.r > T.r && gone(boss) && T.q.some(q => q.u === from)))) return;
    T = s; line.send(T, 'table', null); announce(); tellAll();
  }
  function change(f) { if (!T || chief() !== me()) return false; const t = JSON.parse(JSON.stringify(T)); if (f(t) === false) return false; t.r++; T = t; line.send(T, 'table'); announce(); tellAll(); return true; }
  const free = () => { const n = Date.now(); let h = 0; held.forEach((x, key) => { if (x.until < n) held.delete(key); else if (x.extra) h++; }); return (T.p ? T.q.filter(s => s.f).length : T.n - T.q.length) - h; };
  function place(u, d) { if (!d || typeof d !== 'object' || !int(d.c, 0, 999) || !int(d.l, 1, 99) || !small(d.x, 1500) || o.fits && !o.fits(d)) return false; return change(t => { if (t.p) { const s = t.q.find(q => q.f); if (!s) return false; s.u = u; s.f = 0; } else { if (t.q.length >= t.n) return false; t.q.push({ u: u, c: d.c, l: d.l, x: d.x, f: 0 }); } }); }
  function release(u) { missing.delete(u); if (here(u)) stood.add(u); return change(t => { const i = t.q.findIndex(s => s.u === u); if (i < 0) return false; if (t.p) { if (t.q[i].f) return false; t.q[i].f = 1; } else t.q.splice(i, 1); }); }
  function note(x, from) {
    if (!x || typeof x !== 'object') return; if (x.no && from === boss && !H) { on('onNo', String(x.no).slice(0, 10)); return; }
    if (H && typeof x.k === 'string' && held.has(x.k)) { const h = held.get(x.k), p = peers.find(q => q.id === from); held.delete(x.k); marks.set(from, h.mark); if (T.q.every(s => s.u !== from)) { const old = T.q.find(s => s.u !== from && marks.get(s.u) === h.mark); if (old && !here(old.u)) release(old.u); if (!p || !place(from, p.me)) line.note({ no: 'full' }, from); } }
    else if (x.up === 1 && T && chief() === me() && from !== boss) release(from);
  }
  function round() {                               // who came, who is missing, who sits here without a seat
    if (left || !T) return; const t = Date.now();
    if (chief() === me()) {
      T.q.slice().forEach(s => { if (s.u === me()) return; if (here(s.u)) { missing.delete(s.u); if (s.f && !stood.has(s.u)) change(x => { x.q.find(q => q.u === s.u).f = 0; }); return; } stood.delete(s.u); if (s.f) return; if (!missing.has(s.u)) missing.set(s.u, t); else if (t - missing.get(s.u) > KEEP) release(s.u); });
      if (H) peers.forEach(p => { if (!p.here || T.q.some(s => s.u === p.id)) { strangers.delete(p.id); return; } const x = strangers.get(p.id); if (!x) { strangers.set(p.id, { at: t, told: false }); return; } if (t - x.at < 5000) return; x.at = t; if (!T.o || free() < 1 || !place(p.id, p.me)) { line.note({ no: T.o ? 'full' : 'closed' }, p.id); if (x.told) line.away(p.id); x.told = true; } });      // the link of the table was passed on by hand
      if (!T.p && T.q.length === T.n && T.q.every(s => here(s.u))) { if (!done) { done = true; on('onFull'); } } else done = false;
    }
    tellAll();
  }
  // the announcing, for the host only
  function announce() { if (!H || !P || left || soon) return; soon = setTimeout(() => { soon = 0; beat(); }, 250); }
  function beat() {
    if (!H || !P || left || !T || !tid) return; const open1 = T.o === 1 && !o.ended && free() > 0, off = JSON.stringify({ v: V, x: 1 });
    if (open1) { shown = true; P.tell(k, JSON.stringify({ v: V, g: T.g, s: T.s, l: T.l, n: T.n, p: T.p, w: T.w, i: tid, c: T.q.map(s => [s.c, s.l, s.f]) }), LIFE, off); } else if (shown) { shown = listed = false; P.tell(k, off, 60); }
  }
  async function knock(e) {
    const box = await sealer(N, k, e.pubkey), d = await box.read(e.content); if (left || !d || d.t !== 'knock' || !SIGNS(8).test(d.r) || !SIGNS(16).test(d.m)) return; const say = async x => P.whisper(k, e.pubkey, await box.shut(Object.assign({ v: V, r: d.r }, x)));
    if (sent.has(d.m)) return say({ t: 'no', w: 'away' }); let key = '', seated = false; held.forEach((h, x) => { if (h.mark === d.m) key = x; }); T.q.forEach(s => { if (marks.get(s.u) === d.m) seated = true; });
    if (!key) { if (!seated && (!T.o || o.ended)) return say({ t: 'no', w: 'closed' }); if (!seated && free() < 1) return say({ t: 'no', w: 'full' }); key = rand(12); }
    held.set(key, { mark: d.m, until: Date.now() + HOLD, extra: !seated }); announce(); await say({ t: 'seat', n: o.name, s: o.secret, k: key });
  }
  const seen = () => { if (!P) return; if (document.hidden) { hid = Date.now(); return; } if (Date.now() - hid > 20000) { P.sleep(); P.wake(); } beat(); }, bye = () => { if (P && shown) P.bye(); };
  if (H) net().then(async n => { N = n; tid = await short(o.name, 10); if (left) return; k = pair(N); P = post(N, () => { if (!listed && shown && P && P.taken()) { listed = true; tellAll(); } }); P.ask('knocks', [KNOCK], { '#p': [k.pub] }, knock); beat(); }, () => {});
  const clock = setInterval(round, 2000), drum = setInterval(beat, BEAT); document.addEventListener('visibilitychange', seen); root.addEventListener('pagehide', bye); if (T) line.send(T, 'table', null); setTimeout(tellAll, 0);
  return Object.assign({}, line, {
    view: view, start(make) { if (!T || T.p || chief() !== me()) return null; const q = T.q.filter(s => here(s.u)); if (q.length < 2) return null; return change(t => { t.q = q.map(s => Object.assign({}, s, { f: 0 })); t.n = q.length; t.p = 1; t.k = make(t) || ''; }) ? T : null; },
    shut: x => H && change(t => { t.o = x ? 0 : 1; }), seats: n => H && change(t => { if (t.p || n < t.q.length || !int(n, 2, 4)) return false; t.n = n; }),
    out(i) { const s = T && T.q[i]; if (!H || !s || s.u === boss) return Promise.resolve([]); const m = marks.get(s.u), l = [s.u].concat(m ? [m] : []); if (m) sent.add(m); release(s.u); return line.away(s.u).then(() => l); },
    up() { line.note({ up: 1 }); return this.leave(); }, over() { o.ended = true; beat(); },
    leave() { if (left) return Promise.resolve(); if (P && shown) P.bye(); left = true; clearInterval(clock); clearInterval(drum); clearTimeout(soon); document.removeEventListener('visibilitychange', seen); root.removeEventListener('pagehide', bye); if (P) setTimeout(() => P.close(), 300); return line.leave(); }
  });
}
api.lobby = { watch: watch, table: tableAt, mark: mark, own: () => rand(22), sheetOf: sheetOf, NUMBERS: { beat: BEAT / 1000, gone: GONE / 1000, life: LIFE, rows: ROWS, bytes: NOTE, seat: KEEP / 60000 }, TAG: TAG };

root.LIVE3MC = api;
})(window);
