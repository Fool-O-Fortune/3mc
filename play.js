/* 3MC - play solo: a first game master made from a seed (DRAFT). Pure game logic, no page needed.
   Needs SEED3MC, CAMPAIGN3MC, CAMPAIGN_DATA, RULES3MC, Roll3MC, PLAYTEXT3MC (Engine3MC is optional).
   Every game number is read from the rules data or from the campaign of the seed.
   What is simplified is listed in SIMPLIFIES, and shown on the page.
   A game = the seed + the character + the steps (each choice with the dice it rolled). */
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
  'By force means a fight with the first beast on the card of the zone, with its numbers as the campaign gives them. One beast at a time: "in number", the second tenant and the trick of the beast are told, not played.',
  'A fight round is one choice, not three actions: Attack, Guard or Flee. Guard: the blow of the beast that round rolls with a disadvantage die. The beast answers with the better of its Absorb and Evade. You answer with the better of Evade (Agility) and Absorb (the armour on your body, if your sheet has any). Deflect and aimed blows are not played.',
  'Your blow does the die of your weapon with its Proficiency, plus the number you attack with, the way the damage of a beast is its dice + its Attack number. No weapon, or a weapon with no die in the weapon table: unarmed. The other gifts of a weapon are not played.',
  'A fight stops before fatigue would begin. If both still stand, the one that lost the larger share of its Hit Points gives ground; on equal shares it is you.',
  'Fleeing always works and costs a tick. The beast takes no parting blow.',
  'No rest and no healing: Hit Points lost stay lost. At 0 Hit Points the game ends; the count of the dying is not played. A beast beaten in a zone is not remembered if the road comes back.',
  'The quick character: the score points of its level, from the budget table, shared between its three best scores. Aspects are not checked. It carries the strongest weapon those scores can hold by the weapon table, and no armour.',
  'The safe square, the signs and the rumour are told as the zone card gives them. None of them changes a roll.',
  'The catalyst of the campaign enters the first time the same way wins two encounters running. It is told, not played.',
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

function make(dep) {
  const S = dep.seed, CG = dep.campaign, DATA = dep.data, R = dep.rules, T = dep.text;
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

  // ---------- the telling: a named draw from the seed picks the first variant, then the variants take turns
  function fill(s, v) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] != null ? String(v[k]) : '')); }
  function say(st, kind, v) {
    const list = T[kind]; if (!list || !list.length) return '';
    camp(st);
    const dk = kind + '|' + list.length;
    if (draws[dk] == null) draws[dk] = S.draw(st.seed, 'tell ' + kind, list.length);
    const k = st.told[kind] || 0; st.told[kind] = k + 1;
    return fill(list[(draws[dk] + k) % list.length], v);
  }
  function vars(st) {
    const c = camp(st), v = { name: st.char.name };
    v.era = c.era; v.people = (c.people && c.people.people) || 'people of every kind';
    v.atone = c.tone ? article(lowerFirst(c.tone.tone)) : 'an adventure';
    if (c.look) { v.looktone = lowerFirst(c.look.tone); v.arch = c.look.architecture; }
    if (c.ground) { v.weather = lowerFirst(c.ground.weather); v.Weather = c.ground.weather; v.soil = lowerFirst(c.ground.ground); v.Soil = c.ground.ground; }
    if (c.alignment) { v.order = lowerFirst(c.alignment.order); v.heart = lowerFirst(c.alignment.heart); }
    if (c.history) v.history = lowerFirst(c.history.what) + (c.history.detail ? ' (' + c.history.detail + ')' : '');
    if (c.start_name) { v.start = c.start_name.name; v.startmeaning = c.start_name.meaning; v.startlang = c.start_name.language; }
    v.startarea = lowerFirst(noDot(c.start_area));
    if (c.plot_hook) { const f = String(c.plot_hook.family || ''); v.hook = c.plot_hook.hook; v.hookwho = /villain/i.test(f) ? 'from the villain' : /vicinity/i.test(f) ? 'from close by' : 'straight at you'; }
    v.catalyst = c.catalyst; v.rounds = ROUNDS; v.of = c.chain.length;
    if (st.at < c.chain.length) {
      const z = zone(st), b = beastOf(z);
      v.zone = z.name ? z.name.name : 'the next zone'; v.meaning = z.name ? z.name.meaning : ''; v.lang = z.name ? z.name.language : '';
      v.mood = lowerFirst(z.tone); v.ground = lowerFirst(z.ground); v.tenant = z.tenant; v.ltenant = lowerFirst(z.tenant);
      v.hold = /^An? /.test(z.tenant) ? 'holds' : 'hold'; v.signs = lowerFirst(z.signs); v.rumour = z.rumour_that_is_wrong; v.safe = z.safe_square;
      v.ticks = st.clocks[zoneIx(st)]; v.max = ticksMax(z); v.level = z.level; if (b) v.beast = b.kind;
    }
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
    const out = { name: txt(c.name) || 'The traveller', level: level, scores: {}, weapon: null, absorb: 0, agi: 0, evade: 0, from: 'default' };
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
    a.deck = hand(); d.deck = hand();
    return X.rollOff(a, d, 'cards');
  }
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

  // ---------- the clock of a zone
  function tick(st, kind) {
    const zi = zoneIx(st), max = ticksMax(zone(st)), before = st.clocks[zi], v = vars(st);
    if (before >= max) { put(st, 'fact', 'The clock is already full: ' + max + ' of ' + max + '.'); return; }
    st.clocks[zi] = before + 1;
    put(st, 'fact', say(st, kind, v) + ' Clock: ' + st.clocks[zi] + ' of ' + max + '.');
    if (st.clocks[zi] >= max) { st.came[zi] = true; put(st, 'text', say(st, 'hazard', v)); }
    else if (st.clocks[zi] === WARN_AT && before < WARN_AT) put(st, 'text', say(st, 'warn', v));
  }
  const clockFull = st => st.clocks[zoneIx(st)] >= ticksMax(zone(st));

  // ---------- the tale
  function opening(st) {
    const v = vars(st);
    put(st, 'title', 'The campaign of the seed \u201c' + st.seed + '\u201d');
    put(st, 'text', say(st, 'open_era', v) + ' ' + say(st, 'open_tone', v));
    put(st, 'text', say(st, 'open_land', v));
    put(st, 'text', say(st, 'open_history', v));
    put(st, 'text', say(st, 'open_start', v));
    put(st, 'text', say(st, 'open_hook', v));
    put(st, 'fact', sheetLine(st.char));
  }
  function beastLine(b) {
    return b.kind + ', level ' + b.level + ': Attack ' + b.Attack + ', damage ' + b.damage + ', Absorb ' + b.Absorb + ', Evade ' + b.Evade + ', ' + b.HP + ' Hit Points, move ' + b.move + '. Trick: ' + lowerFirst(b.trick) + ' (told, not played).';
  }
  function arrive(st) {
    const c = camp(st), z = zone(st), zi = zoneIx(st), e = c.chain[st.at], b = beastOf(z), v = vars(st);
    st.phase = 'choose'; st.tries = 0; st.used = { force: 0, wits: 0, words: 0 }; st.fight = null; st.fledHere = 0;
    st.beast = b ? { hp: Math.max(1, num(b.HP) || 1), max: Math.max(1, num(b.HP) || 1) } : null;
    put(st, 'head', 'Encounter ' + (st.at + 1) + ' of ' + c.chain.length + ': ' + e.component);
    put(st, 'text', say(st, 'arrival', v) + (st.at >= c.zones.length ? ' ' + say(st, 'back', v) : ''));
    put(st, 'text', say(st, 'tenant', v));
    if (b) put(st, 'fact', beastLine(b));
    put(st, 'text', say(st, 'rumour', v) + ' ' + say(st, 'safe', v));
    put(st, 'fact', 'Zone card: level ' + z.level + ', clock ' + st.clocks[zi] + ' of ' + ticksMax(z) + ', second tenant: ' + lowerFirst(z.second_tenant) + '. The ground rolls d20 ' + plus(ceiling(z.level)) + '.' +
      (clockFull(st) ? ' The clock is full here: your rolls use a disadvantage die.' : ''));
    put(st, 'text', (say(st, 'obj_' + slug(e.objective), v) || 'Your errand here: ' + lowerFirst(e.objective) + '.') + ' ' + (say(st, 'press_' + slug(e.pressure), v) || 'The pressure: ' + e.pressure + '.'));
    put(st, 'ask', say(st, 'ask', v));
  }
  function advance(st) {
    st.at++; st.fight = null; st.beast = null;
    if (st.at >= camp(st).chain.length) finish(st); else arrive(st);
  }
  function result(st, won, way, clean, fell) {
    st.results.push({ won: !!won, way: won ? way : null, clean: !!(won && clean), tries: st.tries, fled: st.fledHere || 0, fell: !!fell, zone: zoneIx(st), objective: camp(st).chain[st.at].objective });
  }
  function won(st, way, clean) {
    const v = vars(st), last = st.at + 1 >= camp(st).chain.length;
    result(st, true, way, clean, false);
    if (st.streak.way === way) st.streak.n++; else st.streak = { way: way, n: 1 };
    put(st, 'text', say(st, last ? 'held_last' : 'held', v));
    if (!st.twist && st.streak.n >= 2 && !last) { st.twist = true; put(st, 'text', say(st, 'catalyst', v)); }
    advance(st);
  }
  function lostTry(st) {
    const v = vars(st);
    if (st.tries >= TRIES) { result(st, false, null, false, false); st.streak = { way: null, n: 0 }; put(st, 'text', say(st, 'lost', v)); advance(st); }
    else { st.phase = 'choose'; put(st, 'ask', say(st, 'again', v) + ' ' + (TRIES - st.tries === 1 ? 'One try is left here.' : (TRIES - st.tries) + ' tries are left here.')); }
  }

  // ---------- the three ways
  function ways(st) {
    if (st.phase === 'choose') {
      const z = zone(st), b = beastOf(z), full = clockFull(st);
      return WAYS.map(w => {
        const sc = scoreFor(st.char, w), n = st.used[w] + 1, rep = X.repeat(n, false, false), fight = w === 'force' && !!b && !!st.beast;
        const bits = [];
        if (fight) bits.push('a fight with the ' + b.kind + ': it has ' + st.beast.hp + ' of ' + st.beast.max + ' Hit Points and strikes for ' + b.damage + ', you have ' + st.hp + '; one tick for the noise');
        else bits.push('against the ground: d20 ' + plus(ceiling(z.level)) + (w === 'force' ? ', one tick for the noise' : ''));
        if (rep.step) bits.push('used before here: ' + plus(rep.step) + (rep.dis ? ' and a disadvantage die' : ''));
        if (full) bits.push('the clock is full: a disadvantage die');
        return { id: w, name: WAY_NAME[w], score: sc.name, bonus: sc.bonus, use: n, step: rep.step, dis: full || rep.dis, fight: fight,
          label: WAY_NAME[w] + ': ' + sc.name + ' ' + plus(sc.bonus), detail: upperFirst(bits.join('; ')) + '.' };
      });
    }
    if (st.phase === 'fight') {
      const b = beastOf(zone(st)), sc = scoreFor(st.char, 'force'), a = answerOf(st.char), rep = X.repeat(st.used.force, false, false);
      return [
        { id: 'attack', name: 'Attack', score: sc.name, bonus: sc.bonus, label: 'Attack: ' + sc.name + ' ' + plus(sc.bonus) + (rep.step ? ' ' + plus(rep.step) : ''), detail: 'Your blow (' + weaponDice(st.char.weapon) + ' ' + plus(sc.bonus) + '), then the blow of the ' + b.kind + '.' },
        { id: 'guard', name: 'Guard', score: a.name, bonus: a.bonus, label: 'Guard: ' + a.name + ' ' + plus(a.bonus), detail: 'No blow from you. The blow of the ' + b.kind + ' rolls with a disadvantage die.' },
        { id: 'flee', name: 'Flee', score: '', bonus: 0, label: 'Flee', detail: 'Always possible. It costs a tick and this try.' }
      ];
    }
    return [];
  }
  function choose(st, way, rng) {
    if (st.phase !== 'choose') throw new Error('there is no obstacle to choose a way past');
    if (WAYS.indexOf(way) < 0) throw new Error('unknown way: ' + way);
    rng = rng || RNGS.get(st) || Math.random;
    const z = zone(st), b = beastOf(z), sc = scoreFor(st.char, way);
    st.steps.push({ c: way, d: [] });
    st.used[way]++; st.tries++;
    const v = vars(st); v.score = sc.name;
    put(st, 'you', WAY_NAME[way] + (st.used[way] > 1 ? ', again' : '') + ': ' + sc.name + '.');
    if (way === 'force' && b && st.beast) {
      st.phase = 'fight'; st.fight = { round: 1, hp0: st.hp, foe0: st.beast.hp };
      put(st, 'text', say(st, 'fight_start', v));
      tick(st, 'loud');
      put(st, 'ask', 'Round 1 of ' + ROUNDS + ': Attack, Guard or Flee.');
      return st;
    }
    if (way === 'force') tick(st, 'loud');
    const r = rollOff(st, rng, { level: st.char.level, number: sc.value, attackNo: st.used[way], dis: clockFull(st) }, { level: z.level, number: ceiling(z.level), answer: 'Absorb' });
    const win = r.win === 'attack', clean = win && (r.attack.total - r.answer.total) >= OPEN;
    putRoll(st, r, 'You', sc.name, 'The ground', 'ceiling of level ' + z.level);
    if (win) {
      put(st, 'text', say(st, (clean ? 'clean_' : 'win_') + way, v));
      if (clean && way !== 'force' && st.clocks[zoneIx(st)] > 0) { st.clocks[zoneIx(st)]--; put(st, 'fact', say(st, 'calm', v) + ' Clock: ' + st.clocks[zoneIx(st)] + ' of ' + ticksMax(z) + '.'); }
      won(st, way, clean);
    } else {
      put(st, 'text', say(st, 'loss_' + way, v));
      tick(st, 'tick');
      lostTry(st);
    }
    return st;
  }

  // ---------- a fight, in a plain first form
  function fightAct(st, act, rng) {
    if (st.phase !== 'fight' || !st.fight || !st.beast) throw new Error('no fight is on');
    if (ACTS.indexOf(act) < 0) throw new Error('unknown act: ' + act);
    rng = rng || RNGS.get(st) || Math.random;
    const z = zone(st), b = beastOf(z), f = st.fight, v = vars(st), sc = scoreFor(st.char, 'force');
    st.steps.push({ c: act, d: [] });
    put(st, 'you', { attack: 'Attack.', guard: 'Guard.', flee: 'Flee.' }[act]);
    if (act === 'flee') {
      st.fled++; st.fledHere++;
      put(st, 'text', say(st, 'flee', v));
      tick(st, 'tick'); st.fight = null; lostTry(st);
      return st;
    }
    if (act === 'attack') {
      const ans = beastAnswer(b);
      const r = rollOff(st, rng, { level: st.char.level, number: sc.value, attackNo: st.used.force, dis: clockFull(st) }, { level: b.level, number: ans.number, answer: 'Absorb' });
      putRoll(st, r, 'You', sc.name, 'The ' + b.kind, ans.name);
      if (r.win === 'attack') {
        const d = rollExpr(st, rng, weaponDice(st.char.weapon)), dmg = Math.max(0, d.total + r.attack.num);
        st.beast.hp = Math.max(0, st.beast.hp - dmg);
        v.dmg = dmg + ' damage';
        put(st, 'text', say(st, 'hit', v));
        put(st, 'fact', 'Damage: ' + weaponDice(st.char.weapon) + ' ' + plus(r.attack.num) + ' = ' + dmg + (d.dice.length ? ' (dice: ' + d.dice.join(', ') + ')' : '') + '. The ' + b.kind + ': ' + st.beast.hp + ' of ' + st.beast.max + ' Hit Points.');
        if (st.beast.hp <= 0) {
          put(st, 'text', say(st, 'foe_down', v));
          st.fight = null; won(st, 'force', (r.attack.total - r.answer.total) >= OPEN);
          return st;
        }
      } else put(st, 'text', say(st, 'miss', v));
    } else put(st, 'text', say(st, 'guard', v));
    // the blow of the beast
    const mine = answerOf(st.char);
    const r2 = rollOff(st, rng, { level: b.level, number: num(b.Attack) || 0, dis: act === 'guard' }, { level: st.char.level, number: mine.number, answer: 'Absorb', dis: clockFull(st) });
    putRoll(st, r2, 'The ' + b.kind, 'Attack', 'You', mine.name);
    if (r2.win === 'attack') {
      const d2 = rollExpr(st, rng, b.damage), dmg2 = Math.max(0, d2.total);
      st.hp = Math.max(0, st.hp - dmg2);
      v.dmg = dmg2 + ' damage';
      put(st, 'text', say(st, 'foe_hit', v));
      put(st, 'fact', 'Damage: ' + b.damage + ' = ' + dmg2 + (d2.dice.length ? ' (dice: ' + d2.dice.join(', ') + ')' : '') + '. You: ' + st.hp + ' of ' + st.hpMax + ' Hit Points.');
    } else put(st, 'text', say(st, 'foe_miss', v));
    if (st.hp <= 0) {
      put(st, 'text', say(st, 'down', v));
      result(st, false, null, false, true); st.fight = null; finish(st);
      return st;
    }
    f.round++;
    if (f.round > ROUNDS) {
      const foeLost = f.foe0 - st.beast.hp, meLost = f.hp0 - st.hp;
      const yields = foeLost * st.hpMax > meLost * st.beast.max;   // the larger share of its own Hit Points
      put(st, 'text', say(st, yields ? 'foe_yields' : 'you_yield', v));
      put(st, 'fact', 'After ' + ROUNDS + ' rounds: the ' + b.kind + ' lost ' + foeLost + ' of ' + st.beast.max + ' Hit Points, you lost ' + meLost + ' of ' + st.hpMax + '.');
      st.fight = null;
      if (yields) won(st, 'force', false); else { tick(st, 'tick'); lostTry(st); }
      return st;
    }
    put(st, 'ask', 'Round ' + f.round + ' of ' + ROUNDS + ': Attack, Guard or Flee.');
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
    const v = vars(st); v.won = wonN;
    const parts = WAYS.filter(w => by[w]).map(w => WAY_NAME[w].toLowerCase() + ' ' + by[w]);
    const list = res.map((r, i) => (i + 1) + ', ' + lowerFirst(r.objective) + ': ' + (r.won ? 'held ' + WAY_NAME[r.way].toLowerCase() + (r.clean ? ', clean' : '') : r.fell ? 'you fell' : 'lost') + (r.fled ? ' (fled ' + times(r.fled) + ')' : ''));
    const filled = c.zones.filter((z, i) => st.came[i]).map(z => z.name ? z.name.name : 'a zone');
    const sum = 'You held ' + wonN + ' of the ' + n + ' objectives' + (parts.length ? ' (' + parts.join(', ') + ')' : '') + '. ' + upperFirst(list.join('; ')) + '.' +
      (st.fled ? ' You fled ' + times(st.fled) + '.' : '') + ' Hit Points at the end: ' + st.hp + ' of ' + st.hpMax + '.' +
      (filled.length ? ' A clock filled in ' + filled.join(' and ') + '.' : '');
    st.end = { kind: kind, rule: rule, why: ENDING_RULES[rule - 1] };
    put(st, 'head', 'The ending: ' + kind);
    put(st, 'end', say(st, 'end_' + slug(kind), v) + ' ' + sum, { kind: kind });
    put(st, 'fact', 'Why this ending (rule ' + rule + ' of ' + ENDING_RULES.length + '): ' + ENDING_RULES[rule - 1]);
    return st;
  }

  // ---------- a game
  function newGame(seed, input, rng) {
    seed = String(seed == null ? '' : seed); if (seed === '') seed = '0';   // the seed is kept as typed, like the campaign page
    const ch = character(input);
    const st = { v: SAVE_V, seed: seed, char: ch, hpMax: hpMaxOf(ch), hp: hpMaxOf(ch), at: 0, phase: 'choose', tries: 0, used: { force: 0, wits: 0, words: 0 },
      clocks: [], came: [], beast: null, fight: null, fledHere: 0, results: [], fled: 0, streak: { way: null, n: 0 }, twist: false, told: {}, log: [], steps: [], end: null };
    const c = camp(st);
    if (!c.zones || !c.zones.length || !c.chain || !c.chain.length) throw new Error('the campaign of this seed has no zones or no chain');
    st.clocks = c.zones.map(() => 0); st.came = c.zones.map(() => false);
    if (rng) RNGS.set(st, rng);
    opening(st); arrive(st);
    return st;
  }
  const done = st => st.phase === 'end';
  const ending = st => (st.end ? Object.assign({}, st.end) : null);
  const tell = st => st.log.map(e => e.t).filter(Boolean);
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
    if (rng) RNGS.set(st, rng);
    return st;
  }
  // export and import: the seed, the character, the choices and the dice play the same game again
  const exportGame = st => JSON.stringify({ game: '3MC play solo', v: SAVE_V, seed: st.seed, character: st.char, steps: st.steps });
  function replay(saved) {
    const g = typeof saved === 'string' ? JSON.parse(saved) : saved;
    if (!g || !Array.isArray(g.steps) || g.seed == null) throw new Error('this is not an exported game');
    const none = () => { throw new Error('the saved dice run out'); };
    const st = newGame(g.seed, g.character, none);
    for (const s of g.steps) {
      if (st.phase === 'end') throw new Error('the export goes on after the ending');
      FEED = (s.d || []).slice().reverse();          // read from the end: the first die rolled comes first
      try { act(st, s.c, none); if (FEED.length) throw new Error('dice left over in a step'); } finally { FEED = null; }
    }
    RNGS.delete(st);
    return st;
  }
  return { newGame: newGame, ways: ways, choose: choose, fightAct: fightAct, act: act, done: done, ending: ending, tell: tell, status: status, save: save, load: load,
    exportGame: exportGame, replay: replay, character: character, sheetLine: sheetLine, hpMaxOf: hpMaxOf, campaignOf: camp, weaponDice: weaponDice,
    WAYS: WAYS, ACTS: ACTS, ENDINGS: ENDINGS, SIMPLIFIES: SIMPLIFIES, ENDING_RULES: ENDING_RULES, TRIES: TRIES, ROUNDS: ROUNDS, OPEN: OPEN, SCORES: SCORES, VERSION: 'play solo v1 (DRAFT)' };
}
const api = { make: make, SIMPLIFIES: SIMPLIFIES, ENDING_RULES: ENDING_RULES, ENDINGS: ENDINGS };
// in a page, with every part loaded: one ready game master
if (typeof window !== 'undefined' && window.SEED3MC && window.CAMPAIGN3MC && window.CAMPAIGN_DATA && window.RULES3MC && window.Roll3MC && window.PLAYTEXT3MC) {
  Object.assign(api, make({ seed: window.SEED3MC, campaign: window.CAMPAIGN3MC, data: window.CAMPAIGN_DATA, rules: window.RULES3MC, roll: window.Roll3MC, text: window.PLAYTEXT3MC, engine: window.Engine3MC || null }));
}
root.PLAY3MC = api;
if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
