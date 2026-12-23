/* 3MC - play solo: a first game master made from a seed (DRAFT). Pure game logic, no page needed.
   Needs SEED3MC, CAMPAIGN3MC, CAMPAIGN_DATA, RULES3MC, Roll3MC, PLAYTEXT3MC (Engine3MC and PLAYGUIDE3MC are optional).
   Every game number is read from the rules data or from the campaign of the seed.
   What is simplified is listed in SIMPLIFIES, and shown on the page.
   A game = the seed + the character + the steps (each choice with the dice it rolled).
   The Guide (on or off) explains and counts; it never changes a roll or the game. */
(function (root) {
'use strict';
const SAVE_V = 1;
const WAYS = ['force', 'wits', 'words'];
const WAY_NAME = { force: 'By force', wits: 'By wits', words: 'By words' };
const WAY_SCORES = { force: ['Strength', 'Agility'], wits: ['Awareness', 'Insight'], words: ['Charisma'] };
const ACTS = ['attack', 'guard', 'flee'];
const ENDINGS = ['triumph', 'revelation', 'sacrifice', 'defeat', 'escape', 'transformation', 'negotiation', 'uncertain survival'];
const SIMPLIFIES = [
  'One character, alone: no party and no World Master at the table. The seed tells the campaign, the dice decide.',
  'The zones take the level of your character, through the level setting of the campaign generator. The campaign page shows the same zones at level 1.',
  'The five encounters walk the zone cards in order. With fewer than five zones the road comes back to the first ones, and their clocks keep their ticks.',
  'An obstacle is one roll: your d20 + one Ability Score, held to the ceiling of your level, against the d20 of the zone + the ceiling of its level. You act and the zone answers, so a tie goes to the zone.',
  'Which score: by force, Strength or Agility, whichever is higher; by wits, Awareness or Insight, whichever is higher; by words, Charisma. Build types, perks, class abilities, spells and Fortune are not played.',
  'Three tries at each obstacle. A way used again in the same encounter follows the repeat rule (second use: 5 less; third use: 5 less and a disadvantage die). After a third loss the objective is lost and the tale moves on.',
  'The clock: a loss adds a tick, choosing force adds a tick, fleeing adds a tick; a clean win (by 10 or more) by wits or by words takes one off. While a clock is full, your rolls in that zone use a disadvantage die. "The zone moves one step worse" is told, not played.',
  'By force means a fight with the first beast on the card of the zone, with its numbers as the campaign gives them. One beast at a time: "in number", the second tenant and the trick of the beast are not played.',
  'A fight round is one choice, not three actions: Attack, Guard or Flee. Guard: the blow of the beast that round rolls with a disadvantage die. The beast answers with the better of its Absorb and Evade. You answer with the better of Evade (Agility) and Absorb (the armour on your body, if your sheet has any). Deflect and aimed blows are not played.',
  'Your blow does the die of your weapon with its Proficiency, plus the number you attack with, the way the damage of a beast is its dice + its Attack number. No weapon, or a weapon with no die in the weapon table: unarmed. The other gifts of a weapon are not played.',
  'A fight stops before fatigue would begin. If both still stand, the one that lost the larger share of its Hit Points gives ground; on equal shares it is you.',
  'Fleeing always works and costs a tick. The beast takes no parting blow.',
  'No rest and no healing: Hit Points lost stay lost. At 0 Hit Points the game ends; the count of the dying is not played. A beast beaten in a zone is not remembered if the road comes back.',
  'The quick character: the score points of its level, from the budget table, shared between its three best scores. Aspects are not checked. It carries the strongest weapon those scores can hold by the weapon table, and no armour.',
  'The signs are told with the beast that leaves them. One rumour is told in a game, and shown false after the first roll in its zone. The safe square is told when you are hurt or when the clock warns. None of them changes a roll.',
  'The catalyst of the campaign enters as an event at the start of an encounter: after the same way has won two encounters running, or at the fourth encounter at the latest. It is told, not played.',
  'The telling is written from the campaign of the seed: its names, its places and its history only. A value of the tables of the World Master is told as something seen, never recited. Where a table gives a list of examples for a ground, one is chosen for the zone. An era is named, never described. By words, you speak to "the locals" or face the beast down.',
  'The ending is one of eight, chosen by the stated rules below from what you did.'
];
const ENDING_RULES = [
  'Hit Points at 0: sacrifice if three or more objectives were held, otherwise defeat.',
  'Alive with fewer than two objectives held: escape if you ever fled, otherwise defeat.',
  'The last encounter lost: escape if you fled in it, otherwise uncertain survival.',
  'The last encounter won, and a clock filled along the way: transformation.',
  'The last encounter won, and Hit Points below half: sacrifice.',
  'Three or more objectives held: triumph if force won the most, revelation if wits did, negotiation if words did. A tie goes to the latest of the tied ways.',
  'Otherwise: uncertain survival.'
];
const GUIDE_RULES = [
  'The Guide can be switched on and off at any moment. It never changes a roll or the game: the same seed, the same choices and the same dice give the same game with it or without it.',
  'Its chances are exact, not estimates: every pair of dice is counted with the rule of the roll itself (natural 1, natural 20, ties, the repeat rule, and the lower of two dice when the clock is full). A chance that two decimals cannot say exactly is followed by its count.',
  'Past an obstacle it names the better chance between wits and words. Force is a fight, several rolls and several choices, so it has no single chance: the Guide gives the chance of each blow, warns when the hardest blow of the beast would take all your Hit Points, and reminds you of the tick when the clock is at two or more.',
  'In a fight it says: Flee when the hardest blow of the beast would take all the Hit Points you have left; Guard in the last round when you are ahead; otherwise Attack.',
  'It explains a rule the first time it shows, once a game, and after each roll it says what you needed on the die.'
];

function make(dep) {
  const S = dep.seed, CG = dep.campaign, DATA = dep.data, R = dep.rules, T = dep.text, G = dep.guide || {};
  const C = R.core, X = dep.roll.make(R, Math.random);
  let EN = null; try { EN = dep.engine ? dep.engine.make(R) : null; } catch (e) { EN = null; }
  const SCORES = C.ability_scores.list;
  const OPEN = (C.open && C.open.margin) || 10;                 // a win by this much is a clean win
  const TRIES = WAYS.length;                                    // one try for each way
  const fat = /round\s+(\d+)/i.exec((C.turn && C.turn.fatigue) || '');
  const ROUNDS = Math.max(1, (fat ? Number(fat[1]) : 6) - 1);   // a fight stops before the round where fatigue begins
  const WARN_AT = 2;                                            // the zone card: a warning at two ticks
  const SCORE_CAP = (C.ability_cap && C.ability_cap.max_bonus) || 10;
  const ceiling = lv => X.ceiling(lv);
  const RNGS = new WeakMap();
  let FEED = null;                                              // the dice of a saved step, while a game is played again

  // ---------- small helpers
  const lowerFirst = s => { s = String(s == null ? '' : s); return s.charAt(0).toLowerCase() + s.slice(1); };
  const upperFirst = s => { s = String(s == null ? '' : s); return s.charAt(0).toUpperCase() + s.slice(1); };
  const noDot = s => String(s == null ? '' : s).replace(/[.\s]+$/, '');
  const article = s => (/^[aeiou]/i.test(s) ? 'an ' : 'a ') + s;
  const slug = s => String(s).trim().replace(/[^A-Za-z0-9]+/g, '_');
  const plus = n => (n < 0 ? '\u2212' : '+') + Math.abs(n);
  const num = v => { const n = parseInt(String(v).replace('+', ''), 10); return isNaN(n) ? null : n; };
  const txt = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n || 40);
  const lvClamp = v => Math.min(30, Math.max(1, Math.round(Number(v)) || 1));
  const times = n => n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times';

  // ---------- the campaign of a seed, at the level of the character
  let lastKey = null, lastCamp = null, draws = {};
  function camp(st) {
    const k = st.char.level + '|' + st.seed;
    if (k !== lastKey) { lastCamp = CG.campaign(st.seed, Object.assign({}, DATA, { level: st.char.level })); lastKey = k; draws = {}; }
    return lastCamp;
  }
  const zoneIx = st => st.at % camp(st).zones.length;
  const zone = st => camp(st).zones[zoneIx(st)];
  const ticksMax = z => { const m = /of\s+(\d+)\s+ticks/i.exec((z && z.clock) || ''); return m ? Number(m[1]) : 4; };
  const beastOf = z => (z && z.beasts && z.beasts[0]) || null;

  // ---------- the telling. A SCENE is built first from the campaign, then told in a fixed order. Every variant is a NAMED draw
  // from the seed, turned by a number (the encounter, the try, the round): the same seed tells the same tale, nothing twice in a row.
  const TAB = DATA.tables || {};
  const ixOf = (list, test) => (list || []).findIndex(test);
  const firstPart = s => String(s == null ? '' : s).split(',')[0].trim();
  function fill(s, v) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] != null ? String(v[k]) : '')); }
  function pickOf(st, name, list, k) {
    if (!list || !list.length) return '';
    camp(st);
    const dk = name + '|' + list.length;
    if (draws[dk] == null) draws[dk] = S.draw(st.seed, 'tell ' + name, list.length);
    return list[(draws[dk] + (k || 0)) % list.length];
  }
  // what the whole campaign gives the telling: the name the hook keeps for the rest of the tale, what is built, the weather
  function world(st) {
    const c = camp(st);
    if (draws.world) return draws.world;
    const hk = T.hook[ixOf(TAB.plot_hook, h => !!c.plot_hook && h.hook === c.plot_hook.hook)] || T.hook_other;
    const w = { hook: hk, matter: hk.matter, Matter: upperFirst(hk.matter), rounds: ROUNDS, of: c.chain.length };
    w.arch = (c.look && T.arch[c.look.architecture]) || T.arch_other; w.things = w.arch.things;
    w.weather = (c.ground && T.weather[c.ground.weather]) || T.weather_other;
    w.people = String((c.people && c.people.people) || '').replace(/\s*\([^)]*\)/g, '').trim() || 'people of every kind';
    w.rumourAt = S.draw(st.seed, 'tell rumour at', Math.min(c.zones.length, c.chain.length));
    return (draws.world = w);
  }
  // the scene of one encounter: everything its telling is written from, in the order it is told
  function scene(st, at) {
    at = at == null ? st.at : at;
    const c = camp(st), w = world(st), key = 'scene ' + at;
    if (draws[key]) return draws[key];
    const zi = at % c.zones.length, z = c.zones[zi], e = c.chain[at], b = beastOf(z);
    const row = T.place[ixOf(TAB.where_they_live, r => r.ground === z.ground)] || T.place_other;
    const pl = row.kinds[S.draw(st.seed, 'tell zone ' + (zi + 1) + ' feature', row.kinds.length)];      // one feature of the list, the same at every visit
    const sc = { n: at + 1, of: c.chain.length, zi: zi, zone: z.name ? z.name.name : 'this place', meaning: z.name ? firstPart(z.name.meaning) : 'a place', noun: pl.noun, at: pl.at,
      beast: b ? b.kind : 'beast', matter: w.matter, Matter: w.Matter, things: w.things, rounds: ROUNDS, objective: e.objective, pressure: e.pressure, back: at >= c.zones.length };
    // the rumour of the zone names another tenant of the table: it is said again in plain words
    const said = String(z.rumour_that_is_wrong || ''), ri = ixOf(TAB.where_they_live, r => said.indexOf(lowerFirst(r.tenant)) >= 0);
    sc.rumour = (T.rumour.said && T.rumour.said[ri]) || '';
    sc.arrive = fill(pickOf(st, 'arrive', T.arrive, at), sc);
    sc.place = fill(pickOf(st, 'place ' + pl.noun, pl.is, zi), sc);
    sc.weather = pickOf(st, 'weather here', w.weather.here, at);
    sc.mood = pickOf(st, 'mood ' + z.tone, T.mood[z.tone], at);
    sc.who = fill(pickOf(st, 'who ' + sc.beast, T.who[sc.beast] || T.who_other, at), sc);
    sc.want = fill(pickOf(st, 'want ' + e.objective, T.want[e.objective] || T.want_other, at), sc);
    sc.block = fill(pickOf(st, 'block ' + e.pressure, T.block[e.pressure] || T.block_other, at), sc);
    const acts = T.act[e.objective] || T.act_other; sc.acts = {};
    for (const wy of WAYS) sc.acts[wy] = fill(pickOf(st, 'act ' + e.objective + ' ' + wy, acts[wy] || T.act_other[wy], at), sc);
    sc.sayingOf = ['beast', 'objective', 'pressure'][S.draw(st.seed, 'tell saying of ' + (at + 1), 3)];
    const sl = sc.sayingOf === 'beast' ? T.saying.beast[sc.beast] : sc.sayingOf === 'objective' ? T.saying.objective[e.objective] : T.saying.pressure[e.pressure];
    sc.saying = fill(pickOf(st, 'saying ' + sc.sayingOf + ' ' + (sc.sayingOf === 'beast' ? sc.beast : sc.sayingOf === 'objective' ? e.objective : e.pressure), sl, at), sc);
    return (draws[key] = sc);
  }
  function vars(st) {                             // the words of the scene, with the clock: for the lines of the clock and of the Guide
    const v = Object.assign({}, world(st));
    if (st.at < camp(st).chain.length) { Object.assign(v, scene(st)); v.ticks = st.clocks[zoneIx(st)]; v.max = ticksMax(zone(st)); }
    return v;
  }
  function put(st, k, t, x) { const e = { k: k, t: t }; if (x) Object.assign(e, x); st.log.push(e); return e; }

  // ---------- the character
  function weaponDice(cls, strict) {              // the die of a weapon class with its Proficiency, from the weapon table
    const hasDie = s => /d\d/.test(String(s || ''));
    const mt = (C.weapons.mastery && C.weapons.mastery.table) || [];
    if (cls && cls !== 'Unarmed') {
      const row = mt.find(x => x.class === cls) || mt.find(x => String(x.class).indexOf(cls + '-Range, one hand') === 0);
      if (row && hasDie(row.with_proficiency)) return String(row.with_proficiency).split(' or ')[0];
      if (strict) return '';
    }
    const u = C.weapons.classes.find(x => x.class === 'Unarmed');
    const m = u && /\d*d\d+(?:\s*[-+\u2212]\s*\d+)?/.exec(u.proficiency_gives || '');
    return m ? m[0] : (strict ? '' : '0');
  }
  function weaponFor(scores) {                    // the strongest class of the weapon table these scores can hold
    const val = k => Number(scores[k]) || 0;
    const ok = needs => Object.entries(needs || {}).every(([k, v]) => /^any_of/.test(k) ? v.some(ok) : val(k) >= v);
    let best = null;
    for (const w of C.weapons.classes) if (weaponDice(w.class, true) && ok(w.needs)) best = w.class;
    return best;
  }
  function pickBest(list) {
    const out = [];
    for (const s of (Array.isArray(list) ? list : []).concat(['Strength', 'Awareness', 'Charisma'], SCORES)) if (SCORES.indexOf(s) >= 0 && out.indexOf(s) < 0 && out.length < 3) out.push(s);
    return out;
  }
  function quickScores(level, best) {             // the score points of the level, shared between the three best scores
    const sc = {}; for (const s of SCORES) sc[s] = 0;
    const b = C.budgets.table[String(level)]; let pts = b ? b.ability_scores : 0, i = 0, guard = 0;
    while (pts > 0 && guard++ < 400 && best.some(s => sc[s] < SCORE_CAP)) { const s = best[i++ % best.length]; if (sc[s] < SCORE_CAP) { sc[s]++; pts--; } }
    return sc;
  }
  function character(input) {
    let c = input && typeof input === 'object' ? input : {};
    if (c.character && typeof c.character === 'object') c = c.character;          // the file the creator downloads
    const level = lvClamp(c.level);
    const out = { name: txt(c.name) || (c.scores && typeof c.scores === 'object' ? 'Your character' : 'The traveller'), level: level, scores: {}, weapon: null, absorb: 0, agi: 0, evade: 0, from: 'default' };
    if (c.scores && typeof c.scores === 'object') {
      out.from = c.from === 'quick' || c.from === 'default' ? c.from : 'table';
      for (const s of SCORES) out.scores[s] = Math.min(SCORE_CAP, Math.max(-2, Math.round(Number(c.scores[s])) || 0));
      const w = C.weapons.classes.find(x => x.class === c.weapon); out.weapon = w ? w.class : null;
      let g = null;
      if (typeof c.absorb === 'number') g = { absorb: { body: c.absorb }, agility: c.agi, evade: c.evade };
      else if (c.armour && typeof c.armour === 'object' && c.armour.absorb) g = c.armour;       // the sheet's data
      else if (typeof c.armour === 'string' && EN) { try { g = EN.armourInfo(Object.assign(EN.blank(), { level: level, armour: c.armour, shield: c.shield || null })); } catch (e) { g = null; } }
      if (g) {
        out.absorb = Math.min(30, Math.max(0, Math.round(Number(g.absorb && g.absorb.body)) || 0));
        out.agi = Math.min(0, Math.max(-10, Math.round(Number(g.agility)) || 0));
        out.evade = Math.min(10, Math.max(0, Math.round(Number(g.evade)) || 0));
      }
      if (Array.isArray(c.best)) out.best = pickBest(c.best);
    } else {
      const best = pickBest(c.best);
      out.from = Array.isArray(c.best) || txt(c.name) || c.level != null ? 'quick' : 'default';
      out.best = best; out.scores = quickScores(level, best); out.weapon = weaponFor(out.scores);
    }
    return out;
  }
  // which character the page starts with: the one chosen on the play page, else the one the table keeps in the browser, else the plain default.
  // pageText and tableText are what the browser keeps under the two keys (text, or nothing). Bad text counts as nothing.
  function pickCharacter(pageText, tableText) {
    const read = s => { if (typeof s !== 'string' || !s) return null; try { const d = JSON.parse(s); return d && typeof d === 'object' && !Array.isArray(d) ? d : null; } catch (e) { return null; } };
    const made = d => { const c = d && d.character && typeof d.character === 'object' ? d.character : d; return !!(c && typeof c === 'object' && c.scores && typeof c.scores === 'object' && !Array.isArray(c.scores)); };
    const page = read(pageText), table = read(tableText), tableOk = made(table);
    if (page) return { input: page, source: 'page', table: tableOk };
    if (tableOk) return { input: table, source: 'table', table: true };
    return { input: null, source: 'none', table: false };
  }
  const hpMaxOf = ch => Math.max(1, (10 + (ch.scores.Stamina || 0)) * ch.level);   // the rule: (10 + Stamina) for each level
  function scoreFor(ch, way) {
    let name = WAY_SCORES[way][0];
    for (const s of WAY_SCORES[way]) if ((ch.scores[s] || 0) > (ch.scores[name] || 0)) name = s;
    const value = ch.scores[name] || 0;
    return { name: name, value: value, bonus: Math.min(value, ceiling(ch.level)) };
  }
  function answerOf(ch) {
    const ev = (ch.scores.Agility || 0) + (ch.agi || 0) + (ch.evade || 0), ab = ch.absorb || 0;
    const a = ab > ev ? { name: 'Absorb', number: ab } : { name: 'Evade', number: ev };
    a.bonus = Math.min(a.number, ceiling(ch.level)); return a;
  }
  function beastAnswer(b) {
    const ab = num(b.Absorb), ev = num(b.Evade);
    return ev != null && (ab == null || ev > ab) ? { name: 'Evade', number: ev } : { name: 'Absorb', number: ab == null ? 0 : ab };
  }
  function sheetLine(ch) {
    const f = scoreFor(ch, 'force'), w = scoreFor(ch, 'wits'), s = scoreFor(ch, 'words'), a = answerOf(ch);
    return 'You play ' + ch.name + ', level ' + ch.level + ': ' + hpMaxOf(ch) + ' Hit Points, ceiling ' + plus(ceiling(ch.level)) +
      '. By force: ' + f.name + ' ' + plus(f.bonus) + '. By wits: ' + w.name + ' ' + plus(w.bonus) + '. By words: ' + s.name + ' ' + plus(s.bonus) +
      '. Weapon: ' + (ch.weapon ? ch.weapon : 'none, unarmed') + ' (' + weaponDice(ch.weapon) + '). You answer a blow with ' + a.name + ' ' + plus(a.bonus) + '.';
  }

  // ---------- the dice: every die is written into the step that rolled it
  function die(st, rng, sides) {
    let v;
    if (FEED) { if (!FEED.length) throw new Error('the saved dice run out'); v = Number(FEED.pop()); }
    else v = 1 + Math.floor(rng() * sides);
    if (!(v >= 1)) v = 1; if (v > sides) v = sides; v = Math.floor(v);
    st.steps[st.steps.length - 1].d.push(v);
    return v;
  }
  // one roll-off by the roll helper of the table (ceilings, the 33 cap, naturals, ties to the answer): the dice are ours
  function rollOff(st, rng, a, d) {
    const hand = () => ({ get length() { return 1; }, pop: () => die(st, rng, 20) });
    return X.rollOff(Object.assign({}, a, { deck: hand() }), Object.assign({}, d, { deck: hand() }), 'cards');
  }
  // the numbers of each roll, built in one place: for the roll itself and for the Guide
  function waySpec(st, way, n, full) { const z = zone(st), sc = scoreFor(st.char, way); return [{ level: st.char.level, number: sc.value, attackNo: n, dis: !!full }, { level: z.level, number: ceiling(z.level), answer: 'Absorb' }]; }
  function blowSpec(st, n, full) { const b = beastOf(zone(st)), sc = scoreFor(st.char, 'force'), ans = beastAnswer(b); return [{ level: st.char.level, number: sc.value, attackNo: n, dis: !!full }, { level: b.level, number: ans.number, answer: 'Absorb' }]; }
  function foeSpec(st, guard, full) { const b = beastOf(zone(st)), mine = answerOf(st.char); return [{ level: b.level, number: num(b.Attack) || 0, dis: !!guard }, { level: st.char.level, number: mine.number, answer: 'Absorb', dis: !!full }]; }
  function rollExpr(st, rng, expr) {              // "2d6+3", "d8", "d6 + d8", "d4 - 1"
    const dice = []; let total = 0, m;
    const s = String(expr).replace(/\s+/g, '').replace(/\u2212/g, '-'), re = /([+-]?)(?:(\d*)d(\d+)|(\d+))/g;
    while ((m = re.exec(s))) {
      const sg = m[1] === '-' ? -1 : 1;
      if (m[3]) { const k = m[2] ? Number(m[2]) : 1; for (let i = 0; i < k; i++) { const v = die(st, rng, Number(m[3])); dice.push(v); total += sg * v; } }
      else total += sg * Number(m[4]);
    }
    return { dice: dice, total: total };
  }
  function sideView(p, name, what) { return { name: name, what: what, dice: p.dice.slice(), die: p.die, num: p.num, step: p.step, adv: p.adv, total: p.total }; }
  function sideText(s) {
    return s.name + ' (' + s.what + '): ' + (s.dice.length > 1 ? s.dice.join(' and ') + ', keep ' + s.die : s.die) + ' ' + (s.num < 0 ? '\u2212' : '+') + ' ' + Math.abs(s.num) +
      (s.step ? ' ' + (s.step < 0 ? '\u2212' : '+') + ' ' + Math.abs(s.step) : '') + ' = ' + s.total;
  }
  function putRoll(st, r, aName, aWhat, bName, bWhat) {
    const a = sideView(r.attack, aName, aWhat), b = sideView(r.answer, bName, bWhat);
    put(st, 'roll', sideText(a) + '. ' + sideText(b) + '. ' + upperFirst(r.why) + '.', { a: a, b: b, win: r.win === 'attack' ? 'a' : 'b', why: r.why });
  }

  // ---------- the Guide: it explains and counts; it never changes a roll or the game
  const fixedDie = k => ({ get length() { return 1; }, pop: () => k });
  const weight = (k, adv) => adv === 0 ? 1 : adv < 0 ? 41 - 2 * k : 2 * k - 1;      // one die; the lower of two; the higher of two
  let oddsMemo = {}, oddsKept = 0;
  function odds(spec) {                           // every pair of dice, judged by the roll helper itself: exact counts
    const key = JSON.stringify(spec);
    if (oddsMemo[key]) return oddsMemo[key];
    let win = 0, clean = 0, of = 0;
    for (let k = 1; k <= 20; k++) for (let j = 1; j <= 20; j++) {
      const r = X.rollOff(Object.assign({}, spec[0], { deck: fixedDie(k) }), Object.assign({}, spec[1], { deck: fixedDie(j) }), 'cards');
      const w = weight(k, r.attack.adv) * weight(j, r.answer.adv);
      of += w; if (r.win === 'attack') { win += w; if (r.attack.total - r.answer.total >= OPEN) clean += w; }
    }
    if (++oddsKept > 3000) { oddsMemo = {}; oddsKept = 0; }
    return (oddsMemo[key] = { win: win, clean: clean, of: of });
  }
  function pct(n, of) {                           // two decimals; when they cannot say it exactly, the count follows
    const s = String(Math.round(n * 10000 / of) / 100) + '%';
    return (n * 10000) % of === 0 ? s : s + ' (' + n + ' in ' + of + ')';
  }
  function needDie(spec, otherDie, youAct) {      // the lowest die of yours that wins, the other die being what it was
    for (let k = 1; k <= 20; k++) {
      const r = X.rollOff(Object.assign({}, spec[0], { deck: fixedDie(youAct ? k : otherDie) }), Object.assign({}, spec[1], { deck: fixedDie(youAct ? otherDie : k) }), 'cards');
      if ((r.win === 'attack') === youAct) return k;
    }
    return null;
  }
  function diceMax(expr) {                        // the most a damage expression can give
    let t = 0, m; const s = String(expr).replace(/\s+/g, '').replace(/\u2212/g, '-'), re = /([+-]?)(?:(\d*)d(\d+)|(\d+))/g;
    while ((m = re.exec(s))) { const sg = m[1] === '-' ? -1 : 1, k = m[2] ? Number(m[2]) : 1; if (m[3]) t += sg > 0 ? k * Number(m[3]) : -k; else t += sg * Number(m[4]); }
    return Math.max(0, t);
  }
  function gsay(st, kind, v) { const list = G[kind]; if (!list || !list.length) return ''; return fill(list[S.draw(st.seed, 'guide ' + kind + ' ' + st.steps.length, list.length)], v); }
  function gput(st, kind, v, x) { if (!st.guide) return; const t = gsay(st, kind, v); if (t) put(st, 'guide', t, Object.assign({ g: kind }, x)); }
  function gfirst(st, key, v) {                   // a rule, the first time it shows: once a game
    if (!st.guide || (st.seen && st.seen[key])) return;
    const t = gsay(st, 'first_' + key, Object.assign({ open: OPEN, rounds: ROUNDS }, v)); if (!t) return;
    if (!st.seen) st.seen = {}; st.seen[key] = 1; put(st, 'guide', t, { g: 'first_' + key });
  }
  function gwhy(st, r, spec, youAct) {            // after a roll: what you needed on the die
    if (!st.guide) return;
    const me = youAct ? r.attack : r.answer, other = youAct ? r.answer : r.attack, need = needDie(spec, other.die, youAct), b = beastOf(zone(st));
    const v = { need: need, beast: b ? b.kind : 'beast', die: me.die + (me.dice.length > 1 ? (me.adv < 0 ? ', the lower of your two dice' : ', the higher of your two dice') : '') };
    let kind;
    if (youAct) kind = need == null ? 'why_foe20' : need >= 20 ? 'why_only20' : need <= 2 ? 'why_any' : 'why_need';
    else kind = need === 1 ? (other.die === 1 ? 'hold_any' : 'hold_easy') : need >= 20 ? 'hold_only20' : 'hold_need';
    gput(st, kind, v, { need: need, you: youAct ? 'act' : 'answer' });
    if (r.attack.die === 1) gfirst(st, 'nat1', v);
    if (r.attack.die === 20 || r.answer.die === 20) gfirst(st, 'nat20', v);
  }
  const better = (a, b) => a.win * b.of - b.win * a.of;        // above 0: a is the better chance
  function advice(st) {                           // one line, by the stated rules of the Guide
    if (!st.guide || st.phase === 'end' || st.at >= camp(st).chain.length) return '';
    const z = zone(st), b = beastOf(z), v = vars(st), full = clockFull(st);
    if (st.phase === 'fight') {
      if (!st.fight || !st.beast || !b) return '';
      const f = st.fight, hit = odds(blowSpec(st, st.used.force, full)), foe = odds(foeSpec(st, false, full));
      v.maxdmg = diceMax(b.damage); v.hp = st.hp; v.hit = pct(hit.win, hit.of); v.foe = pct(foe.win, foe.of);
      if (v.maxdmg >= st.hp) return gsay(st, 'adv_fight_flee', v);
      const ahead = (f.foe0 - st.beast.hp) * st.hpMax > (f.hp0 - st.hp) * st.beast.max;
      return gsay(st, f.round >= ROUNDS && ahead ? 'adv_fight_guard' : 'adv_fight_attack', v);
    }
    const ow = odds(waySpec(st, 'wits', st.used.wits + 1, full)), od = odds(waySpec(st, 'words', st.used.words + 1, full)), cmp = better(ow, od), out = [];
    if (cmp === 0 && st.used.wits === st.used.words) { v.pct = pct(ow.win, ow.of); out.push(gsay(st, 'adv_tie', v)); }
    else {
      const best = cmp > 0 || (cmp === 0 && st.used.wits < st.used.words) ? 'wits' : 'words', o = best === 'wits' ? ow : od;
      v.way = best; v.pct = pct(o.win, o.of); out.push(gsay(st, 'adv_best', v));
      if (st.used[best] > 0) out.push(gsay(st, 'adv_used', v));
    }
    if (b && st.beast) {
      v.maxdmg = diceMax(b.damage); v.hp = st.hp;
      if (v.maxdmg >= st.hp) out.push(gsay(st, 'adv_force_deadly', v));
      if (st.clocks[zoneIx(st)] >= WARN_AT) out.push(gsay(st, 'adv_force_tick', v));
    }
    return out.filter(Boolean).join(' ');
  }
  function setGuide(st, on) { st.guide = !!on; if (!st.seen) st.seen = {}; return st; }

  // ---------- the clock of a zone
  function tick(st, kind) {
    const zi = zoneIx(st), max = ticksMax(zone(st)), before = st.clocks[zi], v = vars(st), k = st.at + st.tries + (st.fight ? st.fight.round : 0);
    if (before >= max) { put(st, 'num', 'The clock is already full: ' + max + ' of ' + max + '.'); return; }
    st.clocks[zi] = before + 1;
    put(st, 'text', fill(pickOf(st, 'clock ' + kind, T.clock[kind], k), v));
    put(st, 'num', 'Clock: ' + st.clocks[zi] + ' of ' + max + '.');
    gfirst(st, 'clock', Object.assign({}, v, { ticks: st.clocks[zi] }));
    if (st.clocks[zi] >= max) { st.came[zi] = true; put(st, 'text', fill(pickOf(st, 'clock hazard', T.clock.hazard, k), v)); gfirst(st, 'hazard', v); }
    else if (st.clocks[zi] === WARN_AT && before < WARN_AT) {
      put(st, 'text', fill(pickOf(st, 'clock warn', T.clock.warn, k), v) + (st.safeTold ? '' : ' ' + fill(pickOf(st, 'safe warn', T.safe.warn, k), v)));
      st.safeTold = true;                          // the safe corner: told when the place warns (or on arrival when you are hurt), once an encounter
    }
  }
  const clockFull = st => st.clocks[zoneIx(st)] >= ticksMax(zone(st));

  // ---------- the tale
  function opening(st) {
    const c = camp(st), w = world(st), join = a => a.filter(Boolean).join(' ');
    put(st, 'title', 'The campaign of the seed \u201c' + st.seed + '\u201d');
    put(st, 'text', join(['This is the ' + c.era + '.', c.look ? pickOf(st, 'look', T.look[c.look.tone], 0) : '', pickOf(st, 'arch', w.arch.land, 0)]));
    put(st, 'text', join([pickOf(st, 'weather land', w.weather.land, 0), c.ground ? pickOf(st, 'soil', T.soil[c.ground.ground], 0) : '']));
    put(st, 'text', join([fill(pickOf(st, 'people', T.people, 0), w), c.alignment ? pickOf(st, 'order', T.order[c.alignment.order], 0) : '', c.alignment ? pickOf(st, 'heart', T.heart[c.alignment.heart], 0) : '']));
    if (c.history) {
      const hi = ixOf(TAB.history_d20, e => e.what === c.history.what); let d = String(c.history.detail || ''), hs = pickOf(st, 'history', T.history[hi] || T.history_other, 0);
      if (hi === 0) d = d.replace(/^an? /i, '');
      if (/\{detail\}/.test(hs) && !d) hs = pickOf(st, 'history plain', T.history_other, 0);
      put(st, 'text', fill(hs, { detail: d }));
    }
    const si = (TAB.start_area || []).indexOf(c.start_area), ti = ixOf(TAB.campaign_tone, x => !!c.tone && x.tone === c.tone.tone);
    put(st, 'text', join(['You are ' + st.char.name.replace(/^The /, 'the ') + '.', pickOf(st, 'start', T.start[si] || T.start_other, 0),
      c.start_name ? fill(pickOf(st, 'start name', T.start_name, 0), { start: c.start_name.name, startmeaning: firstPart(c.start_name.meaning) }) : '']));
    put(st, 'text', join([pickOf(st, 'hook event', w.hook.event, 0), fill(pickOf(st, 'hook close', T.hook_close, 0), w), pickOf(st, 'tone', T.tone[ti], 0)]), { part: 'hook' });
    put(st, 'num', sheetLine(st.char));
  }
  function beastLine(b) {
    return b.kind + ', level ' + b.level + ': Attack ' + b.Attack + ', damage ' + b.damage + ', Absorb ' + b.Absorb + ', Evade ' + b.Evade + ', ' + b.HP + ' Hit Points, move ' + b.move + '.';
  }
  function thread(st) {                           // what the last encounter left: told first in the next one
    const c = camp(st), last = st.results[st.results.length - 1], pz = c.zones[last.zone], pb = beastOf(pz), k = st.at;
    const v = { prev: pz && pz.name ? pz.name.name : 'the last place', pbeast: pb ? pb.kind : 'beast' }, key = last.won ? last.way : 'lost';
    const out = [fill(pickOf(st, 'thread ' + key, T.thread[key], k), v)];
    if (!last.won && last.fled) out.push(fill(pickOf(st, 'thread fled', T.thread.fled, k), v));
    if (st.hp * 2 < st.hpMax) out.push(fill(pickOf(st, 'thread badly', T.thread.badly, k), v));
    else if (last.hurt) out.push(fill(pickOf(st, 'thread hurt', T.thread.hurt, k), v));
    if (st.clocks[last.zone] >= WARN_AT) out.push(fill(pickOf(st, 'thread awake', T.thread.awake, k), v));
    return { text: out.join(' '), ref: { zone: v.prev, won: !!last.won, way: last.won ? last.way : null } };
  }
  function arrive(st) {
    const c = camp(st), z = zone(st), zi = zoneIx(st), b = beastOf(z), sc = scene(st), w = world(st), k = st.at;
    st.phase = 'choose'; st.tries = 0; st.used = { force: 0, wits: 0, words: 0 }; st.fight = null; st.fledHere = 0; st.hpIn = st.hp; st.safeTold = false; st.lastWay = null;
    st.beast = b ? { hp: Math.max(1, num(b.HP) || 1), max: Math.max(1, num(b.HP) || 1) } : null;
    put(st, 'head', 'Encounter ' + sc.n + ' of ' + sc.of + ': ' + sc.zone);
    if (st.at > 0 && st.results.length) { const th = thread(st); put(st, 'text', th.text, { part: 'thread', thread: th.ref }); }
    if (!st.twist && (st.twistDue || st.at === c.chain.length - 2)) {          // the catalyst of the campaign enters as an event
      st.twist = true; put(st, 'text', pickOf(st, 'catalyst', T.catalyst[(TAB.catalysts || []).indexOf(c.catalyst)] || T.catalyst_other, k), { part: 'catalyst' });
    }
    const who = [];
    if (sc.back) {                                // the road comes back: what is different now, not the description again
      const was = st.results.filter(r => r.zone === zi).pop(), ticks = st.clocks[zi], max = ticksMax(z), ci = ticks >= max ? T.back.clock.length - 1 : Math.min(ticks, T.back.clock.length - 2);
      const bv = Object.assign({}, sc, { way: was && was.won ? was.way : '' });
      put(st, 'text', fill(pickOf(st, 'back ' + (was && was.won ? 'won' : 'lost'), was && was.won ? T.back.won : T.back.lost, k), bv) + ' ' + pickOf(st, 'back clock ' + ci, T.back.clock[ci], k), { part: 'where' });
      who.push(fill(pickOf(st, 'back beast', was && was.won && was.way === 'force' ? T.back.beaten : T.back.there, k), sc));
    } else {
      put(st, 'text', [sc.arrive, sc.place, sc.weather, sc.mood].filter(Boolean).join(' '), { part: 'where' });
      who.push(sc.who);
    }
    if (st.at === w.rumourAt && sc.rumour && st.rumourZone == null) { who.push(fill(pickOf(st, 'rumour told', T.rumour.told, k), sc)); st.rumourZone = zi; st.rumourShown = false; }
    if (st.hp < st.hpMax) { who.push(fill(pickOf(st, 'safe hurt', T.safe.hurt, k), sc)); st.safeTold = true; }
    put(st, 'text', who.join(' '), { part: 'who' });
    put(st, 'text', sc.want + ' ' + sc.block, { part: 'want' });
    put(st, 'ask', pickOf(st, 'ways', T.ways, k) + ' By force: ' + lowerFirst(sc.acts.force) + '. By wits: ' + lowerFirst(sc.acts.wits) + '. By words: ' + lowerFirst(sc.acts.words) + '.', { part: 'ways' });
    if (sc.saying) put(st, 'saying', sc.saying, { of: sc.sayingOf });
    if (b) put(st, 'num', beastLine(b));
    put(st, 'num', 'Zone card: level ' + z.level + ', clock ' + st.clocks[zi] + ' of ' + ticksMax(z) + ', second tenant: ' + lowerFirst(z.second_tenant) + '. The ground rolls d20 ' + plus(ceiling(z.level)) + '.' +
      (clockFull(st) ? ' The clock is full here: your rolls use a disadvantage die.' : ''));
    gfirst(st, 'ways', vars(st));
  }
  function advance(st) {
    st.at++; st.fight = null; st.beast = null;
    if (st.at >= camp(st).chain.length) finish(st); else arrive(st);
  }
  function result(st, won, way, clean, fell) {
    st.results.push({ won: !!won, way: won ? way : null, clean: !!(won && clean), tries: st.tries, fled: st.fledHere || 0, fell: !!fell, zone: zoneIx(st), objective: camp(st).chain[st.at].objective,
      last: st.lastWay || way || null, hurt: st.hpIn != null && st.hp < st.hpIn });
  }
  function won(st, way, clean) {
    result(st, true, way, clean, false);
    if (st.streak.way === way) st.streak.n++; else st.streak = { way: way, n: 1 };
    if (!st.twist && st.streak.n >= 2) st.twistDue = true;      // the same way has won twice running: the catalyst is due in the next scene
    advance(st);
  }
  function lostTry(st) {
    const sc = scene(st), k = st.at + st.tries;
    if (st.tries >= TRIES) { result(st, false, null, false, false); st.streak = { way: null, n: 0 }; put(st, 'text', fill(pickOf(st, 'lost', T.lost, st.at), sc)); advance(st); }
    else { st.phase = 'choose'; put(st, 'ask', fill(pickOf(st, 'again', T.again, k), sc) + ' ' + T.tries[Math.max(0, Math.min(T.tries.length, TRIES - st.tries) - 1)]); }
  }
  function rumourCheck(st) {                      // the one rumour of the game is shown false after the first roll in its zone
    if (st.rumourZone === zoneIx(st) && st.rumourShown === false) { st.rumourShown = true; put(st, 'text', fill(pickOf(st, 'rumour wrong', T.rumour.wrong, st.at), scene(st)), { part: 'rumour' }); }
  }
  const roundLine = st => fill(T.fight.round[0], { round: st.fight.round, rounds: ROUNDS }) + ' You can strike, guard or run.';

  // ---------- the three ways, each named as an act in the scene
  function ways(st) {
    if (st.phase === 'choose') {
      const z = zone(st), b = beastOf(z), full = clockFull(st), sn = scene(st);
      return WAYS.map(w => {
        const sc = scoreFor(st.char, w), n = st.used[w] + 1, rep = X.repeat(n, false, false), fight = w === 'force' && !!b && !!st.beast;
        const bits = [];
        if (fight) bits.push('a fight with the ' + b.kind + ': it has ' + st.beast.hp + ' of ' + st.beast.max + ' Hit Points and strikes for ' + b.damage + ', you have ' + st.hp + '; one tick for the noise');
        else bits.push('against the ground: d20 ' + plus(ceiling(z.level)) + (w === 'force' ? ', one tick for the noise' : ''));
        if (rep.step) bits.push('used before here: ' + plus(rep.step) + (rep.dis ? ' and a disadvantage die' : ''));
        if (full) bits.push('the clock is full: a disadvantage die');
        let g = null;
        if (st.guide) {
          const after = full || (w === 'force' && st.clocks[zoneIx(st)] + 1 >= ticksMax(z));      // force adds its tick before the first roll
          if (fight) { const h = odds(blowSpec(st, n, after)), f = odds(foeSpec(st, false, after)); g = 'Guide: a fight is several rolls. Each blow of yours lands ' + pct(h.win, h.of) + '; each blow of the ' + b.kind + ' lands ' + pct(f.win, f.of) + '.'; }
          else { const o = odds(waySpec(st, w, n, after)); g = 'Guide: ' + pct(o.win, o.of) + ' to win, ' + pct(o.clean, o.of) + ' to win clean.'; }
        }
        const mods = (rep.step ? ', ' + plus(rep.step) + ' (used before here)' : '') + (full || rep.dis ? ', two dice, the lower kept' : '');
        return { id: w, name: WAY_NAME[w], score: sc.name, bonus: sc.bonus, use: n, step: rep.step, dis: full || rep.dis, fight: fight, act: sn.acts[w] + '.',
          label: WAY_NAME[w] + ': ' + sc.name + ' ' + plus(sc.bonus) + mods, warn: fight && diceMax(b.damage) >= st.hp ? 'One good blow from the ' + b.kind + ' could finish you.' : '',
          detail: upperFirst(bits.join('; ')) + '.', guide: g };
      });
    }
    if (st.phase === 'fight') {
      const b = beastOf(zone(st)), sc = scoreFor(st.char, 'force'), a = answerOf(st.char), rep = X.repeat(st.used.force, false, false), full = clockFull(st);
      let g = [null, null, null];
      if (st.guide) {
        const h = odds(blowSpec(st, st.used.force, full)), f0 = odds(foeSpec(st, false, full)), f1 = odds(foeSpec(st, true, full));
        g = ['Guide: your blow lands ' + pct(h.win, h.of) + '; then its blow lands ' + pct(f0.win, f0.of) + '.', 'Guide: its blow lands ' + pct(f1.win, f1.of) + ' instead of ' + pct(f0.win, f0.of) + '.', 'Guide: it always works. One tick, and this try is spent.'];
      }
      const mods = (rep.step ? ', ' + plus(rep.step) + ' (used before here)' : '') + (full || rep.dis ? ', two dice, the lower kept' : '');
      return [
        { id: 'attack', name: 'Attack', score: sc.name, bonus: sc.bonus, act: 'Strike the ' + b.kind + '.', label: 'Attack: ' + sc.name + ' ' + plus(sc.bonus) + mods, warn: '',
          detail: 'Your blow (' + weaponDice(st.char.weapon) + ' ' + plus(sc.bonus) + '), then the blow of the ' + b.kind + '.', guide: g[0] },
        { id: 'guard', name: 'Guard', score: a.name, bonus: a.bonus, act: 'Guard against the ' + b.kind + '.', label: 'Guard: ' + a.name + ' ' + plus(a.bonus) + (full ? ', two dice, the lower kept' : ''), warn: '',
          detail: 'No blow from you. The blow of the ' + b.kind + ' rolls with a disadvantage die.', guide: g[1] },
        { id: 'flee', name: 'Flee', score: '', bonus: 0, act: 'Run from the fight.', label: 'Flee: it always works', warn: '', detail: 'It costs a tick and this try.', guide: g[2] }
      ];
    }
    return [];
  }
  function choose(st, way, rng) {
    if (st.phase !== 'choose') throw new Error('there is no obstacle to choose a way past');
    if (WAYS.indexOf(way) < 0) throw new Error('unknown way: ' + way);
    rng = rng || RNGS.get(st) || Math.random;
    const z = zone(st), b = beastOf(z), sc = scoreFor(st.char, way), sn = scene(st), act = sn.acts[way], obj = sn.objective;
    st.steps.push({ c: way, d: [] });
    st.used[way]++; st.tries++; st.lastWay = way;
    const v = vars(st); v.score = sc.name;
    put(st, 'you', WAY_NAME[way] + (st.used[way] > 1 ? ', again' : '') + ': ' + lowerFirst(act) + '.');
    if (st.used[way] > 1) gfirst(st, 'again', v);
    if (way === 'force' && b && st.beast) {
      st.phase = 'fight'; st.fight = { round: 1, hp0: st.hp, foe0: st.beast.hp };
      put(st, 'text', fill(pickOf(st, 'fight start', T.fight.start, st.at + st.tries), sn));
      tick(st, 'loud');
      gfirst(st, 'fight', v);
      put(st, 'ask', roundLine(st));
      return st;
    }
    if (way === 'force') tick(st, 'loud');
    const spec = waySpec(st, way, st.used[way], clockFull(st));
    const r = rollOff(st, rng, spec[0], spec[1]);
    const win = r.win === 'attack', clean = win && (r.attack.total - r.answer.total) >= OPEN;
    putRoll(st, r, 'You', sc.name, 'The ground', 'ceiling of level ' + z.level);
    gwhy(st, r, spec, true);
    if (win) {
      put(st, 'text', 'You ' + lowerFirst(act) + '. ' + pickOf(st, 'done ' + obj, T.done[obj] || T.done_other, st.at) + (clean ? ' ' + fill(pickOf(st, 'clean ' + way, T.clean[way], st.at), sn) : ''), { part: 'win' });
      if (clean) gfirst(st, 'clean', v);
      if (clean && way !== 'force' && st.clocks[zoneIx(st)] > 0) {
        st.clocks[zoneIx(st)]--; put(st, 'text', fill(pickOf(st, 'clock calm', T.clock.calm, st.at), sn)); put(st, 'num', 'Clock: ' + st.clocks[zoneIx(st)] + ' of ' + ticksMax(z) + '.');
      }
      rumourCheck(st);
      won(st, way, clean);
    } else {
      put(st, 'text', 'You try to ' + lowerFirst(act) + '. ' + pickOf(st, 'fail ' + way, T.fail[way], st.at + st.tries), { part: 'loss' });
      tick(st, 'tick');
      rumourCheck(st);
      lostTry(st);
    }
    return st;
  }

  // ---------- a fight, in a plain first form
  function fightAct(st, act, rng) {
    if (st.phase !== 'fight' || !st.fight || !st.beast) throw new Error('no fight is on');
    if (ACTS.indexOf(act) < 0) throw new Error('unknown act: ' + act);
    rng = rng || RNGS.get(st) || Math.random;
    const z = zone(st), b = beastOf(z), f = st.fight, v = vars(st), sc = scoreFor(st.char, 'force'), sn = scene(st), obj = sn.objective, k = st.at + st.tries + f.round;
    const said = (kind, x) => fill(pickOf(st, 'fight ' + kind, T.fight[kind], k), Object.assign({}, sn, x)), done = () => pickOf(st, 'done ' + obj, T.done[obj] || T.done_other, st.at);
    st.steps.push({ c: act, d: [] });
    put(st, 'you', { attack: 'Strike the ' + b.kind + '.', guard: 'Guard against the ' + b.kind + '.', flee: 'Run from the fight.' }[act]);
    if (act === 'flee') {
      st.fled++; st.fledHere++;
      put(st, 'text', said('flee'));
      tick(st, 'tick'); st.fight = null; rumourCheck(st); lostTry(st);
      return st;
    }
    if (act === 'attack') {
      const ans = beastAnswer(b), spec = blowSpec(st, st.used.force, clockFull(st));
      const r = rollOff(st, rng, spec[0], spec[1]);
      putRoll(st, r, 'You', sc.name, 'The ' + b.kind, ans.name);
      gwhy(st, r, spec, true);
      if (r.win === 'attack') {
        const d = rollExpr(st, rng, weaponDice(st.char.weapon)), dmg = Math.max(0, d.total + r.attack.num);
        st.beast.hp = Math.max(0, st.beast.hp - dmg);
        put(st, 'text', said('hit', { dmg: dmg }));
        put(st, 'num', 'Damage: ' + weaponDice(st.char.weapon) + ' ' + plus(r.attack.num) + ' = ' + dmg + (d.dice.length ? ' (dice: ' + d.dice.join(', ') + ')' : '') + '. The ' + b.kind + ': ' + st.beast.hp + ' of ' + st.beast.max + ' Hit Points.');
        if (st.beast.hp <= 0) {
          put(st, 'text', said('foe_down') + ' ' + done(), { part: 'win' });
          if ((r.attack.total - r.answer.total) >= OPEN) gfirst(st, 'clean', v);
          st.fight = null; rumourCheck(st); won(st, 'force', (r.attack.total - r.answer.total) >= OPEN);
          return st;
        }
      } else put(st, 'text', said('miss'));
    } else put(st, 'text', said('guard'));
    // the blow of the beast
    const mine = answerOf(st.char), spec2 = foeSpec(st, act === 'guard', clockFull(st));
    const r2 = rollOff(st, rng, spec2[0], spec2[1]);
    putRoll(st, r2, 'The ' + b.kind, 'Attack', 'You', mine.name);
    gwhy(st, r2, spec2, false);
    if (r2.win === 'attack') {
      const d2 = rollExpr(st, rng, b.damage), dmg2 = Math.max(0, d2.total);
      st.hp = Math.max(0, st.hp - dmg2);
      put(st, 'text', said('foe_hit', { dmg: dmg2 }));
      put(st, 'num', 'Damage: ' + b.damage + ' = ' + dmg2 + (d2.dice.length ? ' (dice: ' + d2.dice.join(', ') + ')' : '') + '. You: ' + st.hp + ' of ' + st.hpMax + ' Hit Points.');
    } else put(st, 'text', said('foe_miss'));
    if (st.hp <= 0) {
      put(st, 'text', said('down'));
      result(st, false, null, false, true); st.fight = null; finish(st);
      return st;
    }
    f.round++;
    if (f.round > ROUNDS) {
      const foeLost = f.foe0 - st.beast.hp, meLost = f.hp0 - st.hp;
      const yields = foeLost * st.hpMax > meLost * st.beast.max;   // the larger share of its own Hit Points
      put(st, 'text', said(yields ? 'foe_yields' : 'you_yield') + (yields ? ' ' + done() : ''), { part: yields ? 'win' : 'loss' });
      put(st, 'num', 'After ' + ROUNDS + ' rounds: the ' + b.kind + ' lost ' + foeLost + ' of ' + st.beast.max + ' Hit Points, you lost ' + meLost + ' of ' + st.hpMax + '.');
      st.fight = null; rumourCheck(st);
      if (yields) won(st, 'force', false); else { tick(st, 'tick'); lostTry(st); }
      return st;
    }
    rumourCheck(st);
    put(st, 'ask', roundLine(st));
    return st;
  }
  function act(st, id, rng) { return st.phase === 'fight' ? fightAct(st, id, rng) : choose(st, id, rng); }

  // ---------- the ending: one of eight, by the stated rules
  function finish(st) {
    const c = camp(st), n = c.chain.length, res = st.results, held = res.filter(r => r.won), wonN = held.length, dead = st.hp <= 0;
    const by = { force: 0, wits: 0, words: 0 }; held.forEach(r => { by[r.way]++; });
    const lastR = res.length >= n ? res[n - 1] : null, lastWon = !!(lastR && lastR.won), cameAny = st.came.some(Boolean);
    let kind, rule;
    if (dead) { kind = wonN >= 3 ? 'sacrifice' : 'defeat'; rule = 1; }
    else if (wonN < 2) { kind = st.fled > 0 ? 'escape' : 'defeat'; rule = 2; }
    else if (!lastWon) { kind = lastR && lastR.fled ? 'escape' : 'uncertain survival'; rule = 3; }
    else if (cameAny) { kind = 'transformation'; rule = 4; }
    else if (st.hp * 2 < st.hpMax) { kind = 'sacrifice'; rule = 5; }
    else if (wonN >= 3) {
      const top = Math.max(by.force, by.wits, by.words); let way = null;
      for (let i = held.length - 1; i >= 0 && !way; i--) if (by[held[i].way] === top) way = held[i].way;
      kind = { force: 'triumph', wits: 'revelation', words: 'negotiation' }[way]; rule = 6;
    } else { kind = 'uncertain survival'; rule = 7; }
    st.phase = 'end'; st.fight = null;
    const w = world(st), v = Object.assign({}, w, { won: wonN, of: n });
    // two moments of this game are recalled: the best one, and the latest (or, if they are the same, a failure)
    const moment = i => {
      const r = res[i], sc = scene(st, i), way = r.won ? r.way : r.last, key = r.fell ? 'fell' : r.won ? 'held' : 'lost';
      const text = !way && !r.fell ? 'In ' + sc.zone + (r.won ? ' you held your task.' : ' you failed.') : fill(pickOf(st, 'recall ' + key, T.recall[key], i), { zone: sc.zone, act: way ? lowerFirst(sc.acts[way]) : '', beast: sc.beast });
      return { i: i, zone: sc.zone, text: text };
    };
    let m1 = res.findIndex(r => r.won && r.clean); if (m1 < 0) m1 = res.findIndex(r => r.won); if (m1 < 0) m1 = 0;
    let m2 = res.length - 1; if (m2 === m1) m2 = res.findIndex((r, i) => i !== m1 && !r.won); if (m2 < 0) m2 = res.findIndex((r, i) => i !== m1);
    const moments = (res.length ? [m1].concat(m2 >= 0 && m2 !== m1 ? [m2] : []) : []).sort((x, y) => x - y).map(moment);
    const parts = WAYS.filter(x => by[x]).map(x => WAY_NAME[x].toLowerCase() + ' ' + by[x]);
    const list = res.map((r, i) => (i + 1) + '. ' + r.objective + ' in ' + scene(st, i).zone + ': ' + (r.won ? 'held ' + WAY_NAME[r.way].toLowerCase() + (r.clean ? ', clean' : '') : r.fell ? 'you fell' : 'lost') + (r.fled ? ' (fled ' + times(r.fled) + ')' : '') + '.');
    const filled = c.zones.filter((z, i) => st.came[i]).map(z => z.name ? z.name.name : 'a zone');
    const sum = 'You held ' + wonN + ' of the ' + n + ' objectives' + (parts.length ? ' (' + parts.join(', ') + ')' : '') + '. ' + list.join(' ') +
      (st.fled ? ' You fled ' + times(st.fled) + '.' : '') + ' Hit Points at the end: ' + st.hp + ' of ' + st.hpMax + '.' +
      (filled.length ? ' A clock filled in ' + filled.join(' and ') + '.' : '');
    st.end = { kind: kind, rule: rule, why: ENDING_RULES[rule - 1] };
    put(st, 'head', 'The ending: ' + kind);
    put(st, 'end', [fill(pickOf(st, 'end ' + kind, T.end[kind], 0), v)].concat(moments.map(m => m.text), [fill(pickOf(st, 'tally', T.tally, 0), v)]).join(' '), { kind: kind, moments: moments.map(m => m.zone) });
    put(st, 'num', sum);
    put(st, 'num', 'Why this ending (rule ' + rule + ' of ' + ENDING_RULES.length + '): ' + ENDING_RULES[rule - 1]);
    return st;
  }

  // ---------- a game
  function newGame(seed, input, rng, opt) {
    seed = String(seed == null ? '' : seed); if (seed === '') seed = '0';   // the seed is kept as typed, like the campaign page
    const ch = character(input);
    const st = { v: SAVE_V, seed: seed, char: ch, hpMax: hpMaxOf(ch), hp: hpMaxOf(ch), at: 0, phase: 'choose', tries: 0, used: { force: 0, wits: 0, words: 0 },
      clocks: [], came: [], beast: null, fight: null, fledHere: 0, results: [], fled: 0, streak: { way: null, n: 0 }, twist: false, told: {}, log: [], steps: [], end: null,
      guide: !!(opt && opt.guide), seen: {}, hpIn: null, safeTold: false, lastWay: null, twistDue: false, rumourZone: null, rumourShown: false };
    const c = camp(st);
    if (!c.zones || !c.zones.length || !c.chain || !c.chain.length) throw new Error('the campaign of this seed has no zones or no chain');
    st.clocks = c.zones.map(() => 0); st.came = c.zones.map(() => false);
    if (rng) RNGS.set(st, rng);
    opening(st); arrive(st);
    return st;
  }
  const done = st => st.phase === 'end';
  const ending = st => (st.end ? Object.assign({}, st.end) : null);
  // the tale as lines of text: the numbers only when asked for (opt.numbers), the Guide only when it is on
  const tell = (st, opt) => st.log.filter(e => (e.k !== 'guide' || st.guide) && ((e.k !== 'num' && e.k !== 'fact') || !!(opt && opt.numbers))).map(e => (e.k === 'guide' ? 'Guide: ' : '') + e.t).filter(e => e && e !== 'Guide: ');
  function status(st) {
    const c = camp(st), zi = Math.min(st.at, c.chain.length - 1) % c.zones.length, z = c.zones[zi];   // after the last encounter: its zone
    return { hp: st.hp, hpMax: st.hpMax, clock: st.clocks[zi], ticks: ticksMax(z), encounter: Math.min(st.at + 1, c.chain.length), of: c.chain.length,
      zone: z && z.name ? z.name.name : '', phase: st.phase, tries: st.tries, triesMax: TRIES, round: st.fight ? st.fight.round : 0, rounds: ROUNDS,
      beast: st.fight && st.beast && beastOf(z) ? { kind: beastOf(z).kind, hp: st.beast.hp, max: st.beast.max } : null };
  }
  // save and load: the whole state is plain data
  const save = st => JSON.stringify(st);
  function load(text, rng) {
    const st = typeof text === 'string' ? JSON.parse(text) : text;
    if (!st || st.v !== SAVE_V || typeof st.seed !== 'string' || !st.char || !Array.isArray(st.log) || !Array.isArray(st.steps) || !Array.isArray(st.clocks)) throw new Error('this is not a saved game of this version');
    const c = camp(st);
    if (st.clocks.length !== c.zones.length) throw new Error('the saved game does not fit the campaign of its seed');
    st.guide = st.guide === true; if (!st.seen || typeof st.seen !== 'object') st.seen = {};     // a game saved before the Guide existed
    if (rng) RNGS.set(st, rng);
    return st;
  }
  // export and import: the seed, the character, the choices and the dice play the same game again
  const exportGame = st => JSON.stringify({ game: '3MC play solo', v: SAVE_V, seed: st.seed, character: st.char, steps: st.steps, guide: !!st.guide });
  function replay(saved) {
    const g = typeof saved === 'string' ? JSON.parse(saved) : saved;
    if (!g || !Array.isArray(g.steps) || g.seed == null) throw new Error('this is not an exported game');
    const none = () => { throw new Error('the saved dice run out'); };
    const st = newGame(g.seed, g.character, none, { guide: g.guide === true });
    for (const s of g.steps) {
      if (st.phase === 'end') throw new Error('the export goes on after the ending');
      FEED = (s.d || []).slice().reverse();          // read from the end: the first die rolled comes first
      try { act(st, s.c, none); if (FEED.length) throw new Error('dice left over in a step'); } finally { FEED = null; }
    }
    RNGS.delete(st);
    return st;
  }
  return { newGame: newGame, ways: ways, choose: choose, fightAct: fightAct, act: act, done: done, ending: ending, tell: tell, status: status, save: save, load: load,
    exportGame: exportGame, replay: replay, scene: scene, world: world, setGuide: setGuide, advice: advice, odds: odds, pct: pct, character: character, pickCharacter: pickCharacter, sheetLine: sheetLine, hpMaxOf: hpMaxOf, campaignOf: camp, weaponDice: weaponDice,
    WAYS: WAYS, ACTS: ACTS, ENDINGS: ENDINGS, SIMPLIFIES: SIMPLIFIES, ENDING_RULES: ENDING_RULES, GUIDE_RULES: GUIDE_RULES, TRIES: TRIES, ROUNDS: ROUNDS, OPEN: OPEN, SCORES: SCORES, VERSION: 'play solo v2, with the Guide (DRAFT)' };
}
const api = { make: make, SIMPLIFIES: SIMPLIFIES, ENDING_RULES: ENDING_RULES, GUIDE_RULES: GUIDE_RULES, ENDINGS: ENDINGS };
// in a page, with every part loaded: one ready game master
if (typeof window !== 'undefined' && window.SEED3MC && window.CAMPAIGN3MC && window.CAMPAIGN_DATA && window.RULES3MC && window.Roll3MC && window.PLAYTEXT3MC) {
  Object.assign(api, make({ seed: window.SEED3MC, campaign: window.CAMPAIGN3MC, data: window.CAMPAIGN_DATA, rules: window.RULES3MC, roll: window.Roll3MC, text: window.PLAYTEXT3MC, guide: window.PLAYGUIDE3MC || null, engine: window.Engine3MC || null }));
}
root.PLAY3MC = api;
if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
