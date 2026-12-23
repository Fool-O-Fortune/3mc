/* 3MC flavour: the choices a class holds, and where its road leads. Pure logic: no screen.
   Reads the rules data it is given (classes, trees, class_steps), so it follows every rebuild of the data.
   The creator asks it for the choice of an ability, for what a class still lacks, and for the pick printed on the sheet.
   Every rules word here comes from the data. One table is typed in: the eleven domains with their
   Minor miracles, word for word from the manual (2.2.3), used until the data carries them (miracles.domains). */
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
})(typeof window !== 'undefined' ? window : globalThis);
