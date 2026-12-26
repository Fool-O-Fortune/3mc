/* 3MC creator: a character in six steps, one decision at a time.
   Part 1 is the logic, with no screen: what a class asks, the lowest level at which its label can be held, "choose for me",
   and every change the page can make to a character. The tests run it in node.
   Part 2 is the screen. It mounts into #creator and needs RULES3MC, Engine3MC, CREATOR_DATA3MC and Flavour3MC;
   ABILITIES3MC (abilities_data.js) gives the magical and the weapon abilities, through the engine;
   CAMPAIGN_DATA gives the eras and their peoples; CREATOR_DATA3MC.PEOPLE_FAMILIES sorts them in families (the first list of step 1) and kinds (the second).
   NAMES3MC (names.js, with seed.js) makes the random name.
   Kept in this browser only: "3mc.character.v1" (the character being made, the same text as the download) and
   "3mc.characters.v1" (My characters). Nothing is sent anywhere. */
(function (root) {
'use strict';

// ================================================================ part 1: the logic
function makeLogic(E, R, DATA, CAMP, F) {
  DATA = DATA || {}; CAMP = CAMP || { eras: [], peoples: {} };
  const CLASS = E.CLASS, ASPECTS = E.ASPECTS, SCORES = E.SCORES, BT = E.BT, BT_LIST = E.BT_LIST, PERK = E.PERK, ASPECT_OF = E.ASPECT_OF;
  const LABEL_AT = E.LABEL_AT, CAP = E.CAP;
  const FACTOR = (R.core.main_aspect_factor && R.core.main_aspect_factor.value) || 2;
  const LEVELS = Object.keys(R.core.budgets.table).map(Number).sort((a, b) => a - b), TOP = LEVELS[LEVELS.length - 1];
  const STEPS = ['base', 'advanced', 'apex'];
  const TEXT = ['name', 'player', 'era', 'people', 'kind', 'race', 'mutation', 'sin', 'size', 'gift', 'giftPick', 'background'];
  const TECH = (R.core.stealth_techniques && R.core.stealth_techniques.list) || [];
  const TECH_BT = (() => { const by = R.core.build_types.by_score; for (const s in by) for (const t in (by[s].extra || {})) if (/stealth technique/i.test(by[s].extra[t])) return t; return null; })();
  const sum = o => { let n = 0; for (const k in o) n += o[k]; return n; };
  const clone = c => JSON.parse(JSON.stringify(c));
  const own = (c, cls) => { let n = 0; for (const x of c.classAbilities) if (x.cls === cls) n++; return n; };
  const apAt = (lv, curse) => E.apBudget({ level: lv, curse });
  const CURSE_AP = E.CURSE_AP, CURSE_RANKS = DATA.CURSE_RANKS || [];
  // the rank that pays Ability Points: none for one of the sixty-four, whose boon takes their place
  const paid = c => c.curseId ? 0 : c.curse;
  const curseWords = (r, byBoon) => byBoon ? 'Rank ' + r + '. Its boon takes the place of the ' + CURSE_AP[r] + ' Ability Points, and its bane takes the worth of ' + CURSE_RANKS[r].takes + '. It raises your ceiling by ' + CURSE_RANKS[r].ceiling + ' for good. It can be broken ' + CURSE_RANKS[r].broken + ': then the bane goes, and the boon stays.' : 'Rank ' + r + ' gives ' + CURSE_AP[r] + ' Ability Points and takes the worth of ' + CURSE_RANKS[r].takes + ' elsewhere. It raises your ceiling by ' + CURSE_RANKS[r].ceiling + ' for good. It can be broken ' + CURSE_RANKS[r].broken + ': then what it took comes back, and what it gave stays.';
  const yes = (c, note) => ({ ok: true, c, note: note || '' }), no = why => ({ ok: false, why });
  // the sixty-four curses (curses_data.js). A character keeps its curse by number, 0 = named with the World Master
  const CURSES = cursesApi(), curseOf = c => (CURSES && c.curse && c.curseId && CURSES.byNumber(c.curseId)) || null;
  const MIRACLE_RULE = 'A miracle can break it before that level, but then its boon is lost for ever.';
  const pl = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

  // ---------------------------------------------------------------- the character and its text
  function fresh() { return Object.assign(E.blank(), { curseId: 0, era: '', kind: '', race: '', mutation: '', parents: [], size: '', gift: '', giftPick: '', techniques: [], choices: {}, aim: null }); }
  function adopt(x) {
    if (!x || typeof x !== 'object' || !x.aspects || !x.scores) throw new Error('not a character');
    const c = Object.assign(fresh(), x), num = (v, d) => typeof v === 'number' && isFinite(v) ? Math.trunc(v) : d;
    c.level = Math.min(TOP, Math.max(LEVELS[0], num(c.level, LEVELS[0])));
    const a = {}, s = {}, b = {};
    for (const k of ASPECTS) a[k] = num(x.aspects[k], 0);
    for (const k of SCORES) s[k] = num(x.scores[k], 0);
    for (const k of BT_LIST) b[k] = num(x.buildTypes && x.buildTypes[k], 0);
    c.aspects = a; c.scores = s; c.buildTypes = b;
    c.perks = Array.isArray(c.perks) ? c.perks.filter(p => typeof p === 'string') : [];
    c.classAbilities = Array.isArray(c.classAbilities) ? c.classAbilities.filter(q => q && typeof q.cls === 'string' && typeof q.name === 'string').map(q => ({ cls: q.cls, name: q.name, kind: q.kind == null ? '' : String(q.kind) })) : [];
    for (const f of ['magic', 'arms']) c[f] = Array.isArray(c[f]) ? c[f].filter(n => typeof n === 'string') : [];    // an older character has neither: both start empty
    const cl = c.classes || {}; c.classes = { base: typeof cl.base === 'string' ? cl.base : null, advanced: typeof cl.advanced === 'string' ? cl.advanced : null, apex: typeof cl.apex === 'string' ? cl.apex : null };
    for (const f of TEXT) c[f] = c[f] == null ? '' : String(c[f]);
    for (const f of ['people', 'kind', 'race']) if (typeof c[f] === 'string') c[f] = c[f].replace(/^Winged folk \(.*\)$/, 'Winged folk');   // an older hero may carry an older name
    { const k = onlyKind(c.people); if (k) c.kind = k; }                       // a row that is one kind of its line says its kind by itself
    c.parents = Array.isArray(c.parents) ? c.parents.slice(0, 2).map(p => p == null ? '' : String(p)) : [];
    if (!c.parents.some(Boolean)) c.parents = []; else while (c.parents.length < 2) c.parents.push('');
    c.main = ASPECTS.includes(c.main) ? c.main : null; c.curse = E.curseRank(c.curse); c.apexDoor = !!c.apexDoor;
    c.curseId = num(c.curseId, 0); if (CURSES) { const x = CURSES.byNumber(c.curseId); if (!x || x.rank !== c.curse) c.curseId = 0; } else if (!c.curse) c.curseId = 0;   // an older character has none: named with the World Master
    c.weapon = typeof c.weapon === 'string' ? c.weapon : null; c.armour = typeof c.armour === 'string' ? c.armour : 'None'; c.shield = typeof c.shield === 'string' ? c.shield : null;
    c.techniques = Array.isArray(c.techniques) ? c.techniques.map(t => t == null ? '' : String(t)) : [];
    const ch = {}; if (c.choices && typeof c.choices === 'object') for (const k in c.choices) if (c.choices[k] && typeof c.choices[k] === 'object') { ch[k] = {}; for (const n in c.choices[k]) ch[k][n] = String(c.choices[k][n]); }
    c.choices = ch; c.aim = CLASS[c.aim] ? c.aim : null;
    return c;
  }
  // exactly the text of the file "Download my character" gives
  const toText = c => JSON.stringify({ game: '3MC \u00C6viternus Edition', version: 1, character: c }, null, 1);
  function fromText(t) { const d = JSON.parse(String(t)); return adopt(d && (d.character || d)); }
  const BLANK = toText(fresh()), isBlank = c => toText(c) === BLANK;

  // ---------------------------------------------------------------- era, people and its kind, background
  const FAMS = DATA.PEOPLE_FAMILIES || [], EXTRA = DATA.EXTRA_PEOPLES || [];
  const peoplesOf = era => { const p = (CAMP.peoples && CAMP.peoples[era] && CAMP.peoples[era].peoples) || []; return EXTRA.length && (DATA.EXTRA_ERAS || []).includes(era) ? p.concat(EXTRA) : p; };
  const rowOf = (era, people) => peoplesOf(era).find(p => p.people === people) || null;
  // a data name may end with a bare tag in brackets, "(5)", the price of its gift: the lists show the name without it, the gift says the price
  const bare = name => String(name == null ? '' : name).replace(/\s*\(\d[^)]*\)\s*$/, '');
  const priceOf = name => { const m = /\((\d[^)]*)\)\s*$/.exec(String(name || '')); return m ? m[1] : ''; };
  const sizesOf = p => String((p && p.size) || '').split(',').map(x => x.trim()).filter(Boolean);
  const sized = t => { t = String(t || '').replace(/^\u2014,?\s*/, ''); return t && !/^By the /.test(t) ? ' \u00B7 ' + t : ''; };
  const entries = f => (f.kinds || []).concat(f.other ? [f.other] : []);
  // the one kind a row stands for, when it stands for one only
  function onlyKind(people) { const l = []; for (const f of FAMS) for (const e of entries(f)) if (e[1] === people) l.push(e[0]); return l.length === 1 ? l[0] : ''; }
  // the family of a people and its kind
  function famOf(people, kind) {
    const has = FAMS.filter(f => f.row === people || entries(f).some(e => e[1] === people));
    return has.find(f => entries(f).some(e => e[1] === people && e[0] === kind)) || has.find(f => f.other && f.other[1] === people && kind) || has[0] || null;
  }
  const trunkOf = f => ((DATA.TRUNKS || {})[f && f.trunk] || {}).text || '';
  // a people that is evil by nature carries a label; a Mutant or a Variant carries the one of its race
  const sinsOf = x => { const S = DATA.SINS || {}, k = String((x && x.race) || '').split('|')[1]; return (x && S[x.kind]) || S[k] || []; };
  const sinOf = x => { const a = sinsOf(x); return a.includes(x && x.sin) ? x.sin : a[0] || ''; };
  const evilLine = id => { const f = FAMS.find(x => (x.row || 'group:' + x.line) === id); return ((DATA.TRUNKS || {})[f && f.trunk] || {}).evil === true; };
  const evil = x => { const f = x && famOf(x.people, x.kind), r = String((x && x.race) || '').split('|'); const bad = (g, k) => { const e = ((DATA.TRUNKS || {})[g && g.trunk] || {}).evil; return Array.isArray(e) ? e.includes(k) : !!e; }; return bad(f, x && x.kind) || !!(r[0] && bad(famOf(r[0], r[1]), r[1])); };
  // the first list: one line for each family the era has, then any people no family names
  function peopleLines(era) {
    const rows = peoplesOf(era), out = [], named = {};
    for (const f of FAMS) {
      const l = (f.row ? [f.row] : entries(f).map(e => e[1])).filter((r, i, a) => a.indexOf(r) === i && rows.some(p => p.people === r)); l.forEach(r => { named[r] = 1; });
      if (l.length) out.push(f.row ? { id: f.row, text: f.line + (f.race || f.parents ? '' : sized(rowOf(era, f.row).size)), group: false, rows: l, g: trunkOf(f) } : { id: 'group:' + f.line, text: f.line, group: true, rows: l, g: trunkOf(f) });
    }
    for (const p of rows) if (!named[p.people]) out.push({ id: p.people, text: bare(p.people) + sized(p.size), group: false, rows: [p.people] });
    return out;
  }
  const lineOf = (era, people, kind) => { const f = famOf(people, kind), id = f ? (f.row || 'group:' + f.line) : people; return peopleLines(era).some(l => l.id === id && l.rows.includes(people)) ? id : ''; };
  const kindText = (era, e) => { const p = rowOf(era, e[1]); return e[0] + sized(p.size) + ''; };
  // every race a Mutant, a Variant or a parent can be of, family by family. v = the row and the kind
  function raceOptions(era) {
    const out = [], rows = peoplesOf(era);
    for (const l of peopleLines(era)) {
      const f = FAMS.find(x => (x.row || 'group:' + x.line) === l.id);
      if (f && (f.race || f.parents)) continue;
      if (l.group) for (const e of f.kinds) { if (rows.some(p => p.people === e[1])) out.push({ v: e[1] + '|' + e[0], t: kindText(era, e), g: f.line }); }
      else out.push({ v: l.id + '|', t: l.text });
    }
    return out;
  }
  const refRow = (era, ref) => ref ? rowOf(era, String(ref).split('|')[0]) : null;
  const refWords = ref => { const a = String(ref || '').split('|'); return a[0] ? peopleWords({ people: a[0], kind: a[1] || '' }) : ''; };
  const MUTS = DATA.MUTATIONS || [], VARS = DATA.VARIATIONS || [];
  // the variations a race can have: every shape, and the sizes that are not its own
  function variationsOf(era, race) {
    const p = refRow(era, race), own = p ? sizesOf(p).find(x => VARS.some(v => v.size === x)) || '' : 'Medium';
    return VARS.filter(v => !v.size || (v.size === 'Medium' ? own === 'Small' || own === 'Large' : v.size !== own));
  }
  const presetText = p => p.what + '. Helps: ' + p.helps + '. Costs: ' + p.costs;
  const presetOf = c => { const f = famOf(c.people, c.kind); return !f ? null : f.mutation ? MUTS.find(m => m.name === c.mutation) || null : f.variation ? VARS.find(v => v.name === c.kind) || null : null; };
  // the size of a Variant: its variation's, else its race's, else a human's
  const variantSize = c => { const v = VARS.find(x => x.name === c.kind), p = refRow(c.era, c.race); return (v && v.size) || (p ? p.size : 'Medium'); };
  // the second list of a line: its kinds; the race and the size of a Mutant or a Variant; two parents. null when the line has none
  function kindsOf(era, id, c) {
    const l = peopleLines(era).find(x => x.id === id), f = l && FAMS.find(x => (x.row || 'group:' + x.line) === id); if (!f) return null;
    if (l.group) return { type: 'kind', label: 'Kind', empty: 'Choose a kind', group: true, other: f.other && l.rows.includes(f.other[1]) ? f.other[0] : '',
      options: entries(f).filter(e => l.rows.includes(e[1])).map(e => ({ v: e[0], t: f.other === e ? e[0] : kindText(era, e), people: e[1], other: f.other === e })) };
    if (f.parents) return { type: 'parents', labels: ['First parent', 'Second parent'], people: f.row, options: raceOptions(era) };
    if (f.race) { const races = raceOptions(era);
      if (f.variation) return { type: 'variation', label: 'Variation', empty: 'Choose a variation', people: f.row, races: races.length > 1 ? races : null, options: variationsOf(era, c && c.race).map(v => ({ v: v.name, t: v.name + '', people: f.row })) };
      return { type: 'size', label: 'Size', empty: 'Choose a size', people: f.row, races: races.length > 1 ? races : null, mutations: MUTS.map(m => ({ v: m.name, t: m.name })), options: sizesOf(rowOf(era, f.row)).map(v => ({ v, t: v, people: f.row })) }; }
    return null;
  }
  // what the second list shows as chosen
  function kindShown(c, k) {
    if (!k || k.type === 'parents') return '';
    if (k.options.some(o => o.v === c.kind && o.people === c.people)) return c.kind;
    return c.kind && k.other && k.options.some(o => o.other && o.people === c.people) ? k.other : '';
  }
  // the people in plain words, the same on the sheet and in every line: "Ironfoot Dwarf", "Wood Elf", "Mutant Wood Elf, Large"
  function peopleWords(c) {
    if (!c || !c.people) return '';
    const f = famOf(c.people, c.kind); if (!f) return bare(c.people);
    if (f.parents) { const p = (c.parents || []).map(refWords).filter(Boolean); return f.one + (p.length ? ' (' + p.join(' and ') + ')' : ''); }
    if (f.race) return f.one + (c.race ? ' ' + refWords(c.race) : '') + (f.mutation && c.mutation ? ', ' + c.mutation : '') + (c.kind ? ', ' + c.kind : '');
    return !f.kinds ? f.one || f.line : !c.kind ? f.line : (f.form || '{}').replace('{}', c.kind);
  }
  // every gift a character is born with: its own, its race's, its parents'
  function birthGifts(c) {
    const out = [], pre = presetOf(c); if (pre) out.push({ name: (c.mutation === pre.name ? 'Mutation, ' : 'Variation, ') + pre.name, what: presetText(pre), price: '' });
    else if (c.gift) out.push({ name: 'Gift of birth', what: String(c.gift).replace(/^None\. The budgets of the game are the human scale\.?/, 'none. Every other people is measured against yours.'), price: priceOf(c.people) });
    const add = (label, ref) => { const p = refRow(c.era, ref); if (p && p.gift) out.push({ name: label + ' (' + refWords(ref) + ')', what: p.gift, price: priceOf(p.people) }); };
    if (c.race) add('Gift of its race', c.race);
    (c.parents || []).forEach((r, i) => add(i ? 'Second parent' : 'First parent', r));
    return out;
  }
  const isDraft = c => { const p = presetOf(c); return !!(p && !p.size && VARS.includes(p)); };   // the four variations of build, not of size
  // what a size changes, in the rulebook's words, unless the variation already says it
  const sizeChange = c => { const s = (DATA.SIZE_CHANGE || {})[c.size], p = presetOf(c); return s && !(p && p.size) ? 'Helps: ' + s[0] + '. Costs: ' + s[1] : ''; };
  const familyNotes = c => [famOf(c.people, c.kind)].concat([c.race].concat(c.parents || []).filter(Boolean).map(r => famOf(r.split('|')[0], r.split('|')[1]))).map(f => (f && f.note) || '').filter((x, i, a) => x && a.indexOf(x) === i);
  const alsoOf = era => (CAMP.peoples && CAMP.peoples[era] && CAMP.peoples[era].also) || [];
  const background = name => (DATA.BACKGROUNDS || []).find(b => b.name === name) || null;
  const splitList = s => String(s).split(/,\s*|\s+or\s+/).map(x => x.trim()).filter(Boolean);
  // a gift that lets the player take one thing among several: the pool is the list in its own words
  function giftChoice(gift) {
    const t = String(gift || '');
    let m = /may take one weapon Proficiency \(([^)]+)\) at creation/.exec(t);
    if (m) return { label: 'one weapon Proficiency', options: splitList(m[1]) };
    m = /may take ([^.()]+?) \(([\d.]+)\) at creation/.exec(t);
    if (m) { const o = splitList(m[1]); if (o.length > 1) return { label: 'one of these (' + m[2] + ')', options: o }; }
    return null;
  }
  function setEra(c0, era) {
    if (era !== '' && !(CAMP.eras || []).includes(era)) return no('That era is not in the list.');
    const c = clone(c0); c.era = era;
    const p = rowOf(era, c.people), f = p && famOf(p.people, c.kind);
    if (p) {
      c.size = p.size || '';
      c.gift = p.gift || '';
      const ok = raceOptions(era).map(o => o.v); if (!ok.includes(c.race)) c.race = '';
      if (f && f.variation) { if (!variationsOf(era, c.race).some(v => v.name === c.kind)) c.kind = ''; c.size = c.kind || c.race ? variantSize(c) : p.size || ''; }
      else if (f && f.race) { if (!sizesOf(p).includes(c.kind)) c.kind = ''; c.size = c.kind || p.size || ''; }
      const ps = (c.parents || []).map(x => ok.includes(x) ? x : ''); c.parents = ps.some(Boolean) ? ps : [];
    } else { c.people = ''; c.size = ''; c.gift = ''; c.giftPick = ''; c.kind = ''; c.race = ''; c.mutation = ''; c.sin = ''; c.parents = []; }
    return yes(c, era ? '' : '');
  }
  // name = the exact people string of a data row
  function setPeople(c0, name) {
    const c = clone(c0); c.giftPick = ''; c.kind = ''; c.race = ''; c.mutation = ''; c.sin = ''; c.parents = [];
    if (name === '') { c.people = ''; c.size = ''; c.gift = ''; return yes(c); }
    const p = peoplesOf(c.era).find(x => x.people === name); if (!p) return no('That people is not in the list of this era. Choose the era first.');
    c.people = p.people; c.size = p.size || ''; c.gift = p.gift || ''; c.kind = onlyKind(p.people); return yes(c);
  }
  // a line of the first list. A grouped line holds no row yet: its kind chooses the row
  function setLine(c0, id) {
    if (id === '') return setPeople(c0, '');
    const l = peopleLines(c0.era).find(x => x.id === id); if (!l) return no('That people is not in the list of this era. Choose the era first.');
    if (c0.people && lineOf(c0.era, c0.people, c0.kind) === id) return yes(clone(c0));
    return setPeople(c0, l.group ? '' : l.rows[0]);
  }
  // a choice of the second list: a kind, or a size
  function setKind(c0, id, v) {
    const k = kindsOf(c0.era, id, c0); if (!k || k.type === 'parents') return no('This people has no kind to choose.');
    v = v == null ? '' : String(v);
    if (k.group) { if (v === '') return setPeople(c0, ''); const o = k.options.find(x => x.v === v); if (!o) return no('That is not one of its kinds.'); const r = setPeople(c0, o.people); if (r.ok) r.c.kind = v; return r; }
    if (v !== '' && !k.options.some(o => o.v === v)) return no(k.type === 'size' ? 'That is not one of its sizes.' : 'That is not one of its kinds.');
    let c = clone(c0); if (c.people !== k.people) { const r = setPeople(c, k.people); if (!r.ok) return r; c = r.c; }
    c.kind = v;
    if (k.type === 'variation') c.size = c.kind || c.race ? variantSize(c) : (rowOf(c.era, c.people) || {}).size || '';
    if (k.type === 'size') { const p = peoplesOf(c.era).find(x => x.people === k.people); c.size = v || (p && p.size) || ''; }
    return yes(c);
  }
  // the short text of the last choice ("another"): what the player names stands in its place
  function nameKind(c0, text) {
    const f = famOf(c0.people, c0.kind); if (!f || !f.other || f.other[1] !== c0.people) return no('This people has no kind to name.');
    const c = clone(c0); c.kind = String(text == null ? '' : text).replace(/\s+/g, ' ').trim().slice(0, 30) || f.other[0]; return yes(c);
  }
  const inRaces = (era, v) => raceOptions(era).some(o => o.v === v);
  // the race a Mutant or a Variant is of
  function setRace(c0, v) {
    const f = famOf(c0.people, c0.kind); if (!f || !f.race) return no('Only a Mutant or a Variant has a race to choose.');
    v = v == null ? '' : String(v); if (v !== '' && !inRaces(c0.era, v)) return no('That race is not in the list of this era.');
    const c = clone(c0); c.race = v; c.giftPick = '';
    if (f.variation) { if (!variationsOf(c.era, v).some(x => x.name === c.kind)) c.kind = ''; c.size = c.kind || c.race ? variantSize(c) : (rowOf(c.era, c.people) || {}).size || ''; }
    return yes(c);
  }
  // the mutation of a Mutant, from the presets
  function setSin(c0, v) {
    v = v == null ? '' : String(v); if (v !== '' && !sinsOf(c0).includes(v)) return no('That sin is not one of this kind.');
    const c = clone(c0); c.sin = v; return yes(c);
  }
  function setMutation(c0, v) {
    const f = famOf(c0.people, c0.kind); if (!f || !f.mutation) return no('Only a Mutant has a mutation to choose.');
    v = v == null ? '' : String(v); if (v !== '' && !MUTS.some(m => m.name === v)) return no('That mutation is not in the list.');
    const c = clone(c0); c.mutation = v; return yes(c);
  }
  function setParent(c0, i, v) {
    const f = famOf(c0.people, c0.kind); if (!f || !f.parents) return no('Only a people of two parents has parents to choose.');
    if (i !== 0 && i !== 1) return no('A parent is the first or the second.');
    v = v == null ? '' : String(v); if (v !== '' && !inRaces(c0.era, v)) return no('That people is not in the list of this era.');
    const c = clone(c0), ps = [(c.parents || [])[0] || '', (c.parents || [])[1] || '']; ps[i] = v; c.parents = ps.some(Boolean) ? ps : []; return yes(c);
  }
  // the choice inside a gift: its own, or the one of its race
  const giftPool = c => { const r = refRow(c.era, c.race); return giftChoice(c.gift) || (r && giftChoice(r.gift)) || null; };
  function setGiftPick(c0, v) { const g = giftPool(c0); if (v !== '' && !(g && g.options.includes(v))) return no('That is not one of the choices of this gift.'); const c = clone(c0); c.giftPick = v; return yes(c); }
  function setBackground(c0, name) { if (name !== '' && !background(name)) return no('That background is not in the table.'); const c = clone(c0); c.background = name; return yes(c); }
  // a d100 names one line of the hundred
  function rollBackground(c0, d) {
    const b = (DATA.BACKGROUNDS || []).find(x => x.no === d); if (!b) return no('The dice show ' + d + ': the table has no such line.');
    const c = clone(c0); c.background = b.name; return yes(c, 'The d100 shows ' + d + ': ' + b.name + '. Roll again or pick another if you like.');
  }

  // ---------------------------------------------------------------- chance: Math.random through one function, so a test can hand in its own
  let chance = null;
  function setRandom(f) { chance = typeof f === 'function' ? f : null; }
  const rnd = () => { const x = Number(chance ? chance() : Math.random()); return x >= 0 && x < 1 ? x : 0; };
  const die = n => Math.floor(rnd() * n);
  // a name from the old-language roots of the site's own name maker, with its meaning and its language. Never one of its blocked names.
  function randomName(not) {
    const NM = namesApi(), data = CAMP.names;
    if (!NM || !NM.placeName || !data || !(data.languages || []).length) return no('The name maker is not on this page.');
    const blocked = data.blocked || [];
    for (let i = 0; i < 60; i++) {
      const n = NM.placeName('name ' + die(4294967296), 'character name', data);
      if (n && n.name && n.meaning && n.language && !blocked.includes(n.name) && n.name !== not) return { ok: true, name: n.name, meaning: n.meaning, language: n.language, roots: n.roots };
    }
    return no('No new name came this time. Tap again.');
  }
  // "Surprise me": an era (unless it is kept), a people, its kind, a background, each drawn with equal odds from its own list
  function surprise(c0, keepEra) {
    let c = clone(c0); const eras = CAMP.eras || [], bgs = DATA.BACKGROUNDS || []; keepEra = !!(keepEra && c.era);
    if (!keepEra) { if (!eras.length) return no('There is no era to draw from.'); c = setEra(c, eras[die(eras.length)]).c; }
    const lines = peopleLines(c.era); if (!lines.length) return no('This era has no people to draw from.');
    const l = lines[die(lines.length)]; let k = kindsOf(c.era, l.id);
    let r = setLine(c, l.id); if (!r.ok) return r; c = r.c;
    if (k && k.races) { r = setRace(c, k.races[die(k.races.length)].v); if (!r.ok) return r; c = r.c; k = kindsOf(c.era, l.id, c); }
    if (k && k.mutations) { r = setMutation(c, k.mutations[die(k.mutations.length)].v); if (!r.ok) return r; c = r.c; }
    if (k && k.type !== 'parents') { const o = k.options.filter(x => !x.other); r = setKind(c, l.id, o[die(o.length)].v); if (!r.ok) return r; c = r.c; }
    if (k && k.type === 'parents' && k.options.length) {
      const n = k.options.length, a = die(n), b = n > 1 ? (a + 1 + die(n - 1)) % n : a;       // two parents, not twice the same when the era has two
      c.parents = [k.options[a].v, k.options[b].v];
    }
    if (bgs.length) c.background = bgs[die(bgs.length)].name;
    return yes(c, 'Drawn' + (keepEra ? ' for the ' + c.era : '') + ': ' + [keepEra ? '' : c.era, peopleWords(c), c.background].filter(Boolean).join(' \u00B7 ') + '. Tap again for another draw, or change any of them by hand.');
  }

  // ---------------------------------------------------------------- the rules, as one check of the whole character
  const plain = m => String(m || '').replace(/\bthe WM ticks it\b/g, 'the World Master judges it').replace(/\bWM\b/g, 'World Master')
    .replace(/needs the base label/, 'needs a base class with three of its abilities').replace(/needs the advanced label/, 'needs an advanced class with three of its abilities');
  // can the things held have been bought in some order? each asks a number of Ability Points spent before it
  function orderFail(c) {
    const items = [];
    for (const t of BT_LIST) for (let i = 0; i < (c.buildTypes[t] || 0); i++) items.push({ g: 0, what: t });
    for (const p of c.perks) items.push({ g: (PERK[p] && PERK[p].needs_AP_spent) || 0, what: p });
    for (const x of c.classAbilities) { const k = CLASS[x.cls], ab = k && k.abilities.find(a => a.name === x.name); items.push({ g: ab ? E.abilityGate(x.cls, ab) : 0, what: x.name + ' (' + x.cls + ')' }); }
    for (const key of ['magic', 'arms']) c[key].forEach((n, i) => items.push({ g: E.gateOf(n, E.times(c[key].slice(0, i + 1), n)), what: n, key, i }));
    items.sort((a, b) => a.g - b.g);
    for (let i = 0; i < items.length; i++) if (items[i].g > i) return items[i];
    return null;
  }
  const orderProblem = c => { const f = orderFail(c); return f ? f.what + ' needs ' + f.g + ' Ability Points spent before it' : ''; };
  function audit(c) {
    const out = E.validate(c).map(plain), add = m => { if (!out.includes(m)) out.push(m); };
    const seen = {};
    for (const x of c.classAbilities) {
      const k = CLASS[x.cls]; if (!k) { add('unknown class ' + x.cls); continue; }
      const ab = k.abilities.find(a => a.name === x.name); if (!ab) { add('unknown ability ' + x.name); continue; }
      if (seen[x.cls + '|' + x.name]) add(x.name + ' is held twice'); seen[x.cls + '|' + x.name] = 1;
      if (c.classes[k.step] !== x.cls) add(x.name + ': the ' + x.cls + ' is not one of your classes');
      const u = E.unmet(c, ab.needs); if (u.length) add(x.name + ': ' + u.join(', '));
    }
    if (c.classes.apex && CLASS[c.classes.apex]) {
      if (!E.treeOf(c.classes.apex).some(t => t.advanced === c.classes.advanced)) add(c.classes.apex + ' is not on the tree of your advanced class');
      if (!c.apexDoor) add(c.classes.apex + ': its door is met in play, and the World Master judges it');
    }
    const op = orderProblem(c); if (op) add(op);
    if (TECH_BT && (c.techniques || []).filter(Boolean).length > (c.buildTypes[TECH_BT] || 0)) add('more stealth techniques than ' + TECH_BT + ' points');
    return out;
  }
  // small housekeeping after a change: a class is yours while you hold one of its abilities; a pick goes with its ability
  function tidy(c) {
    for (const st of STEPS) if (c.classes[st] && !own(c, c.classes[st])) c.classes[st] = null;
    for (const cls of Object.keys(c.choices || {})) { for (const n of Object.keys(c.choices[cls])) if (!c.classAbilities.some(x => x.cls === cls && x.name === n) || c.choices[cls][n] === '') delete c.choices[cls][n]; if (!Object.keys(c.choices[cls]).length) delete c.choices[cls]; }
    const max = TECH_BT ? (c.buildTypes[TECH_BT] || 0) : 0; c.techniques = (c.techniques || []).slice(0, max);
    while (c.techniques.length && !c.techniques[c.techniques.length - 1]) c.techniques.pop();
    return c;
  }
  // try a change on a copy; refuse it if it breaks a rule that held before
  function attempt(c0, fn) {
    const before = audit(c0), c = clone(c0); fn(c); tidy(c);
    const bad = audit(c).filter(m => !before.includes(m));
    return bad.length ? no(bad[0] + '.') : yes(c);
  }
  const dropClass = (c, st) => { const nm = c.classes[st]; if (!nm) return; c.classAbilities = c.classAbilities.filter(x => x.cls !== nm); c.classes[st] = null; };
  const weaponFits = c => { const w = E.WEAPONS.find(x => x.class === c.weapon); return !!w && E.canWeapon(c, w).ok; };
  // the names of the magical and weapon abilities that a has and b no longer has, for the note
  const goneNames = (a, b) => { const out = []; for (const key of ['magic', 'arms']) for (const n of a[key].filter((x, i) => a[key].indexOf(x) === i)) if (E.times(a[key], n) > E.times(b[key], n)) out.push(n); return out; };
  const offWords = (a, b) => (a.armour !== b.armour && b.armour === 'None' ? ' You take off your ' + a.armour + ' armour.' : '') + (a.shield && !b.shield ? ' You put down your ' + a.shield + ' Shield.' : '');
  const goneWords = (a, b) => { const l = goneNames(a, b); return (l.length ? ' Handed back: ' + l.join(', ') + '.' : '') + offWords(a, b); };
  // after the level, the curse or the main Aspect changed: hand back whatever no longer fits, the last bought first
  // worn or carried on a training that is gone now: taken off. What was worn without it before (slots in bare) stays on
  const bareOf = c => E.untrained(c).map(u => u.slot);
  function doff(c, bare) { for (const s of bareOf(c)) if (!bare.includes(s)) c[s] = s === 'armour' ? 'None' : null; }
  function repair(c) {
    const bare = bareOf(c);
    for (let guard = 0; guard < 500; guard++) {
      const B = E.budgets(c.level);
      if (c.level !== LEVELS[0]) { let f = false; for (const s of SCORES) if (c.scores[s] < 0) { c.scores[s] = 0; f = true; } if (f) continue; }
      if (sum(c.aspects) > B.aspects) { const a = ASPECTS.filter(x => c.aspects[x] > 0).sort((x, y) => (x === c.main) - (y === c.main) || c.aspects[y] - c.aspects[x])[0]; c.aspects[a]--; continue; }
      const sc = SCORES.find(s => c.scores[s] > E.scoreCap(c, s)); if (sc) { c.scores[sc]--; continue; }
      if (sum(c.scores) > B.scores) { const s = SCORES.slice().sort((x, y) => c.scores[y] - c.scores[x])[0]; c.scores[s]--; continue; }
      const bt = BT_LIST.find(t => c.buildTypes[t] > Math.max(0, c.scores[BT[t]])); if (bt) { c.buildTypes[bt]--; continue; }
      if (c.weapon && !weaponFits(c)) { c.weapon = null; continue; }
      const mf = E.misfits(c)[0]; if (mf) { c[mf.key].splice(mf.i, 1); continue; }
      const pk = c.perks.find(p => !PERK[p] || E.unmet(c, PERK[p].needs).length || (PERK[p].needs_perk && !c.perks.includes(PERK[p].needs_perk))); if (pk) { c.perks.splice(c.perks.indexOf(pk), 1); continue; }
      const stray = c.classAbilities.findIndex(x => { const k = CLASS[x.cls], ab = k && k.abilities.find(a => a.name === x.name); return !ab || c.classes[k.step] !== x.cls || E.unmet(c, ab.needs).length > 0; });
      if (stray >= 0) { c.classAbilities.splice(stray, 1); continue; }
      let dropped = false;
      for (const st of ['apex', 'advanced', 'base']) { const nm = c.classes[st]; if (!nm) continue; const k = CLASS[nm];
        if (st === 'base' && k && E.unmet(c, k.needs).length) { if (!E.labelEarned(c, nm)) continue; c.classAbilities.splice(c.classAbilities.map(x => x.cls).lastIndexOf(nm), 1); dropped = true; break; }
        const bad = !k || E.unmet(c, k.needs).length || (st === 'advanced' && !E.labelEarned(c, c.classes.base)) ||
          (st === 'apex' && (!E.labelEarned(c, c.classes.advanced) || !c.apexDoor || !E.treeOf(nm).some(t => t.advanced === c.classes.advanced)));
        if (bad) { dropClass(c, st); dropped = true; break; } }
      if (dropped) continue;
      if (E.left(c).ap < 0) { const key = c.arms.length ? 'arms' : c.magic.length ? 'magic' : ''; if (key) { c[key].pop(); continue; } }
      else { const f = orderFail(c); if (f && f.key) { c[f.key].splice(f.i, 1); continue; } }
      if (E.left(c).ap < 0 || orderProblem(c)) {
        if (c.perks.length && (E.left(c).ap < 0 ? true : c.perks.some(p => (PERK[p].needs_AP_spent || 0) > 0))) { c.perks.pop(); continue; }
        if (c.classAbilities.length) { c.classAbilities.pop(); continue; }
        if (c.perks.length) { c.perks.pop(); continue; }
        const t = BT_LIST.slice().reverse().find(x => c.buildTypes[x] > 0); if (t) { c.buildTypes[t]--; continue; }
      }
      break;
    }
    if (E.ABIL) { doff(c, bare); if (c.armour !== 'None' && !E.ARMOURS.some(x => x.class === c.armour)) c.armour = 'None'; if (c.shield && !E.SHIELDS.some(x => x.name === c.shield)) c.shield = null; }
    else {
      if (c.armour && c.armour !== 'None') { const a = E.ARMOURS.find(x => x.class === c.armour); if (!a || !E.canGear(c, a).ok) c.armour = 'None'; }
      if (c.shield) { const s = E.SHIELDS.find(x => x.name === c.shield); if (!s || !E.canGear(c, s).ok) c.shield = null; }
    }
    return tidy(c);
  }
  const handedBack = (a, b) => E.apSpent(a) !== E.apSpent(b) || sum(a.aspects) !== sum(b.aspects) || sum(a.scores) !== sum(b.scores) || a.weapon !== b.weapon || a.armour !== b.armour || a.shield !== b.shield;

  // ---------------------------------------------------------------- the lowest level of a class, and "choose for me"
  const baseNames = R.classes.filter(k => k.step === 'base').map(k => k.name);
  // every road the engine lets a class be reached by: [base], [base, advanced] or [base, advanced, apex], the usual bases first
  function chainsFor(name) {
    const k = CLASS[name]; if (!k) return [];
    if (k.step === 'base') return [[name]];
    if (k.step === 'advanced') { const t = E.treeOf(name)[0], usual = t ? t.usual_bases : []; return usual.concat(baseNames.filter(b => !usual.includes(b))).map(b => [b, name]); }
    const advs = []; for (const t of E.treeOf(name)) if (!advs.includes(t.advanced)) advs.push(t.advanced);
    const near = [], far = [];
    for (const a of advs) { const t = E.treeOf(a)[0], usual = t ? t.usual_bases : []; for (const b of baseNames) (usual.includes(b) ? near : far).push([b, a, name]); }
    return near.concat(far);
  }
  // every way to read the "or"s of a road: flat lists of what is asked
  function needOptions(chain) {
    let outs = [{}];
    for (const nm of chain) for (const [k, v] of Object.entries(CLASS[nm].needs || {})) {
      if (/^any_of/.test(k)) { const next = []; for (const o of outs) for (const alt of v) { const n = Object.assign({}, o); for (const [k2, v2] of Object.entries(alt)) n[k2] = Math.max(n[k2] || 0, v2); next.push(n); } outs = next; }
      else if (typeof v === 'number') for (const o of outs) o[k] = Math.max(o[k] || 0, v);
    }
    return outs;
  }
  // what a road costs from each of the three budgets, whatever the level
  function plan(chain, need, main) {
    const sc = {}, asp = {}; let btNeed = 0;
    for (const s of SCORES) sc[s] = need[s] || 0;
    for (const t of BT_LIST) if (need[t]) { if (need[t] > E.BT_MAX) return null; sc[BT[t]] = Math.max(sc[BT[t]], need[t]); btNeed += need[t]; }
    for (const s of SCORES) if (sc[s] > CAP) return null;
    for (const a of ASPECTS) asp[a] = need[a] || 0;
    for (const s of SCORES) if (sc[s] > 0) { const a = ASPECT_OF[s]; asp[a] = Math.max(asp[a], a === main ? Math.ceil(sc[s] / FACTOR) : sc[s]); }
    const n = chain.length;
    const apNeed = n ? Math.max(E.classEntryAP(chain[n - 1]), LABEL_AT * (n - 1) + btNeed) + LABEL_AT : btNeed;
    return { chain, need, main, sc, asp, aspNeed: sum(asp), scNeed: sum(sc), apNeed, btNeed };
  }
  const PLANS = {};
  function plansFor(name) {
    if (PLANS[name]) return PLANS[name];
    const out = [];
    for (const chain of chainsFor(name)) {
      const mains = []; for (const a of [CLASS[name].aspect, CLASS[chain[0]].aspect].concat(ASPECTS)) if (ASPECTS.includes(a) && !mains.includes(a)) mains.push(a);
      for (const need of needOptions(chain)) for (const m of mains) { const p = plan(chain, need, m); if (p) out.push(p); }
    }
    return (PLANS[name] = out);
  }
  const fits = (p, lv, curse) => { const B = E.budgets(lv); return p.aspNeed <= B.aspects && p.scNeed <= B.scores && p.apNeed <= apAt(lv, curse); };
  function wishOf(chain, main, extra) {     // what the road wants beyond what it must have: the next class, and the abilities that ask a score
    const sc = {}, asp = {}; for (const s of SCORES) sc[s] = 0; for (const a of ASPECTS) asp[a] = 0;
    const take = (o) => { for (const k in o) { const v = o[k]; if (typeof v !== 'number') continue; if (k in sc) sc[k] = Math.max(sc[k], v); else if (k in asp) asp[k] = Math.max(asp[k], v); else if (BT[k]) sc[BT[k]] = Math.max(sc[BT[k]], v); } };
    if (extra && extra.length) take(needOptions(extra)[0]);
    for (const nm of chain.concat(extra || [])) for (const ab of CLASS[nm].abilities) take(ab.needs || {});
    for (const s of SCORES) if (sc[s] > 0) { const a = ASPECT_OF[s]; asp[a] = Math.max(asp[a], a === main ? Math.ceil(sc[s] / FACTOR) : sc[s]); }
    return { sc, asp };
  }
  function weaponFor(c, baseName) {
    const text = baseName && CLASS[baseName] ? (CLASS[baseName].preset || '').toLowerCase() : '';
    const w = E.WEAPONS.find(x => text.includes(x.class.toLowerCase()) && E.canWeapon(c, x).ok) || E.WEAPONS.find(x => E.canWeapon(c, x).ok);
    return w ? w.class : null;
  }
  // build one legal character along a road, every step asked of the engine as the page would ask it
  function construct(p, lv, curse, id, strat, wish) {
    const c = fresh();
    if (id) { for (const f of TEXT) c[f] = id[f] == null ? '' : id[f]; c.aim = id.aim || null; c.apexDoor = !!id.apexDoor; }
    c.level = lv; c.curse = E.curseRank(curse); c.main = p.main;
    if (p.chain.some(n => CLASS[n].step === 'apex')) c.apexDoor = true;
    const B = E.budgets(lv), top = Math.ceil(CAP / FACTOR), others = ASPECTS.filter(a => a !== p.main), lead = p.chain[0] || p.toward || null;
    for (const a of ASPECTS) c.aspects[a] = p.asp[a];
    let freeA = B.aspects - sum(c.aspects); if (freeA < 0) return null;
    if (wish) for (const a of [p.main].concat(others)) while (freeA > 0 && c.aspects[a] < wish.asp[a]) { c.aspects[a]++; freeA--; }
    while (freeA > 0 && c.aspects[p.main] < top) { c.aspects[p.main]++; freeA--; }
    for (let i = 0; freeA > 0 && others.length; i++) { c.aspects[others[i % others.length]]++; freeA--; }
    for (const s of SCORES) c.scores[s] = p.sc[s];
    for (const s of SCORES) if (c.scores[s] > E.scoreCap(c, s)) return null;
    let freeS = B.scores - sum(c.scores); if (freeS < 0) return null;
    const give = s => { if (freeS > 0 && c.scores[s] < E.scoreCap(c, s)) { c.scores[s]++; freeS--; return true; } return false; };
    if (wish) for (const s of SCORES) while (c.scores[s] < wish.sc[s] && give(s)) { /* toward the wish */ }
    const types = s => BT_LIST.filter(t => BT[t] === s).length;
    const pref = lead ? E.presetScores(CLASS[lead]) : [], mine = E.BY_ASPECT[p.main].filter(s => !pref.includes(s));
    const tiers = strat === 'sinks' ? [SCORES.filter(s => types(s) > 0).sort((a, b) => types(b) - types(a)), SCORES.filter(s => !types(s))]
      : [pref.slice(), mine, SCORES.filter(s => !pref.includes(s) && !mine.includes(s))];
    for (const tier of tiers) for (let g = 0; freeS > 0 && g < 400; g++) { const s = tier.find(x => c.scores[x] < E.scoreCap(c, x)); if (!s) break; give(s); tier.push(tier.splice(tier.indexOf(s), 1)[0]); }
    // Ability Points, in an order the engine accepts
    const has = (cls, nm) => c.classAbilities.some(x => x.cls === cls && x.name === nm);
    const take = (cls, ab) => { if (has(cls, ab.name) || !E.canClassAbility(c, cls, ab).ok) return false; if (CLASS[cls].step === 'base' && own(c, cls) >= LABEL_AT - 1 && !E.canClass(c, cls).ok) return false;
      c.classAbilities.push({ cls, name: ab.name, kind: ab.kind == null ? '' : ab.kind }); return true; };
    const needBT = () => { for (const t of BT_LIST) if ((p.need[t] || 0) > c.buildTypes[t] && E.canBT(c, t, 1).ok) { c.buildTypes[t]++; return true; } return false; };
    const anyAbility = () => { for (const st of ['apex', 'advanced', 'base']) { const nm = c.classes[st]; if (!nm) continue; for (const ab of E.presetOrder(CLASS[nm])) if (take(nm, ab)) return true; } return false; };
    const btOrder = BT_LIST.filter(t => ASPECT_OF[BT[t]] === p.main).concat(BT_LIST.filter(t => ASPECT_OF[BT[t]] !== p.main));
    const anyBT = () => { const t = btOrder.find(x => E.canBT(c, x, 1).ok); if (t) { c.buildTypes[t]++; return true; } return false; };
    const perkOrder = Object.keys(PERK).sort((a, b) => (ASPECT_OF[PERK[b].lineScore] === p.main) - (ASPECT_OF[PERK[a].lineScore] === p.main));
    const anyPerk = () => { const n = perkOrder.find(x => !c.perks.includes(x) && E.canPerk(c, x).ok); if (n) { c.perks.push(n); return true; } return false; };
    const spend = () => needBT() || anyAbility() || anyBT() || anyPerk();
    const upTo = n => { for (let g = 0; E.apSpent(c) < n && g < 90; g++) if (!spend()) return false; return E.apSpent(c) >= n; };
    while (needBT()) { /* the build types the road asks, first */ }
    for (const t of BT_LIST) if ((p.need[t] || 0) > c.buildTypes[t]) return null;
    for (const nm of p.chain) {
      const k = CLASS[nm];
      if (k.step !== 'base' && !upTo(E.classEntryAP(nm))) return null;
      if (!E.canClass(c, nm).ok) return null;
      c.classes[k.step] = nm;
      let got = 0; for (const ab of E.presetOrder(k)) { if (got >= LABEL_AT) break; if (take(nm, ab)) got++; }
      if (got < LABEL_AT) return null;
    }
    if (!p.chain.length && p.toward && CLASS[p.toward] && CLASS[p.toward].step === 'base' && !c.classes.base) { c.classes.base = p.toward;
      for (const ab of E.presetOrder(CLASS[p.toward])) { if (own(c, p.toward) >= LABEL_AT - 1) break; take(p.toward, ab); } if (!own(c, p.toward)) c.classes.base = null; }
    for (let g = 0; E.left(c).ap > 0 && g < 90; g++) if (!spend()) break;
    c.weapon = weaponFor(c, lead);
    tidy(c);
    return audit(c).length ? null : c;
  }
  function build(name, lv, curse, id, toward) {
    let tries = 0;
    for (const p of plansFor(name)) {
      if (!fits(p, lv, curse)) continue; if (tries++ >= 60) break;
      const wish = wishOf(p.chain, p.main, toward && toward.length > p.chain.length ? [toward[p.chain.length]] : null);
      for (const strat of ['preset', 'sinks']) { const c = construct(p, lv, curse, id || null, strat, wish); if (c && E.labelEarned(c, name) && c.classes[CLASS[name].step] === name) return { c, plan: p }; }
    }
    return null;
  }
  const MIN = {};
  // the first level at which a legal build holds the label of a class (null: none up to the top level)
  function minInfo(name, curse) {
    const key = name + '|' + E.curseRank(curse); if (MIN[key]) return MIN[key];
    const plans = plansFor(name); let lowerBound = null, level = null, found = null;
    for (const lv of LEVELS) { if (!plans.some(p => fits(p, lv, curse))) continue; if (lowerBound == null) lowerBound = lv; const b = build(name, lv, curse, null); if (b) { level = lv; found = b.plan; break; } }
    const least = plans.slice().sort((a, b) => a.apNeed - b.apNeed || a.aspNeed - b.aspNeed || a.scNeed - b.scNeed)[0] || null;
    return (MIN[key] = { level, plan: found || least, lowerBound });
  }
  const minLevel = (name, curse) => minInfo(name, curse).level;
  const listOf = o => Object.keys(o).filter(k => o[k] > 0).map(k => k + ' ' + o[k]).join(', ');
  function apWords(p) {
    const n = p.chain.length, e = n ? E.classEntryAP(p.chain[n - 1]) : 0, bt = p.btNeed ? ', ' + p.btNeed + ' of them in the build types it asks' : '';
    if (n <= 1) return 'three of its abilities';
    if (n === 2) return 'three abilities of a base class, ' + e + ' points spent before this class opens, then three of its own' + bt;
    return Math.max(e, LABEL_AT * 2 + p.btNeed) + ' points spent before its door, then three of its own' + bt;
  }
  // what a level lacks for a class, in plain words
  function shortfall(name, lv, curse) {
    const p = minInfo(name, curse).plan, B = E.budgets(lv), out = []; if (!p) return out;
    if (B.aspects < p.aspNeed) out.push(pl(p.aspNeed, 'Aspect point') + ' (' + listOf(p.asp) + '), and level ' + lv + ' gives ' + B.aspects);
    if (B.scores < p.scNeed) out.push(pl(p.scNeed, 'score point') + ' (' + listOf(p.sc) + '), and level ' + lv + ' gives ' + B.scores);
    const ap = apAt(lv, curse); if (ap < p.apNeed) out.push(p.apNeed + ' Ability Points (' + apWords(p) + '), and level ' + lv + ' gives ' + ap + (curse ? ' with your curse' : ''));
    return out;
  }

  // ---------------------------------------------------------------- a class on the page
  function doorOf(c, name) {
    const k = CLASS[name];
    if (F && F.gate) { const g = F.gate(c, k, E); return { ok: g.ok, missing: g.missing.map(plain) }; }
    const r = E.canClass(c, name); return { ok: r.ok, missing: r.ok ? [] : String(r.why).split(' \u00B7 ').map(plain) };
  }
  const LABEL_WORDS = 'its label (the name of that class on your sheet)';
  // a base class is followed from level 1, and its label comes with the third ability: what the label still asks of this character
  const andList = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0] || '';
  const labelAsks = (c, name) => { const k = CLASS[name]; return k && k.step === 'base' ? E.unmet(c, k.needs).map(m => plain(m).replace(/^needs /, '')) : []; };
  // may its first abilities be taken now? Only its numbers may be missing (an Aspect, a score); any other door stays shut, and a character follows one base class
  const canBegin = (c, name) => { const k = CLASS[name]; if (!k || k.step !== 'base' || (c.classes.base && c.classes.base !== name)) return false; const d = doorOf(c, name); return !d.ok && d.missing.length === E.unmet(c, k.needs).length; };
  function classState(c, name) {
    const k = CLASS[name], st = k.step, mine = c.classes[st] === name, ml = minLevel(name, paid(c));
    let mlc = ml, rank = c.curse; for (let r = 1; r < CURSE_AP.length; r++) { const m = minLevel(name, r); if (r > paid(c) && m != null && (mlc == null || m < mlc)) { mlc = m; rank = r; } }
    const out = { state: '', min: ml, minCurse: mlc, missing: [], other: null, text: '' };
    const apex = st === 'apex' ? ' Its door is met in play, and the World Master judges it.' : '';
    if (mine) { const n = own(c, name), asks = E.labelEarned(c, name) ? [] : labelAsks(c, name); out.state = 'in'; out.missing = asks;
      out.text = E.labelEarned(c, name) ? 'Yours: you hold ' + n + ' of its abilities, so ' + LABEL_WORDS + ' is earned.' : 'Yours: ' + n + ' of the ' + LABEL_AT + ' abilities that earn ' + LABEL_WORDS + '.' + (asks.length ? ' The third asks ' + andList(asks) + '.' : ''); return out; }
    if (ml == null) { out.state = 'blocked'; const p = minInfo(name, paid(c)).plan;
      out.text = p ? 'Out of reach: no level up to ' + TOP + ' can hold ' + LABEL_WORDS + '. It asks ' + p.apNeed + ' Ability Points (' + apWords(p) + '), and level ' + TOP + ' gives ' + apAt(TOP, paid(c)) + '.' + apex
        : 'The creator cannot open this class yet. ' + (k.needs_text || '') + ' Some of what its door asks is not in the creator\u2019s lists, so your World Master writes it on the sheet. Tap another class to go on.';
      return out; }
    if (st === 'base' && canBegin(c, name)) { out.state = 'begin'; out.missing = labelAsks(c, name);
      out.text = 'You can begin it now: take its abilities one at a time, and ' + LABEL_WORDS + ' comes with the third' + (c.level < ml ? ', from level ' + ml : '') + '. The third asks ' + andList(out.missing) + '.'; return out; }
    if (c.level < ml) { out.state = 'blocked'; out.missing = shortfall(name, c.level, paid(c));
      out.text = 'Blocked at level ' + c.level + ': ' + LABEL_WORDS + ' can be held from level ' + ml + (mlc != null && mlc < ml ? ', or from level ' + mlc + ' with a curse of rank ' + rank + (CURSES ? ' named with your World Master' : '') : '') + '. ' +
        (out.missing.length ? 'It asks ' + out.missing.join('; ') + '.' : '') + apex + ' What to do: raise the level on page 2, or press Next. A class can wait.'; return out; }
    const d = doorOf(c, name); out.missing = d.missing;
    if (c.classes[st] && c.classes[st] !== name) out.other = c.classes[st];
    if (d.ok && !out.other) { out.state = 'open'; out.text = 'Open to you now. Take three of its abilities and ' + LABEL_WORDS + ' is yours.'; }
    else if (d.ok) { out.state = 'other'; out.text = 'Open by the numbers, but you follow the ' + out.other + ' as your ' + st + ' class, and a character holds one ' + st + ' class. Switch if you want this one: the ' + out.other + ' hands its abilities back.'; }
    else { out.state = 'notyet'; out.text = 'Your level allows it, but not yet: ' + d.missing.join(' \u00B7 ') + '.' + (st === 'base' ? ' Move your points on page 2, or press Choose for me.' : ' Press Choose for me, or build toward it step by step.'); }
    return out;
  }
  function ability(c0, cls, abName) {
    const k = CLASS[cls], ab = k && k.abilities.find(a => a.name === abName); if (!ab) return no('No such ability.');
    const i = c0.classAbilities.findIndex(x => x.cls === cls && x.name === abName);
    if (i >= 0) return attempt(c0, c => { c.classAbilities.splice(i, 1); });
    const st = classState(c0, cls);
    if (st.state !== 'in' && st.state !== 'open' && st.state !== 'begin') return no(st.text);
    if (k.step === 'base' && own(c0, cls) >= LABEL_AT - 1 && !E.labelEarned(c0, cls)) { const asks = labelAsks(c0, cls); if (asks.length) return no('The third ability earns ' + LABEL_WORDS + ': it asks ' + andList(asks) + '.'); }
    const r = E.canClassAbility(c0, cls, ab); if (!r.ok) return no(plain(r.why) + '.');
    return attempt(c0, c => { c.classes[k.step] = cls; c.classAbilities.push({ cls, name: ab.name, kind: ab.kind == null ? '' : ab.kind }); });
  }
  function abilityState(c, cls, ab, st) {
    st = st || classState(c, cls);
    if (c.classAbilities.some(x => x.cls === cls && x.name === ab.name)) { const r = ability(c, cls, ab.name); return { have: true, ok: r.ok, why: r.ok ? '' : r.why }; }
    if (st.state === 'blocked') return { have: false, ok: false, why: st.min == null ? 'out of reach' : 'from level ' + st.min, tell: st.text };
    if (st.state === 'notyet') return { have: false, ok: false, why: st.missing[0] || 'not yet', tell: st.text };
    if (st.state === 'other') return { have: false, ok: false, why: 'you follow the ' + st.other, tell: st.text };
    if (CLASS[cls].step === 'base' && own(c, cls) >= LABEL_AT - 1 && !E.labelEarned(c, cls)) { const asks = labelAsks(c, cls); if (asks.length) return { have: false, ok: false, why: 'earns the label: asks ' + andList(asks), tell: 'The third ability earns ' + LABEL_WORDS + ': it asks ' + andList(asks) + '.' }; }
    const r = E.canClassAbility(c, cls, ab); return { have: false, ok: r.ok, why: r.ok ? '' : plain(r.why) };
  }
  function leave(c0, st) { if (!c0.classes[st]) return no('No ' + st + ' class to leave.'); return attempt(c0, c => dropClass(c, st)); }
  function setDoor(c0, on) { return attempt(c0, c => { c.apexDoor = !!on; }); }

  // ---------------------------------------------------------------- level, curse, points, perks, gear, picks
  function setLevel(c0, lv) {
    if (!LEVELS.includes(lv)) return no(lv < LEVELS[0] ? 'Level ' + LEVELS[0] + ' is the lowest.' : 'Level ' + TOP + ' is the highest.');
    const c = clone(c0); c.level = lv; repair(c);
    return yes(c, handedBack(c0, c) ? 'Level ' + lv + '. What no longer fits this level was handed back: check your points.' + goneWords(c0, c) : '');
  }
  function setCurse(c0, rank) { const c = clone(c0), was = E.curseRank(c0.curse); c.curse = E.curseRank(rank); if (c.curse !== was) c.curseId = 0; repair(c); return yes(c, handedBack(c0, c) ? 'You have ' + (E.apBudget(c0) - E.apBudget(c)) + ' Ability Points fewer: the last bought were handed back.' + goneWords(c0, c) : ''); }
  // which curse: by its number (0 = named with the World Master, who gives the points of the rank). One of the sixty-four gives its boon
  // in place of the points: what they had paid for goes back. A curse of another rank brings its own rank with it
  function pickCurse(c0, id, lead) {
    const c = clone(c0);
    if (!Number(id)) { c.curseId = 0; return yes(c, c0.curseId ? 'Your World Master names your curse: it gives ' + CURSE_AP[c.curse] + ' Ability Points, and no written boon.' : ''); }
    const x = CURSES && CURSES.byNumber(id); if (!x) return no('No such curse.');
    c.curse = x.rank; c.curseId = x.n; repair(c);
    return yes(c, [(lead || '') + x.title + (x.rank === c0.curse ? '.' : ': a curse of rank ' + x.rank + ', so your rank is ' + x.rank + ' now.'), c0.curseId ? '' : 'Its boon takes the place of the ' + CURSE_AP[x.rank] + ' points.',
      handedBack(c0, c) ? 'What no longer fits was handed back, the last bought first.' + goneWords(c0, c) : ''].filter(Boolean).join(' '));
  }
  // two d8, drawn again until the rank fits
  function drawCurse(c0) {
    if (!CURSES) return no('The list of curses is not on this page.'); if (!c0.curse) return no('Choose a rank first.');
    let a, b, x = null, n = 0; while (n < 400 && !(x && x.rank === c0.curse)) { n++; a = die(8) + 1; b = die(8) + 1; x = CURSES.byDice(a, b); }
    if (!x || x.rank !== c0.curse) return no('The dice found no curse of this rank. Draw again.');
    return pickCurse(c0, x.n, 'The two d8 show ' + a + ' and ' + b + (n > 1 ? ' (draw ' + n + ': the ones before were of another rank)' : '') + ': ');
  }
  // both halves of a curse in one line of the paper sheet, each cut at a word when it must be
  function shortCurse(x) {
    const cut = (t, n) => { if (t.length <= n) return t; const s = t.slice(0, n), i = s.lastIndexOf(' '); return s.slice(0, i > 8 ? i : n - 1).replace(/[ ,;:.(]+$/, '') + '\u2026'; };
    const a = x.boon.replace(/\.$/, ''), b = x.bane.replace(/\.$/, ''), room = 55, half = 27, nb = Math.min(b.length, Math.max(half, room - a.length)), na = Math.min(a.length, room - nb);
    return 'Boon: ' + cut(a, na) + ' \u00B7 Bane: ' + cut(b, nb);
  }
  function setMain(c0, a) { if (!ASPECTS.includes(a)) return no('No such Aspect.'); const c = clone(c0); c.main = a; repair(c); return yes(c, handedBack(c0, c) ? 'Main Aspect: ' + a + '. What no longer fits was handed back.' + goneWords(c0, c) : ''); }
  const step1 = (c0, r, fn, d) => { if (!r.ok) return no(plain(r.why) + '.'); if (d > 0) { const c = clone(c0); fn(c); return yes(tidy(c)); } return attempt(c0, fn); };
  // lowering an Aspect or a score: a class, a perk or a weapon that stands on it holds it, as before; magical and weapon abilities are handed back
  function lower(c0, r, fn) {
    if (!r.ok) return no(plain(r.why) + '.');
    const t = attempt(c0, fn); if (t.ok) return t;
    const c = clone(c0); fn(c); const mine = E.misfits(c).map(m => plain(m.name + ': ' + m.why)); if (!mine.length) return t;
    const before = audit(c0), other = audit(c).filter(m => !before.includes(m) && !mine.includes(m)); if (other.length) return no(other[0] + '.');
    repair(c); return yes(c, 'What no longer fits was handed back.' + goneWords(c0, c));
  }
  const aspect = (c0, a, d) => { const r = E.canAspect(c0, a, d), fn = c => { c.aspects[a] += d; }; return d > 0 ? step1(c0, r, fn, d) : lower(c0, r, fn); };
  const score = (c0, s, d) => { const r = E.canScore(c0, s, d), fn = c => { c.scores[s] += d; }; return d > 0 ? step1(c0, r, fn, d) : lower(c0, r, fn); };
  const buildType = (c0, t, d) => step1(c0, E.canBT(c0, t, d), c => { c.buildTypes[t] += d; }, d);
  function perk(c0, name) {
    if (!PERK[name]) return no('No such perk.');
    if (c0.perks.includes(name)) return attempt(c0, c => { const drop = n => { const i = c.perks.indexOf(n); if (i < 0) return; c.perks.splice(i, 1); for (const p of c.perks.slice()) if (PERK[p] && PERK[p].needs_perk === n) drop(p); }; drop(name); });
    const r = E.canPerk(c0, name); if (!r.ok) return no(plain(r.why) + '.');
    const c = clone(c0); c.perks.push(name); return yes(c);
  }
  // magical abilities (key 'magic') and weapon abilities (key 'arms'): take one, or one more rank; d = -1 hands the last rank back, and what stood on it
  function take(c0, key, name, d) {
    const e = (key === 'magic' ? E.MAGIC : E.ARMS)[name], n = E.times(c0[key], name);
    if (!e && !n) return no('No such ability.');
    if (d < 0 || (d == null && (!e || n >= (e.ranks || 1)))) {
      if (!n) return no('You do not hold it.');
      const was = E.misfits(c0).map(m => m.name), r = attempt(c0, c => { const bare = bareOf(c); c[key].splice(c[key].lastIndexOf(name), 1);
        for (let m; (m = E.misfits(c).find(x => !x.gate && !was.includes(x.name)));) c[m.key].splice(m.i, 1); doff(c, bare); });
      if (r.ok) { const l = goneNames(c0, r.c).filter(x => x !== name); r.note = ((l.length ? 'Handed back with it: ' + l.join(', ') + '.' : '') + offWords(c0, r.c)).trim(); }
      return r;
    }
    if (n >= (e.ranks || 1)) return no('All ' + e.ranks + ' ranks are yours.');
    const r = key === 'magic' ? E.canMagic(c0, name) : E.canArm(c0, name); if (!r.ok) return no(plain(r.why) + '.');
    const c = clone(c0); c[key].push(name); return yes(c);
  }
  const magic = (c0, name, d) => take(c0, 'magic', name, d), arm = (c0, name, d) => take(c0, 'arms', name, d);
  // another free weapon: what stood on the old one goes back, and a Proficiency that was paid for and is free now gives its point back
  function rearm(c0, cls) { const c = clone(c0), before = audit(c0), bare = bareOf(c0); c.weapon = cls; for (let m; (m = E.misfits(c)[0]);) c[m.key].splice(m.i, 1); doff(c, bare); if (audit(c).some(m => !before.includes(m))) repair(c); return yes(c, goneWords(c0, c).trim()); }
  function weapon(c0, cls) { if (cls == null || cls === c0.weapon) return rearm(c0, null);
    const w = E.WEAPONS.find(x => x.class === cls); if (!w) return no('No such weapon class.'); const r = E.canWeapon(c0, w); if (!r.ok) return no(plain(r.why) + '.'); return rearm(c0, cls); }
  function armour(c0, cls) { const a = E.ARMOURS.find(x => x.class === cls); if (!a) return no('No such armour.'); const r = E.canGear(c0, a); if (!r.ok) return no(plain(r.why) + '.'); const c = clone(c0); c.armour = cls; return yes(c); }
  function shield(c0, name) { if (name == null || name === c0.shield) { const c = clone(c0); c.shield = null; return yes(c); }
    const s = E.SHIELDS.find(x => x.name === name); if (!s) return no('No such shield.'); const r = E.canGear(c0, s); if (!r.ok) return no(plain(r.why) + '.'); const c = clone(c0); c.shield = name; return yes(c); }
  // an older character may wear what it is not trained in: on loading, its Proficiency is bought when a point is free, and nothing else is touched
  function settle(c0) {
    const c = clone(c0), got = [];
    for (const u of E.untrained(c0)) if (E.canArm(c, u.name).ok) { c.arms.push(u.name); got.push(u.name); }
    const miss = E.untrained(c).map(u => u.name);
    return yes(c, [got.length ? 'What you wear asks its training now: ' + got.join(' and ') + ' bought for you, ' + pl(got.length, 'free Ability Point') + ' spent.' : '', miss.length ? 'You are not trained in all you wear: ' + miss.join(' and ') + (miss.length > 1 ? ' are' : ' is') + ' missing.' : ''].filter(Boolean).join(' '));
  }
  // one plain line on what is worn without training. The rulebook names no price for it, so none is told
  function untrainedLine(c) {
    const u = E.untrained(c); if (!u.length) return '';
    return 'You ' + (u.some(x => x.slot === 'armour') ? 'wear armour' : 'carry a shield') + ' you are not trained in. Missing: ' + u.map(x => x.name + ' (' + (x.lacks.length ? plain(x.lacks.join(', ')) : E.left(c).ap < 1 ? '1 Ability Point, and none is free' : '1 Ability Point, and one is free') + ')').join(' and ') + '. ' + (u.some(x => x.slot === 'armour') ? 'The armour still protects you, but you take \u22125 on attacks, Evade and stealth.' : 'You keep it. The rulebook does not say what that costs: ask your World Master.');
  }
  // what every closed weapon class still asks, the nearest first
  const weaponAsks = c => E.WEAPONS.map(w => ({ w: w.class, r: E.canWeapon(c, w) })).filter(x => !x.r.ok).map(x => ({ w: x.w, asks: String(x.r.why).split(' \u00B7 ').map(t => plain(t).replace(/^needs /, '')) })).map(x => Object.assign(x, { far: x.asks.reduce((n, t) => n + Math.min(...((t.match(/\d+/g) || [9]).map(Number))), 0) })).sort((a, b) => a.asks.length - b.asks.length || a.far - b.far);
  const BARE_HANDS = 'Without one you fight with your bare hands, for d4 \u2212 1.';
  function pickWeapon(c0) { const w = weaponFor(c0, c0.classes.base || (c0.aim && (chainsFor(c0.aim)[0] || [])[0]) || null); if (!w) { const n = weaponAsks(c0)[0]; return no('Your points hold no weapon class yet.' + (n ? ' The nearest is ' + n.w + ', which still asks ' + n.asks.join(' and ') + ': move a point on page 2.' : '') + ' ' + BARE_HANDS); } const r = rearm(c0, w); return yes(r.c, 'Picked for you: a ' + w + ' weapon.' + (r.note ? ' ' + r.note : '')); }
  // the choice an ability holds: the pool is what its own text says
  function choiceSpec(cls, ab) {
    if (/learn one tier-1 ability from any other base/i.test(ab.effect || '')) {
      const groups = R.classes.filter(x => x.step === 'base' && x.name !== cls).map(x => ({ group: x.name, options: x.abilities.filter(a => !/tier 2/i.test(a.kind || '')).map(a => ({ name: a.name + ' (' + x.name + ')', note: a.effect })) }));
      return { type: 'pick', label: 'The ability you learn', hint: 'one tier-1 ability from any other base\u2019s kit', groups, options: [].concat.apply([], groups.map(g => g.options)) };
    }
    return F && F.choiceFor ? F.choiceFor(CLASS[cls], ab, R) : null;
  }
  function pick(c0, cls, abName, value) {
    const k = CLASS[cls], ab = k && k.abilities.find(a => a.name === abName); if (!ab || !c0.classAbilities.some(x => x.cls === cls && x.name === abName)) return no('Take the ability first, then make its choice.');
    const spec = choiceSpec(cls, ab); if (!spec) return no('This ability holds no choice.');
    value = String(value == null ? '' : value).slice(0, 80);
    if (value !== '' && spec.type === 'pick' && !spec.options.some(o => o.name === value)) return no('That is not one of its choices.');
    const c = clone(c0); if (!c.choices[cls]) c.choices[cls] = {}; c.choices[cls][abName] = value; return yes(tidy(c));
  }
  function technique(c0, i, value) {
    const max = TECH_BT ? (c0.buildTypes[TECH_BT] || 0) : 0; if (i < 0 || i >= max) return no('One stealth technique a ' + TECH_BT + ' point: buy the point first.');
    if (value !== '' && !TECH.includes(value)) return no('No such technique.');
    if (value !== '' && (c0.techniques || []).some((t, j) => t === value && j !== i)) return no('You already hold ' + value + '.');
    const c = clone(c0); while (c.techniques.length <= i) c.techniques.push(''); c.techniques[i] = value; return yes(tidy(c));
  }
  const summary = b => 'Main Aspect ' + b.main + ', ' + (b.classAbilities.length ? pl(b.classAbilities.length, 'class ability').replace('abilitys', 'abilities') : 'no class ability yet') + ', ' + (b.weapon ? 'a ' + b.weapon + ' weapon' : 'no weapon yet') + '.' +
    (E.left(b).ap > 0 ? ' ' + pl(E.left(b).ap, 'Ability Point') + ' kept for later: nothing fits ' + (E.left(b).ap === 1 ? 'it' : 'them') + ' yet.' : '');
  // "choose for me": every pick filled for the level the player chose, never another level
  function chooseForMe(c0, name) {
    const k = CLASS[name]; if (!k) return no('No such class.');
    if (!chainsFor(name).length) return no(classState(c0, name).text);
    const lv = c0.level, ml = minLevel(name, paid(c0)), shut = k.step === 'apex' && !c0.apexDoor;
    let b = null, note = '';
    if (ml != null && lv >= ml && !shut) { const r = build(name, lv, paid(c0), c0); if (r) { b = r.c; note = 'Filled for you: a level ' + lv + ' ' + name + ', by the rules. ' + summary(b); } }
    if (!b) {
      const chain = chainsFor(name)[0] || [name]; let reached = null;
      for (let i = chain.length - 2; i >= 0 && !b; i--) { const r = build(chain[i], lv, paid(c0), c0, chain); if (r) { b = r.c; reached = chain[i]; } }
      if (!b) { const lead = CLASS[chain[0]].step === 'base' ? chain[0] : null, main = ASPECTS.includes(k.aspect) ? k.aspect : ASPECTS[0];
        const p = { chain: [], need: {}, main: lead && ASPECTS.includes(CLASS[lead].aspect) ? CLASS[lead].aspect : main, sc: {}, asp: {}, toward: lead };
        for (const s of SCORES) p.sc[s] = 0; for (const a of ASPECTS) p.asp[a] = 0;
        b = construct(p, lv, paid(c0), c0, 'preset', lead ? wishOf([], p.main, [lead]) : null); }
      if (!b) return no('Nothing could be filled at level ' + lv + '. Place your points by hand on page 2.');
      const why = shut && ml != null && lv >= ml ? 'The ' + name + ' waits on its door: it is met in play, and the World Master judges it. Tap "Door not met yet" when that is done, then Choose for me again.'
        : ml == null ? 'The ' + name + ' is out of reach of the creator.' : 'The ' + name + ' can be held from level ' + ml + ', and your level is ' + lv + '.';
      note = why + ' Filled for level ' + lv + ' instead: ' + (reached ? 'a ' + reached + ', its points turned toward the ' + name + '. ' : b.classes.base ? 'the ' + b.classes.base + ' begun, ' + own(b, b.classes.base) + ' of its ' + LABEL_AT + ' abilities, your points set on its road. ' : 'no class yet, your points set on its road. ') + summary(b);
    }
    b.aim = name; if (c0.giftPick) b.giftPick = c0.giftPick; b.curse = c0.curse; b.curseId = c0.curseId || 0; tidy(b);
    return yes(b, note + ' Your level did not change. Everything stays editable, and Undo takes it back.');
  }

  // ---------------------------------------------------------------- words for the page and the sheet
  const voice = name => (DATA.VOICES && DATA.VOICES[name]) || '';
  function btLine(t) { if (DATA.BUILD_TYPE_LINES && DATA.BUILD_TYPE_LINES[t]) return DATA.BUILD_TYPE_LINES[t];
    const by = R.core.build_types.by_score[BT[t]] || {}; return (R.core.build_types.per_point || '') + (by.extra && by.extra[t] ? '; ' + by.extra[t] : '') + '.'; }
  function who(c) {
    const b = background(c.background), out = [];
    if (c.era) out.push('Era: ' + c.era);
    if (c.people) out.push('People: ' + peopleWords(c) + (c.size && c.size !== '\u2014' && c.size !== c.kind ? ' (size: ' + c.size + ')' : '') + birthGifts(c).map(g => '. ' + g.name + ': ' + g.what).join('') + (c.giftPick ? '. Taken: ' + c.giftPick : ''));
    if (sinOf(c)) out.push('Its sin: ' + sinOf(c));
    if (c.background) out.push('Background: ' + c.background + (b ? '. Trade: ' + b.trade + '. An aim to start from: ' + b.aim : ''));
    return out;
  }
  function sheet(c) {
    const s = E.toSheet(c); if (F && F.decorateSheet) F.decorateSheet(s, c);
    const b = background(c.background), tech = (c.techniques || []).filter(Boolean);
    s.people = peopleWords(c) || c.people || '';
    s.era = c.era || ''; s.size = c.size || ''; s.gift = c.gift || ''; s.giftPick = c.giftPick || '';
    s.background = c.background || ''; s.trade = b ? b.trade : ''; s.aim = b ? b.aim : '';
    if (tech.length) s.abilities = s.abilities.concat(tech.map(t => ({ name: t, what: 'Stealth technique \u00B7 ' + TECH_BT })));
    birthGifts(c).forEach((g, i) => s.abilities.push({ name: g.name, what: (!i && c.giftPick ? c.giftPick + ' \u00B7 ' : '') + g.what }));
    if (c.curse) { const x = curseOf(c); s.abilities.unshift(x ? { name: 'Curse, rank ' + c.curse + ': ' + x.title, short: shortCurse(x), what: 'Boon: ' + x.boon + ' Bane: ' + x.bane } : { name: 'Curse, rank ' + c.curse, what: curseWords(c.curse) }); }   // first, so that it always has its line on paper
    s.notes = [c.era, c.background ? c.background + (b ? ' (trade: ' + b.trade + '; aim: ' + b.aim + ')' : '') : ''].filter(Boolean).join(' \u00B7 ');
    s.allureLine = allureLine(c);
    s.who = who(c).join(' \u2022 ');
    return s;
  }
  // the allure of what is worn now: never kept, worked out each time
  const signed = n => (n < 0 ? '\u2212' + (-n) : '+' + n);
  function allureWords(c) {
    const a = E.allureOf(c), b = E.allureOf(c, true), w = [];
    if (a.pieces) w.push('pieces ' + signed(a.pieces)); if (a.shield) w.push('shield ' + signed(a.shield)); if (a.material) w.push('better material ' + signed(a.material));
    return 'It adds ' + signed(a.outfit) + (w.length ? ' (' + w.join(', ') + (a.pieces + a.shield + a.material > E.ALLURE.outfit ? ', ' + E.ALLURE.outfit + ' at most' : '') + ')' : '') + '.' + (a.helm ? ' With the helm off: ' + signed(b.outfit) + ', and no Absorb on the head.' : '');
  }
  function allureLine(c) { const a = E.allureOf(c), b = E.allureOf(c, true); return 'Allure ' + signed(a.outfit) + (a.helm && b.outfit > a.outfit ? ' \u00B7 helm off ' + signed(b.outfit) : ''); }   // on the sheet, beside the armour
  function aimLine(c) {
    const k = CLASS[c.aim]; if (!k) return '';
    const n = F && F.needsCheck ? F.needsCheck(c, k.needs) : [];
    const asks = n.length ? n.map(x => x.text + (x.ok ? ' \u2713' : ' (you have ' + x.have + ')')).join(' \u00B7 ') : 'no score of its own';
    return 'You are looking at the ' + c.aim + '. It asks: ' + asks + (k.step === 'base' ? '.' : ', and what every ' + k.step + ' class asks: ' + (R.class_steps && R.class_steps[k.step] ? R.class_steps[k.step] : '') + '.');
  }
  function hint(c, step, lineOpen) {
    const l = E.left(c), k = step === 0 && c.people ? kindsOf(c.era, lineOf(c.era, c.people, c.kind), c) : null;
    if (k && k.races && !c.race) return 'Now choose its race.';
    if (k && k.mutations && !c.mutation) return 'Now choose its mutation.';
    if (k && k.type === 'parents' && (c.parents || []).filter(Boolean).length < 2) return 'Now choose its two parents.';
    if (k && k.type !== 'parents' && !c.kind) return k.type === 'size' ? 'Now choose its size.' : k.type === 'variation' ? 'Now choose its variation.' : 'Now choose its kind.';
    if (step === 0) return !c.era ? 'Start here: choose an era.' : !c.people ? (lineOpen ? 'Now choose its kind in the second list.' : 'Now choose a people.') : !c.background ? 'Now choose a background, or roll a d100.' : 'This step is done. Press Next for your level and your points.';
    if (step === 1) return !c.main ? 'Set your level, then mark one main Aspect.' : l.aspects > 0 ? pl(l.aspects, 'Aspect point') + ' left to place.' : l.scores > 0 ? pl(l.scores, 'score point') + ' left to place.' : 'Your points are placed. Press Next to see which classes stand on them.';
    if (step === 2) return c.classes.base ? 'Take its abilities here, or press Next for the others.' : 'Tap a class to read it and to take its abilities. A class can wait: press Next for your other abilities.';
    if (step === 3) return l.ap > 0 ? pl(l.ap, 'Ability Point') + ' left: a build type, a perk, a spell or a miracle, or a class ability. Points may also be kept for later.' : 'Every Ability Point is spent. Press Next for your weapon.';
    if (step === 4) return !c.weapon && weaponAsks(c).length === E.WEAPONS.length ? 'No weapon class is open to your points yet. Move one on page 2, or press Next and fight with your bare hands.' : !c.weapon ? 'Pick one weapon: it comes free, with its Proficiency.' : 'Press Next for the last check.';
    return audit(c).length ? 'Fix what the check lists (Back takes you there), then keep your character.' : 'Every rule holds. Keep your character: save it, download it, or play.';
  }
  // every ability or gift that holds a choice, with its pool (for the report and the tests)
  function allChoices() {
    const out = [];
    for (const k of R.classes) for (const ab of k.abilities) { const s = choiceSpec(k.name, ab); if (s) out.push({ where: k.name + ' \u00B7 ' + ab.name, type: s.type, label: s.label, pool: s.type === 'pick' ? (s.groups ? s.options.length + ' abilities of the other bases' : s.options.map(o => o.name).join(' | ')) : '(named by the player: the text gives no list)' }); }
    if (TECH_BT) out.push({ where: TECH_BT + ' (build type), each point', type: 'pick', label: 'one stealth technique', pool: TECH.join(' | ') });
    const seen = {}; for (const era of CAMP.eras || []) for (const p of peoplesOf(era)) { const g = giftChoice(p.gift); if (g && !seen[p.people]) { seen[p.people] = 1; out.push({ where: 'Gift of birth \u00B7 ' + p.people, type: 'pick', label: g.label, pool: g.options.join(' | ') }); } }
    return out;
  }

  return { evil, evilLine, sinOf, sinsOf, setSin,  allureWords, allureLine, fresh, adopt, toText, fromText, isBlank, peoplesOf, alsoOf, background, giftChoice, setEra, setPeople, setGiftPick, setBackground, rollBackground,
    peopleLines, lineOf, kindsOf, kindShown, peopleWords, bare, priceOf, raceOptions, refWords, birthGifts, giftPool, isDraft, familyNotes, setLine, setKind, nameKind, setRace, setMutation, variationsOf, presetOf, presetText, sizeChange, setParent, setRandom, randomName, surprise,
    audit, tidy, attempt, repair, orderProblem, chainsFor, needOptions, plan, plansFor, fits, construct, build, minInfo, minLevel, shortfall, apWords,
    doorOf, classState, ability, abilityState, leave, setDoor, setLevel, setCurse, paid, pickCurse, drawCurse, curseOf, CURSES, MIRACLE_RULE, settle, untrainedLine, setMain, aspect, score, buildType, perk, magic, arm, weapon, armour, shield, pickWeapon, weaponAsks, BARE_HANDS,
    choiceSpec, pick, technique, chooseForMe, voice, btLine, who, sheet, aimLine, hint, allChoices, plain,
    STEPS, TOP, LEVELS, TECH, TECH_BT, CURSE_AP, curseWords, LABEL_WORDS, can: r => ({ ok: r.ok, why: r.ok ? '' : r.why }) };
}
// the site's own name maker (names.js): on the page it is NAMES3MC, in node it is required
function cursesApi() { try { return root.CURSES3MC || (typeof module !== 'undefined' && module.exports && typeof require === 'function' ? require('./curses_data.js') : null); } catch (e) { return null; } }
function namesApi() { try { return root.NAMES3MC || (typeof module !== 'undefined' && module.exports && typeof require === 'function' ? require('./names.js') : null); } catch (e) { return null; } }
const API = { makeLogic };
root.CreatorLogic3MC = API;
if (typeof module !== 'undefined' && module.exports) module.exports = API;
if (typeof document === 'undefined') return;

// ================================================================ part 2: the screen
const host = document.getElementById('creator'); if (!host || !root.Engine3MC || !root.RULES3MC) return;
const R = root.RULES3MC, E = root.Engine3MC.make(R), DATA = root.CREATOR_DATA3MC || {}, CAMP = root.CAMPAIGN_DATA || { eras: [], peoples: {} };
const L = makeLogic(E, R, DATA, CAMP, root.Flavour3MC);
const KEY = '3mc.character.v1', KEYS = '3mc.characters.v1', OK = { ok: true, why: '' };
const store = {
  get(k) { try { return root.localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { root.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
};
const STEPS = [
  { t: 'Who you are', what: 'Where your character comes from: an era, a people, a background. No numbers here.' },
  { t: 'Level, Aspects and scores', what: 'How far along you are. Then Body, Mind and Spirit, and the nine scores that stand on them: the numbers you add to a d20.' },
  { t: 'Class', what: 'A class is a road you may follow, and it stands on your Aspects and scores. The ones open to you come first. It can wait.' },
  { t: 'Abilities', what: 'Spend the Ability Points you have left: one point, one tick. Build types and perks first, then magic.' },
  { t: 'Weapon and armour', what: 'One weapon comes free with its Proficiency. Training in armour costs Ability Points; the armour itself does not.' },
  { t: 'Check and keep', what: 'The numbers you roll, a check of every rule, and where your character is kept.' }
];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const pl = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

// the solo page may open the creator for one campaign: ?era=<era>&seed=<seed>
let solo = null;
try { const q = new URLSearchParams(root.location.search), seed = q.get('seed'), era = q.get('era'), okEra = (CAMP.eras || []).indexOf(era) >= 0 ? era : null;
  if ((seed != null && seed !== '') || okEra) solo = { seed: seed || '', era: okEra }; } catch (e) { solo = null; }
const soloLine = () => (solo.seed ? 'The campaign of the seed \u201C' + solo.seed + '\u201D is in the ' : 'This campaign is in the ') + solo.era + ': your character is made for it, so the era is set.';

let c = L.fresh(), step = 0, lastStep = 0, undo = [], note = '', open = { a: null, b: null }, groups = {}, asking = null, loadOpen = false, loadMsg = '', pasteDraft = '';
let lineSel = '', named = null;
// the class step has two views: the simple one (four faces, each with its kin in three levels) and the full list
const KEYV = '3mc.creator.classview.v1'; let classView = store.get(KEYV) === 'full' ? 'full' : 'simple', face = null;
const ROGUES = ['Rogue', 'Hunter', 'Ranger', 'Bowmaster', 'Gunslinger', 'Assassin', 'Shadow Walker', 'Turnskin'];
const FACES = [{ id: 'warrior', face: 'Warrior', line: 'Body \u00B7 the front line' }, { id: 'rogue', face: 'Rogue', line: 'Body \u00B7 the quick and the unseen' }, { id: 'wizard', face: 'Wizard', line: 'Mind' }, { id: 'cleric', face: 'Cleric', line: 'Spirit' }];
const faceOf = k => { if (k.aspect === 'Mind') return 'wizard'; if (k.aspect === 'Spirit') return 'cleric'; const roots = k.step === 'apex' ? E.treeOf(k.name).map(t => t.advanced) : [k.name]; return roots.some(n => ROGUES.indexOf(n) >= 0) ? 'rogue' : 'warrior'; };      // a grouped line open before its kind is chosen; the last random name with its meaning
// a tale of the open world that sent its hero here for new points: what is chosen goes back into it
const taleOf = () => { try { const a = JSON.parse(store.get('adventure3mc.away.v1') || 'null'); return a && a.id ? a : null; } catch (e) { return null; } };
const inTale = () => { const a = taleOf(); return a && c.level === a.level && (c.name === a.name || c.name === a.now) ? a : null; };
// the hero of a tale may take another name here: the tale is told which one, so that it still knows its own
const taleName = a => { if (a) store.set('adventure3mc.away.v1', JSON.stringify(Object.assign({}, a, { now: c.name }))); };
const LOCKED = { ok: false, why: 'Your level is earned in your tale. Spend the points it gave you, then go back.' };
let handlers = {}, hid = 0;
const on = f => { const id = 'h' + (hid++); handlers[id] = f; return id; };
const snap = () => { undo.push(L.toText(c)); if (undo.length > 50) undo.shift(); lineSel = ''; };
function forEra(x) { if (solo && solo.era && x.era !== solo.era) { const r = L.setEra(x, solo.era); if (r.ok) return r.c; } return x; }
function apply(r, msg) {
  if (!r || !r.ok) { say((r && r.why) || 'That cannot be done.'); return false; }
  snap(); c = r.c; note = r.note || msg || ''; draw(); return true;
}
function say(why) { note = why || ''; draw(); }
// a grouped line holds no people until its kind is chosen: the first list keeps showing it
function applyLine(r, id) { if (apply(r) && !c.people && id) { lineSel = id; draw(); } }
function randomName() { const r = L.randomName(c.name); if (!r.ok) { say(r.why); return; } const a0 = inTale(); snap(); c.name = r.name; taleName(a0); named = r; note = ''; draw(); }
function btn(label, r, f, cls, attrs) {
  return '<button type="button" class="cr-b ' + (cls || '') + '" data-h="' + on(f) + '"' + (r && !r.ok ? ' aria-disabled="true" data-why="' + esc(r.why || '') + '"' : '') + (attrs || '') + '>' + label + '</button>';
}
const head = (t, what) => '<h3>' + esc(t) + '</h3>' + (what ? '<p class="cr-what">' + esc(what) + '</p>' : '');
function sel(list, cur, f, empty, id) {
  let g = '', h = '<select class="cr-sel"' + (id ? ' id="' + id + '"' : '') + ' aria-label="' + esc(empty) + '" data-c="' + on(f) + '"><option value="">' + esc(empty) + '</option>';
  for (const o of list) {
    const v = typeof o === 'string' ? o : o.v, t = typeof o === 'string' ? o : o.t, og = (typeof o === 'object' && o.g) || '';     // og = the family the choice stands under
    if (og !== g) { h += (g ? '</optgroup>' : '') + (og ? '<optgroup label="' + esc(og) + '">' : ''); g = og; }
    h += '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(t) + '</option>';
  }
  return h + (g ? '</optgroup>' : '') + '</select>';
}
const field = (label, key, hint) => '<label class="cr-field"><span>' + label + (hint ? ' <small>' + hint + '</small>' : '') + '</span><input class="cr-in" data-k="' + key + '" id="cr-' + key + '" value="' + esc(c[key]) + '" autocomplete="off" maxlength="60"></label>';
function stepper(label, val, rMinus, rPlus, onMinus, onPlus, sub, id, line) {
  return '<div class="cr-row" data-row="' + esc(id) + '"><div class="cr-name">' + esc(label) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div>' +
    btn('\u2212', rMinus, onMinus, 'cr-sq', ' aria-label="One less ' + esc(label) + '" data-minus="' + esc(id) + '"') + '<span class="cr-val" data-val="' + esc(id) + '">' + val + '</span>' +
    btn('+', rPlus, onPlus, 'cr-sq', ' aria-label="One more ' + esc(label) + '" data-plus="' + esc(id) + '"') +
    (line ? '<div class="cr-line1">' + esc(line) + '</div>' : '') + (!rPlus.ok && rPlus.why ? '<div class="cr-why">' + esc(rPlus.why) + '</div>' : '') + (!rMinus.ok && rMinus.why && Number(val) >= 1 && rMinus.why !== rPlus.why ? '<div class="cr-why">Not lower: ' + esc(rMinus.why) + '</div>' : '') + '</div>';
}

// ---------------------------------------------------------------- step 1: who you are
function pageWho() {
  const fixed = !!(solo && solo.era);
  let h = '<div class="cr-chips">' + btn('Surprise me', OK, () => apply(L.surprise(c, fixed)), '', ' id="cr-surprise"') + '</div><p class="cr-small">Draws ' + (fixed ? 'a people' : 'an era, a people') + ', its kind and a background by chance. Whatever it draws can be changed after.</p>';
  h += head('Era', 'When your character lives. The peoples you can choose come from it.');
  if (solo && solo.era) h += '<p class="cr-fixed" id="cr-era-fixed">' + esc(soloLine()) + '</p>';
  else h += sel(CAMP.eras || [], c.era, v => apply(L.setEra(c, v)), 'Choose an era', 'cr-era');
  h += head('People', 'What you were born as. Each people has a size and a gift of birth.');
  if (!c.era) h += '<p class="cr-wait">Choose an era first: its peoples appear here.</p>';
  else {
    const lines = L.peopleLines(c.era), cur = c.people ? L.lineOf(c.era, c.people, c.kind) : (lines.some(l => l.id === lineSel) ? lineSel : '');
    h += sel(lines.map(l => ({ v: l.id, t: l.text, g: l.g })), cur, v => applyLine(L.setLine(c, v), v), 'Choose a people', 'cr-people');
    const k = cur ? L.kindsOf(c.era, cur, c) : null;
    if (k && k.type === 'parents') k.labels.forEach((t, i) => { h += '<label class="cr-field"><span>' + t + '</span>' + sel(k.options, (c.parents || [])[i] || '', v => apply(L.setParent(c, i, v)), 'Choose the ' + t.toLowerCase(), 'cr-parent' + (i + 1)) + '</label>'; });
    else if (k) {
      if (k.races) h += '<label class="cr-field"><span>Race</span>' + sel(k.races, c.race, v => apply(L.setRace(c, v)), 'Choose a race', 'cr-race') + '</label>';
      if (k.mutations) h += '<label class="cr-field"><span>Mutation</span>' + sel(k.mutations, c.mutation, v => apply(L.setMutation(c, v)), 'Choose a mutation', 'cr-mutation') + '</label>';
      const shown = L.kindShown(c, k);
      h += '<label class="cr-field"><span>' + k.label + '</span>' + sel(k.options, shown, v => applyLine(L.setKind(c, cur, v), cur), k.empty, 'cr-kind') + '</label>';
      if (k.other && shown === k.other) h += '<label class="cr-field"><span>Which one <small>a word or two</small></span><input class="cr-in" id="cr-kind-other" maxlength="30" autocomplete="off" value="' + esc(c.kind === k.other ? '' : c.kind) + '" data-c="' + on(v => apply(L.nameKind(c, v))) + '"></label>';
    }
    if (L.evil(c) || (!c.people && L.evilLine(cur))) h += '<p class="cr-evil" id="cr-evil" role="note"><b>Warning: evil by nature</b>' + (L.sinOf(c) ? 'Its sin is ' + esc(L.sinOf(c)) + '. ' : '') + esc(DATA.EVIL_LABEL || '') + '</p>';
    if (c.people && L.sinsOf(c).length > 1) h += '<label class="cr-field"><span>Its sin</span>' + sel(L.sinsOf(c).map((s, i) => ({ v: s, t: s[0].toUpperCase() + s.slice(1) + (i ? '' : ', the usual one') })), L.sinOf(c), v => apply(L.setSin(c, v)), 'Choose its sin', 'cr-sin') + '</label>';
    if (c.people) {
      h += '<p class="cr-card" id="cr-gift"><b>Size:</b> ' + esc(String(c.size || '\u2014').replace(/^\u2014,\s*/, '')) + (L.sizeChange(c) ? '. ' + esc(L.sizeChange(c)) : '') + L.birthGifts(c).map(g => '<br><b>' + esc(g.name) + ':</b> ' + esc(g.what) + (g.price ? ' <i>(price of this gift: ' + esc(g.price) + ')</i>' : '')).join('') + '</p>' +
        L.familyNotes(c).map(n => '<p class="cr-small"><b>' + esc(n) + '</b></p>').join('') + '' +
        '<p class="cr-small">A gift goes on your sheet in these words. The creator does not add it to your numbers: place it with your World Master.</p>';
      const g = L.giftPool(c);
      if (g) h += '<label class="cr-field"><span>Your gift lets you take ' + esc(g.label) + '</span>' + sel(g.options, c.giftPick, v => apply(L.setGiftPick(c, v)), 'Choose one', 'cr-giftpick') + '</label>';
    }
  }
  // the land of this people and the place of this background, drawn from the seed; empty until one of them is chosen
  if (c.people || seen(c.background)) h += head('Where you come from', homeWords(c));
  h += '<div id="cr-scene"' + (c.people || seen(c.background) ? ' style="min-height:min(60vw,560px)"' : '') + '></div>';
  h += head('Background', 'What you did before the story began.') + '<p class="cr-small">' + esc(DATA.BACKGROUND_RULE || '') + '</p>';
  h += '<div class="cr-pair">' + sel((DATA.BACKGROUNDS || []).map(b => ({ v: b.name, t: b.no + ' \u00B7 ' + b.name })), c.background, v => apply(L.setBackground(c, v)), 'Choose a background', 'cr-bg') +
    btn('Roll a d100', OK, () => apply(L.rollBackground(c, 1 + Math.floor(Math.random() * 100))), '', ' id="cr-bg-roll"') + '</div>';
  const b = L.background(c.background);
  if (b) h += '<p class="cr-card" id="cr-bg-card"><b>Trade:</b> ' + esc(b.trade) + '<br><b>An aim to start from:</b> ' + esc(b.aim) + '</p>';
  h += head('Name', 'Yours to make up. Both may wait.') + '<div class="cr-field"><span><label for="cr-name">Character</label></span><div class="cr-pair">' +
    '<input class="cr-in" data-k="name" id="cr-name" value="' + esc(c.name) + '" autocomplete="off" maxlength="60" style="flex:1;min-width:0">' +
    (root.NAMES3MC && CAMP.names ? btn('Random name', OK, randomName, '', ' id="cr-name-roll" style="white-space:nowrap"') : '') + '</div>' +
    (named && named.name === c.name ? '<small id="cr-name-means">means ' + esc(named.meaning) + ', from ' + esc(named.language) + '</small>' : '') + '</div>' + field('Player', 'player');
  return h;
}

// ---------------------------------------------------------------- the classes: a list that opens, used on two steps
const STEP_WHAT = {
  base: 'Where a character starts. A base class asks: ' + String((R.class_steps && R.class_steps.base) || '').replace(/^base:\s*/, '') + '.',
  advanced: 'A narrower class built on a base. It asks: ' + ((R.class_steps && R.class_steps.advanced) || '') + '.',
  apex: 'The end of a road. It asks: ' + ((R.class_steps && R.class_steps.apex) || '') + '.'
};
function choiceControl(cls, ab) {
  const spec = L.choiceSpec(cls, ab); if (!spec) return '';
  const cur = (c.choices[cls] && c.choices[cls][ab.name]) || '', opt = o => '<option value="' + esc(o.name) + '"' + (o.name === cur ? ' selected' : '') + '>' + esc(o.name) + '</option>';
  let h = '<label class="cr-field cr-choice"><span>' + esc(cap(spec.label)) + (spec.hint ? ' <small>' + esc(spec.hint) + '</small>' : '') + '</span>';
  if (spec.type === 'pick') {
    h += '<select class="cr-sel" data-pick="' + esc(ab.name) + '" data-c="' + on(v => apply(L.pick(c, cls, ab.name, v))) + '"><option value="">Choose one</option>' +
      (spec.groups ? spec.groups.map(g => '<optgroup label="' + esc(g.group) + '">' + g.options.map(opt).join('') + '</optgroup>').join('') : spec.options.map(opt).join('')) + '</select>';
    const o = spec.options.find(x => x.name === cur); if (o && o.note) h += '<span class="cr-small">' + esc(o.note) + '</span>';
  } else h += '<input class="cr-in" maxlength="40" autocomplete="off" data-pick="' + esc(ab.name) + '" value="' + esc(cur) + '" data-c="' + on(v => apply(L.pick(c, cls, ab.name, v))) + '">';
  return h + '</label>';
}
// the tree of abilities, the piece of one class: where it leads or how it ends, its four leaves, what it stands on, where it grows from
const TREE_K4 = [['Combat', 'In a fight'], ['Social', 'Among people'], ['Environment', 'In the world'], ['Tier 2', 'Behind the first door']], TREE_COL = { Body: '#D5462B', Mind: '#4E9E8C', Spirit: '#C9A227' };
const treeShort = n => { const i = n.indexOf('. '); let s = i > 0 ? n.slice(0, i) : n; const j = s.indexOf(', chosen'); return cap(j > 0 ? s.slice(0, j) : s); };
const treeList = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' or ' + l[l.length - 1];
const treeTag = t => t.tag ? (/^(Body|Mind|Spirit)$/.test(t.tag) ? 'toward the ' + t.tag : t.tag) : 'its own';
function treePiece(k, st) {
  const T = R.trees || [], has = ab => { try { return !!L.abilityState(c, k.name, ab, st).have; } catch (e) { return false; } };
  const cell = (label, ab) => { const y = ab && has(ab); return '<div class="cr-leaf' + (y ? ' cr-held' : '') + '" data-leaf="' + esc(label) + '"><small>' + esc(label) + '</small><b>' + (ab ? esc(treeShort(ab.name)) : '\u2014') + '</b>' + (y ? '<i aria-label="yours">\u2713</i>' : '') + '</div>'; };
  let top = '', leaves = '', foot = '';
  if (k.step === 'apex') {
    const from = T.filter(t => t.apex === k.name);
    top = '<div class="cr-tree-h">The end of a road</div>';
    foot = '<p class="cr-tree-l" data-from="' + from.length + '">' + (from.length ? 'It ends the road of ' + treeList(from.map(t => '<b>' + esc(t.advanced) + '</b> <small>(' + esc(t.tag ? treeTag(t) : 'its own end') + ')</small>')) + '.' : 'It stands outside the three trees.') + '</p>';
  } else {
    const root = k.abilities.filter(a => !TREE_K4.some(x => x[0] === a.kind)), lines = T.filter(t => t.advanced === k.name);
    if (k.step === 'advanced') top = '<div class="cr-tree-h">The crown \u00B7 its three ends</div><div class="cr-tree-ends" data-ends="' + lines.length + '">' + lines.map(t => '<span><b>' + esc(t.apex) + '</b> <small>' + esc(treeTag(t)) + '</small></span>').join('') + '</div>';
    else { const to = []; for (const t of T) if (t.usual_bases.indexOf(k.name) >= 0 && to.indexOf(t.advanced) < 0) to.push(t.advanced); top = '<div class="cr-tree-h">The crown \u00B7 where it leads</div><div class="cr-tree-ends" data-leads="' + to.length + '">' + to.map(n => '<span><b>' + esc(n) + '</b></span>').join('') + '</div>'; }
    leaves = '<div class="cr-leaves">' + TREE_K4.map(x => cell(x[1], k.abilities.filter(a => a.kind === x[0])[0])).join('') + '</div>';
    foot = '<div class="cr-tree-h">The root \u00B7 what it stands on</div><div class="cr-tree-ends" data-root="' + root.length + '">' + root.map(a => { const y = has(a); return '<span' + (y ? ' class="cr-held"' : '') + '>' + (a.kind && a.kind.toLowerCase() !== treeShort(a.name).toLowerCase() ? '<small>' + esc(a.kind) + '</small> ' : '') + '<b>' + esc(treeShort(a.name)) + '</b>' + (y ? ' \u2713' : '') + '</span>'; }).join('') + '</div>' +
      '<p class="cr-tree-l">' + (k.step === 'advanced' && lines.length ? 'It grows from ' + treeList(lines[0].usual_bases.map(n => '<b>' + esc(n) + '</b>')) + '.' : 'A base class of the ' + esc(k.aspect) + '.') + '</p>';
  }
  return '<div class="cr-tree" role="group" aria-label="' + esc('The tree of abilities: ' + k.name) + '" data-tree="' + esc(k.name) + '" style="--ta:' + (TREE_COL[k.aspect] || 'currentColor') + '">' + top + leaves + foot + '</div>';
}
function panel(key, k, st) {
  const name = k.name, v = L.voice(name);
  let h = '<div class="cr-panel" data-panel="' + esc(name) + '">' + (v ? '<p class="cr-quote">\u201C' + esc(v) + '\u201D</p>' : '') + '<p class="cr-state st-' + st.state + '">' + esc(st.text) + '</p>' + treePiece(k, st) + '<div class="cr-chips">';
  h += btn(E.SCORES.some(s => c.scores[s]) || E.ASPECTS.some(a => c.aspects[a]) ? 'Choose for me, and move my points' : 'Choose for me', L.chainsFor(name).length ? OK : { ok: false, why: st.text }, () => apply(L.chooseForMe(c, name)), 'cr-go', ' data-cfm="' + esc(name) + '"');
  if (k.step === 'apex' && st.state !== 'blocked') h += btn(c.apexDoor ? 'Door met: the World Master said so' : 'Door not met yet', L.can(L.setDoor(c, !c.apexDoor)), () => apply(L.setDoor(c, !c.apexDoor)), c.apexDoor ? 'cr-on' : '', ' data-door="1" aria-pressed="' + !!c.apexDoor + '"');
  if (st.state === 'in') h += btn('Leave the ' + esc(name), L.can(L.leave(c, k.step)), () => apply(L.leave(c, k.step), 'You left the ' + name + ': its abilities were handed back.'), '', ' data-leave="1"');
  if (st.state === 'other') h += btn('Switch to the ' + esc(name), L.can(L.leave(c, k.step)), () => apply(L.leave(c, k.step), 'You left the ' + st.other + '. The ' + name + ' is open: take its abilities below.'), '', ' data-switch="1"');
  h += '</div>';
  for (const ab of k.abilities) {
    const s = L.abilityState(c, name, ab, st);
    h += '<div class="cr-ab' + (s.ok || s.have ? '' : ' cr-dim') + '">' + btn(s.have ? '\u2713' : '+', { ok: s.ok, why: s.tell || s.why }, () => apply(L.ability(c, name, ab.name)), 'cr-sq' + (s.have ? ' cr-on' : ''), ' data-ab="' + esc(ab.name) + '" aria-label="' + esc((s.have ? 'Hand back ' : 'Take ') + ab.name) + '"') +
      '<div><b>' + esc(ab.name) + '</b>' + (ab.kind ? ' <small>' + esc(ab.kind) + '</small>' : '') + '<br>' + (ab.req ? '<i>' + esc(ab.req) + '.</i> ' : '') + esc(ab.effect) +
      (!s.ok && s.why ? '<div class="cr-why">' + esc(s.why) + '</div>' : '') + (s.have ? choiceControl(name, ab) : '') + '</div></div>';
  }
  return h + '</div>';
}
function chip(key, k) {
  const st = L.classState(c, k.name), isOpen = open[key] === k.name, tag = st.min == null ? 'out of reach' : st.state === 'begin' ? 'begin now' : 'from level ' + st.min;
  return '<button type="button" class="cr-b cr-chip st-' + st.state + (isOpen ? ' cr-look' : '') + '" data-class="' + esc(k.name) + '" data-state="' + st.state + '" aria-expanded="' + isOpen + '" data-h="' +
    on(() => { open[key] = isOpen ? null : k.name; if (!isOpen) c.aim = k.name; note = ''; draw(); }) + '">' + esc(k.name) + ' <small>' + (st.state === 'in' ? 'yours \u00B7 ' : '') + tag + '</small></button>' + (isOpen ? panel(key, k, st) : '');
}
function browser(key, but) {
  let h = '<div class="cr-browser" data-browser="' + key + '">';
  for (const st of L.STEPS) {
    const list = R.classes.filter(k => k.step === st && !(but && but.has(k.name))), gid = key + st; if (!list.length) continue;
    const isOpen = groups[gid] != null ? groups[gid] : ((st === 'base' && !(but && but.size)) || list.some(k => k.name === open[key] || c.classes[st] === k.name));
    h += '<details class="cr-group" data-g="' + gid + '"' + (isOpen ? ' open' : '') + '><summary>' + cap(st) + ' classes <small>' + list.length + '</small></summary><p class="cr-what">' + esc(STEP_WHAT[st]) + '</p>';
    const asp = []; for (const k of list) if (asp.indexOf(k.aspect) < 0) asp.push(k.aspect);
    for (const a of asp) h += '<div class="cr-sub">' + esc(a) + '</div><div class="cr-chips">' + list.filter(k => k.aspect === a).map(k => chip(key, k)).join('') + '</div>';
    h += '</details>';
  }
  return h + '</div>';
}

// ---------------------------------------------------------------- parts of step 2: the level, a curse
// six lines, the top one first: whole or broken
const hexagram = x => '<span class="cr-hex" role="img" aria-label="The six lines of ' + esc(x.hex) + '">' + L.CURSES.lines(x.d).slice().reverse().map(v => '<i' + (v ? '' : ' class="cr-open"') + '></i>').join('') + '</span>';
function whichCurse() {
  if (!L.CURSES) return ''; const x = L.curseOf(c), R3 = DATA.CURSE_RANKS || [];
  let h = '<div class="cr-sub">Which curse?</div><p class="cr-what" id="cr-curse-pays">Draw or choose one of the sixty-four: its boon takes the place of the ' + L.CURSE_AP[c.curse] + ' points. Name it with your World Master: you keep the points.</p><div class="cr-chips">' + btn('Draw one: two d8', OK, () => apply(L.drawCurse(c)), 'cr-go', ' id="cr-curse-draw"') +
    btn('Named with your World Master', OK, () => apply(L.pickCurse(c, 0)), x ? '' : 'cr-on', ' id="cr-curse-wm" aria-pressed="' + !x + '"') + '</div>' +
    sel(L.CURSES.LIST.map(k => ({ v: String(k.n), t: k.title + ' \u00B7 ' + k.hex, g: 'Rank ' + k.rank })), x ? String(x.n) : '', v => apply(L.pickCurse(c, v)), 'Or choose from the list', 'cr-curse-which');
  if (x) h += '<div class="cr-card cr-cursed" id="cr-curse-one">' + hexagram(x) + '<div><b class="cr-ct">' + esc(x.title) + '</b><div class="cr-small">Rank ' + x.rank + ' \u00B7 hexagram ' + x.n + ', ' + esc(x.hex) + ': ' + esc(x.gloss) + '</div></div>' +
    '<p><b>Boon.</b> ' + esc(cap(x.boon)) + '</p><p><b>Bane.</b> ' + esc(cap(x.bane)) + '</p><p><b>Ends when</b> ' + esc(x.ends) + '</p>' +
    '<p>It can be broken ' + esc((R3[x.rank] || {}).broken || '') + ': then the bane goes and the boon stays. ' + esc(L.MIRACLE_RULE) + '</p><p class="cr-small">A curse is lived at the table: its numbers are not worked into your sheet.</p></div>';
  else h += '<p class="cr-small">' + esc(L.MIRACLE_RULE) + '</p>';
  return h;
}
function levelPart() {
  const b = E.budgets(c.level);
  let h = head('Level', 'How far along your character is. A new character is level 1; your World Master says if you start higher.');
  h += '<div class="cr-row" data-row="level"><div class="cr-name">Level</div>' + btn('\u2212', inTale() ? LOCKED : c.level > L.LEVELS[0] ? OK : { ok: false, why: 'Level ' + L.LEVELS[0] + ' is the lowest.' }, () => apply(L.setLevel(c, c.level - 1)), 'cr-sq', ' id="cr-lv-down" aria-label="One level down"') +
    '<span class="cr-val" id="cr-level">' + c.level + '</span>' + btn('+', inTale() ? LOCKED : c.level < L.TOP ? OK : { ok: false, why: 'Level ' + L.TOP + ' is the highest.' }, () => apply(L.setLevel(c, c.level + 1)), 'cr-sq', ' id="cr-lv-up" aria-label="One level up"') +
    '<div class="cr-line1">Level ' + c.level + ' gives ' + pl(b.aspects, 'Aspect point') + ', ' + pl(b.scores, 'score point') + ' and ' + pl(b.ap, 'Ability Point') + '.</div></div>';
  return h;
}
function cursePart() {
  let h = '';
  h += head('A curse, if you want one', L.CURSES ? 'A curse gives Ability Points at the start, or a boon in their place, and takes something else away. It has one of three ranks. There are sixty-four written curses, and each has a boon, a bane and an end.' : 'A curse gives Ability Points at the start and takes something else away. It has one of three ranks. Your World Master names yours.');
  h += sel(L.CURSE_AP.map((n, r) => ({ v: String(r), t: !r ? 'No curse' : c.curseId && r === c.curse ? 'Rank ' + r + ': its boon, no points' : 'Rank ' + r + ': +' + n + ' Ability Points' })).slice(1), c.curse ? String(c.curse) : '', v => apply(L.setCurse(c, v)), 'No curse', 'cr-curse');
  if (c.curse) h += '<p class="cr-card" id="cr-curse-card">' + esc(L.curseWords(c.curse, !!c.curseId)) + '</p>' + whichCurse();
  if (L.CURSES) h += '<div class="cr-chips"><a class="cr-b cr-a" id="cr-curse-page" href="curses.html" target="_blank" rel="noopener">Read all sixty-four</a></div>';
  return h;
}

// ---------------------------------------------------------------- step 3: the class, on the Aspects and scores that stand now
function pageClass() {
  const pick = v => () => { classView = v; store.set(KEYV, v); note = ''; draw(); };
  return '<div class="cr-chips cr-views" role="group" aria-label="How the classes are shown">' + btn('Simple view', OK, pick('simple'), classView === 'simple' ? 'cr-on' : '', ' id="cr-view-simple" aria-pressed="' + (classView === 'simple') + '"') + btn('Full view', OK, pick('full'), classView === 'full' ? 'cr-on' : '', ' id="cr-view-full" aria-pressed="' + (classView === 'full') + '"') + '</div>' + (classView === 'full' ? pageClassFull() : pageClassSimple());
}
function noClassYet() {
  const b = E.budgets(c.level); let first = null, openNow = 0;
  for (const k of R.classes) { const m = L.minLevel(k.name, L.paid(c)); if (m != null) { if (first == null || m < first) first = m; if (m <= c.level) openNow++; } }
  return !openNow && first != null ? '<p class="cr-card" id="cr-noclass">At level ' + c.level + ' no label can be held yet: the first ones come at level ' + first + '. A class to begin with can be begun now: open one and take its first ability. Your Ability ' + (b.ap === 1 ? 'Point also buys' : 'Points also buy') + ' a build type or a spell on the page after this one.</p>' : '';
}
function pageClassSimple() {
  const mine = [c.classes.base, c.classes.advanced, c.classes.apex].filter(Boolean), of = {}; for (const f of FACES) of[f.id] = { base: [], advanced: [], apex: [] }; for (const k of R.classes) of[faceOf(k)][k.step].push(k);
  if (face == null) { const k0 = R.classes.find(k => k.name === (open.a || mine[0])); face = k0 ? faceOf(k0) : ''; }          // the first time: the road of the class in hand, if there is one
  let h = '<p class="cr-small">Four roads into the classes. Tap one to open it: the plain classes come first, the far ones last. A class is a list of abilities you may take; hold three of them and you earn its label.</p>' + noClassYet();
  h += '<div class="cr-faces">' + FACES.map(f => { const g = of[f.id], all = g.base.concat(g.advanced, g.apex), own = mine.filter(n => all.some(k => k.name === n));
    return '<button type="button" class="cr-b cr-face' + (face === f.id ? ' cr-on' : '') + '" data-face="' + f.id + '" aria-expanded="' + (face === f.id) + '" data-h="' + on(() => { face = face === f.id ? '' : f.id; note = ''; draw(); }) + '"><b>' + esc(f.face) + '</b><small>' + esc(f.line) + '</small><small>' + g.base.length + ' to begin with \u00B7 ' + g.advanced.length + ' further \u00B7 ' + g.apex.length + ' at the far end' + (own.length ? ' \u00B7 yours: ' + esc(own.join(', ')) : '') + '</small></button>'; }).join('') + '</div>';
  const f = FACES.find(x => x.id === face); if (!f) return h;
  const g = of[f.id], first = g.base.slice().sort((x, y) => (y.name === f.face) - (x.name === f.face)), holds = list => list.some(k => k.name === open.a || mine.indexOf(k.name) >= 0), was = n => groups['face' + f.id + n];
  const level = (n, title, what, list, openIt) => !list.length ? '' : '<details class="cr-group" data-g="face' + f.id + n + '"' + (openIt ? ' open' : '') + '><summary>' + n + ' \u00B7 ' + title + ' <small>' + list.length + '</small></summary><p class="cr-what">' + esc(what) + '</p><div class="cr-chips">' + list.map(k => chip('a', k)).join('') + '</div></details>';
  return h + '<div class="cr-blown" id="cr-face-open">' + head(f.face + ' and its kin', 'In order: the plain ones first.') + level(1, 'To begin with', STEP_WHAT.base, first, was(1) != null ? was(1) : true) + level(2, 'Further along', STEP_WHAT.advanced, g.advanced, was(2) != null ? was(2) : holds(g.advanced)) + level(3, 'The far end', STEP_WHAT.apex, g.apex, was(3) != null ? was(3) : holds(g.apex)) + '</div>';
}
function pageClassFull() {
  const b = E.budgets(c.level), state = new Map(R.classes.map(k => [k.name, L.classState(c, k.name).state])), now = R.classes.filter(k => ['in', 'open', 'other'].includes(state.get(k.name))), near = R.classes.filter(k => state.get(k.name) === 'notyet' && k.step === 'base'), begin = R.classes.filter(k => state.get(k.name) === 'begin');
  let h = '<p class="cr-small">A class is a list of abilities you may take. Hold three of them and you earn its label: the name of that class on your sheet. Tap a class to read it and to see its abilities.</p>', first = null, openNow = 0;
  for (const k of R.classes) { const m = L.minLevel(k.name, L.paid(c)); if (m != null) { if (first == null || m < first) first = m; if (m <= c.level) openNow++; } }
  if (!openNow && first != null) h += '<p class="cr-card" id="cr-noclass">At level ' + c.level + ' no label can be held yet: the first ones come at level ' + first + '. A class to begin with can be begun now: open one and take its first ability. Your Ability ' + (b.ap === 1 ? 'Point also buys' : 'Points also buy') + ' a build type or a spell on the page after this one.</p>';
  const group = (id, title, what, list) => { if (!list.length) return ''; const gid = 'now' + id, isOpen = groups[gid] != null ? groups[gid] : true;
    return '<details class="cr-group" data-g="' + gid + '"' + (isOpen ? ' open' : '') + '><summary>' + title + ' <small>' + list.length + '</small></summary><p class="cr-what">' + what + '</p><div class="cr-chips">' + list.map(k => chip('a', k)).join('') + '</div></details>'; };
  h += group('open', 'Open to you now', 'Your level, your Aspects and your scores hold them.', now) + group('begin', 'To begin now', 'Their first abilities can be taken at your level. The label comes with the third.', begin) + group('near', 'With other points', 'Your level allows them, but your points stand elsewhere. Each says what it misses.', near);
  return h + browser('a', new Set(now.concat(begin, near).map(k => k.name)));
}

// ---------------------------------------------------------------- step 2: the level, the Aspects, the scores
function pagePoints() {
  let h = levelPart();
  const byStep = L.STEPS.map(st => R.classes.filter(k => k.step === st && L.chainsFor(k.name).length)).reduce((x, y) => x.concat(y), []);
  h += '<details class="cr-group" data-g="short"' + ((groups.short != null ? groups.short : !!c.aim) ? ' open' : '') + '><summary>Not sure where to put your points?</summary><p class="cr-what">Name the class you dream of, and your points are placed on its road. You can still move every one of them.</p>' +
    sel(byStep.map(k => ({ v: k.name, t: k.name, g: cap(k.step) + ' classes' })), c.aim || '', v => { c.aim = v || null; note = ''; draw(); }, 'Choose a class to aim at', 'cr-aim-pick') +
    (c.aim ? '<p class="cr-card" id="cr-aim">' + esc(L.aimLine(c)) + '</p><div class="cr-chips">' + btn('Choose for me: the ' + esc(c.aim), OK, () => apply(L.chooseForMe(c, c.aim)), 'cr-go', ' id="cr-cfm-points"') + '</div>' : '') + '</details>';
  h += head('Main Aspect', 'Pick one of the three. Under it a score may reach twice the Aspect, and a roll with one of its scores adds the Aspect too.');
  h += '<div class="cr-chips">' + E.ASPECTS.map(a => btn(a + (c.main === a ? ' \u00B7 main' : ''), OK, () => apply(L.setMain(c, a)), c.main === a ? 'cr-on' : '', ' data-main="' + a + '" aria-pressed="' + (c.main === a) + '"')).join('') + '</div>';
  h += head('Aspect points', 'Body, Mind and Spirit are the three roots of a character. A score stops at its Aspect, or at twice the Aspect under the main one.');
  h += E.ASPECTS.map(a => stepper(a, c.aspects[a], L.can(L.aspect(c, a, -1)), c.main ? L.can(L.aspect(c, a, 1)) : { ok: false, why: 'Mark a main Aspect first.' },
    () => apply(L.aspect(c, a, -1)), () => apply(L.aspect(c, a, 1)), E.BY_ASPECT[a].join(' \u00B7 '), a)).join('');
  h += head('Score points', 'The nine scores: what you add to a d20.' + (c.level === L.LEVELS[0] ? ' At creation two scores may go below 0, \u22122 in all, and each point below 0 gives one back.' : ''));
  h += E.ASPECTS.map(a => '<div class="cr-sub">' + a + ' ' + c.aspects[a] + (c.main === a ? ' (main)' : '') + '</div>' + E.BY_ASPECT[a].map(s =>
    stepper(s, c.scores[s], L.can(L.score(c, s, -1)), L.can(L.score(c, s, 1)), () => apply(L.score(c, s, -1)), () => apply(L.score(c, s, 1)),
      ((DATA.SCORE_LINES && DATA.SCORE_LINES[s]) ? DATA.SCORE_LINES[s] + ' \u00B7 ' : '') + 'cap ' + E.scoreCap(c, s), s, gives(s))).join('')).join('');
  return h + cursePart();
}

// what the points of one score have opened, and what its next point opens: build types, weapon classes, perks, as the rules' data has them
let WEAPON_ASKS = null;
function gives(s) {
  const v = c.scores[s] || 0, and = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0] || '', got = [], at = {}, put = (n, t) => { (at[n] = at[n] || []).push(t); };
  const asp = E.ASPECTS.find(a => E.BY_ASPECT[a].includes(s)), bt = ((R.core.build_types.by_score || {})[s] || {}).types || [];
  if (bt.length) { const w = and(bt) + (bt.length > 1 ? ' (build types' : ' (a build type'); if (v >= 1) got.push(w + ', step 4)'); else put(1, w + ')'); }
  if (!WEAPON_ASKS) { try { WEAPON_ASKS = L.weaponAsks(L.fresh()).map(x => ({ w: x.w, asks: x.asks.map(a => { const m = /^([A-Z][a-z]+) (\d+)$/.exec(a); return m ? { k: m[1], n: +m[2] } : null; }) })).filter(x => x.asks.every(Boolean)); } catch (e) { WEAPON_ASKS = []; } }
  const has = a => (c.scores[a.k] !== undefined ? c.scores[a.k] || 0 : (c.aspects || {})[a.k] || 0) >= a.n, arms = [];
  for (const x of WEAPON_ASKS) { const mine = x.asks.find(a => a.k === s); if (!mine) continue; const rest = x.asks.filter(a => a !== mine && !has(a)).map(a => a.k + ' ' + a.n);
    if (v >= mine.n) { if (!rest.length) arms.push(x.w); } else put(mine.n, x.w + ' weapons' + (rest.length ? ' (with ' + and(rest) + ')' : '')); }
  if (arms.length) got.push(and(arms) + ' weapons');
  const reach = [], later = {};
  for (const l of (R.core.perk_lines.lines || [])) for (const p of l.perks) { const n = p.needs && p.needs[s]; if (!n || Object.keys(p.needs).length !== 1) continue; if (v >= n) { if (!c.perks.includes(p.name)) reach.push(p.name); } else (later[n] = later[n] || []).push(p.name); }
  if (reach.length) got.push((reach.length === 1 ? 'the perk ' : 'the perks ') + and(reach.slice(0, 3)) + (reach.length > 3 ? ' and more' : '') + ' in reach');
  for (const n of Object.keys(later)) put(+n, (later[n].length === 1 ? 'the perk ' : 'the perks ') + and(later[n]));
  const next = Object.keys(at).map(Number).filter(n => n > v).sort((a, b) => a - b)[0], need = next ? (c.main === asp ? Math.ceil(next / 2) : next) : 0;
  const wait = next && ((c.aspects || {})[asp] || 0) < need ? ' (with ' + asp + ' ' + need + ')' : '';
  return ((got.length ? 'Opened: ' + got.join('; ') + '. ' : '') + (next ? 'At ' + next + wait + ': ' + at[next].slice(0, 4).join('; ') + '.' : '')).trim();
}

// ---------------------------------------------------------------- step 4: abilities (build types, perks, magic)
function techniques() {
  const n = c.buildTypes[L.TECH_BT] || 0; if (!n) return '';
  let h = '<div class="cr-tech">';
  for (let i = 0; i < n; i++) { const cur = (c.techniques || [])[i] || '';
    h += '<label class="cr-field cr-choice"><span>Stealth technique ' + (i + 1) + ' <small>one a ' + esc(L.TECH_BT) + ' point</small></span>' +
      sel(L.TECH.filter(t => t === cur || (c.techniques || []).indexOf(t) < 0), cur, v => apply(L.technique(c, i, v)), 'Choose one', 'cr-tech-' + i) + '</label>'; }
  return h + '</div>';
}
function pageAbilities() {
  const ps = R.core.perk_steps || {};
  let h = head('Build types', 'A build type is a narrow skill under one score. Each point costs 1 Ability Point, and a build type can never pass its score.');
  h += E.BT_LIST.map(t => stepper(t, c.buildTypes[t], L.can(L.buildType(c, t, -1)), L.can(L.buildType(c, t, 1)), () => apply(L.buildType(c, t, -1)), () => apply(L.buildType(c, t, 1)),
    'under ' + E.BT[t] + ' ' + c.scores[E.BT[t]], t, L.btLine(t)) + (t === L.TECH_BT ? techniques() : '')).join('');
  h += head('Perks', 'Natural abilities, in lines of three bought in order. Each costs 1 Ability Point.' + (ps.II && ps.III ? ' Step II needs ' + ps.II.needs_AP_spent + ' Ability Points spent, step III needs ' + ps.III.needs_AP_spent + '.' : ''));
  for (const a of E.ASPECTS) {
    const gid = 'perk' + a, isOpen = groups[gid] != null ? groups[gid] : E.LINES.some(l => l.aspect === a && l.perks.some(p => c.perks.includes(p.name)));
    h += '<details class="cr-group" data-g="' + gid + '"' + (isOpen ? ' open' : '') + '><summary>' + a + ' lines</summary>';
    for (const l of E.LINES.filter(x => x.aspect === a)) h += '<div class="cr-line"><div class="cr-small"><b>' + esc(l.line) + '</b> \u00B7 counts ' + esc(l.counts) + '</div>' + l.perks.map(p => {
      const have = c.perks.includes(p.name), r = have ? L.can(L.perk(c, p.name)) : L.can({ ok: E.canPerk(c, p.name).ok, why: L.plain(E.canPerk(c, p.name).why) });
      return '<div class="cr-ab' + (r.ok || have ? '' : ' cr-dim') + '">' + btn(have ? '\u2713' : ['I', 'II', 'III'][p.step - 1], r, () => apply(L.perk(c, p.name)), 'cr-sq' + (have ? ' cr-on' : ''), ' data-perk="' + esc(p.name) + '"') +
        '<div><b>' + esc(p.name) + '</b><br>' + esc(p.effect) + (!r.ok && r.why ? '<div class="cr-why">' + esc(r.why) + '</div>' : '') + '</div></div>'; }).join('') + '</div>';
    h += '</details>';
  }
  h += pageMagic();
  const held = L.STEPS.map(st => c.classes[st]).filter(Boolean);
  h += head(held.length > 1 ? 'Your classes' : 'Your class', held.length ? 'More abilities of the road you follow.' : 'You follow none yet. Page 3 shows which ones are open to you.');
  h += held.map(n => { const k = R.classes.find(x => x.name === n); return '<div class="cr-sub">' + esc(n) + '</div>' + panel('b', k, L.classState(c, n)); }).join('');
  return h + '<div class="cr-chips">' + btn('See the classes: page 3', OK, () => go(2), '', ' id="cr-to-class"') + '</div>';
}

// ---------------------------------------------------------------- magical and weapon abilities: one row, one fold
let onlyOpen = false;                // "Show only what I can take now"
const takeOf = (key, name, d) => key === 'magic' ? L.magic(c, name, d) : L.arm(c, name, d);
const canOf = (key, e) => { const r = key === 'magic' ? E.canMagic(c, e.n) : E.canArm(c, e.n); return { ok: r.ok, why: r.ok ? '' : L.plain(r.why) }; };
function abilityRow(key, e, title) {
  const n = E.times(c[key], e.n), max = e.ranks || 1, full = n >= max, r = full ? L.can(takeOf(key, e.n, -1)) : canOf(key, e), dim = !r.ok && !n;
  const label = esc(e.n), rank = Math.min(n + 1, max), gate = E.gateOf(e.n, rank), asks = [E.needsText(E.rankNeeds(e, rank)), gate ? gate + ' Ability Points spent' : ''].filter(Boolean).join(', ');
  const small = [max > 1 ? (n ? 'rank ' + n + ' of ' + max : max + ' ranks') : '', e.dp || '', e.way ? { Blow: 'a blow', Silent: 'a silent attack', Bolt: 'against a bolt' }[e.way] : '', e.kind === 'miracle' ? 'spends ' + e.levels + (e.levels === 1 ? ' level' : ' levels') : ''].filter(Boolean).join(' \u00B7 ');
  const b = max === 1 ? btn(n ? '\u2713' : '+', r, () => apply(takeOf(key, e.n)), 'cr-sq' + (n ? ' cr-on' : ''), ' data-take="' + label + '" aria-label="' + (n ? 'Hand back ' : 'Take ') + label + '"')
    : btn(full ? '\u2713' : '+', full ? { ok: false, why: 'All ' + max + ' ranks are yours.' } : r, () => apply(takeOf(key, e.n, 1)), 'cr-sq' + (n ? ' cr-on' : ''), ' data-take="' + label + '" aria-label="One more rank of ' + label + '"') +
      (n ? btn('\u2212', L.can(takeOf(key, e.n, -1)), () => apply(takeOf(key, e.n, -1)), 'cr-sq', ' data-less="' + label + '" aria-label="Hand back one rank of ' + label + '"') : '');
  const text = t => esc(cap(t)).replace(/\bPrice:/g, '<i>Price:</i>'), pw = E.powers(c);
  let h = '<div class="cr-ab' + (dim ? ' cr-dim' : '') + '"><div class="cr-two">' + b + '</div><div><b>' + esc(title || e.n) + '</b>' + (small ? ' <small>' + esc(small) + '</small>' : '') + '<br>' + (asks ? '<i>' + (max > 1 && n && !full ? 'The next rank asks ' : 'Asks ') + esc(asks) + '.</i> ' : '');
  h += e.kind === 'domain' ? '<b>Its Minor miracle, yours with the domain:</b> ' + text(e.text) + (e.body ? '<div class="cr-small"><i>In a priest\u2019s body:</i> ' + esc(e.body) + '</div>' : '') : e.kind === 'school' && !e.text ? 'It opens the spells below.' : text(e.text);
  if (e.list) h += '<div class="cr-small">' + esc(e.list.join(' \u00B7 ')) + '</div>';
  if (e.least && pw.spellLevel < e.least && (n || r.ok)) h += '<div class="cr-small"><b>Not cast yet:</b> its least Spell Level is ' + e.least + ', and your Insight reaches ' + pw.spellLevel + '.</div>';
  if (e.ask) h += '<div class="cr-small"><b>Ask your World Master.</b> ' + esc(e.ask) + '</div>';
  return h + (!r.ok && r.why ? '<div class="cr-why">' + esc(r.why) + '</div>' : '') + '</div></div>';
}
const openNow = (key, e) => E.times(c[key], e.n) < (e.ranks || 1) && canOf(key, e).ok;
function fold(gid, key, title, list, inner) {      // list = the abilities under it, for the count beside its name
  const mine = list.reduce((k, e) => k + E.times(c[key], e.n), 0), can = list.filter(e => openNow(key, e)).length;
  if (onlyOpen && key === 'magic' && !mine && !can) return '';
  return '<details class="cr-group" data-g="' + esc(gid) + '"' + (groups[gid] ? ' open' : '') + '><summary>' + esc(title) + ' <small>' + (mine ? mine + ' yours \u00B7 ' : '') + (can ? can + ' open now' : 'none open now') + '</small></summary>' + inner + '</details>';
}
const what = t => t ? '<p class="cr-what">' + esc(cap(t)) + '</p>' : '';
function rowsOf(key, list, title) {                // rows, with a small heading where a part begins; the forms of Conjuration in a fold of their own
  let h = '', part = '';
  for (const e of list) {
    if (key === 'magic' && onlyOpen && !E.times(c.magic, e.n) && !openNow('magic', e)) continue;
    if ((e.part || '') !== part && e.part !== 'Conjuration') { part = e.part || ''; if (part) h += '<div class="cr-sub">' + esc(part) + '</div>' + what(E.ABIL.groups[part]); }
    if (e.part !== 'Conjuration') h += abilityRow(key, e, title && title(e));
    if (e.n === 'Conjuration') { const f = E.MAGIC_LIST.filter(x => x.part === 'Conjuration'); h += '<div class="cr-in1">' + fold('mConjuration', 'magic', 'The forms of Conjuration', f, f.filter(x => !onlyOpen || E.times(c.magic, x.n) || openNow('magic', x)).map(x => abilityRow('magic', x)).join('')) + '</div>'; }
  }
  return h;
}
function pageMagic() {
  let h = head('Magical abilities', 'Spells, instincts and miracles, 1 Ability Point each. Knowledge asks Mind, faith asks Conviction. Open a list to see what stands in it.'); if (!E.ABIL) return h;
  const p = E.powers(c), M = E.MAGIC_LIST, G = E.ABIL.groups, uniq = l => l.filter((x, i) => l.indexOf(x) === i), num = (n, w) => '<b>' + n + '</b> ' + w + (n === 1 ? '' : 's');
  h += '<p class="cr-card" id="cr-powers">In a day you can do this: ' + num(p.casts, 'cast') + ' (your Awareness), ' + (p.spellLevel ? 'spells up to Spell Level <b>' + p.spellLevel + '</b> (your Insight)' : 'no Spell Level yet (it comes from Insight)') + ', and ' + num(p.miracles, 'miracle level') + ' (three times your Conviction).</p>';
  h += '<button type="button" class="cr-b cr-tick" id="cr-only" role="checkbox" aria-checked="' + onlyOpen + '" data-h="' + on(() => { onlyOpen = !onlyOpen; note = ''; draw(); }) + '"><span class="cr-box" aria-hidden="true">' + (onlyOpen ? '\u2713' : '') + '</span>Show only what I can take now</button>';
  const sect = (sec, inner) => { const l = M.filter(e => e.sec === sec); h += fold('m' + sec, 'magic', sec, l, what(G[sec]) + '<div class="cr-in1">' + inner(l) + '</div>') || '<p class="cr-wait">' + esc(sec) + ': nothing is open to you yet.</p>'; };
  sect('Arcane Knowledge', l => uniq(l.map(e => e.grp)).map(g => { const of = l.filter(e => e.grp === g), subs = uniq(of.map(e => e.sub || ''));
    if (subs[0] === '') return fold('m' + g, 'magic', g, of, rowsOf('magic', of));
    const f = subs.map(s => { const x = of.filter(e => e.sub === s); return fold('m' + s, 'magic', s, x, rowsOf('magic', x)); }).join('');
    return f ? '<div class="cr-sub">' + esc(g) + '</div>' + what(G[g]) + f : ''; }).join(''));
  sect('Cosmic Instincts', l => rowsOf('magic', l));
  sect('Divine Powers', l => { const f = l.filter(e => e.grp === 'Miracles'), d = l.filter(e => e.kind === 'domain'), r = l.filter(e => e.kind === 'rune');
    const doms = d.map(e => { const x = l.filter(y => y.sub === e.sub && y.grp === e.grp); return fold('m' + e.n, 'magic', e.sub, x, rowsOf('magic', x, y => y.kind === 'domain' ? 'The domain of ' + y.sub : y.n.split(': ')[1])); }).join('');
    const one = fold('mfirst', 'magic', 'The first miracles', f, '<p class="cr-what">Open to any domain: take a domain first.</p>' + rowsOf('magic', f)), ru = fold('mrunes', 'magic', r[0].grp, r, what(G[r[0].grp]) + rowsOf('magic', r));
    return (doms ? '<div class="cr-sub">Domains</div><p class="cr-what">A domain is what you believe in. It costs 1 Ability Point, and its Minor miracle comes with it. Each larger miracle costs 1 more, and opens when your Conviction reaches its size: Moderate 3, Major 5, Grand 7, Divine Intervention 9.</p>' + doms : '') + (one || ru ? '<div class="cr-sub">For every domain, and runes</div>' : '') + one + ru; });
  return h;
}
function pageArms() {
  let h = head('More with weapons', 'Each costs 1 Ability Point. Proficiency always comes first: it is the training that a weapon class asks.'); if (!E.ABIL) return h;
  const A = E.ARMS_LIST, tr = E.trained(c), of = k => A.filter(e => e.grp === k);
  const f = (g, list, first) => { h += fold('w' + g, 'arms', g, list, (first ? '<p class="cr-what">' + esc(first) + '</p>' : '') + rowsOf('arms', list)); };
  f('More weapon classes', of('More weapon classes').filter(e => e.cls !== c.weapon), 'The Proficiency of a second class, or a third. Without it, every attack with that class rolls with a disadvantage die.');
  f('Strike', of('Strike').filter(e => tr.includes(e.cls) || c.arms.includes(e.n)), tr.length ? 'For one weapon class at a time: the classes you are trained with stand here.' : 'Pick your free weapon first: its two strikes appear here.');
  f('Parry', of('Parry')); f('Two weapons', of('Two weapons'));
  const shieldOwn = c.arms.some(n => (A.find(e => e.n === n) || {}).kind === 'shield');
  f('Techniques', of('Techniques').filter(e => c.arms.includes(e.n) || (e.cls === 'Shield' ? shieldOwn : tr.includes(e.cls))), tr.length ? 'Three for each class you are trained with: a blow, a silent attack, and a way to parry a bolt, which is a spell thrown at your body. Parrying a bolt is a Deflect, and it tires like any other.' + (shieldOwn ? '' : ' A shield has one too, once you are trained with it.') : 'Pick your free weapon first: its three techniques appear here.');
  f('Mastery', of('Mastery'), 'Three ranks in one weapon class. The first needs its Proficiency, the second 6 Ability Points spent, the third 13.');
  f('Linked weapons', of('Linked weapons'));
  return h;
}

// ---------------------------------------------------------------- step 5: weapon and armour
// first the training, which costs Ability Points, then what is worn, which costs none
function pageArmour() {
  let h = '';
  if (E.ABIL) {
    const of = k => E.ARMS_LIST.filter(e => e.grp === k), Q = E.ABIL.rules;
    h += head('Armour: what you are trained in', 'The Proficiency of an armour or a shield, 1 Ability Point each. It is what lets you wear that armour now, or when you find it in play. Armour worn without it still protects, but you take \u22125 on attacks, Evade and stealth. In these lines AP is Armor Potential, your Absorb, and EP is Evasion Potential, your Evade.') + what(Q.armour) + rowsOf('arms', of('Armour')) +
      '<div class="cr-sub">Shields</div>' + what(Q.shield) + rowsOf('arms', of('Shields')) +
      fold('wself', 'arms', 'Armour of the self', of('Armour of the self'), what(Q.self) + '<ul class="cr-small cr-rules">' + Q.self_rules.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' + rowsOf('arms', of('Armour of the self')));
  }
  const chip = (g, name, onG, f, key) => { const r = onG ? OK : L.can({ ok: E.canGear(c, g).ok, why: E.canGear(c, g).why });
    return btn('<span class="cr-worn">' + esc(name) + (r.ok ? '' : '<small>' + esc(r.why) + '</small>') + '</span>', r, f, onG ? 'cr-on' : r.ok ? '' : 'cr-off', ' data-' + key + '="' + esc(name) + '" aria-pressed="' + onG + '"'); };
  h += head('What you wear now', 'Armour is found, bought or won in play, so wearing it costs no Ability Point. Only the zone struck counts.') + '<div class="cr-chips">' + E.ARMOURS.map(a => chip(a, a.class, (c.armour || 'None') === a.class, () => apply(L.armour(c, a.class)), 'armour')).join('') + '</div>';
  h += '<div class="cr-sub">Shield</div><p class="cr-what">Optional. Tap again to put it down.</p><div class="cr-chips">' + E.SHIELDS.map(s => chip(s, s.name, c.shield === s.name, () => apply(L.shield(c, s.name)), 'shield')).join('') + '</div>';
  return h + bareLine();
}
const bareLine = () => { const t = L.untrainedLine(c); return t ? '<p class="cr-card cr-bare">' + esc(t) + '</p>' : ''; };
function pageGear() {
  let h = head('One weapon', 'Your first weapon is free, and it is your first Proficiency. Each class of weapon asks a score or two.');
  h += '<div class="cr-chips">' + E.WEAPONS.map(w => { const onW = c.weapon === w.class, r = onW ? OK : L.can({ ok: E.canWeapon(c, w).ok, why: E.canWeapon(c, w).why });
    return btn(esc(w.class), r, () => apply(L.weapon(c, w.class)), onW ? 'cr-on' : '', ' data-weapon="' + esc(w.class) + '"'); }).join('') + btn('Pick one for me', OK, () => apply(L.pickWeapon(c)), 'cr-go', ' id="cr-weapon-me"') + '</div>';
  if (c.weapon) { const w = E.WEAPONS.find(x => x.class === c.weapon); if (w) h += '<p class="cr-small" id="cr-prof">Proficiency gives: ' + esc((E.ABIL && (E.ARMS_LIST.find(x => x.kind === 'proficiency' && x.cls === w.class) || {}).text) || w.proficiency_gives) + '</p>'; }
  if (!c.weapon) { const l = L.weaponAsks(c); if (l.length) h += '<p class="cr-small" id="cr-asks"><b>Still closed:</b> ' + l.map(x => esc(x.w) + ' (' + esc(x.asks.join(' and ')) + ')').join(' \u00B7 ') + '. ' + esc(L.BARE_HANDS) + '</p>'; }
  h += pageArms();
  h += pageArmour();
  const g = E.armourInfo(c), bits = [];
  if (g.agility) bits.push(g.agility + ' on every Agility roll (Evade, stealth, and the attack with any weapon but an Ultra one)');
  if (g.stealthDisadvantage) bits.push('loud armour: a sneak rolls with disadvantage');
  if (g.material) bits.push('better material +' + g.material + ' on every zone at your level');
  if (g.self) bits.push(g.selfNames.join(' and ') + ': ' + g.self + ' Absorb on every zone, or the worn piece where that is better');
  if (bits.length) h += '<p class="cr-small" id="cr-gear-bits">' + esc(bits.join(' \u00B7 ')) + '</p>';
  h += head('Allure of this outfit', 'How a place takes you on sight, before a word is said.') + '<p class="cr-card" id="cr-allure">' + esc(L.allureWords(c)) + '</p>';
  return h;
}

// ---------------------------------------------------------------- step 6: check and keep
function readList() { try { const a = JSON.parse(store.get(KEYS) || '[]'); return Array.isArray(a) ? a.filter(x => x && typeof x.text === 'string') : []; } catch (e) { return []; } }
function myList(where) {
  const a = readList();
  if (!a.length) return '<p class="cr-wait" data-mylist="' + where + '">No character saved yet. ' + (where === 'pg' ? 'Use \u201CSave as a new character\u201D above.' : '\u201CSave as a new character\u201D is on the last step of Create.') + '</p>';
  return '<ul class="cr-list" data-mylist="' + where + '">' + a.map(x => {
    let d = ''; try { const y = L.fromText(x.text), n = E.numbers(y); d = 'level ' + y.level + (n.label ? ' \u00B7 ' + n.label : '') + (y.people ? ' \u00B7 ' + L.peopleWords(y) : ''); } catch (e) { d = 'cannot be read'; }
    const row = '<span class="cr-who"><b>' + esc(x.name || 'Unnamed') + '</b><small>' + esc(d) + '</small></span>';
    if (asking === where + x.id) return '<li>' + row + '<span class="cr-ask">Delete it for good?</span>' + btn('Yes, delete', OK, () => { const b = readList().filter(y => y.id !== x.id); asking = null; const ok = store.set(KEYS, JSON.stringify(b)); tell(where, ok ? 'Deleted \u201C' + (x.name || 'Unnamed') + '\u201D from My characters.' : 'This browser would not change the list.'); }, 'cr-on', ' data-yes="' + esc(x.id) + '"') +
      btn('No, keep it', OK, () => { asking = null; draw(); }, '', ' data-no="' + esc(x.id) + '"') + '</li>';
    return '<li>' + row + btn('Load', OK, () => loadText(x.text, 'My characters'), '', ' data-load="' + esc(x.id) + '"') + btn('Delete', OK, () => { asking = where + x.id; draw(); }, '', ' data-del="' + esc(x.id) + '"') + '</li>';
  }).join('') + '</ul>';
}
function tell(where, msg) { if (where === 'ld') loadMsg = msg; else note = msg; draw(); }
function saveNew() {
  const a = readList(); let n = 1; for (const x of a) n = Math.max(n, (parseInt(String(x.id).slice(1), 10) || 0) + 1);
  a.push({ id: 'c' + n, name: c.name || 'Unnamed', text: L.toText(c) });
  say(store.set(KEYS, JSON.stringify(a)) ? 'Saved in My characters as \u201C' + (c.name || 'Unnamed') + '\u201D. It stays in this browser until you delete it.' : 'This browser would not keep it. Use Download my character instead.');
}
function download() {
  try { const blob = new Blob([L.toText(c)], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = (c.name || 'character').replace(/[^\w\- ]+/g, '') + ' - 3MC.json'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000); } catch (e) { say('This browser would not make the file. Copy the character from the Sheet instead.'); }
}
function loadText(text, from) {
  let x; try { x = L.fromText(text); } catch (e) {
    const m = 'That is not a 3MC character: ' + from + ' could not be read. Use the text of a file that \u201CDownload my character\u201D gave you.';
    if (loadOpen) loadMsg = m; else note = m; draw(); return false; }
  const fit = L.settle(x); snap(); c = forEra(fit.c); const v = L.audit(c);
  open = { a: null, b: null }; asking = null; step = STEPS.length - 1; loadOpen = false; loadMsg = ''; pasteDraft = '';
  note = 'Loaded ' + (c.name ? '\u201C' + c.name + '\u201D' : 'a character') + ' from ' + from + ': it is in Create and on the Sheet. ' + (v.length ? pl(v.length, 'rule') + ' to fix: the check below lists them.' : 'Every rule holds.') + (fit.note ? ' ' + fit.note : '');
  draw(); return true;
}
function readFile(file) { const r = new FileReader(); r.onload = () => loadText(String(r.result), 'the file'); r.onerror = () => say('That file could not be read.'); r.readAsText(file); }
function pageKeep() {
  const n = E.numbers(c), v = L.audit(c), g = E.armourInfo(c), z = g.absorb, t = E.titleOf(c);
  let h = head('The numbers you roll', 'Worked out from your picks. They go on the sheet.');
  h += '<div class="cr-nums">' + [['HP', n.hp, '(10 + Stamina) \u00D7 level'], ['Movement', n.movement + ' ft', '25 + 5 per Stamina'], ['Ability Points spent', n.apSpent, n.tier + ' tier'], ['Class label', n.label || '\u2014', 'earned at ' + E.LABEL_AT + ' abilities']]
    .map(x => '<div><small>' + x[0] + '</small><b>' + esc(x[1]) + '</b><small>' + x[2] + '</small></div>').join('') + '</div>';
  if (t.line) h += '<p class="cr-small" id="cr-title-line">Title, just for the story: ' + esc(t.line) + (t.hint ? ' <span class="cr-faint">\u00B7 ' + esc(t.hint.toLowerCase()) + '</span>' : '') + '. It opens nothing and closes nothing.</p>';
  h += '<div class="cr-nums">' + [['Head', z.head, 'head'], ['Body', z.body, 'body'], ['Arm', z.arm, 'arm'], ['Leg', z.leg, 'leg']].map(x => '<div><small>Absorb \u00B7 ' + x[0] + '</small><b>' + x[1] + (x[1] > g.ceiling ? ' \u2192 ' + g.ceiling : '') + '</b><small>' + (x[1] > g.ceiling ? 'held to the ceiling' : (g.tires[x[2]] ? 'armour of the self' : 'armour') + (g.tires[x[2]] && !g.shield ? '' : ' + shield')) + '</small></div>').join('') +
    (g.evade ? '<div><small>Evade</small><b>+' + g.evade + '</b><small>small shield</small></div>' : '') + '</div>';
  { const a = E.allureOf(c); h += '<div class="cr-nums" id="cr-allure-nums">' + [['Allure \u00B7 Charisma', a.Charisma], ['Allure \u00B7 Conviction', a.Conviction]].map(x => '<div><small>' + x[0] + '</small><b>d20 ' + (x[1] + a.outfit < 0 ? '\u2212' + -(x[1] + a.outfit) : '+' + (x[1] + a.outfit)) + '</b><small>score ' + x[1] + ', outfit ' + (a.outfit < 0 ? '\u2212' + -a.outfit : '+' + a.outfit) + '</small></div>').join('') + '</div>' +
    '<p class="cr-small">Allure is never fixed: it is worked out each time from what you wear and how you carry yourself. You pick Charisma or Conviction when you roll.</p>'; }
  if (g.self) h += '<p class="cr-small" id="cr-self-line">' + esc(g.selfNames.join(' and ')) + ': ' + g.self + ' on every zone. On each zone the better of the two counts, this or the worn piece, and a shield adds to either. It is alive, so it tires: the second answer in a row takes \u22125, the third \u22125 with a disadvantage die. Worn armour never tires.</p>';
  h += '<p class="cr-small">Counted here: armour pieces, better material, a shield and the armour of the self. A weapon Proficiency is not counted. Strength and the Aspects reach Absorb only through the armour of the self. Deflect and your weapon\u2019s attack still go on the sheet by hand.</p>';
  h += head('The check', 'Every rule the creator knows, against your whole character.');
  h += '<div class="cr-check ' + (v.length ? 'bad' : 'good') + '" id="cr-check">' + (v.length ? '<b>Not finished:</b><ul>' + v.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '<b>Every rule holds.</b>') + '</div>' + bareLine();
  h += head('Keep it', 'Nothing is sent anywhere. Your character is kept in this browser only, until you remove it; a downloaded file is yours to move.');
  h += '<div class="cr-chips">' + btn('See it on the sheet', OK, () => { if (root.onCharacterReady) root.onCharacterReady(L.sheet(c)); }, 'cr-go', ' id="cr-sheet"') +
    btn('Save as a new character', OK, saveNew, '', ' id="cr-save"') + btn('Download my character', OK, download, '', ' id="cr-download"') +
    (inTale() ? (v.length ? btn('Back to your tale', { ok: false, why: 'Fix what the check lists first. Your tale waits.' }, () => {}, 'cr-go', ' id="cr-world"') : '<a class="cr-b cr-a cr-go" id="cr-world" href="adventure.html">Back to your tale</a>') : '<a class="cr-b cr-a cr-go" id="cr-world" href="adventure.html#as=now">Walk into the world</a>') + '<a class="cr-b cr-a" id="cr-play" href="play.html">Play a campaign from a seed</a>' +
    '<a class="cr-b cr-a" id="cr-coop" href="coop.html">Play with friends</a>' +
    (solo && solo.seed ? (v.length ? btn('Play this campaign', { ok: false, why: 'Fix what the check lists first: then your character is done, and the campaign opens.' }, () => {}, '', ' id="cr-campaign"')
      : '<a class="cr-b cr-a cr-on" id="cr-campaign" href="play.html?seed=' + encodeURIComponent(solo.seed) + '">Play this campaign</a>') : '') + '</div>';
  if (!store.set(KEY, L.toText(c))) h += '<p class="cr-small">This browser does not keep data for this page: use Download my character to keep it.</p>';
  h += head('My characters', 'The characters you saved in this browser. Load one to go on with it; delete one when you are done with it.') + myList('pg');
  return h;
}

// ---------------------------------------------------------------- the frame: what is left, the steps, the note, the way on
const pages = [pageWho, pagePoints, pageClass, pageAbilities, pageGear, pageKeep];
function go(i) { step = Math.max(0, Math.min(STEPS.length - 1, i)); note = ''; asking = null; draw(); }
function topBar() {
  const l = E.left(c), b = E.budgets(c.level);
  const cell = (t, v, of, id) => '<span class="' + (v < 0 ? 'cr-over' : v === 0 ? 'cr-zero' : '') + '" id="' + id + '">' + t + ' <b>' + v + '</b> of ' + of + '</span>';
  const a = taleOf(), same = !!inTale(), leftNow = l.aspects > 0 || l.scores > 0 || l.ap > 0;
  if (same) { const n = Math.max(0, l.aspects) + Math.max(0, l.scores) + Math.max(0, l.ap), bad = L.audit(c).length ? 1 : 0; if (a.left !== n || (a.bad || 0) !== bad) { a.left = n; a.bad = bad; store.set('adventure3mc.away.v1', JSON.stringify(a)); } }
  const back = !a ? '' : '<div class="cr-card" id="cr-tale"><b class="cr-ct">' + esc(a.name) + '\u2019s tale waits' + (a.level ? ', level ' + esc(a.level) : '') + '</b><p class="cr-small">' + (same ? leftNow ? 'Spend what is left, here below, and change anything else you like. Your level stays what your tale earned. Your tale goes on where you left it.' : 'Change anything you like: scores, class, abilities, weapon, name. Your level stays what your tale earned. Your tale goes on where you left it.' : 'The hero on this page is somebody else, so nothing here changes that tale.') + '</p><a class="cr-b cr-a cr-go" href="adventure.html">Back to the tale</a></div>';
  return '<div class="cr-top">' + back + '<div class="cr-budget" aria-live="polite"><span class="cr-lbl">Left to spend</span>' + cell('Aspect', l.aspects, b.aspects, 'cr-left-a') + cell('Scores', l.scores, b.scores, 'cr-left-s') + cell('Ability Points', l.ap, E.apBudget(c), 'cr-left-p') + '</div>' +
    '<ol class="cr-steps">' + STEPS.map((s, i) => '<li><button type="button" class="cr-dot' + (i === step ? ' cr-on' : '') + '" data-step="' + i + '" aria-label="Step ' + (i + 1) + ': ' + esc(s.t) + '"' + (i === step ? ' aria-current="step"' : '') + '>' + (i + 1) + '</button></li>').join('') + '</ol>' +
    (note ? '<p class="cr-note" id="cr-note" role="status">' + esc(note) + '</p>' : '') + '</div>';
}
function navBar() {
  return '<div class="cr-nav">' + btn('Back', step > 0 ? OK : { ok: false, why: 'This is the first step.' }, () => go(step - 1), '', ' id="cr-back"') +
    btn('Undo', undo.length ? OK : { ok: false, why: 'Nothing to undo yet.' }, () => { try { const a0 = inTale(), was = L.toText(Object.assign({}, c, { name: '' })); c = L.fromText(undo.pop()); note = 'Undone.'; if (a0 && L.toText(Object.assign({}, c, { name: '' })) === was) taleName(a0); } catch (e) { note = 'Nothing to undo.'; } lineSel = ''; draw(); }, '', ' id="cr-undo"') +
    btn('New', OK, () => { snap(); c = forEra(L.fresh()); open = { a: null, b: null }; step = 0; note = 'A new, empty character. Undo brings the last one back.'; draw(); }, '', ' id="cr-new"') +
    btn('Next', step < STEPS.length - 1 ? OK : { ok: false, why: 'This is the last step: keep your character here.' }, () => go(step + 1), 'cr-on', ' id="cr-next"') + '</div>';
}
function wire(el) {
  el.querySelectorAll('[data-h]').forEach(b => { b.onclick = () => { if (b.getAttribute('aria-disabled') === 'true') { say(b.getAttribute('data-why') || 'Not possible right now.'); return; } const f = handlers[b.dataset.h]; if (f) f(); }; });
  el.querySelectorAll('select[data-c],input[data-c]').forEach(x => { x.onchange = () => { const f = handlers[x.dataset.c]; if (f) f(x.value); }; });
  el.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { if (/[<>]/.test(i.value)) i.value = i.value.replace(/[<>]/g, ''); { const a0 = i.dataset.k === 'name' ? inTale() : null; c[i.dataset.k] = i.value; taleName(a0); } keep(); mirror();
    if (i.dataset.k === 'name') { const m = document.getElementById('cr-name-means'); if (m) m.remove(); } }; });
  el.querySelectorAll('[data-step]').forEach(b => { b.onclick = () => go(+b.dataset.step); });
  el.querySelectorAll('details[data-g]').forEach(d => { d.addEventListener('toggle', () => { groups[d.dataset.g] = d.open; }); });
  el.querySelectorAll('input[type=file]').forEach(f => { f.onchange = e => { if (e.target.files && e.target.files[0]) readFile(e.target.files[0]); e.target.value = ''; }; });
}
const keep = () => store.set(KEY, L.toText(c));
// the Sheet always holds the character of Create: every change goes there too
function mirror() { try { if (root.onCharacterChanged) root.onCharacterChanged(L.isBlank(c) ? null : L.sheet(c)); } catch (e) { /* the sheet is not on this page */ } }
function drawLoad() {
  const box = document.getElementById('vLoad'), tb = document.getElementById('tLoad'); if (!box) return;
  box.hidden = !loadOpen; if (tb) tb.setAttribute('aria-expanded', String(loadOpen));
  if (!loadOpen) { box.innerHTML = ''; return; }
  box.innerHTML = '<div class="ld"><h2>Load a character</h2><p class="cr-what">It fills Create and the Sheet together. Nothing is sent anywhere: characters are kept in this browser only.</p>' +
    (loadMsg ? '<p class="cr-note" id="ld-msg" role="status">' + esc(loadMsg) + '</p>' : '') +
    '<h3>My characters</h3>' + myList('ld') +
    '<h3>From a file</h3><p class="cr-what">The file that \u201CDownload my character\u201D gave you.</p><div class="cr-chips">' + btn('Choose a file', OK, () => { const f = document.getElementById('ld-file'); if (f) f.click(); }, '', ' id="ld-pick"') + '</div><input type="file" id="ld-file" accept=".json,application/json,text/plain" hidden>' +
    '<h3>From pasted text</h3><p class="cr-what">Paste the text of a character file here.</p><textarea id="ld-text" rows="4" spellcheck="false" aria-label="The text of a character file">' + esc(pasteDraft) + '</textarea><div class="cr-chips">' +
    btn('Load this text', OK, () => { const t = document.getElementById('ld-text'); loadText(t ? t.value : '', 'the pasted text'); }, 'cr-go', ' id="ld-paste"') + btn('Close', OK, () => { loadOpen = false; loadMsg = ''; drawLoad(); }, '', ' id="ld-close"') + '</div></div>';
  wire(box);
  const t = box.querySelector('#ld-text'); if (t) t.oninput = () => { pasteDraft = t.value; };
}
// one plain sentence under the title of the picture: the place of the background, the land of the people
const HOMES = {}; (DATA.BACKGROUNDS || []).forEach(b => { HOMES[b.name] = b.home; });
// the backgrounds whose place is drawn already; the others show the land of the people until theirs is drawn
const DRAWN = ["Farmhand", "Soldier", "Acolyte", "Street child", "Scholar", "Sailor", "Hunter", "Smith", "Healer", "Merchant", "Noble's ward", "Outlaw", "Performer", "Miner", "Herder", "Servant", "Scribe", "Exile", "Pilgrim", "Orphan of war", "Gravedigger", "Gambler", "Innkeeper", "Mason", "Cook", "Messenger", "Tinkerer", "Beast tamer", "Mapmaker", "Wild child", "Swindler", "Executioner", "Nobody"];
const seen = b => DRAWN.includes(b) ? b : "";
const MANY = { Human: 'Humans', Mutant: 'Mutants', Variant: 'Variants', Hybrid: 'Hybrids', Stonehammer: 'Stonehammer dwarves', Ironfoot: 'Ironfoot dwarves', Crystalson: 'Crystalson dwarves', 'High Elf': 'High Elves', 'Wood Elf': 'Wood Elves', 'Star Elf': 'Star Elves', Fairy: 'Fairies', 'Turtle-folk': 'Turtle-folk', 'Winged folk': 'Winged folk', Solid: 'Solid Elementals', Liquid: 'Liquid Elementals', Gas: 'Gas Elementals', Plasma: 'Plasma Elementals', Stitched: 'Stitched', Scrapborn: 'Scrapborn', Frezian: 'Frezians', Ghariz: 'Ghariz', Vyrohk: 'Vyrohk' };
function homeWords(c) {
  const f = DATA.PEOPLE_FAMILIES || [], known = [].concat(...f.map(x => (x.kinds || []).map(k => k[0]))), one = known.includes(c.kind) ? c.kind : (f.find(x => x.one && x.row === c.people) || {}).one || '';
  const many = one ? MANY[one] || (/s$/.test(one) ? one : one + 's') : '', land = c.people ? (many ? 'the land of the ' + many : 'the land of your people') : '', place = seen(c.background) ? HOMES[c.background] || '' : '';
  return place && land ? place + ', in ' + land + '.' : place ? place + '.' : land ? 'T' + land.slice(1) + ', where you were born.' : '';
}
// the picture stands in one box that outlives every new drawing of the page: it changes when the people or the background does, and never blinks
let sceneBox = null, sceneWaits = false;
function scene() {
  const at = document.getElementById('cr-scene'), S = root.SCENE3MC; if (!at) return;
  if (!S) { if (!sceneWaits) { sceneWaits = true; root.addEventListener('load', () => { if (root.SCENE3MC) scene(); }); } return; }
  if (!(c.people || seen(c.background))) { S.warm(); return; }
  if (!sceneBox) sceneBox = document.createElement('div'); at.appendChild(sceneBox);
  S.show(sceneBox, { people: c.people, kind: c.kind, race: c.race, mutation: c.mutation, parents: c.parents, size: c.size, background: seen(c.background), era: c.era, seed: (solo && solo.seed) || '' }, () => { at.style.minHeight = ''; });
}
function draw() {
  handlers = {}; hid = 0;
  if (step !== lastStep) { lastStep = step; try { root.scrollTo(0, 0); } catch (e) { /* no window to scroll */ } }
  const s = STEPS[step];
  host.innerHTML = topBar() + '<h2 id="cr-title">' + (step + 1) + '. ' + esc(s.t) + '</h2><p class="cr-what">' + esc(s.what) + '</p>' + pages[step]() +
    '<p class="cr-next" id="cr-hint"><b>Next:</b> ' + esc(L.hint(c, step, step === 0 && !!lineSel)) + '</p>' + navBar();
  wire(host); keep(); mirror(); drawLoad(); scene();
}
// the kept character comes back by itself
(function start() {
  const t = store.get(KEY);
  if (t) { try { const x = L.fromText(t); if (!L.isBlank(x)) { const fit = L.settle(x); c = fit.c; note = 'Your character was kept in this browser: here it is. New starts another.' + (fit.note ? ' ' + fit.note : ''); } } catch (e) { /* not a character: start empty */ } }
  // opened for a campaign of another era: the character kept here goes to My characters first, and a new one begins
  if (solo && solo.era && c.era !== solo.era && !L.isBlank(c)) {
    if (c.era) { const a = readList(), text = L.toText(c); let n = 1; for (const x of a) n = Math.max(n, (parseInt(String(x.id).slice(1), 10) || 0) + 1);
      const kept = a.some(x => x.text === text) || (a.push({ id: 'c' + n, name: c.name || 'Unnamed', text }), store.set(KEYS, JSON.stringify(a)));
      if (kept) { note = '\u201C' + (c.name || 'Unnamed') + '\u201D is of another era: it waits in My characters, and here is a new one for this campaign.'; c = L.fresh(); } }
  }
  c = forEra(c);
  if (inTale()) { const l = E.left(c); step = l.aspects > 0 || l.scores > 0 ? 1 : l.ap > 0 ? 3 : 0; lastStep = step; note = ''; }          // sent here for new points: straight to where they are spent
  const tb = document.getElementById('tLoad'); if (tb) tb.onclick = () => { loadOpen = !loadOpen; loadMsg = ''; asking = null; drawLoad(); if (loadOpen) { try { root.scrollTo(0, 0); } catch (e) { /* nothing */ } } };
  draw();
})();
root.Creator3MC = { get: () => c, set: x => { c = L.adopt(x); lineSel = ''; draw(); }, engine: E, logic: L, step: () => step, go: go, loadText: loadText };
})(typeof window !== 'undefined' ? window : globalThis);
