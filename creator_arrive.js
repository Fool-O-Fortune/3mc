/* 3MC - the creator, and how one comes in: the address may ask for a part of the page, for a new hero, or for one that is kept in this browser.
   #create  #sheet  #roll  #load  #new  #file (a hero from a file that the first page was given)        and with a hero: #sheet=<which>  #change=<which>
   which: now = the one in the creator, c3 = one of My characters, g... = the one who walks in the open world. Nothing is lost: whoever stood in the creator waits in My characters. */
(function () {
  'use strict';
  var K = window.Creator3MC, NOW = '3mc.character.v1', SAVED = '3mc.characters.v1', WORLDS = 'adventure3mc.games.v1', TALE = 'adventure3mc.tale.v1.', AWAY = 'adventure3mc.away.v1'; if (!K || !K.logic) return;
  var L = K.logic, $ = function (id) { return document.getElementById(id); };
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function read(k) { try { var v = JSON.parse(get(k)); return v && typeof v === 'object' ? v : null; } catch (e) { return null; } }
  function mine() { var a = read(SAVED); return Array.isArray(a) ? a.filter(function (x) { return x && typeof x.text === 'string'; }) : []; }
  // the one who stands in the creator goes to My characters, unless it is empty, is there already, or differs from the one who comes only by its level
  function park(next) {
    var c = K.get(), t = L.toText(c), a = mine(), n = 1; if (L.isBlank(c) || a.some(function (x) { return x.text === t; })) return true;
    if (next && L.toText(Object.assign({}, c, { level: next.level })) === L.toText(next)) return true;
    a.forEach(function (x) { n = Math.max(n, (parseInt(String(x.id).slice(1), 10) || 0) + 1); }); a.push({ id: 'c' + n, name: c.name || 'Unnamed', text: t }); return set(SAVED, JSON.stringify(a));
  }
  function find(which) {                          // -> { c: the character, from: words } or null
    if (which === 'now') return { c: K.get(), from: '' }; var x = mine().filter(function (y) { return y.id === which; })[0]; try { if (x) return { c: L.fromText(x.text), from: 'My characters' }; } catch (e) { return null; }
    var b = read(WORLDS), g = b && b.games && b.games[which], t, c; if (!g) return null; c = g.char && g.char.scores ? g.char : (t = read(TALE + which)) && t.char && t.char.scores ? t.char : null; if (!c) return null;
    try { return { c: L.adopt(Object.assign({}, c, { name: c.name || g.name, level: g.level || c.level })), from: 'the open world', world: { id: which, name: c.name || g.name, level: g.level || c.level } }; } catch (e) { return null; }
  }
  function arrive() {
    var m = /^#(create|sheet|roll|load|new|file|change)\b=?([^&]*)/.exec(location.hash || ''); if (!m) return; var what = m[1], which = ''; try { which = decodeURIComponent(m[2]); } catch (e) { /* a broken address asks for nobody */ }
    if (what === 'new') { if (park(null)) { K.set(L.fresh()); K.go(0); } }
    if (what === 'file') {
      var t = null, c = null; try { t = sessionStorage.getItem('3mc.file'); sessionStorage.removeItem('3mc.file'); if (t) c = L.fromText(t); } catch (e) { c = null; } if (c && park(c)) { K.loadText(L.toText(c), 'the file'); what = 'sheet'; } else what = 'load';
    }
    if (which) {
      var h = find(which), same = h && L.toText(h.c) === L.toText(K.get()); if (h && !same && park(h.c)) K.loadText(L.toText(h.c), h.from);
      if (h && what === 'change') { var left = K.engine.left(K.get()); K.go(left.aspects > 0 || left.scores > 0 ? 1 : left.ap > 0 ? 3 : 0); if (h.world) { set(AWAY, JSON.stringify(h.world)); K.go(left.aspects > 0 || left.scores > 0 ? 1 : left.ap > 0 ? 3 : 0); } }          // what is changed here goes back into the tale: the open world asks for it when it opens
    }
    var tab = { sheet: 'tSheet', roll: 'tRoll', load: 'tLoad' }[what]; if (tab && $(tab)) $(tab).click(); try { history.replaceState(null, '', location.pathname + location.search + (tab ? '#' + what : '')); } catch (e) { /* the address stays */ }
  }
  arrive(); window.addEventListener('hashchange', arrive);
})();
