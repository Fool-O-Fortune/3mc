/* 3MC: Æviternus Edition - creator engine. Plain JavaScript, no server, no sign-in.
   Every number comes from RULES (rules.js). A later ruling = one data edit.
   Armour and shields come from the core data. A door may hold more than one "or" (any_of, any_of_2, ...).
   A Req with "or", an ability's own Req and the capstone are checked.
   The title on the sheet lives in ONE function, titleOf. It opens nothing and closes nothing.
   Spells, miracles, weapon and armour abilities come from abilities_data.js when the page loads it. Without that file they still count
   as Ability Points spent, and nothing else is asked of them.
   Armour: its Proficiency costs an Ability Point, wearing it costs none. */
(function (root) {
'use strict';
// the data of the magical and the weapon abilities: handed in, on the page, or beside this file
function abilityData(A) {
  if (A) return A; if (root.ABILITIES3MC) return root.ABILITIES3MC;
  try { return typeof module !== 'undefined' && typeof require === 'function' ? require('./abilities_data.js') : null; } catch (e) { return null; }
}
function make(R, ABIL) {
  const C = R.core, DATA2 = abilityData(ABIL);
  const ASPECTS = C.aspects.list;
  const SCORES = C.ability_scores.list;
  const BY_ASPECT = C.ability_scores.by_aspect;
  const ASPECT_OF = {}; for (const a of ASPECTS) for (const s of BY_ASPECT[a]) ASPECT_OF[s] = a;
  const BT = {}; const BT_LIST = [];
  for (const [score, v] of Object.entries(C.build_types.by_score)) for (const t of v.types) { BT[t] = score; BT_LIST.push(t); }
  const BT_MAX = C.build_types.max_points || 10;
  const CAP = (C.ability_cap && C.ability_cap.max_bonus) || 10;
  const LINES = C.perk_lines.lines;
  const PERK = {}; for (const l of LINES) for (const p of l.perks) PERK[p.name] = Object.assign({ line: l.line, lineScore: l.score }, p);
  const CLASS = {}; for (const c of R.classes) CLASS[c.name] = c;
  const WEAPONS = C.weapons.classes;
  const ARM = C.armour || { classes: [{ class: 'None', needs: {}, pieces: { head: 0, arms: 0, torso: 0, legs: 0 } }], shields: [], material_by_level: {} };
  const ARMOURS = ARM.classes, SHIELDS = ARM.shields || [];
  const STEP_AP = { advanced: 6, apex: 20 };
  const LABEL_AT = 3; // a label is earned at 3 abilities of the class (sheet page 2)
  const TIER2_AP = 6, CAPSTONE_AP = 28; // Ability Points spent before a Tier 2 ability, and before a capstone
  const TITLES = { Body: 'Traveler', Mind: 'Scholar', Spirit: 'Sage' };

  const budgets = lv => {
    const t = C.budgets.table[String(lv)];
    return { aspects: t.aspects, scores: t.ability_scores, ap: t.abilities };
  };
  const ceiling = lv => C.ceiling_by_level.table[String(lv)];
  const ceilingOf = c => ceiling(c.level) + curseRank(c.curse);   // a curse raises the ceiling for good, by its rank
  const tier = ap => ap <= 5 ? 'Novice' : ap <= 12 ? 'Intermediate' : ap <= 19 ? 'Expert' : ap <= 27 ? 'Master' : 'Legendary';

  function blank() {
    const c = { name: '', player: '', people: '', background: '', level: 1, main: null, curse: 0,
      aspects: {}, scores: {}, buildTypes: {}, perks: [], classAbilities: [], magic: [], arms: [], classes: { base: null, advanced: null, apex: null },
      apexDoor: false, weapon: null, armour: 'None', shield: null };
    for (const a of ASPECTS) c.aspects[a] = 0;
    for (const s of SCORES) c.scores[s] = 0;
    for (const t of BT_LIST) c.buildTypes[t] = 0;
    return c;
  }
  const sum = o => Object.values(o).reduce((x, y) => x + y, 0);
  // a curse at the start: rank 1, 2 or 3 gives 3, 4 or 5 Ability Points (an older character kept yes or no: yes is rank 1)
  const CURSE_AP = [0, 3, 4, 5], curseRank = x => x === true ? 1 : Math.min(3, Math.max(0, Math.trunc(Number(x)) || 0));
  // a curse pays once: one of the sixty-four (curseId) gives its written boon in place of these points
  const apBudget = c => budgets(c.level).ap + (c.curseId ? 0 : CURSE_AP[curseRank(c.curse)]);
  const apSpent = c => sum(c.buildTypes) + c.perks.length + c.classAbilities.length + (c.magic || []).length + (c.arms || []).length;
  const scoreCap = (c, s) => Math.min(CAP, c.aspects[ASPECT_OF[s]] * (c.main === ASPECT_OF[s] ? 2 : 1));
  const value = (c, k) => k in c.aspects ? c.aspects[k] : k in c.scores ? c.scores[k] : k in c.buildTypes ? c.buildTypes[k] : 0;
  const left = c => { const b = budgets(c.level); return { aspects: b.aspects - sum(c.aspects), scores: b.scores - sum(c.scores), ap: apBudget(c) - apSpent(c) }; };
  const negInfo = c => { const n = SCORES.filter(s => c.scores[s] < 0); return { count: n.length, total: n.reduce((x, s) => x + c.scores[s], 0) }; };

  function needsText(needs) { return Object.entries(needs || {}).map(([k, v]) => /^any_of/.test(k) ? v.map(needsText).join(' or ') : k + ' ' + v).join(', '); }
  function unmet(c, needs) { const out = []; for (const [k, v] of Object.entries(needs || {})) {
      if (/^any_of/.test(k)) { if (!v.some(o => !unmet(c, o).length)) out.push('needs ' + v.map(needsText).join(' or ')); }
      else if (typeof v === 'number' && value(c, k) < v) out.push('needs ' + k + ' ' + v); } return out; }

  // ---- can I add one point? {ok, why}
  function canAspect(c, a, d) {
    if (d > 0) { if (left(c).aspects < 1) return no('no Aspect points left'); return yes(); }
    if (c.aspects[a] <= 0) return no('already 0');
    const lower = Object.assign({}, c, { aspects: Object.assign({}, c.aspects, { [a]: c.aspects[a] - 1 }) });
    for (const s of BY_ASPECT[a]) if (c.scores[s] > scoreCap(lower, s)) return no(s + ' ' + c.scores[s] + ' stands on it');
    return yes();
  }
  function canScore(c, s, d) {
    if (d > 0) {
      if (left(c).scores < 1) return no('no score points left');
      const cap = scoreCap(c, s);
      if (c.scores[s] + 1 > cap) return no(cap >= CAP ? 'the cap is +' + CAP : 'needs ' + ASPECT_OF[s] + ' ' + (c.main === ASPECT_OF[s] ? Math.ceil((c.scores[s] + 1) / 2) : c.scores[s] + 1));
      return yes();
    }
    const nv = c.scores[s] - 1;
    for (const [t, sc] of Object.entries(BT)) if (sc === s && c.buildTypes[t] > nv) return no(t + ' ' + c.buildTypes[t] + ' stands on it');
    if (nv < 0) {
      if (c.level !== 1) return no('negative scores only at creation (level 1)');
      const n = negInfo(c);
      if (c.scores[s] <= 0 ? n.total - 1 < -2 : false) return no('at most −2 across two scores');
      if (c.scores[s] === 0 && n.count >= 2) return no('at most two scores below 0');
    }
    return yes();
  }
  function canBT(c, t, d) {
    if (d > 0) {
      if (left(c).ap < 1) return no('no Ability Points left');
      if (c.buildTypes[t] + 1 > BT_MAX) return no('the most is ' + BT_MAX);
      if (c.buildTypes[t] + 1 > c.scores[BT[t]]) return no('needs ' + BT[t] + ' ' + (c.buildTypes[t] + 1));
      return yes();
    }
    if (c.buildTypes[t] <= 0) return no('already 0');
    for (const p of c.perks) if (PERK[p].needs && PERK[p].needs[t] > c.buildTypes[t] - 1) return no(p + ' stands on it');
    return yes();
  }
  function canPerk(c, name) {
    const p = PERK[name]; if (c.perks.includes(name)) return yes('taken');
    if (left(c).ap < 1) return no('no Ability Points left');
    const why = unmet(c, p.needs);
    if (p.needs_perk && !c.perks.includes(p.needs_perk)) why.push('needs ' + p.needs_perk);
    if (p.needs_AP_spent && apSpent(c) < p.needs_AP_spent) why.push('needs ' + p.needs_AP_spent + ' Ability Points spent');
    return why.length ? no(why.join(' · ')) : yes();
  }
  function classStep(name) { return CLASS[name].step; }
  function labelEarned(c, cls) { return !!cls && c.classAbilities.filter(x => x.cls === cls).length >= LABEL_AT; }
  function treeOf(name) {
    const c = CLASS[name];
    if (c.step === 'advanced') return R.trees.filter(t => t.advanced === name);
    if (c.step === 'apex') return R.trees.filter(t => t.apex === name);
    return R.trees.filter(t => t.usual_bases.includes(name));
  }
  function canClass(c, name) {
    const k = CLASS[name], why = unmet(c, k.needs);
    if (/no spell, miracle/i.test(k.needs_text || '') && listOf(c, 'magic').some(n => isMagic(MAGIC[n]))) why.push('needs no spell and no miracle of your own');
    if (k.step === 'advanced') {
      if (!c.classes.base) why.push('needs a base class first');
      else if (!labelEarned(c, c.classes.base)) why.push('needs the ' + c.classes.base + ' label (3 of its abilities)');
      const ap = k.needs_AP_spent || STEP_AP.advanced; if (apSpent(c) < ap) why.push('needs ' + ap + ' Ability Points spent');
    }
    if (k.step === 'apex') {
      if (!c.classes.advanced) why.push('needs an advanced class first');
      else { if (!labelEarned(c, c.classes.advanced)) why.push('needs the ' + c.classes.advanced + ' label (3 of its abilities)');
        if (!treeOf(name).some(t => t.advanced === c.classes.advanced)) why.push('not on the ' + c.classes.advanced + ' tree'); }
      const ap = k.needs_AP_spent || STEP_AP.apex; if (apSpent(c) < ap) why.push('needs ' + ap + ' Ability Points spent');
      if (!c.apexDoor) why.push('its door is met in play: the WM ticks it');
    }
    return why.length ? no(why.join(' · ')) : yes();
  }
  // Ability Points that must already be spent before a class opens, and before one of its abilities (the same numbers the checks use)
  function classEntryAP(name) { const k = CLASS[name]; return !k || k.step === 'base' ? 0 : (k.needs_AP_spent || STEP_AP[k.step]); }
  function abilityGate(cls, ab) {
    const k = CLASS[cls]; let g = classEntryAP(cls);
    if (/tier 2/i.test(ab.kind || '')) g = Math.max(g, TIER2_AP);
    if (/capstone/i.test(ab.kind || '')) g = Math.max(g, (k && k.capstone_AP_spent) || CAPSTONE_AP);
    return g;
  }
  // "A character's sheet tallies its abilities by Aspect and gives it a title for the largest tally: Traveler for Body, Scholar for Mind,
  //  Sage for Spirit. The second tally is named beside it, the third only hinted, and on a tie the main Aspect comes first.
  //  A title opens nothing and closes nothing."  Every class ability counts under the Aspect of its class, every perk under the Aspect of its line.
  function titleOf(c) {
    const tally = {}; for (const a of ASPECTS) tally[a] = 0;
    for (const x of c.classAbilities || []) { const k = CLASS[x.cls]; if (k && k.aspect in tally) tally[k.aspect]++; }
    for (const p of c.perks || []) { const k = PERK[p]; if (k && ASPECT_OF[k.lineScore] in tally) tally[ASPECT_OF[k.lineScore]]++; }
    const order = ASPECTS.filter(a => tally[a] > 0).sort((a, b) => tally[b] - tally[a] || (b === c.main) - (a === c.main) || ASPECTS.indexOf(a) - ASPECTS.indexOf(b));
    const name = a => TITLES[a] || a, out = { title: '', second: '', hint: '', line: '', tally };
    if (!order.length) return out;
    out.title = name(order[0]); out.second = order[1] ? name(order[1]) : ''; out.hint = order[2] ? name(order[2]) : '';
    out.line = out.title + (out.second ? ', with some ' + out.second : '');
    return out;
  }
  function canClassAbility(c, cls, ab) {
    if (c.classAbilities.some(x => x.cls === cls && x.name === ab.name)) return yes('taken');
    if (left(c).ap < 1) return no('no Ability Points left');
    if (/tier 2/i.test(ab.kind) && apSpent(c) < TIER2_AP) return no('needs the Intermediate tier (' + TIER2_AP + ' Ability Points spent)');
    const k = CLASS[cls], capAP = (k && k.capstone_AP_spent) || CAPSTONE_AP;
    if (/capstone/i.test(ab.kind || '') && apSpent(c) < capAP) return no('the capstone needs ' + capAP + ' Ability Points spent');
    const u = unmet(c, ab.needs); if (u.length) return no(u.join(' · '));
    return yes();
  }
  function canWeapon(c, w) {
    const why = [];
    for (const [k, v] of Object.entries(w.needs || {})) {
      if (/^any_of/.test(k)) { if (!v.some(o => !unmet(c, o).length)) why.push('needs ' + v.map(needsText).join(' or ')); }
      else if (value(c, k) < v) why.push('needs ' + k + ' ' + v);
    }
    return why.length ? no(why.join(' · ')) : yes();
  }
  // armour and shields: worn by whoever holds their Proficiency (without abilities_data.js: whoever has the scores they ask)
  function gearProf(g) { return ARMS_LIST.find(e => g.pieces ? e.kind === 'armour' && e.cls === g.class : e.kind === 'shield' && e.cls === g.name) || null; }
  function canGear(c, g) {
    if (g.class === 'None') return yes();
    if (listOf(c, 'arms').includes(g.pieces ? g.class + ' Armor' : g.name + ' Shield')) return yes();
    const e = gearProf(g); if (e) return no('needs ' + e.n + ' (step above)');
    const u = unmet(c, g.needs); return u.length ? no(u.join(' · ')) : yes();
  }
  // what is worn or carried without its Proficiency: an older character may do so. The rulebook names no price for it, so none is counted
  function untrained(c) {
    const out = [], look = (slot, g) => { const e = g && g.class !== 'None' && gearProf(g); if (e && !listOf(c, 'arms').includes(e.n)) out.push({ slot, name: e.n, lacks: lacks(c, e, 1) }); };
    look('armour', ARMOURS.find(x => x.class === c.armour)); look('shield', SHIELDS.find(x => x.name === c.shield));
    return out;
  }
  // the armour of the self: what it adds to Absorb on every zone. Each one held adds its own; the second Hardened Body takes the place of the first
  function selfArmour(c) {
    const held = listOf(c, 'arms').map(n => ARMS[n]).filter((e, i, l) => e && e.kind === 'self' && l.indexOf(e) === i), out = { adds: 0, names: [] };
    const put = (name, of, half) => { const v = Math.max(0, value(c, of)); out.adds += half ? Math.ceil(v / 2) : v; out.names.push(name); };
    for (const e of held) if (!held.some(x => x.instead === e.n)) put(e.n, e.of, e.half);
    for (const x of c.classAbilities || []) { const k = CLASS[x.cls], ab = k && k.abilities.find(a => a.name === x.name), m = ab && /add half your (\w+), rounded up, to Absorb on every zone, as armour of the self/i.exec(ab.effect || ''); if (m) put(ab.name, m[1], true); }
    return out;
  }
  // material step by level (in force until ruled: +0 at 1-9, +1 at 10-19, +2 at 20-29, +3 at 30); only on worn armour
  function material(lv) { const m = ARM.material_by_level || {}; return lv >= 30 ? (m['30'] || 0) : lv >= 20 ? (m['20-29'] || 0) : lv >= 10 ? (m['10-19'] || 0) : 0; }
  // what each zone's Absorb is: the better of the worn piece and the armour of the self, plus the shield. A weapon's Proficiency is NOT counted (an open question).
  function armourInfo(c) {
    const a = ARMOURS.find(x => x.class === (c.armour || 'None')) || ARMOURS[0], s = SHIELDS.find(x => x.name === c.shield) || null;
    const mat = a.class === 'None' ? 0 : material(c.level), sh = s ? (s.gives.Absorb || 0) : 0, p = a.pieces, me = selfArmour(c);
    const worn = { head: p.head + mat, body: p.torso + mat, arm: p.arms + mat, leg: p.legs + mat }, z = {}, tires = {};
    for (const k in worn) { tires[k] = me.adds > worn[k]; z[k] = Math.max(worn[k], me.adds) + sh; }      // on a tie the worn piece counts: it never tires
    const pr = a.price || {}, agi = (pr.Agility || 0) + (pr.Agility_full_set || 0), quiet = a.class === 'Medium' && listOf(c, 'arms').some(n => ARMS[n] && ARMS[n].kind === 'quiet');
    return { armour: a.class, shield: s ? s.name : null, material: mat, absorb: z, agility: agi, noisy: !!pr.noisy_legs && !quiet, evade: s ? (s.gives.Evade || 0) : 0,
      stealthDisadvantage: (a.class === 'Medium' && !quiet) || a.class === 'Heavy', ceiling: ceilingOf(c), self: me.adds, selfNames: me.names, tires };
  }
  // Allure: how a place takes the character on sight (rulebook 1.1.1 and 2.3.2). Never kept as a number: worked out from what is worn now.
  // the ranks of the pieces and of the shields; better material counts once for the outfit; the outfit adds 5 at most, after the ceiling
  const ALLURE = { outfit: 5, tenant: 5, top: 25,
    ranks: { None: { head: 0, arms: 0, torso: 0, legs: 0 }, Light: { head: 1, arms: 0, torso: 1, legs: 0 }, Medium: { head: 0, arms: 0, torso: 1, legs: 0 }, Heavy: { head: -1, arms: 0, torso: 2, legs: 0 } },
    shields: { Small: 0, Large: 1, Tower: -1 } };
  function allureOf(c, helmOff) {
    const r = ALLURE.ranks[c.armour || 'None'] || ALLURE.ranks.None, sh = c.shield ? ALLURE.shields[c.shield] || 0 : 0, mat = (c.armour || 'None') === 'None' ? 0 : material(c.level);
    const pieces = (helmOff ? 0 : r.head) + r.arms + r.torso + r.legs, outfit = Math.min(ALLURE.outfit, pieces + sh + mat), top = ceilingOf(c);
    const num = s => Math.min(top, (c.scores[s] || 0) + (c.main === ASPECT_OF[s] ? c.aspects[ASPECT_OF[s]] || 0 : 0));   // the score, with its Aspect when it is the main one
    return { pieces: pieces, shield: sh, material: mat, outfit: outfit, helm: r.head < 0, Charisma: num('Charisma'), Conviction: num('Conviction') };
  }
  // the roll of the place: the ceiling of its level + up to 5 for the Insight or the Sense of its tenant
  const allurePlace = (top, sharp) => top + Math.min(ALLURE.tenant, Math.max(0, Number(sharp) || 0));
  const yes = w => ({ ok: true, why: w || '' }), no = w => ({ ok: false, why: w });

  // ---- magical abilities (c.magic) and weapon abilities (c.arms): lists of names in the order they were bought. One name = 1 Ability Point;
  //      an ability of several ranks stands once for each rank. The free weapon is c.weapon and never stands in c.arms.
  const MAGIC = {}, ARMS = {}, MAGIC_LIST = [], ARMS_LIST = [];
  const weaponName = {}; for (const e of (DATA2 && DATA2.arms) || []) if (e.kind === 'proficiency') weaponName[e.cls] = e.n.replace(/ Proficiency$/, '');
  for (const e of (DATA2 && DATA2.magic) || []) { MAGIC[e.n] = e; MAGIC_LIST.push(e); }
  for (const e of (DATA2 && DATA2.arms) || []) {
    if (e.per !== 'weapon') { ARMS[e.n] = e; ARMS_LIST.push(e); continue; }
    for (const w of WEAPONS) {                       // the strike line is bought for one weapon class at a time: "Second Strike (Fast)"
      const x = Object.assign({}, e, { n: e.n + ' (' + w.class + ')', cls: w.class }); if (e.after === 'Proficiency') delete x.after; else x.after = e.after + ' (' + w.class + ')';
      ARMS[x.n] = x; ARMS_LIST.push(x); }
  }
  const listOf = (c, k) => c[k] || [], times = (l, n) => { let i = 0; for (const x of l) if (x === n) i++; return i; };
  const noMagic = c => Object.values(c.classes || {}).find(n => n && CLASS[n] && /no spell, miracle/i.test(CLASS[n].needs_text || '')) || '';   // a class that holds no magic of its own
  const isMagic = e => !!e && (e.kind === 'spell' || e.kind === 'miracle' || e.kind === 'domain');
  // the weapon classes the character is trained with: the free one, and those bought
  function trained(c) { const out = c.weapon ? [c.weapon] : []; for (const n of listOf(c, 'arms')) { const e = ARMS[n]; if (e && e.kind === 'proficiency' && !out.includes(e.cls)) out.push(e.cls); } return out; }
  const twice = needs => { const o = {}; for (const [k, v] of Object.entries(needs || {})) o[k] = Array.isArray(v) ? v.map(twice) : v * 2; return o; };
  const rankNeeds = (e, rank) => { if (!e.step) return e.needs || {}; const o = Object.assign({}, e.needs); for (const k in e.step) o[k] = (o[k] || 0) + e.step[k] * (rank - 1); return o; };
  // Ability Points that must already be spent before this rank of an ability
  function gateOf(name, rank, key) { const e = key ? (key === 'magic' ? MAGIC : ARMS)[name] : MAGIC[name] || ARMS[name]; return !e ? 0 : e.taps ? e.taps[(rank || 1) - 1] || 0 : e.tap || 0; }
  // what an ability asks and the character does not have, its Ability Points left aside
  function lacks(c, e, rank) {
    const has = n => listOf(c, 'magic').includes(n) || listOf(c, 'arms').includes(n), why = [];
    for (const n of [e.after, e.also]) if (n && !has(n)) why.push('needs ' + n + ' first');
    if (e.domain && !listOf(c, 'magic').some(n => MAGIC[n] && MAGIC[n].kind === 'domain')) why.push('needs a domain first');
    why.push(...unmet(c, rankNeeds(e, rank)));
    if (isMagic(e) && noMagic(c)) why.push('the ' + noMagic(c) + ' holds no spell and no miracle');
    const tr = trained(c);
    if ((e.kind === 'strike' || e.kind === 'mastery' || (e.kind === 'technique' && e.cls !== 'Shield')) && !tr.includes(e.cls)) why.push('needs ' + (weaponName[e.cls] || e.cls) + ' Proficiency first');
    if (e.kind === 'technique' && e.cls === 'Shield' && !listOf(c, 'arms').some(n => ARMS[n] && ARMS[n].kind === 'shield')) why.push('needs Proficiency with a shield first');
    if (e.prof === 'any' && !tr.length && !listOf(c, 'arms').some(n => ARMS[n] && ARMS[n].kind === 'shield')) why.push('needs Proficiency with a weapon or a shield');
    if (e.both && tr.length < 2 && !tr.some(w => !unmet(c, twice((WEAPONS.find(x => x.class === w) || {}).needs)).length))
      why.push(tr.length ? 'needs Proficiency with a second weapon class, or twice what one class asks (' + tr.map(w => w + ': ' + needsText(twice(WEAPONS.find(x => x.class === w).needs))).join('; ') + ')' : 'needs Proficiency with both weapons');
    return why;
  }
  function canAbility(c, key, name) {
    const e = (key === 'magic' ? MAGIC : ARMS)[name]; if (!e) return no('no such ability in the rulebook\u2019s list');
    const n = times(listOf(c, key), name); if (n >= (e.ranks || 1)) return yes('taken');
    if (e.kind === 'proficiency') { if (c.weapon === e.cls) return no('this is your free weapon: its Proficiency is yours already'); if (!c.weapon) return no('pick your free weapon first: the first one costs nothing'); }
    const why = lacks(c, e, n + 1), g = gateOf(name, n + 1, key), l = left(c).ap;
    if (apSpent(c) < g) why.push('needs ' + g + ' Ability Points spent');
    if (l < 1) why.unshift('no Ability Points left');
    return why.length ? no(why.join(' \u00B7 ')) : yes();
  }
  const canMagic = (c, name) => canAbility(c, 'magic', name), canArm = (c, name) => canAbility(c, 'arms', name);
  // the abilities held that no longer fit, the last bought first: [{ key, i, name, why, gate }] (gate: only the points spent are missing)
  function misfits(c) {
    const out = []; if (!DATA2) return out;
    for (const key of ['arms', 'magic']) { const l = listOf(c, key), map = key === 'magic' ? MAGIC : ARMS;
      for (let i = l.length - 1; i >= 0; i--) {
        const name = l[i], e = map[name], add = (why, gate) => out.push({ key, i, name, why, gate: !!gate }); if (!e) { add('unknown ability'); continue; }
        const rank = times(l.slice(0, i + 1), name), why = rank > (e.ranks || 1) ? ['held more than ' + (e.ranks > 1 ? e.ranks + ' times' : 'once')] : lacks(c, e, rank), g = gateOf(name, rank, key);
        if (e.kind === 'proficiency' && c.weapon === e.cls) why.push('this is your free weapon: its Proficiency costs nothing');
        const only = !why.length; if (apSpent(c) - 1 < g) why.push('needs ' + g + ' Ability Points spent');
        if (why.length) add(why.join(', '), only); } }
    return out;
  }
  // what the character can do in a day: casts, the highest Spell Level, miracle levels
  const powers = c => ({ casts: Math.max(0, c.scores.Awareness || 0), spellLevel: Math.min(CAP, Math.max(0, c.scores.Insight || 0)), miracles: 3 * Math.max(0, c.scores.Conviction || 0) });
  // the lines of the sheet for these abilities, the free Proficiency first
  function abilityRows(c) {
    const out = []; if (c.weapon) { const w = WEAPONS.find(x => x.class === c.weapon), e = ARMS_LIST.find(x => x.kind === 'proficiency' && x.cls === c.weapon); out.push({ name: (weaponName[c.weapon] || c.weapon + ' weapon') + ' Proficiency', what: 'free \u00B7 ' + (e ? e.text : (w && w.proficiency_gives) || '') }); }
    for (const key of ['arms', 'magic']) { const l = listOf(c, key), map = key === 'magic' ? MAGIC : ARMS;
      for (const n of l.filter((x, i) => l.indexOf(x) === i)) { const e = map[n] || {}, k = times(l, n), row = { name: n + (k > 1 && !e.taps ? ' \u00D7' + k : ''), what: (e.kind === 'domain' ? 'Minor miracle: ' : '') + (e.text || (e.kind === 'school' ? 'opens its spells' : '')) };
        if (e.taps) row.step = k; out.push(row); } }
    return out;
  }

  // ---- the whole character against every rule (used on import, presets and tests)
  function validate(c) {
    const out = [], b = budgets(c.level), l = left(c);
    if (!c.main) out.push('no main Aspect marked');
    if (l.aspects < 0) out.push('Aspect points over budget by ' + (-l.aspects));
    if (l.scores < 0) out.push('score points over budget by ' + (-l.scores));
    if (l.ap < 0) out.push('Ability Points over budget by ' + (-l.ap));
    for (const s of SCORES) if (c.scores[s] > scoreCap(c, s)) out.push(s + ' ' + c.scores[s] + ' is above its cap ' + scoreCap(c, s));
    const n = negInfo(c); if (n.total < -2 || n.count > 2) out.push('negative scores: at most −2 across two scores');
    /* a score below 0 is chosen at level 1 (canScore sees to it) and is carried from then on */
    for (const t of BT_LIST) { if (c.buildTypes[t] > c.scores[BT[t]]) out.push(t + ' ' + c.buildTypes[t] + ' is above ' + BT[t]); if (c.buildTypes[t] > BT_MAX) out.push(t + ' above ' + BT_MAX); }
    for (const p of c.perks) { const k = PERK[p]; if (!k) { out.push('unknown perk ' + p); continue; }
      const u = unmet(c, k.needs); if (k.needs_perk && !c.perks.includes(k.needs_perk)) u.push('needs ' + k.needs_perk);
      if (u.length) out.push(p + ': ' + u.join(', ')); }
    for (const st of ['base', 'advanced', 'apex']) { const nm = c.classes[st]; if (!nm) continue;
      if (!CLASS[nm] || CLASS[nm].step !== st) { out.push(nm + ' is not a ' + st + ' class'); continue; }
      /* a base class is followed from level 1: what it asks is asked with its label, the third ability */
      const u = st === 'base' && !labelEarned(c, nm) ? [] : unmet(c, CLASS[nm].needs); if (u.length) out.push(nm + ': ' + u.join(', ')); }
    if (c.classes.advanced && !labelEarned(c, c.classes.base)) out.push(c.classes.advanced + ' needs the base label');
    if (c.classes.apex && !labelEarned(c, c.classes.advanced)) out.push(c.classes.apex + ' needs the advanced label');
    if (c.weapon) { const w = WEAPONS.find(x => x.class === c.weapon); if (!w) out.push('unknown weapon class'); else { const r = canWeapon(c, w); if (!r.ok) out.push(c.weapon + ' weapon: ' + r.why); } }
    if (c.armour && c.armour !== 'None') { const a = ARMOURS.find(x => x.class === c.armour); if (!a) out.push('unknown armour ' + c.armour); else if (!DATA2) { const r = canGear(c, a); if (!r.ok) out.push(c.armour + ' armour: ' + r.why); } }
    if (c.shield) { const s = SHIELDS.find(x => x.name === c.shield); if (!s) out.push('unknown shield ' + c.shield); else if (!DATA2) { const r = canGear(c, s); if (!r.ok) out.push(c.shield + ' shield: ' + r.why); } }
    for (const m of misfits(c).reverse()) out.push(m.name + ': ' + m.why);
    if (c.level < 1 || c.level > 30) out.push('level must be 1 to 30');
    return out;
  }
  function numbers(c) {
    const st = c.scores.Stamina || 0, ap = apSpent(c);
    return { ceiling: ceilingOf(c), hp: (10 + st) * c.level, movement: 25 + 5 * st, apSpent: ap, tier: tier(ap),
      label: c.classes.apex && labelEarned(c, c.classes.apex) ? c.classes.apex : c.classes.advanced && labelEarned(c, c.classes.advanced) ? c.classes.advanced : labelEarned(c, c.classes.base) ? c.classes.base : '' };
  }
  // The object the S2 sheet draws.
  function toSheet(c) {
    const n = numbers(c), bt = {};
    for (const t of BT_LIST) if (c.buildTypes[t]) bt[t] = c.buildTypes[t];
    return { name: c.name, player: c.player, people: c.people, classLabel: n.label, level: c.level, curse: curseRank(c.curse), pointsSpent: n.apSpent,
      main: c.main, aspects: c.aspects, scores: c.scores, buildTypes: bt, hpNow: n.hp,
      abilities: c.classAbilities.map(x => ({ name: x.name, what: x.cls + ' · ' + x.kind })).concat(c.perks.map(p => ({ name: p, step: PERK[p].step, what: PERK[p].effect })), abilityRows(c)), magic: listOf(c, 'magic').slice(), arms: listOf(c, 'arms').slice(),
      weapon: c.weapon, classes: c.classes, tier: n.tier, armour: armourInfo(c), allure: allureOf(c), title: titleOf(c) };
  }

  // ---- presets: one tap fills a whole character for a class at its step of the tree. Stays editable.
  function chainFor(name) {
    const k = CLASS[name];
    if (k.step === 'base') return [name];
    const t = treeOf(name)[0]; if (!t) return null;   // a class that stands in no tree has no ready-made road
    if (k.step === 'advanced') return [t.usual_bases[0], name];
    return [t.usual_bases[0], t.advanced, name];
  }
  function presetOrder(k) {
    const m = /Abilities in order:\s*([^.]+)/i.exec(k.preset || k.needs_text || '');
    const names = m ? m[1].split(/,\s*|\s+and\s+/).map(s => s.trim().toLowerCase()) : [];
    const picked = [];
    for (const nm of names) { const a = k.abilities.find(x => x.name.toLowerCase() === nm && !picked.includes(x)); if (a) picked.push(a); }
    for (const a of k.abilities) if (!picked.includes(a) && !/tier 2/i.test(a.kind)) picked.push(a);
    for (const a of k.abilities) if (!picked.includes(a)) picked.push(a);
    return picked;
  }
  function presetScores(k) { const t = k.preset || ''; const m = /points into ([^,.]+)/i.exec(t); return m ? SCORES.filter(s => m[1].includes(s)) : []; }
  function fillAt(name, level, base) {
    const chain = chainFor(name); if (!chain) return null;
    const top = CLASS[name], c = blank();
    Object.assign(c, { name: base.name || '', player: base.player || '', people: base.people || '', background: base.background || '', level, curse: 0 });
    c.main = top.aspect; if (!ASPECTS.includes(c.main)) c.main = CLASS[chain[0]].aspect;
    const B = budgets(level);
    const need = {}; for (const nm of chain) for (const [k, v] of Object.entries(CLASS[nm].needs || {})) {
      if (typeof v === 'number') need[k] = Math.max(need[k] || 0, v);
      else if (/^any_of/.test(k)) for (const [k2, v2] of Object.entries(v[0])) need[k2] = Math.max(need[k2] || 0, v2); } // preset takes the first road of an "or"
    // build-type needs lift their score; score needs lift their Aspect
    for (const [k, v] of Object.entries(need)) if (BT[k]) need[BT[k]] = Math.max(need[BT[k]] || 0, v);
    for (const s of SCORES) if (need[s]) { const a = ASPECT_OF[s], q = Math.ceil(need[s] / (c.main === a ? 2 : 1)); need[a] = Math.max(need[a] || 0, q); }
    for (const a of ASPECTS) c.aspects[a] = need[a] || 0;
    if (sum(c.aspects) > B.aspects) return null;
    while (sum(c.aspects) < B.aspects) c.aspects[c.main]++;
    for (const s of SCORES) c.scores[s] = need[s] || 0;
    if (sum(c.scores) > B.scores) return null;
    for (const s of SCORES) if (c.scores[s] > scoreCap(c, s)) return null;
    const pref = presetScores(CLASS[chain[0]]).concat(BY_ASPECT[c.main]);
    let guard = 0;
    while (sum(c.scores) < B.scores && guard++ < 200) { const s = pref.find(x => c.scores[x] < scoreCap(c, x)) || SCORES.find(x => c.scores[x] < scoreCap(c, x)); if (!s) break; c.scores[s]++; pref.push(pref.shift()); }
    const take = (cls, ab) => { if (canClassAbility(c, cls, ab).ok) { c.classAbilities.push({ cls, name: ab.name, kind: ab.kind }); return true; } return false; };
    const padBT = target => { guard = 0; while (apSpent(c) < target && guard++ < 200) {
        const t = Object.keys(need).filter(k => BT[k] && c.buildTypes[k] < need[k]).concat(BT_LIST.filter(t => BY_ASPECT[c.main].includes(BT[t])), BT_LIST).find(t => canBT(c, t, 1).ok);
        if (t) { c.buildTypes[t]++; continue; }
        let done = false;
        for (const st of ['base', 'advanced']) { const nm = c.classes[st]; if (!nm || done) continue;
          for (const ab of presetOrder(CLASS[nm])) if (!done && canClassAbility(c, nm, ab).ok && !c.classAbilities.some(x => x.cls === nm && x.name === ab.name)) { c.classAbilities.push({ cls: nm, name: ab.name, kind: ab.kind }); done = true; } }
        if (!done) { const pk = Object.keys(PERK).find(n => !c.perks.includes(n) && canPerk(c, n).ok); if (pk) { c.perks.push(pk); done = true; } }
        if (!done) return false; } return true; };
    // needed build types first
    for (const [k, v] of Object.entries(need)) if (BT[k]) while (c.buildTypes[k] < v && canBT(c, k, 1).ok) c.buildTypes[k]++;
    for (let i = 0; i < chain.length; i++) {
      const nm = chain[i], k = CLASS[nm], st = k.step;
      if (st !== 'base') { const ap = k.needs_AP_spent || STEP_AP[st]; padBT(ap); if (apSpent(c) < ap) return null; }
      if (st === 'apex') c.apexDoor = true;
      c.classes[st] = nm;
      if (!canClass(c, nm).ok && st !== 'base') return null;
      const order = presetOrder(k), want = i < chain.length - 1 ? LABEL_AT : order.length;
      let got = 0; for (const ab of order) { if (got >= want) break; if (left(c).ap < 1) break; if (take(nm, ab)) got++; }
      if (got < LABEL_AT) return null;
    }
    padBT(apBudget(c));
    const wPref = (CLASS[chain[0]].preset || '').toLowerCase();
    const w = WEAPONS.find(x => wPref.includes(x.class.toLowerCase()) && canWeapon(c, x).ok) || WEAPONS.find(x => canWeapon(c, x).ok);
    c.weapon = w ? w.class : null;
    return validate(c).length ? null : c;
  }
  function preset(name, base) {
    base = base || {};
    const start = Math.max(1, base.level || 1);
    for (let lv = start; lv <= 30; lv++) { const c = fillAt(name, lv, base); if (c) return c; }
    return null;
  }
  return { R, ASPECTS, SCORES, BY_ASPECT, ASPECT_OF, BT, BT_LIST, LINES, PERK, CLASS, WEAPONS, budgets, ceiling, ceilingOf, ALLURE, allureOf, allurePlace, tier, blank, left, apSpent, apBudget, CURSE_AP, curseRank,
    scoreCap, canAspect, canScore, canBT, canPerk, canClass, canClassAbility, canWeapon, canGear, gearProf, untrained, selfArmour, armourInfo, ARMOURS, SHIELDS, labelEarned, treeOf, validate, numbers, toSheet, preset, presetOrder, needsText,
    titleOf, MAGIC, ARMS, MAGIC_LIST, ARMS_LIST, ABIL: DATA2, canMagic, canArm, misfits, gateOf, trained, powers, rankNeeds, times, weaponName, unmet, negInfo, presetScores, classEntryAP, abilityGate, LABEL_AT, STEP_AP, CAP, BT_MAX };
}
root.Engine3MC = { make };
if (typeof module !== 'undefined') module.exports = { make };
})(typeof window !== 'undefined' ? window : globalThis);
