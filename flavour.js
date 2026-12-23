/* 3MC flavour (S8): the choices a class holds, and where its road leads.
   Loaded by ONE tag after creator.js. Reads window.RULES3MC at run time (classes, trees, class_steps),
   so it follows every rebuild of the data. Needs window.Creator3MC (get, engine); changes nothing in it.
   Every rules word shown here comes from the data. One table is typed in: the eleven domains with their
   Minor miracles, word for word from the manual (2.2.3), used until the data carries them (miracles.domains).
   A class that belongs to no road (none in the data yet) simply shows no panel: roads are read from trees. */
(function (root) {
'use strict';

// ---------------------------------------------------------------- pure logic (the node test uses it too)
var STEPS = ['base', 'advanced', 'apex'];
var SKIP_LABEL = /^(Price|Req|Preset|Door|In order)$/;
var IN_PLAY = /at the start of a fight|once a turn|until your next turn/i;       // decided at the table: nothing to set
var LASTING = /\b(?:chosen|studied) at a long rest\b|\bchosen once\b/i;

var DOMAINS = [   // the manual, 2.2.3: "Domains" and "The miracles of the eleven domains" (Minor)
  ['Cosmic Spirit', "lend one of your scores to an ally's roll, which also takes an advantage die. Price: yours counts as 0 until your next turn."],
  ['Light ~ The Secret Fire', 'a reaction. An attacker you can see rolls with a disadvantage die. Price: you glow, and cannot Hide until your next turn.'],
  ['Nature', 'until dawn you cannot be lost under open sky, and you find water and shelter within the hour. Price: until then, a disadvantage die on Sense in tombs and tunnels.'],
  ['Natural Elements (Fire, Earth, Water, Air)', 'a reaction. Refuse one push, pull or knock-down. Price: your next Evade this round rolls at \u22125.'],
  ['Magic', "with their leave, cast an ally's weakest spell as yours this turn. Price: the ally cannot cast it until its next turn."],
  ['Madness', 'ask one question about what is before you, and get a true but skewed answer. Price: a compulsion for the scene, named by the World Master.'],
  ['Order', 'one willing ally reads every d20 as 11 until your next turn. Price: no natural 20 for that ally.'],
  ['Dream ~ Tempest of Creation', 'wear another face until dawn. Price: your shadow and your reflection stay your own.'],
  ['Erudition ~ Sea of Knowledge', 'for a scene, your Conviction stands in for one trade or tongue you lack. Price: never the same one twice in a week.'],
  ['Destiny', 'ask "will this go well or ill?". The World Master rolls in secret, and a miss reads "neither". Price: asked twice about the same thing, a rival power may answer.'],
  ['Luck', 'swap places with an ally in sight who is about to be hit. Price: the blow is yours to answer.']
];
function domains(R) {
  var d = R && R.miracles && R.miracles.domains;
  if (d && d.length) return d.map(function (x) { return { name: x.name || String(x), note: x.minor ? 'Minor: ' + x.minor : '' }; });
  return DOMAINS.map(function (x) { return { name: x[0], note: 'Minor: ' + x[1] }; });
}
// where parsing would guess: class | ability name
var EXCEPT = {
  'Cleric|Domain': function (R) { return { type: 'pick', label: 'Domain', options: domains(R) }; },
  'Pagan Avatar|One God': function () { return { type: 'text', label: 'a single god' }; },
  'Avenger|The Quarry': function () { return { type: 'text', label: 'one Quarry', hint: 'at a long rest, or when you witness a wrong' }; }
};

function sentences(t) {
  var out = [], s = 0, rx = /[.!?](?=\s+[A-Z\u201C"\u2018(])/g, m;
  t = String(t || '');
  while ((m = rx.exec(t))) { out.push(t.slice(s, m.index + 1).trim()); s = m.index + 1; }
  var last = t.slice(s).trim(); if (last) out.push(last);
  return out;
}
var nWords = function (s) { return s.trim() ? s.trim().split(/\s+/).length : 0; };
var lowerFirst = function (s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; };

// a class's own text: its opening sentence apart from what it asks for
function splitNeeds(text) {
  var ss = sentences(text), open = [], rest = [];
  if (ss.some(function (s) { return /^Door\b/.test(s); })) return { opening: '', rest: String(text || '') };   // an apex: all of it is the door
  ss.forEach(function (s) { (/^(Req:|Needs\b|Preset:|In order:|From the\b)/.test(s) || /Archetypes \(Req:/.test(s) ? rest : open).push(s); });
  return { opening: open.join(' '), rest: rest.join(' ') };
}

// split "A (x), B or C" at the top level only
function listItems(src, allowAnd) {
  var items = [], cur = '', depth = 0, i = 0, sawOr = false;
  while (i < src.length) {
    var ch = src.charAt(i);
    if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (!depth) {
      if (src.substr(i, 2) === ', ') { items.push(cur); cur = ''; i += 2; continue; }
      if (src.substr(i, 4) === ' or ') { items.push(cur); cur = ''; i += 4; sawOr = true; continue; }
      if (allowAnd && src.substr(i, 5) === ' and ') { items.push(cur); cur = ''; i += 5; sawOr = true; continue; }
    }
    cur += ch; i++;
  }
  items.push(cur);
  if (!sawOr || items.length < 2) return null;
  var out = [];
  for (var j = 0; j < items.length; j++) {
    var m = /^([^()]+?)(?: \((.*)\))?$/.exec(items[j].trim()); if (!m) return null;
    var name = m[1].trim();
    if (!name || nWords(name) > 2 || /^(you|your|the|a|an|it|its|one)\b/i.test(name)) return null;
    out.push({ name: name, note: m[2] || '' });
  }
  return out;
}

// the choice an ability holds, if it is one that lasts: null | {type:'pick'|'text', label, hint, options}
function choiceFor(cls, ab, R) {
  if (!cls || !ab) return null;
  var kind = ab.kind || '';
  var raw = (ab.name || '') + (ab.effect ? ': ' + ab.effect : '');
  var ss = sentences(raw), first = (ss[0] || '').replace(/\.$/, '');
  var among = /\bchoose (?:a|one|your)\b[^.]*\bamong\b/i.test(first);
  if (!(kind === 'Stance' || kind === 'Focus' || kind === '' || among)) return null;
  if (IN_PLAY.test(first)) return null;
  var ex = EXCEPT[cls.name + '|' + ab.name];
  var lm = LASTING.exec(first), hint = lm ? lowerFirst(lm[0]) : '';
  if (ex) { var e = ex(R); if (!e.hint) e.hint = hint; return e; }
  var label = '', rest = first, ci = first.indexOf(': ');
  if (ci > 0 && ci <= 48) { label = first.slice(0, ci); rest = first.slice(ci + 2); }
  label = label.replace(/,?\s*(?:chosen|studied)\b.*$/i, '').trim(); if (/^chosen\b/i.test(label)) label = '';
  rest = rest.replace(/,\s*(?:chosen|studied)\b[^,]*$/i, '').trim(); if (/^(?:chosen|studied)\b/i.test(rest)) rest = '';
  // 1. options written out one by one, each with what it does ("Sniper: ... Quick Hand: ...")
  var opts = [];
  for (var i = 1; i < ss.length; i++) {
    var m = /^([A-Z][A-Za-z\u2019'\-]*(?: [A-Za-z\u2019'\-]+){0,2}): (.+)$/.exec(ss[i]);
    if (m && SKIP_LABEL.test(m[1])) continue;
    if (m) opts.push({ name: m[1], note: m[2] });
    else if (opts.length) opts[opts.length - 1].note += ' ' + ss[i];
  }
  if (opts.length >= 2) {
    var isList = !!rest && opts.every(function (o) { return rest.toLowerCase().indexOf(o.name.toLowerCase()) >= 0; });
    return { type: 'pick', label: label || (rest && !isList ? rest : kind || 'Choice'), hint: hint, options: opts };
  }
  // 2. one thing to name ("one kind of land")
  if (/^one /i.test(rest)) return { type: 'text', label: rest.split(/,| is /)[0].trim(), hint: hint };
  // 3. a plain list ("sight, sound or touch")
  var src = among ? rest.replace(/^.*?\bamong /i, '') : rest;
  var items = src ? listItems(src, among) : null;
  if (items) return { type: 'pick', label: label || kind || 'Choice', hint: hint, options: items };
  return null;
}

// roads, read from the trees
function roadsFromBase(R, base) {
  var out = [], seen = {};
  (R.trees || []).forEach(function (t) {
    if ((t.usual_bases || []).indexOf(base) < 0) return;
    var r = seen[t.advanced]; if (!r) { r = seen[t.advanced] = { advanced: t.advanced, aspect: t.aspect, ends: [] }; out.push(r); }
    r.ends.push({ apex: t.apex, road: t.road, tag: t.tag });
  });
  out.forEach(function (r) { r.ends.sort(function (a, b) { return (a.road === 'own' ? 0 : 1) - (b.road === 'own' ? 0 : 1); }); });
  return out;
}
function endsOf(R, adv) {
  return (R.trees || []).filter(function (t) { return t.advanced === adv; })
    .map(function (t) { return { apex: t.apex, road: t.road, tag: t.tag }; })
    .sort(function (a, b) { return (a.road === 'own' ? 0 : 1) - (b.road === 'own' ? 0 : 1); });
}
function basesOf(R, adv) { var t = (R.trees || []).filter(function (x) { return x.advanced === adv; })[0]; return t ? t.usual_bases.slice() : []; }
function comesFrom(R, apex) { return (R.trees || []).filter(function (t) { return t.apex === apex; }).map(function (t) { return { advanced: t.advanced, road: t.road, tag: t.tag }; }); }
function endTag(e) { return e.tag ? e.tag : e.road === 'own' ? 'its own' : ''; }

// what a class asks for, against the character on screen
function valueOf(c, k) {
  return c.aspects && k in c.aspects ? c.aspects[k] : c.scores && k in c.scores ? c.scores[k] : c.buildTypes && k in c.buildTypes ? c.buildTypes[k] : 0;
}
function needsCheck(c, needs) {
  var out = [];
  Object.keys(needs || {}).forEach(function (k) {
    var v = needs[k];
    if (/^any_of/.test(k)) {
      var ok = v.some(function (o) { return Object.keys(o).every(function (a) { return valueOf(c, a) >= o[a]; }); });
      var keys = []; v.forEach(function (o) { Object.keys(o).forEach(function (a) { if (keys.indexOf(a) < 0) keys.push(a); }); });
      out.push({ ok: ok, text: v.map(function (o) { return Object.keys(o).map(function (a) { return a + ' ' + o[a]; }).join(', '); }).join(' or '),
        have: keys.map(function (a) { return a + ' ' + valueOf(c, a); }).join(', ') });
    } else if (typeof v === 'number') out.push({ ok: valueOf(c, k) >= v, text: k + ' ' + v, have: String(valueOf(c, k)) });
  });
  return out;
}
// the engine's own verdict, with the numbers the character has: {ok, missing[]}
function gate(c, k, E) {
  var r = E.canClass(c, k.name), miss = [];
  needsCheck(c, k.needs).forEach(function (n) { if (!n.ok) miss.push('needs ' + n.text + ' (you have ' + n.have + ')'); });
  if (!r.ok) String(r.why || '').split(' \u00B7 ').forEach(function (part) {
    var num = /^needs ([A-Z][A-Za-z]+) \d+/.exec(part);
    if (num && ((c.aspects && num[1] in c.aspects) || (c.scores && num[1] in c.scores) || (c.buildTypes && num[1] in c.buildTypes))) return;   // said above, with numbers
    var lab = /^needs the (.+) label \(\d+ of its abilities\)$/.exec(part);
    if (lab) part += ' (you have ' + (c.classAbilities || []).filter(function (x) { return x.cls === lab[1]; }).length + ')';
    if (/^needs \d+ Ability Points spent$/.test(part)) part += ' (you have spent ' + E.apSpent(c) + ')';
    if (part) miss.push(part);
  });
  return { ok: !!r.ok && !miss.length, missing: miss };
}

// the pick prints with its ability on the sheet
function decorateSheet(sheet, c) {
  if (!sheet || !sheet.abilities || !c || !c.choices) return sheet;
  sheet.abilities.forEach(function (a) {
    if (a.step) return;                                   // a perk
    var m = /^(.+?) \u00B7 /.exec(a.what || ''); if (!m) return;
    var pick = c.choices[m[1]] && c.choices[m[1]][a.name];
    if (pick && String(a.what).indexOf(' \u00B7 ' + pick) < 0) a.what = String(a.what).replace(/ \u00B7 $/, '') + ' \u00B7 ' + pick;
  });
  return sheet;
}

var API = { STEPS: STEPS, sentences: sentences, splitNeeds: splitNeeds, listItems: listItems, choiceFor: choiceFor, domains: domains,
  roadsFromBase: roadsFromBase, endsOf: endsOf, basesOf: basesOf, comesFrom: comesFrom, endTag: endTag,
  needsCheck: needsCheck, gate: gate, decorateSheet: decorateSheet };
root.Flavour3MC = API;
if (typeof module !== 'undefined' && module.exports) module.exports = API;
if (typeof document === 'undefined') return;

// ---------------------------------------------------------------- the screen
var CSS = '.fl-open{font:italic 400 17px \'Cormorant Garamond\',Georgia,serif;margin:4px 0 2px;opacity:.9}' +
  '.fl-choice{display:grid;gap:2px;margin:8px 0 2px}.fl-choice>span{font:600 13px Cinzel,serif;letter-spacing:.06em}' +
  '.fl-choice small{font:italic 400 14px \'Cormorant Garamond\',Georgia,serif;letter-spacing:0;opacity:.75;margin-left:4px}' +
  '.fl-choice select,.fl-choice input{font:16px \'Cormorant Garamond\',Georgia,serif;min-height:44px;padding:0 8px;border:1px solid var(--ink);border-radius:4px;background:var(--bg);color:var(--ink);width:100%;max-width:100%}' +
  '.fl-choice select:focus-visible,.fl-choice input:focus-visible{outline:3px solid var(--acc);outline-offset:2px}' +
  '.fl-note{font-size:14px;opacity:.85;margin:2px 0 4px}' +
  '.fl-roads{border:1px solid color-mix(in srgb,var(--ink) 25%,transparent);border-left:4px solid var(--acc);border-radius:4px;padding:2px 10px 8px;margin:10px 0}' +
  '.fl-roads>summary{flex-wrap:wrap}.fl-roads>summary small{font:400 15px \'Cormorant Garamond\',Georgia,serif;letter-spacing:0;opacity:.8;margin-left:8px}' +
  '.fl-road{padding:8px 0;border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}' +
  '.fl-road-h{font:600 16px Cinzel,serif}.fl-road-h small{font:400 14px \'Cormorant Garamond\',Georgia,serif;opacity:.8;margin-left:6px}' +
  '.fl-road p{margin:2px 0}.fl-gate{font-size:15px}.fl-gate.fl-yes{color:color-mix(in srgb,#3b7a3b 70%,var(--ink));font-weight:600}' +
  '.fl-gate.fl-no b{color:color-mix(in srgb,var(--acc) 75%,var(--ink))}' +
  '.fl-roads a,.fl-leads a{color:inherit}.fl-leads{opacity:1}';

var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); };
var slug = function (name) { return String(name).split('').map(function (ch) { return /[\p{L}\p{N}]/u.test(ch) ? ch.toLowerCase() : '-'; }).join(''); };
var link = function (name) { return '<a href="classes.html#c-' + slug(name) + '" target="_blank" rel="noopener">' + esc(name) + '</a>'; };
var roadsOpen = true;

function start() {
  var host = document.getElementById('creator'), C = root.Creator3MC, R = root.RULES3MC;
  if (!host || !C || !R || !C.engine) return;
  var E = C.engine;
  if (!document.getElementById('fl-style')) { var st = document.createElement('style'); st.id = 'fl-style'; st.textContent = CSS; document.head.appendChild(st); }

  function wrapReady() {
    var f = root.onCharacterReady; if (!f || f.__fl) return;
    var w = function (sheet) { try { decorateSheet(sheet, C.get()); } catch (e) {} return f.apply(this, arguments); };
    w.__fl = true; root.onCharacterReady = w;
  }

  function opening(d, k) {
    var sp = splitNeeds(k.needs_text || ''); if (!sp.opening) return;
    var p = null;
    for (var i = 0; i < d.children.length; i++) { var x = d.children[i]; if (x.tagName === 'P' && x.classList.contains('cr-small') && x.querySelector('a.cr-link')) { p = x; break; } }
    if (!p) return;
    if (p.firstChild && p.firstChild.nodeType === 3) p.firstChild.nodeValue = sp.rest + ' ';
    var o = document.createElement('p'); o.className = 'fl-open'; o.textContent = sp.opening; d.insertBefore(o, p);
  }

  function choices(d, k, c) {
    var rows = d.querySelectorAll('.cr-ab');
    for (var i = 0; i < rows.length; i++) (function (row) {
      var b = row.querySelector('b'), box = row.children[1]; if (!b || !box) return;
      var name = b.textContent, ab = null;
      for (var j = 0; j < k.abilities.length; j++) if (k.abilities[j].name === name) { ab = k.abilities[j]; break; }
      var spec = ab && choiceFor(k, ab, R); if (!spec) return;
      var cur = (c.choices && c.choices[k.name] && c.choices[k.name][ab.name]) || '';
      var lab = document.createElement('label'); lab.className = 'fl-choice';
      var h = '<span>' + esc(spec.label) + (spec.hint ? ' <small>' + esc(spec.hint) + '</small>' : '') + '</span>';
      if (spec.type === 'pick') h += '<select><option value="">\u2014</option>' + spec.options.map(function (o) { return '<option' + (o.name === cur ? ' selected' : '') + '>' + esc(o.name) + '</option>'; }).join('') + '</select>';
      else h += '<input maxlength="40" autocomplete="off" value="' + esc(cur) + '">';
      lab.innerHTML = h; box.appendChild(lab);
      var note = document.createElement('div'); note.className = 'fl-note'; box.appendChild(note);
      var ctl = lab.querySelector('select,input');
      var show = function () {
        var o = null; if (spec.type === 'pick') for (var q = 0; q < spec.options.length; q++) if (spec.options[q].name === ctl.value) o = spec.options[q];
        note.textContent = o && o.note ? o.note : ''; note.hidden = !note.textContent;
      };
      var save = function () {
        var cc = C.get(); if (!cc) return;
        if (!cc.choices) cc.choices = {}; if (!cc.choices[k.name]) cc.choices[k.name] = {};
        if (ctl.value) cc.choices[k.name][ab.name] = ctl.value; else delete cc.choices[k.name][ab.name];
        show();
      };
      ctl.onchange = save; if (spec.type === 'text') ctl.oninput = save;
      show();
    })(rows[i]);
  }

  function gateLine(c, k, chosen) {
    if (chosen) return '<p class="fl-gate fl-yes">Chosen.</p>';
    var g = gate(c, k, E);
    return g.ok ? '<p class="fl-gate fl-yes">Open to you now, by the numbers.</p>'
      : '<p class="fl-gate fl-no"><b>Not yet:</b> ' + g.missing.map(esc).join(' \u00B7 ') + '</p>';
  }
  function panel(step, name, c) {
    var k = E.CLASS[name]; if (!k) return null;
    var h = '', count = '';
    if (step === 'base') {
      var roads = roadsFromBase(R, name);
      count = roads.length + (roads.length === 1 ? ' advanced class' : ' advanced classes');
      if (R.class_steps && R.class_steps.advanced) h += '<p class="cr-small">Advanced: ' + esc(R.class_steps.advanced) + '</p>';
      roads.forEach(function (r) {
        var a = E.CLASS[r.advanced]; if (!a) return;
        var sp = splitNeeds(a.needs_text || '');
        h += '<div class="fl-road" id="fl-r-' + slug(r.advanced) + '"><div class="fl-road-h">' + link(r.advanced) + '<small>' + esc(r.aspect) + '</small></div>' +
          (sp.opening ? '<p class="fl-open">' + esc(sp.opening) + '</p>' : '') +
          '<p class="cr-small">' + esc(sp.rest || a.needs_text || '') + '</p>' + gateLine(c, a, c.classes.advanced === r.advanced) +
          '<p class="cr-small">Its three ends: ' + r.ends.map(function (e) { return link(e.apex) + (endTag(e) ? ' (' + esc(endTag(e)) + ')' : ''); }).join(' \u00B7 ') + '</p></div>';
      });
      if (!roads.length) h += '<p class="cr-small">No advanced class names the ' + esc(name) + ' among its usual bases.</p>';
      h += '<p class="cr-small">A base not named beside a class may still enter it by meeting its door.</p>';
    } else if (step === 'advanced') {
      var ends = endsOf(R, name), bases = basesOf(R, name); if (!ends.length) return null;
      count = ends.length + (ends.length === 1 ? ' end' : ' ends');
      if (bases.length) h += '<p class="cr-small">Usual bases: ' + bases.map(link).join(', ') + '.</p>';
      if (R.class_steps && R.class_steps.apex) h += '<p class="cr-small">Apex: ' + esc(R.class_steps.apex) + '</p>';
      ends.forEach(function (e) {
        var a = E.CLASS[e.apex]; if (!a) return;
        h += '<div class="fl-road" id="fl-r-' + slug(e.apex) + '"><div class="fl-road-h">' + link(e.apex) + '<small>' + esc(a.aspect) + (endTag(e) ? ' \u00B7 ' + esc(endTag(e)) : '') + '</small></div>' +
          '<p class="cr-small">' + esc(a.needs_text || '') + '</p>' + gateLine(c, a, c.classes.apex === e.apex) + '</div>';
      });
    } else {
      var from = comesFrom(R, name); if (!from.length) return null;
      count = 'the end of a road';
      h += '<p class="cr-small">Reached from: ' + from.map(function (f) { return link(f.advanced) + (endTag(f) ? ' (' + esc(endTag(f)) + ')' : ''); }).join(' \u00B7 ') + '.</p>';
    }
    var d = document.createElement('details'); d.className = 'fl-roads'; d.open = roadsOpen;
    d.innerHTML = '<summary>Where this road leads<small>' + esc(name) + ' \u00B7 ' + esc(count) + '</small></summary>' + h;
    d.addEventListener('toggle', function () { roadsOpen = d.open; });
    return d;
  }

  function paint() {
    wrapReady();
    var c = C.get(); if (!c || !c.classes) return;
    var hs = host.querySelectorAll('h3'), h = null;
    for (var i = 0; i < hs.length; i++) if (hs[i].textContent.trim() === 'Class') { h = hs[i]; break; }
    if (!h) return;
    var det = [], n = h.nextElementSibling;
    while (n && n.tagName === 'DETAILS' && det.length < 3) { det.push(n); n = n.nextElementSibling; }
    STEPS.forEach(function (st, ix) {
      var d = det[ix], name = c.classes[st], k = name && E.CLASS[name];
      if (!d || !k) return;
      opening(d, k); choices(d, k, c);
    });
    var top = c.classes.apex ? 'apex' : c.classes.advanced ? 'advanced' : c.classes.base ? 'base' : null;
    if (top) { var at = det[STEPS.indexOf(top)], p = at && panel(top, c.classes[top], c); if (p) { at.parentNode.insertBefore(p, at.nextSibling); pointer(at, p, top, c.classes[top]); } }
  }
  // one line under the class itself: the names, each a jump to its entry in the panel below
  function pointer(d, p, step, name) {
    var list = step === 'base' ? roadsFromBase(R, name).map(function (r) { return { name: r.advanced, tag: '' }; })
      : step === 'advanced' ? endsOf(R, name).map(function (e) { return { name: e.apex, tag: endTag(e) }; }) : [];
    if (!list.length) return;
    var after = null;
    for (var i = 0; i < d.children.length; i++) { var x = d.children[i]; if (x.tagName === 'P' && x.classList.contains('cr-small') && x.querySelector('a.cr-link')) { after = x; break; } }
    if (!after) return;
    var line = document.createElement('p'); line.className = 'cr-small fl-leads';
    line.innerHTML = (step === 'base' ? 'Leads to: ' : 'Its three ends: ') + list.map(function (o) {
      return '<a href="#fl-r-' + slug(o.name) + '">' + esc(o.name) + '</a>' + (o.tag ? ' (' + esc(o.tag) + ')' : ''); }).join(' \u00B7 ');
    d.insertBefore(line, after.nextSibling);
    line.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a') : null; if (!a) return;
      var t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
      ev.preventDefault(); p.open = true; roadsOpen = true;
      var bar = host.querySelector('.cr-top'), off = bar ? bar.offsetHeight : 0;
      try { window.scrollTo(0, t.getBoundingClientRect().top + window.pageYOffset - off - 8); } catch (e) { t.scrollIntoView(); }
    });
  }

  var obs = new MutationObserver(function () { run(); });
  function run() {
    obs.disconnect();
    try { paint(); } catch (e) { if (root.console && console.warn) console.warn('flavour:', e); }
    obs.observe(host, { childList: true });
  }
  run();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(typeof window !== 'undefined' ? window : globalThis);
