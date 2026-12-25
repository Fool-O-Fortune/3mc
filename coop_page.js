/* 3MC - coop by link: the page. It draws the game of coop.js, keeps the games in this browser and makes the links.
   Nothing is sent from here: a link leaves only when the player shares or copies it. Everything a player typed is written as text, never as markup. */
(function () {
  'use strict';
  var C = window.COOP3MC, P = window.PLAY3MC, KEY = 'coop3mc.games.v1', KEYC = 'coop3mc.character.v1', KEYG = 'coop3mc.guide.v1', KEYT = '3mc.character.v1', KEPT = 20;
  var $ = function (id) { return document.getElementById(id); };
  var g = null, st = null, me = [], focus = -1, asked = false, guideOn = true, charIn = null, charSource = 'none', count = 2, picked = -1, joining = false, link = '', linkRun = 0, books = null;

  // ---- small helpers
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function note(t) { $('note').textContent = t || ''; if (t) try { $('note').scrollIntoView({ block: 'center' }); } catch (e) {} }
  function fresh() { return String(Math.floor(Math.random() * 1e9)); }
  function base() { return location.href.split('#')[0].split('?')[0]; }
  function top() { try { window.scrollTo(0, 0); } catch (e) {} }
  function show(id) { ['choice', 'home', 'lobby', 'game'].forEach(function (x) { $(x).hidden = x !== id; }); $('homeP').hidden = id === 'home'; }
  if (!C || !C.start) { note('The game could not load all its parts. Reload the page.'); return; }

  // ---- the games kept in this browser: the packed game, who plays here, and how often each turn was opened here
  function kept() { if (books) return books; try { books = JSON.parse(get(KEY)); } catch (e) {} if (!books || typeof books !== 'object' || !Array.isArray(books.order) || !books.games || typeof books.games !== 'object') books = { order: [], games: {} }; return books; }
  function record(k) { var b = kept().games[k]; return b && typeof b.t === 'string' ? b : null; }
  // ---- for the first page: begin. How far the tale is, whose turn it is, who else plays, and the whole character of the one who plays here
  function forHome(was) {
    var s = st ? C.status(st) : null, c = charIn && (charIn.character || charIn), mine = me.length && g.c[me[0]] ? g.c[me[0]][0] : '', mates = []; was = was || {};
    g.c.forEach(function (a, i) { if (!a || i === me[0]) return; try { var x = C.uncut(a); mates.push({ name: x.name, level: x.level, people: x.people || '', weapon: x.weapon, scores: x.scores }); } catch (e) { /* that one stays without a picture */ } });
    return { n: s ? s.encounter : 0, of: s ? s.of : 0, turn: s && st.phase !== 'end' ? g.n[s.turn] : '', mine: !!s && me.indexOf(s.turn) >= 0, end: st && st.phase === 'end' ? st.end.kind : '', mates: mates, char: c && c.classes && c.name === mine ? c : was.char && was.char.name === mine ? was.char : null };
  }
  // ---- for the first page: end
  function keep() {
    var k = C.key(g), b = kept(), r = b.games[k] || (b.games[k] = { open: {} }); r.t = C.pack(g); r.me = me.slice(); r.at = Date.now(); r.about = forHome(r.about); if (!r.open) r.open = {};
    b.order = [k].concat(b.order.filter(function (x) { return x !== k; })); b.order.splice(KEPT).forEach(function (x) { delete b.games[x]; });
    if (!set(KEY, JSON.stringify(b))) note('This browser refused to keep the game. Copy the link to keep it yourself.');
    return r;
  }
  function forget(k) { var b = kept(); delete b.games[k]; b.order = b.order.filter(function (x) { return x !== k; }); set(KEY, JSON.stringify(b)); }

  // ---- the link of the game in hand: the address follows it, so that a reload goes on from here
  function makeLink() {
    var run = ++linkRun; link = ''; hands();
    return C.toText(g).then(function (t) { if (run !== linkRun) return; link = base() + '#g=' + t; try { history.replaceState(null, '', '#g=' + t); } catch (e) {} hands(); });
  }

  // ---- the character: chosen on this page, else the one the table keeps in this browser, else the plain default
  function pickChar() { var k = P.pickCharacter(get(KEYC), get(KEYT)); charIn = k.input; charSource = k.source; if ($('useTable')) $('useTable').hidden = !(k.table && charSource !== 'table'); }
  function who() {
    var c = P.character(charIn), box = $('who'), how = charSource === 'table' ? ', from the creator.' : c.from === 'quick' ? ', your quick character.' : c.from === 'table' ? ', the character you gave to this page.' : ', the plain default.';
    box.textContent = ''; var p = el('div'); p.append('You bring ', el('b', '', c.name), ', level ' + c.level + how); box.append(p, el('span', 'small', P.sheetLine(c) + ' ' + C.blowLine(c)));
  }
  function useChar(input, say) { set(KEYC, JSON.stringify(input || { plain: true })); pickChar(); who(); $('change').open = false; note(''); $('who').append(el('div', 'small', say)); }
  function takeText(t) {
    var d = null; try { d = JSON.parse(t); } catch (e) {} var c = d && d.character && typeof d.character === 'object' ? d.character : d;
    if (!c || typeof c !== 'object' || !c.scores || typeof c.scores !== 'object') { note('That text is not character data from the creator.'); return; } useChar(P.character(d), 'Ready.');
  }
  function charBox(slot) {                        // the one box for the character, moved to where it is needed
    if (!$('who')) {
      $(slot).append($('charT').content.cloneNode(true));
      ['cBest1', 'cBest2', 'cBest3'].forEach(function (id, i) { P.SCORES.forEach(function (s) { $(id).append(el('option', '', s)); }); $(id).value = ['Strength', 'Awareness', 'Charisma'][i]; });
      $('useQuick').onclick = function () { useChar({ name: $('cName').value, level: Number($('cLevel').value) || 1, best: [$('cBest1').value, $('cBest2').value, $('cBest3').value] }, 'Ready.'); };
      $('useDefault').onclick = function () { useChar(null, 'Ready.'); };
      $('useTable').onclick = function () { try { window.localStorage.removeItem(KEYC); } catch (e) {} pickChar(); who(); $('change').open = false; };
      $('usePaste').onclick = function () { takeText($('cPaste').value); };
      $('cFile').onchange = function (e) { var f = e.target.files && e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { $('cPaste').value = String(r.result); takeText(String(r.result)); }; r.onerror = function () { note('That file could not be read.'); }; r.readAsText(f); };
    } else if (!$(slot).contains($('who'))) { $(slot).append($('who'), $('change')); }
    pickChar(); who();
  }
  // back from the table in another tab: the character kept there may be new
  document.addEventListener('visibilitychange', function () { if (!document.hidden && $('who') && (!$('home').hidden || !$('lobby').hidden)) { pickChar(); who(); } });

  // ---- home: my games, and a new game
  function about(seed, l) { var c = C.campaign(seed, l); return { era: c.era, people: c.people ? c.people.people : 'many peoples', start: c.start_name ? c.start_name.name : 'a place without a name' }; }
  function where() {
    var v = $('seed').value, a = about(v || '0'), box = $('where'); box.textContent = '';
    box.append('This seed draws ', el('b', '', a.era), '. Who lives there: ' + a.people + '. It starts in ' + a.start + '.');
    if ($('makeOne')) $('makeOne').href = 'creator.html?era=' + encodeURIComponent(a.era) + '&seed=' + encodeURIComponent(v);
  }
  function nameFields() {
    var old = [].map.call($('names').querySelectorAll('input'), function (i) { return i.value; }); $('names').textContent = '';
    for (var i = 0; i < count; i++) { var l = el('label'), inp = el('input'); inp.maxLength = C.NAME_MAX; inp.autocomplete = 'off'; inp.id = 'name' + i; inp.value = old[i] || ''; l.append(el('span', '', i ? 'Friend ' + (count > 2 ? i : '') : 'Your name'), inp); $('names').append(l); }
    [].forEach.call(document.querySelectorAll('.cnt'), function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.n) === count)); });
  }
  function stateLine(x) { var f = C.free(x); if (f.length) return 'Waiting for ' + f.map(function (i) { return x.n[i]; }).join(' and ') + ' to join.'; var s = C.replay(x), t = C.status(s); return t.phase === 'end' ? 'The tale is over: ' + s.end.kind + '.' : 'Encounter ' + t.encounter + ' of ' + t.of + '. It is the turn of ' + x.n[t.turn] + '.'; }
  function home() {
    g = null; st = null; me = []; focus = -1; picked = -1; linkRun++; show('home'); note(''); charBox('slotHome'); nameFields(); if (!$('seed').value) $('seed').value = fresh(); where();
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    var list = $('mine'); list.textContent = ''; kept().order.forEach(function (k) {
      var r = record(k), x = null, line; try { x = C.unpack(r.t); line = stateLine(x); } catch (e) { x = null; } if (!x) return;
      var c = el('div', 'card kept'), d = el('div'), a = el('button', '', 'Open'), b = el('button', 'ghost', 'Forget'); a.type = b.type = 'button';
      d.append(el('b', '', x.n.join(', ')), el('div', 'small', 'Seed \u201c' + x.s + '\u201d. ' + line)); a.onclick = function () { note(''); enter(x, r.me || [], true); }; b.onclick = function () { if (b.dataset.sure) { forget(k); home(); } else { b.dataset.sure = '1'; b.textContent = 'Really forget?'; } };
      c.append(d, a, b); list.append(c);
    });
    $('mineBox').hidden = !list.children.length; top();
  }
  $('seed').oninput = where; $('another').onclick = function () { $('seed').value = fresh(); where(); };
  [].forEach.call(document.querySelectorAll('.cnt'), function (b) { b.onclick = function () { count = Number(b.dataset.n); nameFields(); }; });
  $('make').onclick = function () {
    var names = [].map.call($('names').querySelectorAll('input'), function (i) { return i.value; }); note('');
    try { var x = C.start($('seed').value || fresh(), names, charIn); enter(x, [0], false); } catch (e) { note(e.message); }
  };
  function textOf(s) { s = String(s || ''); var m = /#g=([^\s"'<>]*)/.exec(s); return m ? m[1] : s.trim(); }
  $('openPaste').onclick = function () { note(''); open(textOf($('paste').value), false); };
  $('toHome').onclick = home;

  // ---- a link is opened: read it, then compare it with the game kept here
  function open(text, reload) {
    var x; try { x = C.read(decodeURIComponent(text)).game; } catch (e) { var m = e instanceof URIError ? C.BROKEN : e.message; home(); note(m); return; }
    note(''); var r = record(C.key(x)), k = null; if (r) try { k = C.unpack(r.t); } catch (e) { k = null; }
    if (!k) { enter(x, [], true, reload); return; }
    var how = C.relate(k, x), mine = Array.isArray(r.me) ? r.me : [];
    if (how.how === 'same' || how.how === 'newer') enter(x, mine, true, reload);
    else if (how.how === 'join') { enter(C.merge(k, x), mine, true, reload); note('Two friends joined at the same time. This page put both links together.'); }
    else if (how.how === 'older') {
      if (reload) { enter(k, mine, true, true); return; }
      ask2('You have a newer turn of this game.', 'On this device: ' + moves(k) + ' ' + stateLine(k), 'In the link: ' + moves(x) + ' ' + stateLine(x), 'Keep the newer turn', 'Open the older one', k, x, mine);
    } else if (how.at < 0) { var ch = function (y) { var c = C.uncut(y.c[how.player]); return c.name + ', level ' + c.level + '.'; }; ask2('Two characters for ' + x.n[how.player], 'On this device: ' + ch(k), 'In the link: ' + ch(x), 'Keep the one on this device', 'Take the one in the link', k, x, mine); }
    else ask2('Two moves were made from the same turn.', 'On this device: ' + C.moveLine(k, how.at + 1) + ' ' + moves(k), 'In the link: ' + C.moveLine(x, how.at + 1) + ' ' + moves(x), 'Keep the move on this device', 'Take the move in the link', k, x, mine);
  }
  function moves(x) { return !x.m.length ? 'No move yet.' : x.m.length === 1 ? '1 move so far.' : x.m.length + ' moves so far.'; }
  function ask2(t, a, b, one, two, k, x, mine) {
    show('choice'); $('choT').textContent = t; $('choA').textContent = a; $('choB').textContent = b; $('choKeep').textContent = one; $('choTake').textContent = two;
    $('choKeep').onclick = function () { enter(k, mine, true); }; $('choTake').onclick = function () { enter(x, mine, true); }; top();
  }
  function enter(x, mine, opened, reload, who) {  // this game is now the one on the page; "who" holds the phone, when that is known
    g = x; me = mine.filter(function (i) { return i >= 0 && i < g.n.length; }); st = C.full(g) ? C.replay(g) : null; asked = false; picked = -1; joining = false;
    var r = keep(); if (st && st.phase !== 'end' && opened && !reload && (!me.length || me.indexOf(st.turn) >= 0)) { r.open[st.steps.length] = (r.open[st.steps.length] || 0) + 1; set(KEY, JSON.stringify(kept())); }
    focus = who >= 0 ? who : st && me.indexOf(st.turn) >= 0 ? st.turn : me.length ? me[0] : -1; draw(); makeLink(); top();
  }

  // ---- "Send the turn to ...": share, copy the link, copy as text
  function message(kind, name) {
    var intro = kind === 'join' ? name + ', play with us! It is a short tale for ' + g.n.length + ' friends. Open the link, tap your name and join.' : kind === 'end' ? 'Our tale is over: ' + st.end.kind + '. Open the link to read it.' : 'Your turn, ' + name + '! ' + (st.steps.length ? 'Last move: ' + C.moveLine(g).replace(/ \(Dice: [^)]*\)$/, '') + ' ' : '') + 'Open the link to play.';
    return intro;
  }
  function copy(b, text, was) {
    var done = function (w) { b.textContent = w; setTimeout(function () { b.textContent = was; }, 1800); }, plain = function () { var t = b.closest('.hand,#whole').querySelector('textarea'); if (t) { t.hidden = false; t.value = text; t.focus(); t.select(); } done('Select it and copy'); };
    try { navigator.clipboard.writeText(text).then(function () { done('Copied'); }, plain); } catch (e) { plain(); }
  }
  function sendBox(box, title, kind, name, more) {
    box.textContent = ''; box.append(el('p', 'big', title)); (more || []).forEach(function (n) { if (n) box.append(n); });
    var s = el('div', 'stack'), ready = !!link, add = function (id, text, ghost, fn) { var b = el('button', ghost ? 'ghost' : '', text); b.type = 'button'; b.setAttribute('data-do', id); b.disabled = !ready; b.onclick = function () { fn(b); }; s.append(b); return b; };
    if (navigator.share) add('share', 'Share the link', false, function () { try { navigator.share({ title: '3MC: play with friends', text: message(kind, name), url: link }).catch(function () {}); } catch (e) { note('This browser could not share. Copy the link instead.'); } });
    add('copy', 'Copy the link', !!navigator.share, function (b) { copy(b, link, 'Copy the link'); }); add('text', 'Copy as text', true, function (b) { copy(b, message(kind, name) + '\n' + link, 'Copy as text'); });
    var t = el('textarea'); t.readOnly = true; t.hidden = true; t.setAttribute('aria-label', 'the link'); box.append(s, t); return s;
  }
  function hands() {                              // the box that hands the game on, in the lobby or in the game
    if (!g) return;
    if (!st) {
      var f = C.free(g), box = $('lobSend'), on = me.length > 0; box.hidden = !on; if (!on) return;
      sendBox(box, 'Send this link to ' + g.n[f[0]], 'join', g.n[f[0]], [el('p', '', f.length > 1 ? 'Then ' + g.n[f[0]] + ' sends a new link to ' + g.n[f[1]] + '. The tale begins when everybody is in.' : g.n[f[0]] + ' joins, and then the tale begins.')]); return;
    }
    var h = $('hand'), over = st.phase === 'end'; h.hidden = over ? false : focus === st.turn || (!me.length && !asked); $('foot').hidden = h.hidden || over; if (h.hidden) return;
    if (over) { sendBox(h, 'Send the ending to your friends', 'end', ''); var again = el('button', 'ghost', 'A new game'); again.type = 'button'; again.onclick = function () { $('seed').value = fresh(); home(); }; h.append(el('div', 'stack')); h.lastChild.append(again); return; }
    var n = st.names[st.turn], here = me.indexOf(st.turn) >= 0, pass = el('div', 'stack'), b = el('button', here ? '' : 'ghost', 'Pass the phone to ' + n); b.type = 'button'; b.setAttribute('data-do', 'pass'); pass.append(b);
    b.onclick = function () { if (me.indexOf(st.turn) < 0) me.push(st.turn); focus = st.turn; keep(); draw(); hands(); top(); };
    if (here) { sendBox(h, 'Pass the phone to ' + n, 'turn', n, [pass, el('p', 'small', 'Or send the turn to ' + n + ':')]); }
    else { sendBox(h, 'Send the turn to ' + n, 'turn', n); h.append(el('p', 'small', 'At the same table, with one phone?'), pass); }
    $('toHand').textContent = here ? 'Pass the phone to ' + n : 'Send the turn to ' + n;
  }
  // the bar at the bottom steps aside while the box itself is in view
  if (window.IntersectionObserver) new IntersectionObserver(function (l) { $('foot').style.visibility = l[l.length - 1].isIntersecting ? 'hidden' : ''; }, { threshold: 0.5 }).observe($('hand'));
  $('toHand').onclick = function () { $('hand').scrollIntoView({ block: 'center' }); };

  // ---- before the tale: who is in, and joining
  function lobby() {
    show('lobby'); var f = C.free(g), on = me.length > 0 && !joining, a = about(g.s, g.l), host = g.n[0];
    $('lobT').textContent = on ? 'You are in, ' + g.n[me[me.length - 1]] + '.' : joining ? 'Who joins on this phone?' : host + ' invites you to play!'; $('lobP').textContent = on ? '' : joining ? 'Tap your name, look at your character, then tap Join.' : 'A short tale for ' + g.n.length + ' friends. You take turns, and the game travels in a link. Tap your name, look at your character, then tap Join.';
    if (f.indexOf(picked) < 0) picked = f.length === 1 ? f[0] : -1;
    $('joinBox').hidden = on; $('joinHere').hidden = !on; var box = $('pickName'); box.textContent = '';
    g.n.forEach(function (n, i) {
      if (g.c[i]) { var c = C.uncut(g.c[i]); box.append(el('div', 'small', '\u2713 ' + n + ' is in' + (c.name === n ? '' : ', with ' + c.name) + ', level ' + c.level + '.')); return; }
      var b = el('button', 'name', 'I am ' + n); b.type = 'button'; b.setAttribute('data-name', i); b.setAttribute('aria-pressed', String(picked === i)); b.onclick = function () { picked = i; lobby(); }; box.append(b);
    });
    $('lobWhere').textContent = 'The campaign of the seed \u201c' + g.s + '\u201d: ' + a.era + '. Who lives there: ' + a.people + '. It starts in ' + a.start + '.'; if (!on) { charBox('slotLobby'); var mine = P.character(charIn).name, twin = g.c.some(function (x) { return x && C.uncut(x).name === mine; }), old = $('twin'); if (old) old.remove(); if (twin) { $('change').open = true; $('who').append(el('div', 'small', mine + ' is already at this table. Choose another hero below, or bring a second one of that name.')); $('who').lastChild.id = 'twin'; } } if ($('makeOne')) $('makeOne').href = 'creator.html?era=' + encodeURIComponent(a.era) + '&seed=' + encodeURIComponent(g.s);
    $('join').textContent = picked >= 0 ? 'Join as ' + g.n[picked] : 'Join'; hands();
  }
  $('joinHere').onclick = function () { joining = true; picked = -1; lobby(); };
  $('join').onclick = function () {
    var p = picked; if (!(p >= 0)) { note('Tap your name first.'); return; }
    try { var x = C.join(g, p, charIn); note(''); enter(x, me.filter(function (i) { return i !== p; }).concat(p), false, false, p); } catch (e) { note(e.message); }
  };

  // ---- the tale on the page
  function side(s, won) {
    var d = el('div', 'side' + (won ? ' won' : '')), r = el('div'); d.append(el('small', '', s.name + ' \u00b7 ' + s.what)); s.dice.forEach(function (v, i) { r.append(el('span', 'die' + (s.dice.length > 1 && i !== s.dice.indexOf(s.die) ? ' drop' : ''), v)); });
    var t = el('div', '', s.die + ' ' + (s.num < 0 ? '\u2212' : '+') + ' ' + Math.abs(s.num) + (s.step ? ' ' + (s.step < 0 ? '\u2212' : '+') + ' ' + Math.abs(s.step) : '') + ' = '); t.append(el('b', '', s.total)); d.append(r, t);
    if (s.adv) d.append(el('small', '', s.adv < 0 ? 'two dice: the lower is kept' : 'two dice: the higher is kept')); return d;
  }
  function entry(e) {
    if (e.k === 'title' || e.k === 'head') return el('h2', '', e.t); if (e.k === 'sub') return el('h3', '', e.t);
    if (e.k === 'roll') { var d = el('div'), r = el('div', 'roll'); r.append(side(e.a, e.win === 'a'), side(e.b, e.win === 'b')); d.append(r, el('p', 'small', e.why.charAt(0).toUpperCase() + e.why.slice(1) + '.')); return d; }
    if (e.k === 'saying') { var p = el('p', 'saying'); p.append(el('em', '', e.t)); return p; }
    return el(e.k === 'end' ? 'div' : 'p', { num: 'small num', opened: 'opened', you: 'you', ask: 'ask', end: 'card end', best: 'best' }[e.k] || '', (e.k === 'you' ? '\u25b8 ' : '') + e.t);
  }
  function strip() {
    var s = C.status(st), box = $('strip'), l = el('div', 'players'), w = el('div', 'where'), dots = '', i; box.textContent = '';
    s.players.forEach(function (p) { var d = el('div', 'pl' + (p.turn ? ' now' : '') + (p.down ? ' down' : '')); d.append(el('b', '', (p.turn ? '\u25b8 ' : '') + p.name), el('small', '', p.down ? 'down' : p.hp + ' of ' + p.max + ' Health Points')); l.append(d); });
    for (i = 0; i < s.ticks; i++) dots += i < s.clock ? '\u25cf' : '\u25cb';
    var add = function (a, b) { var x = el('span'); x.append(el('b', '', a), ' ' + b); w.append(x); }; add('Encounter', s.encounter + ' of ' + s.of); add('Clock', dots); if (s.beast) add(s.beast.kind, s.beast.hp + ' of ' + s.beast.max); box.append(l, w);
  }
  function wayButton(b, x) {
    b.textContent = ''; b.append(el('span', 'act', x.act), el('span', 'lab', x.label)); if (x.warn) b.append(el('span', 'warn', x.warn)); if (x.guide) b.append(el('span', 'g', x.guide)); b.onclick = function () { go(x.go); };
  }
  function draw() {
    if (!g) return; if (!st) { lobby(); return; }
    show('game'); $('game').className = guideOn ? '' : 'noguide'; $('gTog').textContent = 'Guide: ' + (guideOn ? 'on' : 'off'); $('gTog').setAttribute('aria-pressed', String(guideOn));
    var over = st.phase === 'end', mine = !over && focus === st.turn, stranger = !over && !me.length && !asked, n = over ? '' : st.names[st.turn], s = C.since(st, focus); strip();
    $('turnT').textContent = over ? 'The tale is over' : mine ? n + ', it is your turn' : 'It is the turn of ' + n; $('ask').hidden = !stranger; if (stranger) { $('askT').textContent = 'This link holds the turn of ' + n + '. Are you ' + n + '?'; $('askYes').textContent = 'Yes, I am ' + n; }
    var lines = s.lines; if (!me.length && !mine) { var last = st.steps.length; lines = st.log.filter(function (e) { return e.n === last; }); }
    $('linesT').textContent = !me.length && !mine && st.steps.length ? 'The last move' : s.own ? 'Your move' : s.first ? 'The tale so far' : 'Since your last turn';
    var box = $('lines'); box.textContent = ''; lines.forEach(function (e) { box.append(entry(e)); }); $('jumpP').hidden = !(mine && lines.length > 6); $('moves').hidden = !mine;
    if (mine) {
      $('nowT').textContent = st.phase === 'door' ? 'How will they see you?' : st.phase === 'fight' ? 'Your move in the fight' : 'Your move, ' + n; var told = lines.some(function (e) { return e.part === 'want'; }); $('goal').hidden = told || st.phase === 'door'; $('goal').textContent = C.goal(st);
      var lk = C.look(st, guideOn); $('look').hidden = !lk; if (lk) wayButton($('look'), lk); var w = $('ways'); w.textContent = '';
      C.ways(st, guideOn).forEach(function (x) { var b = el('button', 'way' + (x.quiet ? ' ghost' : '')); b.type = 'button'; b.setAttribute('data-id', x.id); wayButton(b, x); w.append(b); }); ownBox();
    }
    var t = $('tale'); t.textContent = ''; if ($('whole').open) st.log.forEach(function (e) { t.append(entry(e)); }); hands();
  }
  $('whole').ontoggle = function () { if (st) { var t = $('tale'); t.textContent = ''; if ($('whole').open) st.log.forEach(function (e) { t.append(entry(e)); }); } };
  $('copyTale').onclick = function () { copy($('copyTale'), C.tell(st).join('\n\n'), 'Copy the tale'); };
  $('jump').onclick = function () { $('moves').scrollIntoView({ block: 'start' }); };
  $('askYes').onclick = function () { me = [st.turn]; focus = st.turn; keep(); draw(); top(); };
  $('askNo').onclick = function () { asked = true; draw(); };
  $('gTog').onclick = function () { guideOn = !guideOn; set(KEYG, guideOn ? '1' : '0'); draw(); };

  // ---- the player's own move: the box stays, so a draft is never lost while the same player is on turn
  var ownNow = null, ownFor = '';
  function ownBox() {
    var o = ownNow = C.own(st, guideOn), sel = $('ownScore'), id = C.key(g) + '|' + st.turn, was = sel.value, group = null, kind = ''; $('own').hidden = !o; $('ownErr').textContent = ''; if (!o) return; sel.textContent = '';
    o.list.forEach(function (x) { if (x.kind !== kind) { group = el('optgroup'); group.label = x.kind === 'aspect' ? 'Aspects' : 'Ability Scores'; sel.append(group); kind = x.kind; } var p = el('option', '', x.label); p.value = x.name; group.append(p); });
    sel.value = id === ownFor && was ? was : o.best; if (id !== ownFor) $('ownText').value = ''; ownFor = id; $('ownAbout').textContent = o.about; ownChance();
  }
  function ownChance() { var v = $('ownScore').value, x = ownNow && ownNow.list.filter(function (y) { return y.name === v; })[0]; $('ownDice').textContent = x ? 'd20 ' + x.label.slice(x.name.length + 1) + x.dice + '.' : ''; $('ownChance').hidden = !(x && x.guide); $('ownChance').textContent = x && x.guide ? x.guide : ''; }
  $('ownScore').onchange = ownChance; $('ownText').oninput = function () { $('ownErr').textContent = ''; };
  $('own').onsubmit = function (e) { e.preventDefault(); if (!P.ownText($('ownText').value)) { $('ownErr').textContent = P.EMPTY; $('ownText').focus(); return; } if (go({ c: 'own', t: $('ownText').value, s: $('ownScore').value })) $('ownText').value = ''; };

  // ---- a move: the dice are rolled here, once, and written into the game
  function go(m) {
    note(''); var r = record(C.key(g)), n = st.steps.length, seen = r && r.open ? r.open[n] || 1 : 1, x;
    try { x = C.move(g, m, Math.random, seen); } catch (e) { note('That move did not work (' + e.message + '). The game is unchanged.'); return false; }
    g = x.game; st = x.st; if (me.indexOf(focus) < 0 && focus >= 0) me.push(focus); keep(); draw(); makeLink();
    try { $('turnT').scrollIntoView({ block: 'start' }); window.scrollBy(0, -170); } catch (e) {} return true;
  }

  // ---- the lists of the panels, then the arrival
  C.SIMPLIFIES.forEach(function (t) { $('simpList').append(el('li', '', t)); }); C.ENDING_RULES.forEach(function (t) { $('endList').append(el('li', '', t)); }); C.DICE_NOTES.forEach(function (t) { $('diceList').append(el('li', '', t)); });
  guideOn = get(KEYG) !== '0';
  // ---- live play: begin. coop_live.js lays its own steps around these functions. Without that file the page works as before
  var LV = window.COOPLIVE3MC && window.COOPLIVE3MC.attach({ C: C, P: P, $: $, get: get, set: set, el: el, note: note, fresh: fresh, base: base, top: top, show: show, copy: copy, sendBox: sendBox, charBox: charBox, pickChar: pickChar, who: who, record: record, kept: kept, moves: moves, stateLine: stateLine, about: about, ask2: ask2,
    at: function () { return { g: g, st: st, me: me, focus: focus, asked: asked, picked: picked, link: link, charIn: charIn, charSource: charSource, count: count, guide: guideOn }; },
    put: function (x) { if (x.g) { g = x.g; st = C.full(g) ? C.replay(g) : null; } if (x.me) me = x.me; if ('focus' in x) focus = x.focus; if ('asked' in x) asked = x.asked; },
    fn: { home: home, enter: enter, open: open, arrive: arrive, lobby: lobby, draw: draw, hands: hands, go: go, makeLink: makeLink, forget: forget, keep: keep } });
  if (LV) { home = LV.home; enter = LV.enter; open = LV.open; arrive = LV.arrive; lobby = LV.lobby; draw = LV.draw; hands = LV.hands; go = LV.go; makeLink = LV.makeLink; forget = LV.forget; keep = LV.keep; $('toHome').onclick = home; }
  // ---- live play: end
  // ---- for the first page: begin. #my= a game that this browser keeps; #with= a new tale with one hero; #table= the open tables, with one hero. Nothing goes live by itself: that is a button of this page
  function guest(ref) {
    function rd(k) { try { return JSON.parse(window.localStorage.getItem(k)); } catch (e) { return null; } }
    if (ref === 'now') return rd('3mc.character.v1'); var l = rd('3mc.characters.v1'), i, b, x, c; if (Array.isArray(l)) for (i = 0; i < l.length; i++) if (l[i] && l[i].id === ref) { try { return JSON.parse(l[i].text); } catch (e) { return null; } }
    b = rd('adventure3mc.games.v1'); x = b && b.games && b.games[ref]; if (!x) return null; c = x.char && x.char.scores ? x.char : (rd('adventure3mc.tale.v1.' + ref) || {}).char; return c && c.scores ? Object.assign({}, c, { name: c.name || x.name, level: x.level || c.level }) : null;
  }
  function sent() {
    var m = /^#(my|with|table)\b=?([^&]*)/.exec(location.hash), w = /[#&]s=([^&]*)/.exec(location.hash), r = null, x = null, ref = '', word = '', e = null; if (!m) return false; try { ref = decodeURIComponent(m[2]); word = w ? decodeURIComponent(w[1]) : ''; } catch (z) { /* a broken address asks for nobody */ }
    if (m[1] === 'my') { try { r = record(ref); x = r && C.unpack(r.t); } catch (z) { x = null; } if (!x) return false; enter(x, r.me || [], true); try { var l = JSON.parse(get('coop3mc.live.v1')) || {}, live = Object.keys(l).some(function (k) { return l[k] && l[k].g === ref && l[k].m === 'live'; }); if (live && $('liveOffer')) $('liveOffer').open = true; } catch (z) { /* it goes on by links */ } return true; }
    x = ref ? guest(ref) : null; if (ref === 'now') { try { window.localStorage.removeItem(KEYC); } catch (z) {} } else if (x) set(KEYC, JSON.stringify(x)); home(); if (word) { $('seed').value = word; where(); }
    e = m[1] === 'table' ? $('tables') : $('names').previousElementSibling.previousElementSibling; if (e) setTimeout(function () { try { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -10); } catch (z) {} }, 60); return true;
  }
  // ---- for the first page: end
  function arrive(reload) { var m = /^#g=(.*)$/.exec(location.hash); if (m) open(m[1], reload); else if (!sent()) home(); }
  window.addEventListener('hashchange', function () { arrive(false); });
  var nav = null; try { nav = performance.getEntriesByType('navigation')[0].type; } catch (e) {}
  arrive(nav === 'reload');
})();
