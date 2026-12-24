/* 3MC - play solo: THE FULL FIGHT (DRAFT). Turn by turn: three actions a turn, each told at once with its dice, against a beast that acts by the card of its kind.
   Pure game logic, no page needed. play.js makes it and hands it its own tools (the dice, the roll helper, the tale, the clock), so every die stands in the saved step that rolled it.
   A game plays it when it holds the mark fights: 'full'. Without that mark, or without this file, a fight is one choice a round, as before.
   The rules are those of the rulebook (1.1.1, 1.2, 1.3, 2.3.1 and 2.3.2). What is simplified stands in FULL_SIMPLIFIES and on the page. */
(function (root) {
'use strict';
const LAST = 20;                                                  // a fight that reaches the end of this round is broken off
const FULL_SIMPLIFIES = [
  'The full fight: you begin it, so the beast is known to you and gives its warning first. Each side rolls d20 + Agility for the first turn, equal totals again; a beast has no Agility, so its Evade number stands for it. Only an Ambusher may begin hidden: its Stealth against your Sense; hidden, it takes its first turn before anyone rolls.',
  'Two distances, near and far, for each beast. A Move takes you from one to the other. The free Step of 5 ft changes neither, so it is not offered, and Give ground is not either: a beast follows with its own Step. The ground (stairs, mud, narrow doors, cover) changes no number.',
  'A turn has three actions. An attack, a Guard, a Move, a word, a hold cost 1; a spell and a miracle 2, a Minor miracle 1, a spell by Quick Cast 1 (Spell Level 1, one hand, dice one step smaller, once a turn). An ability costs what its text says; a reaction ability is made ready on your turn for 1 action. An ability whose text names no action costs none.',
  'The repeat rule: the second attack of a turn rolls at 5 less, the third at 5 less and with a disadvantage die; a word, a threat, a grapple or a score of your own move used again in the turn follows the same rule. A turn never holds more than three attacks; a spell that strikes counts as one.',
  'What you have left when you end your turn is held, two actions at most: a reaction before your next turn ends, or +5 on your next roll (two held: an advantage die too). Without a held action you may borrow one from your next turn, once a round. The reactions here: +5 on an answer, raise your guard, strike a beast that leaves your reach or left itself open.',
  'The weapon: the sheet names a class, not the weapon. A Mechanical weapon is played as a shot (2 actions, near and far, no reload), a Strong or Ultra weapon of a Bowmaster as a bow; every other weapon strikes near. Deflect uses the number of the class (Mechanical 5; the table names none for Arcane and Divine, so 1). Bare hands Deflect only with Empty Hand.',
  'Your answers: Absorb (your armour on the body, your shield, your weapon) never tires, except armour of the self; Evade and each Deflecting hand tire apart: clean, 5 less, then 5 less and a disadvantage die. A beast answers as its card says: a Charger, a Juggernaut and an Ambusher Absorb, a Prowler and a Scavenger Evade, a Herbivore Evades once and then Absorbs. No beast here Deflects.',
  'An aimed blow (head, arm, leg) costs 5, the head also a disadvantage die; Accuracy points give back the 5. It pays on a critical hit, and with the leg of a Juggernaut. Beasts always strike at the body.',
  'A critical hit: a natural 20 whose total also wins. The dice of the weapon are rolled twice and count no less than half of what they could give. Bare hands crush, a shot pierces, every other weapon is taken to slash. It leaves the beast Bleeding; on an arm or a leg Dismembered (Bare hands: Crippled), on the head beaten. Horns, claws and teeth leave you Bleeding.',
  'Conditions that this fight plays: Frightened, Panicked, Stunned, Dazed, Bound, Held, Prone, Open, Weakened, Winded, Spent, Bleeding, Burning, Freezing, Choking, Crippled, Dismembered, Paralysed. They end as the table of the rulebook says, and at the latest with the fight: when it is over you bind what bleeds. Silenced and Poisoned do not come up. A beast does not bind its wounds.',
  'From round 6 everyone is Winded: 5 less on the rolls of your own turn. A beast never catches its breath; you may, for a whole turn. After ' + LAST + ' rounds both break off, and the side that lost the larger share of its Hit Points gives ground.',
  'A rage follows its table: it is free to begin on your turn, it feeds on blood, it leaves you Spent when it starves, and its tiers forbid the Guard. A goblinkin people gives one tier by birth. That it must strike the nearest foe is your own affair.',
  'The beast has the size that the campaign page shows: a Large one rolls damage dice one step bigger, a Colossal one two steps, with its Hit Points counted twice. A swarm of tiny ones is one beast. A Gargantuan one is a place, not a fighter: here you meet the part of it that reaches you, with the numbers of its kind.',
  'Its turn by the card. Charger: a Move, one attack, a Move past you. Prowler: Sneak and a surprise attack, then attack, Move, Hide. Juggernaut: a Move and two attacks. Herbivore: one kick when you are near, then it runs; it is there because of its young, and if you stay away and do not strike, it leaves with them. Ambusher: it waits, then an attack, a Grapple and a drag. Scavenger: a Move, one bite, a Move away.',
  'Nerve: at first blood (not a Juggernaut), at half its Hit Points, and at the moment its card names, Charisma + Intimidating rolls against its Nerve for no action. Lost, it is Frightened; lost by 10, or frightened twice by your own threats, it flees. With its young behind it or no way out you roll the lower of two dice. A frightened Prowler, Herbivore, Ambusher or Scavenger backs off and is gone if it does not find its courage at the end of its turn; a Charger and a Juggernaut fight on, frightened. A Fortune Die is not offered on this free roll.',
  'Talking it down (Charisma + Persuasive against its Nerve): two wins in two rounds, or one by 10, and it goes its way; after one, its next blow is unsure. The rulebook gives the roll and its cost; the number of wins, and one round between them, are a choice of this game. A beast that flees, is talked down or driven off ends the fight as won. When your words or your threats ended it, it counts as by words, otherwise as by force.',
  'Each kind also has a way of its own that is no trade of blows: stand before something hard for a Charger, look for a Prowler, go for the leg of a Juggernaut, leave a Herbivore a way out, throw something ahead of you for an Ambusher.',
  'Your own move costs 1 action, or 2 if it is big. A score of Body rolls against the better answer of the beast, one of Mind against its Sense or its Nerve, one of Spirit against its Nerve. Won, your next roll against it has an advantage die and its next blow a disadvantage die; big, its next blow does not come at all. A win by 10 also takes one action from its next turn.',
  'Fleeing costs one action and a tick; it works whenever you can move. A Charger, a Prowler, a Juggernaut or an Ambusher that you leave, by fleeing or by a Move, strikes once as you go (it borrows the action), unless you leave in the first round before any blow.',
  'When the clock of the zone is full, its second tenant may come: in half of the fights, at the end of the round. Two foes at most. Your rolls keep the disadvantage die of a full clock.',
  'At 0 Hit Points you are Down, and the count of the dying runs: you are alone, nobody ends it, so the game ends there, unless an ability keeps you up.',
  'In a full fight an edge is still one advantage die, once an encounter, for no action. A sure thing is not for the middle of a fight. Fortune Dice work as in a quick one.'
];
const SIZE_WORD = { 'Miniscule, Tiny': 'Tiny (a swarm)' };
const BAD = ['Bleeding', 'Burning', 'Freezing', 'Poisoned'];
const LEAVERS = ['Prowler', 'Herbivore', 'Ambusher', 'Scavenger'];                 // frightened, they go; the others fight on
const STRIKERS = ['Charger', 'Prowler', 'Juggernaut', 'Ambusher'];                 // they strike whoever leaves their reach
const EDGED = ['Charger', 'Prowler', 'Ambusher', 'Scavenger'];                     // horns, claws and teeth: a critical hit leaves you Bleeding
const EVADERS = { Prowler: 1, Scavenger: 1, Herbivore: 2 };
const HARD = 'Deep, closed, one way in', OPENLAND = 'Open and flat';

function make(K) {
  const { S, CG, DATA, C, T, X, PW, num, upperFirst, lowerFirst, plus, fill, put, die, rollOff, rollExpr, odds, putRoll, gput, gwhy, settle, small, unsuited, BARE, zone, zoneIx, camp, clockFull, scene, vars, held, auto, valueOf, ceilingOf,
    wayScore, tick, won, lostTry, result, finish, rumourCheck, heldLine, lentLine, useLend, lendFits, spellLevel, powerRoll, powerDice, average, diceMax, pay, lacks, isBlow, isCast, saysOf, SAYS, mods, serves, blowDice, blowText, weaponDie, stepUp, answerList, rankOf, sideView, sideText,
    OPEN, LETTER, ASPECT_OF, shown, mirOf, tale, pickOf, poolMax, fillPools, rageDis, readOwn, quoted, fightLine, noClass, buildN, manyDice, listArms, gsay } = K;
  // one new rule of the Guide a step, so that the last action and the next choices stay on one screen; another waits for its next time
  function gfirst(st, key, v) { const f = st.fight; if (!st.guide || (f && f.told === st.steps.length)) return; const n = st.log.length; K.gfirst(st, key, v); if (f && st.log.length > n) f.told = st.steps.length; }
  const FULL = PW.FULL || {}, TF = T.full, kinds = DATA.tables.beasts.kinds.map(k => k.kind);
  const F = st => st.fight, ME = st => st.fight.me, curse = (st, n) => st.char.curseId === n;
  const has = (st, name) => held(st.char).some(h => { if (noClass(h.name) !== name) return false; const e = listArms(h.name), m = / \((\w+)\)$/.exec(h.name); return !m || !e || m[1] === (st.char.weapon || 'Unarmed'); });
  const day = (st, k) => st.uses[k] || 0, spendDay = (st, k) => { st.uses[k] = day(st, k) + 1; };
  const alive = st => F(st).foes.map((e, i) => i).filter(i => !F(st).foes[i].out);
  const tgt = st => F(st).foes[F(st).tgt];
  const cap1 = upperFirst; let NOW = null; const rngOf = () => NOW || Math.random;      // the dice of the step that is being played

  // ---------- the telling: one line of a kind, never the same twice running
  function say(st, kind, i, x, sub) {
    const f = F(st), e = f.foes[i == null ? f.tgt : i], list = sub ? TF[kind][sub] || TF[kind].Prowler || Object.values(TF[kind])[0] : TF[kind], key = kind + (sub || ''), k = f.said[key] = (f.said[key] == null ? S.draw(st.seed, 'full ' + key + ' ' + st.at, list.length) : f.said[key] + 1);
    const o = f.foes.find((y, j) => j !== (i == null ? f.tgt : i)), arm = armWord(st), v = Object.assign({}, scene(st), { beast: e ? e.b.kind : 'beast', other: o ? o.b.kind : 'beast', arm: arm, Arm: cap1(arm), its: e ? TF.with_arm[e.b.kind] || TF.with_arm.none : '', guard: guardWord(st), Guard: cap1(guardWord(st)), round: f.round }, x);
    v.Zone = cap1(v.zone);
    let t = fill(list[k % list.length], v); if (t === f.lastSaid && list.length > 1) { f.said[key]++; t = fill(list[(k + 1) % list.length], v); }
    f.lastSaid = t; return t;
  }
  function sayUse(st, kind, h, x) {               // the lines of an ability, the same rule: never the same one twice running
    const f = F(st), list = T.use[kind], key = 'use ' + kind; f.said[key] = f.said[key] == null ? S.draw(st.seed, 'full ' + key + ' ' + st.at, list.length) : f.said[key] + 1; const v = tale(st, h, x); let t = fill(list[f.said[key] % list.length], v);
    if (t === f.lastSaid) { f.said[key]++; t = fill(list[f.said[key] % list.length], v); } f.lastSaid = t; return t;
  }
  const tell = (st, kind, i, x, sub, tag) => put(st, 'text', say(st, kind, i, x, sub), Object.assign({ part: 'full' }, tag));
  const armWord = st => { const f = F(st); if (f && f.mods.some(m => m.k.mid || m.k.aw)) return TF.arm.Mid; return TF.arm[st.char.weapon || 'none'] || TF.arm.Mid; };
  const guardWord = st => (st.char.shield ? 'your shield' : !st.char.weapon || st.char.weapon === 'Unarmed' ? 'your open hand' : armWord(st));

  // ---------- the beast, with its size: as the campaign page shows it
  function sizedOf(st) {                          // the first beast of the zone, with the size that the campaign of the seed gives it
    const b = K.beastOf(zone(st)), L = DATA.tables.beasts.sizes; if (!b) return null; if (!L || !CG.sized) return b;
    return CG.sized(b, S.pick(st.seed, 'zone ' + (zoneIx(st) + 1) + ' beast 1 size', L), DATA);
  }
  function secondOf(st) {                         // the second tenant, built by the same rule for the level of the zone
    const z = zone(st), t = String(z.second_tenant || '').toLowerCase(), said = kinds.filter(k => t.indexOf(k.toLowerCase()) >= 0), kind = said.length ? said[S.draw(st.seed, 'zone ' + (zoneIx(st) + 1) + ' second kind', said.length)] : null, L = DATA.tables.beasts.sizes; if (!kind) return null;
    const b = CG.beast(kind, z.level, DATA); return L && CG.sized ? CG.sized(b, S.pick(st.seed, 'zone ' + (zoneIx(st) + 1) + ' second size', L), DATA) : b;
  }
  function mkFoe(st, b, near, hp) {
    const lv = b.level, big = (DATA.tables.beasts.sizes || []).find(s => s.size === b.size), max = Math.max(1, num(b.HP) || 1), q = { kind: b.kind, level: lv, damage: b.damage, size: b.size || '', Stamina: Math.max(0, Math.round(max / ((big && big.hp_times) || 1) / lv) - 10) };
    for (const k of ['Attack', 'Absorb', 'Evade', 'Stealth', 'Sense', 'Nerve']) q[k] = num(b[k]);
    return { b: q, hp: hp || max, max: max, near: !!near, hid: '', c: {}, lose: 0, act: 0, n: 0, ans: 0, tests: {}, calm: 0, corner: b.kind === 'Herbivore' || zone(st).ground === HARD, did: {}, reacted: 0, open: 0, ome: 0, out: '' };
  }
  const sizeWord = b => SIZE_WORD[b.size] || b.size || '';

  // ---------- who can do what
  const shoots = st => { const w = st.char.weapon; return w === 'Mechanical' || ((w === 'Strong' || w === 'Ultra') && held(st.char).some(h => h.cls === 'Bowmaster')); };
  const inForce = (st, re) => F(st).mods.some(m => re.test(m.nm)), blade = st => inForce(st, /^The Blade$/);
  const blowCost = st => (shoots(st) && !blade(st) ? (st.char.weapon === 'Mechanical' || !has(st, 'Quickshot') ? 2 : 1) : 1);
  const far = st => (shoots(st) && !blade(st)) || (blade(st) && has(st, 'Throw and Recall')) || inForce(st, /^Reach of Thought$/);
  const reach = (st, i) => F(st).foes[i].near || far(st);
  const fatigue = st => {                         // 0 fresh, 1 Winded, 2 Spent (rulebook 1.3)
    const f = F(st), me = f.me; if (f.rage) return 0;
    const from = has(st, 'Tireless') ? 99 : (has(st, 'Long Fight') ? 9 : 6) + (curse(st, 3) ? 2 : 0);
    return Math.max(0, Math.min(2, (f.round >= from ? 1 : 0) + me.tired) - (me.fresh > 0 ? 1 : 0));
  };
  const foeFat = st => (F(st).round >= 6 ? 1 : 0);
  const limitBor = st => (has(st, 'Owed Turn') ? 2 : 1);
  const holding = me => Math.min(2, me.hold + me.hold2);
  const canReact = st => { const me = ME(st); return holding(me) > 0 || (me.bor < limitBor(st) && !me.c.Stunned && !me.legs); };
  function payReact(st) { const me = ME(st); if (me.hold > 0) me.hold--; else if (me.hold2 > 0) me.hold2--; else { me.bor++; me.debt++; } }
  const reactWord = st => (holding(ME(st)) > 0 ? 'your held action' : 'an action of your next turn');
  const quarry = (st, i) => F(st).mods.some(m => m.nm === 'The Quarry' && (m.on == null || m.on === i));
  function bannedGuard(st) { const r = F(st).rage; if (!r || has(st, 'The Rage Obeys')) return ''; return r >= 3 ? 'the rage will not let you' : r === 2 && st.hp * 2 < st.hpMax ? 'the rage will not let you, below half your Hit Points' : ''; }

  // the marks in force that count against one foe, for a while: everything play.js reads then sees that foe alone
  function on(st, i, fn) {
    const f = F(st), t = f.tgt, m = f.mods; f.tgt = i;
    f.mods = m.filter(x => (x.on == null || x.on === i) && !(x.first && f.me.atk > 0) && !(x.firstF && f.blow && f.blow.n > 1) && !(x.firstHit && f.me.hits > 0));
    try { return fn(); } finally { f.tgt = t; f.mods = m; }
  }
  function spendMarks(st, kind, i) {
    const f = F(st); for (const m of f.mods) if (m.span === 'next' && (m.on == null || m.on === i)) for (const x of Object.keys(m.k)) if (serves(m, x, kind)) { if (x === 'skip' && m.n > 1) m.n--; else delete m.k[x]; }
    f.mods = f.mods.filter(m => m.span !== 'next' || Object.keys(m.k).length > 0);
  }
  const addMark = (st, nm, i, k, span) => F(st).mods.push({ id: 'x ' + nm, nm: nm, span: span || 'next', k: k, on: i });

  // ---------- the numbers of a roll, built in one place: for the roll and for the Guide
  function side(st, name, value, o) {             // your side: o.own = on your own turn, o.hold = a held action counts, o.n = which use of this action in the turn
    const f = F(st), me = f.me, ch = st.char, fat = fatigue(st), a = { level: ch.level, raised: ch.curse || 0, number: value + (o.own !== false && me.two ? 2 : 0) };
    let p = 0, adv = !!(o.adv || (o.own !== false && (st.edge || lendFits(st, name)))), dis = !!(o.dis || clockFull(st) || rageDis(st, name) || fat >= 2);
    if ((o.own !== false && fat >= 1) || fat >= 2) p -= 5;
    if (o.own !== false && me.minus) p -= 5;
    if (o.hold !== false && o.own !== false) { const h = holding(me); if (h) p += 5; if (h > 1) adv = true; }
    if (o.n > 1) a.attackNo = o.n;
    if (adv) a.adv = true; if (dis) a.dis = true; if (p + (o.plus || 0)) a.plus = p + (o.plus || 0); return a;
  }
  function foeSide(st, i, value, o) {             // the side of a beast; o.own = on its own turn, o.body = a roll of its body
    const e = F(st).foes[i], a = { level: e.b.level, number: value || 0 }; let p = 0;
    if (o.own && foeFat(st)) p -= 5; if (o.body && e.c.Weakened) p -= 5; if (e.c.Frightened || o.dis) a.dis = true; if (o.adv) a.adv = true; if (p + (o.plus || 0)) a.plus = p + (o.plus || 0); return a;
  }
  const lifted = (st, i, n) => { const me = ME(st); return me.cup || (n === 2 ? has(st, 'Second Strike') || (has(st, 'Two Fronts') && me.last != null && me.last !== i) || (has(st, 'Closing In') && quarry(st, i)) || (has(st, 'Two Edges') && blade(st)) : has(st, 'Third Strike')); };
  function foeAnswer(st, i, k, vs) {              // how the beast answers a blow or a spell of the body: by its card, and by what it still can do
    const e = F(st).foes[i], b = e.b, can = b.Evade != null && !e.c.Held && !e.c.Bound && !e.c.Prone && !e.c.Paralysed && !k.ab, ev = { name: 'Evade', number: b.Evade || 0, type: 'Evade' }, ab = { name: 'Absorb', number: b.Absorb || 0, type: 'Absorb' };
    let a; if (vs === 'Evade' || k.na) a = can ? ev : { name: 'Evade', number: 0, type: 'Absorb' };
    else { const by = EVADERS[b.kind]; a = can && (by === 1 || (by === 2 && !e.ans)) ? ev : ab; if (k.wa && can) a = ev.number < ab.number ? ev : ab; }
    if (k.an && (b.Nerve || 0) < a.number) a = { name: 'Nerve', number: b.Nerve || 0, type: 'Absorb' }; return a;
  }
  function answerSide(st, i, a, k) {
    const e = F(st).foes[i], d = foeSide(st, i, a.number, { body: a.type === 'Evade', dis: !!k.hd }); d.answer = a.type; if (a.type === 'Evade') d.answerNo = e.ans + 1; return d;
  }
  const useNo = (st, key) => { const me = ME(st); return Math.min(3, curse(st, 4) ? me.rolled + 1 : (me.rep[key] || 0) + 1); };
  function countUse(st, key) { const me = ME(st); me.rep[key] = (me.rep[key] || 0) + 1; me.rolled++; }
  function blowSpec(st, i, o) {                   // your blow: { spec, ans, name, n }
    o = o || {}; const f = F(st), me = f.me, e = f.foes[i];
    return on(st, i, () => {
      const k = mods(st, 'blow'), at = wayScore(st, 'force'), carry = me.carry && !o.react, n = o.react || carry ? 1 : curse(st, 4) ? useNo(st, 'attack') : Math.min(3, me.atk + 1), up = k.h5 ? 5 : 0;
      let zone = o.part ? (o.part === 'head' ? 'head' : 'limb') : 'body', p = up; const first = o.part && !e.struck && has(st, 'First Blood');
      if (first) zone = zone === 'head' ? 'limb' : 'body'; if (k.best) zone = 'body'; if (zone !== 'body' && !(first && o.part === 'head')) p += Math.min(5, buildN(st.char, 'Accuracy'));
      if (first && o.part === 'head') p += Math.min(5, buildN(st.char, 'Accuracy'));
      const a = side(st, at.name, k.top ? 99 : at.value, { own: !o.react, plus: p - (curse(st, 7) ? 1 : 0), adv: !!(k.ha || e.any || e.open > 0 || (e.c.Prone && e.near) || e.c.Stunned || (me.hid === 'hidden')), dis: e.hid === 'suspected' || !!me.c.Bound });
      if (zone !== 'body') a.zone = zone; if (n > 1) { a.attackNo = n; if (lifted(st, i, n)) { a.second = true; a.third = true; } }
      unsuited(st, a); if (o.fixed) { a.fixed = o.fixed; a.adv = a.dis = false; }
      const ans = foeAnswer(st, i, k, o.vs); return { spec: [a, answerSide(st, i, ans, k)], ans: ans, name: at.name, n: n };
    });
  }
  function myAnswers(st, bl) {                    // the ways you can meet a blow: [{ name, id, number, type, no }]
    const f = F(st), me = f.me, ch = st.char, e = f.foes[bl.i], k = on(st, bl.i, () => mods(st, 'def')), list = on(st, bl.i, () => answerList(ch, st)), cap = ceilingOf(ch), out = [], down = curse(st, 55) && me.after10 ? 2 : 0;
    const absorb = list.find(x => x.name === 'Absorb'), evade = list.find(x => x.name === 'Evade'), pane = list.find(x => x.name === 'Arcane Construct');
    const put1 = (id, name, number, type, no, extra) => out.push(Object.assign({ id: id, name: name, number: k.topa ? 99 : number, type: type, no: no, down: down }, extra));      // what a curse takes is taken after the ceiling
    if (!bl.grab) put1('Absorb', 'Absorb', absorb.number + (curse(st, 52) && me.still ? 2 : 0), ch.selfAbs ? 'Evade' : 'Absorb', ch.selfAbs ? me.ans.a + 1 : 1);
    if (bl.sur !== 'hidden' && bl.sur !== 'suspected') {      // it needs a blow seen coming
      const bare = !ch.weapon || ch.weapon === 'Unarmed', w = C.weapons.classes.find(x => x.class === (ch.weapon || 'Unarmed')), dp = Math.max(1, num(w && w.base_DP) || 1), steel = has(st, 'Wall of Steel'), hands = [];
      if (!bare || has(st, 'Empty Hand')) { hands.push(['w', bare ? 'your open hand' : 'your weapon', dp]); if (auto(ch).dual && !ch.shield && (ch.weapon === 'Fast' || ch.weapon === 'Mid')) hands.push(['v', 'your second weapon', dp]); }
      if (ch.shield) hands.push(['s', 'your shield', { Small: 2, Large: 3, Tower: 4 }[ch.shield] || 2]);
      let best = null; for (const h of hands) { const no = steel ? 1 : me.ans[h[0]] + 1, v = Math.min(cap, h[2]) - (no > 2 ? 9 : no > 1 ? 5 : 0); if (!best || v > best.v) best = { v: v, h: h, no: no }; }
      if (best) put1('Deflect', 'Deflect', best.h[2], 'Deflect', best.no, { hand: best.h[0], plus: me.fg ? 5 : 0, what: best.h[1] });
    }
    if (!me.c.Held && !me.c.Prone && !me.c.Bound) put1('Evade', 'Evade', evade.number, 'Evade', has(st, 'Slippery') ? 1 : me.ans.e + 1, st.char.bare ? { plus: -BARE, bare: 1 } : null);
    if (pane && !bl.grab) put1('Pane', 'Arcane Construct', pane.number, 'Absorb', 1);
    if (!out.length) put1('Absorb', 'Brace yourself', 0, 'Absorb', 1);
    return out;
  }
  function foeBlowSpec(st, bl, ans, r) {          // the blow of a beast against one of your answers; r: 'brace' or 'guard', a reaction
    const f = F(st), me = f.me, e = f.foes[bl.i], k = on(st, bl.i, () => mods(st, 'def')), a = foeSide(st, bl.i, e.b.Attack, { own: !bl.then, body: true, adv: !!(bl.sur === 'hidden' || (!bl.grab && (e.ome > 0 || me.c.Prone || me.c.Stunned || k.fa))), dis: !!((!bl.grab && (me.guard || k.fd)) || r === 'guard' || e.c.Bound), plus: k.fm ? -5 : 0 });
    if (bl.n > 1) a.attackNo = bl.n; if (k.w10) a.by = OPEN;
    const fat = fatigue(st), d = { level: st.char.level, raised: st.char.curse || 0, number: ans.number, answer: ans.type, answerNo: ans.no };
    if (clockFull(st) || fat >= 2) d.dis = true; if (k.ga || curse(st, 10) && f.top === bl.i) d.adv = true; const p = (k.g5 ? 5 : 0) + (ans.plus || 0) - (ans.down || 0) + (r === 'brace' ? 5 : 0) - (fat >= 2 ? 5 : 0); if (p) d.plus = p; if (ans.bare) d.bare = 1; return [a, d];
  }
  const holds = o => o.of - o.win;                                 // of a blow against you: the pairs of dice in which your answer stands
  const bestAnswer = (st, bl, r) => { let b = null; for (const x of myAnswers(st, bl)) { const o = odds(foeBlowSpec(st, bl, x, r)); if (!b || holds(o) * b.o.of > holds(b.o) * o.of) b = { x: x, o: o }; } return b; };
  const scareVal = st => valueOf(st.char, 'Charisma') + buildN(st.char, 'Intimidating'), talkVal = st => valueOf(st.char, 'Charisma') + buildN(st.char, 'Persuasive') + (curse(st, 31) ? 3 : 0);
  function testSpec(st, i, kind) {                // a roll of yours that is no blow: { spec, name, vs, n }
    const f = F(st), e = f.foes[i], b = e.b, v = s => valueOf(st.char, s), body = foeAnswer(st, i, {}), y = (name, value, key, vs, number, o) => { const n = useNo(st, key), a = side(st, name, value, Object.assign({ n: n }, o, e.any ? { adv: true } : {})); if (o && o.bare) unsuited(st, a); return { spec: [a, Object.assign(foeSide(st, i, number, { body: !!(o && o.body), adv: o && o.fadv, dis: o && o.fdis }), { answer: 'Absorb' })], name: name, vs: vs, n: n, key: key }; };
    if (kind === 'talk') return y('Charisma', talkVal(st), 'talk', 'Nerve', b.Nerve);
    if (kind === 'scare') return y('Charisma', scareVal(st), 'scare', 'Nerve', b.Nerve, { dis: e.corner });
    if (kind === 'grapple') return y('Strength', v('Strength') + (st.char.scores.Agility || 0) + (st.char.agi || 0), 'grapple', 'Evade', body.type === 'Evade' ? b.Evade : e.c.Held ? 0 : b.Evade || 0, { body: true });
    if (kind === 'free') { const s = v('Strength') >= v('Agility') + (st.char.agi || 0) ? 'Strength' : 'Agility'; return y(s, s === 'Agility' ? v(s) + (st.char.agi || 0) : v(s), 'free', 'Strength', b.Attack); }
    if (kind === 'hide') return y('Agility', ((st.char.aspects || {}).Mind || 0) + (st.char.scores.Agility || 0) + (st.char.agi || 0) + buildN(st.char, 'Subterfuge'), 'hide', 'Sense', b.Sense, { dis: !!st.char.noisy, fdis: alive(st).length > 1, bare: true });
    if (kind === 'sense') return y('Awareness', v('Awareness'), 'sense', 'Stealth', b.Stealth || 0, { adv: true });
    throw new Error('unknown roll: ' + kind);
  }
  function ownSpecOf(st, o) {                     // a move of your own: Body against its better answer, Mind against Sense or Nerve, Spirit against Nerve
    const i = F(st).tgt, e = F(st).foes[i], b = e.b, fam = ASPECT_OF[o.name] || o.name, vs = fam === 'Body' ? ((b.Evade || 0) > (b.Absorb || 0) && !e.c.Held && !e.c.Prone ? ['Evade', b.Evade] : ['Absorb', b.Absorb]) : fam === 'Mind' ? ((b.Sense || 0) > (b.Nerve || 0) ? ['Sense', b.Sense] : ['Nerve', b.Nerve]) : ['Nerve', b.Nerve], n = useNo(st, 'own ' + o.name);
    const mine = side(st, o.name, o.value, { n: n, adv: !!e.any }); if (o.build && o.build.name === 'Subterfuge') unsuited(st, mine); return { spec: [mine, Object.assign(foeSide(st, i, vs[1], { body: fam === 'Body' }), { answer: 'Absorb' })], name: o.name, vs: vs[0], n: n };
  }
  function spent(st, name) {                      // what a roll of your own turn uses up
    const me = ME(st), l = lendFits(st, name) ? useLend(st, name) : null; st.edge = false; me.hold = me.hold2 = 0; me.minus = 0; me.two = 0; return l;
  }

  // ---------- the fight begins
  function begin(st, rng, use) {
    const b = sizedOf(st), z = zone(st), was = st.beast && st.beast.full ? st.beast.hp : 0, amb = b.kind === 'Ambusher';
    st.phase = 'fight'; st.beast = { hp: was || Math.max(1, num(b.HP)), max: Math.max(1, num(b.HP)), full: 1 };
    st.fight = { full: 1, round: 1, hp0: st.hp, foe0: st.beast.hp, n: use || 1, adv: false, mods: [], did: {}, helped: 0, rage: 0, foes: [mkFoe(st, b, amb, st.beast.hp)], tgt: 0, top: 0, ord: [], at: 0, mine: 0, q: 0, blow: null, re: null, said: {}, lastSaid: '', fresh: 1, words: 0,
      me: { act: 0, max: 3, atk: 0, hits: 0, rolled: 0, rep: {}, hold: 0, hold2: 0, guard: 0, fg: 0, ans: { e: 0, w: 0, v: 0, s: 0, a: 0 }, c: {}, lose: 0, debt: 0, bor: 0, fresh: 0, tired: st.winded ? 1 : 0, hid: '', hs: null, two: 0, minus: 0, moves: 0, still: 1, qc: 0, last: null, carry: 0, empty: 0, drew: 0 } };
    st.fought = true; fillPools(st, 'fight');
    const f = F(st); tell(st, 'warn', 0, null, b.kind); if (st.char.bare) put(st, 'text', T.bare, { part: 'armour' }); tick(st, 'loud'); gfirst(st, 'full_fight', vars(st)); gfirst(st, 'full_kind_' + b.kind, vars(st));
    if (curse(st, 11) && st.idle) { costMe(st, 1); } st.idle = false;
    let surprise = false;
    if (amb) {                                    // hidden when the fight begins: its Stealth against your Sense
      const spec = [{ level: b.level, number: num(b.Stealth) || 0 }, { level: st.char.level, raised: st.char.curse || 0, number: valueOf(st.char, 'Awareness'), answer: 'Absorb', dis: clockFull(st) }], r = rollOff(st, rng, spec[0], spec[1]);
      putRoll(st, r, 'The ' + b.kind, 'Stealth', 'You', 'Sense'); surprise = r.win === 'attack'; if (surprise) f.foes[0].hid = 'hidden';
    }
    if (surprise) { f.ord = [0, 'you']; tell(st, 'surprise', 0); if (curse(st, 51)) addMine(st, rng, 'Stunned'); }
    else if (curse(st, 33)) { f.ord = [0, 'you']; tell(st, 'first_foe', 0); }
    else {
      const cap = ceilingOf(st.char), m = Math.min(cap, valueOf(st.char, 'Agility') + (st.char.agi || 0)), t = f.foes[0].b.Evade || 0; let x, y, g = 0; do { x = die(st, rng, 20); y = die(st, rng, 20); } while (x + m === y + t && ++g < 50);
      const v = (name, what, d, n) => ({ name: name, what: what, dice: [d], die: d, num: n, step: 0, adv: 0, total: d + n }), A = v('You', 'Agility', x, m), B = v('The ' + b.kind, 'who begins', y, t), mine = A.total > B.total;
      put(st, 'roll', sideText(A) + '. ' + sideText(B) + '. ' + (mine ? 'You begin.' : 'It begins.'), { a: A, b: B, win: mine ? 'a' : 'b', why: mine ? 'you begin' : 'it begins', mini: 1 });
      f.ord = mine ? ['you', 0] : [0, 'you']; tell(st, mine ? 'first_you' : 'first_foe', 0);
    }
    return run(st, rng);
  }

  // ---------- the wheel of a fight: it turns until you have something to choose, or until the fight is over
  function run(st, rng) {
    NOW = rng;
    for (let g = 0; g < 4000; g++) {
      const f = F(st); if (!f || !f.full || st.phase === 'fate' || st.phase === 'end') return st;
      sync(st);
      if (f.blow) { const l = myAnswers(st, f.blow), bl = f.blow; st.phase = 'answer'; if (l.length < 2 && !canReact(st)) { answer(st, rng, l[0].id, ''); if (F(st) === f && f.blow === bl) return st; continue; } return st; }
      if (f.re) { if (f.re.free) { const i = f.re.i; f.re = null; st.phase = 'fight'; blow(st, rng, i, { react: true }); continue; } st.phase = 'react'; return st; }
      st.phase = 'fight';
      const w = f.ord[f.at];
      if (w === 'you') {
        if (!f.mine) { startMine(st, rng); continue; }
        if (f.me.act <= 0) { endMine(st, rng); continue; }
        return st;
      }
      const e = f.foes[w]; if (e.out) { next(st, rng); continue; }
      if (!f.q) { startFoe(st, rng, w); continue; }
      if (e.act <= 0 && !e.leaving) { endFoe(st, rng, w); continue; }
      foeStep(st, rng, w);
    }
    throw new Error('the fight does not end');
  }
  const sync = st => { const f = F(st), e = f.foes[f.tgt]; if (e.out) { const l = alive(st); if (l.length) f.tgt = l[0]; } const t = f.foes[f.tgt]; st.beast = { hp: t.hp, max: t.max, full: 1 }; };
  function next(st, rng) {
    const f = F(st); f.mine = 0; f.q = 0; f.at++; if (f.at < f.ord.length) return;
    f.at = 0;
    if (f.round >= LAST) return breakOff(st, rng);
    f.round++; f.me.bor = 0; f.shield = 0; f.wrong = 0; f.follow = 0; for (const e of f.foes) e.reacted = 0;
    const n = 6; if (f.round === n) { if (!has(st, 'Long Fight') && !has(st, 'Tireless') && !f.rage && !curse(st, 3)) tell(st, 'winded'); gfirst(st, 'full_winded', vars(st)); }
    if (f.foes.length < 2 && clockFull(st) && S.draw(st.seed, 'fight second ' + st.at, 2) === 0) { const b = secondOf(st); if (b && b.kind !== f.foes[0].b.kind) { f.foes.push(mkFoe(st, b, false)); f.ord.push(f.foes.length - 1); f.top = Number(num(b.Attack) > f.foes[0].b.Attack); tell(st, 'second', 0, { other: b.kind }); put(st, 'num', foeLine(st, b)); gfirst(st, 'full_two', vars(st)); } }
  }
  const foeLine = (st, b) => b.kind + (b.size ? ', ' + sizeWord(b).toLowerCase() : '') + ', level ' + b.level + ': Attack ' + b.Attack + ', damage ' + b.damage + ', Absorb ' + b.Absorb + ', Evade ' + b.Evade + ', Nerve ' + b.Nerve + ', ' + b.HP + ' Hit Points.';
  function breakOff(st, rng) {
    const f = F(st), sum = k => f.foes.reduce((n, e) => n + e[k], 0), foeLost = f.foe0 + f.foes.slice(1).reduce((n, e) => n + e.max, 0) - sum('hp'), meLost = f.hp0 - st.hp, yields = foeLost * st.hpMax > meLost * sum('max');
    tell(st, yields ? 'limit' : 'limit_you'); put(st, 'num', 'After ' + LAST + ' rounds: it lost ' + foeLost + ' of ' + sum('max') + ' Hit Points, you lost ' + meLost + ' of ' + st.hpMax + '.');
    if (yields) return win(st, 'force', false); close(st); tick(st, 'tick'); lostTry(st);
  }

  // ---------- your turn
  function bleed(st, rng, name, lv, sides) { const x = rollExpr(st, rng, lv + 'd' + sides); return { n: x.total, line: name + ': ' + lv + 'd' + sides + ' = ' + x.total + shown(x.dice) }; }
  function costMe(st, n) {                        // an effect takes an action from you
    const me = ME(st); if (has(st, 'Unbowed')) { me.minus = 1; return; } if (has(st, 'Bite Down') && !F(st).did.bite) { F(st).did.bite = 1; tell(st, 'shaken'); return; } me.lose += n;
  }
  function addMine(st, rng, name, i) {            // a condition on you
    const f = F(st), me = f.me;
    if (name === 'Stunned') { costMe(st, 2); if (me.lose) me.c.Stunned = 1; } else if (name === 'Held') me.c.Held = 1 + (i || 0); else if (name === 'Crippled') { me.c.Crippled = 1; me.c.Prone = 1; } else me.c[name] = 1;
    gfirst(st, 'cond_' + name, vars(st));
    if (i != null && f.twin === i && ['Held', 'Crippled', 'Bleeding'].indexOf(name) >= 0) addFoe(st, rng, i, name, 1, true);
  }
  function startMine(st, rng) {
    const f = F(st), me = f.me, a = auto(st.char); f.mine = 1; Object.assign(me, { atk: 0, hits: 0, rolled: 0, rep: {}, guard: 0, fg: 0, ans: { e: 0, w: 0, v: 0, s: 0, a: 0 }, moves: 0, still: 1, qc: 0, last: null, carry: 0, cup: 0, free: 0, hr: 0, off: 0 });
    f.mods = f.mods.filter(m => m.span !== 'turn');
    const base = me.legs ? 1 : me.c.Dazed || fatigue(st) >= 2 ? 2 : 3; me.max = 3; me.act = Math.max(0, base - me.lose - me.debt); me.lose = 0; me.debt = 0; me.base = base;
    const n = Math.max(0, st.char.scores.Stamina || 0) * (a.regen || 0); if (f.round > 1 && n && st.hp * 2 < st.hpMax) { st.hp = Math.min(st.hpMax, st.hp + n); put(st, 'num', 'Final Stand gives back ' + n + ' Hit Points. You: ' + st.hp + ' of ' + st.hpMax + '.'); }
    if (f.round > 1 && a.breath && st.pool.Breath != null) st.pool.Breath = Math.min(poolMax(st.char, 'Breath'), st.pool.Breath + 1);
    if (me.c.Bleeding) { const x = bleed(st, rng, 'Bleeding', st.char.level, 4); st.hp = Math.max(0, st.hp - x.n); tell(st, 'bleed_you', null, { dmg: x.n }); put(st, 'num', x.line + '. You: ' + st.hp + ' of ' + st.hpMax + '.'); if (st.hp <= 0 && drop(st, rng)) return; }
    if (me.act > 0) put(st, 'ask', say(st, 'turn') + (me.act < 3 ? ' You have ' + (me.act === 1 ? 'one action.' : 'two actions.') : ''), { part: 'turn' }); else put(st, 'ask', 'Round ' + f.round + '. You have no action this turn.', { part: 'turn' });
    gfirst(st, 'full_turn', vars(st));
  }
  function endMine(st, rng) {
    const f = F(st), me = f.me; const left = Math.max(0, me.act), hold = me.c.Dazed || me.c.Stunned ? 0 : Math.min(2, me.hold2 + left); me.act = 0; me.hold = hold; me.hold2 = 0; me.still = me.moves ? 0 : 1; me.wild = 0; me.cup = 0; me.sweep = 0;
    if (me.c.Stunned) delete me.c.Stunned; if (me.c.Dazed) delete me.c.Dazed; if (me.fresh > 0) me.fresh--;
    for (const e of f.foes) if (e.open > 0) e.open--;
    if (has(st, 'Shake It Off')) { const c = BAD.concat(['Weakened']).find(x => me.c[x]); if (c) { const lv = f.foes[f.tgt].b.level, spec = [Object.assign(side(st, 'Stamina', valueOf(st.char, 'Stamina'), { hold: false }), { adv: false }), { level: lv, number: f.foes[f.tgt].b.Attack, answer: 'Absorb' }], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, 'You', 'Stamina, Shake It Off', 'The ' + tgt(st).b.kind, 'the wound'); if (r.win === 'attack') { delete me.c[c]; tell(st, 'shaken'); } } }
    if (f.rage) {
      if (!me.drew && !(f.did.last)) me.empty++; me.drew = 0;
      if (me.empty > Math.max(0, st.char.scores.Stamina || 0) * (f.rage > 2 ? 2 : 1)) { if (has(st, 'Last One Standing') && !day(st, 'last')) { spendDay(st, 'last'); f.did.last = 1; } else { const t = f.rage; f.rage = 0; me.tired = t > 4 ? 1 : 2; tell(st, 'rage_end'); if (st.hp <= 0 && drop(st, rng)) return; } }
    }
    next(st, rng);
  }

  // ---------- the turn of a beast
  function startFoe(st, rng, i) {
    const f = F(st), e = f.foes[i]; f.q = 1; e.n = 0; e.ans = 0; e.did = {}; e.leaving = false;
    let base = e.c.Dazed ? 2 : 3; if (e.c.Paralysed || e.c.Unconscious) base = 0; e.act = Math.max(0, base - e.lose); if (e.lose >= 2 && e.c.Stunned) e.act = Math.min(e.act, 1); e.lose = 0;
    for (const [name, sides, kind] of [['Bleeding', 4, 'bleed_foe'], ['Burning', 6, 'burn_foe'], ['Freezing', 4, 'cold_foe'], ['Choking', 4, 'choke_foe']]) if (e.c[name]) {
      const lv = name === 'Burning' || (name === 'Freezing' && e.c[name] > 1) ? e.c[name] : e.b.level, x = bleed(st, rng, name, lv, sides); e.hp = Math.max(0, e.hp - x.n); tell(st, kind, i, { dmg: x.n }); put(st, 'num', x.line + '. ' + foeHp(e)); if (name === 'Bleeding' || name === 'Choking') f.me.drew = 1;
      if (e.hp <= 0) return fall(st, rng, i, false);
      if (name === 'Choking' && ++e.choke > Math.max(1, e.b.Stamina)) { tell(st, 'limp', i); return out(st, rng, i, 'down', false); }
      if (e.hp * 2 <= e.max && nerve(st, rng, i, 'half')) return;
    }
    if (e.act <= 0) { tell(st, 'f_lost', i); }
  }
  const foeHp = e => e.b.kind + ': ' + e.hp + ' of ' + e.max + '.';      // short: the strip shows it too
  function endFoe(st, rng, i) {
    const f = F(st), e = f.foes[i]; e.act = 0; if (e.ome > 0) e.ome--; delete e.c.Stunned; delete e.c.Dazed; if (e.c.Paralysed) delete e.c.Paralysed; if (e.c.Held === 2) delete e.c.Held;
    if (e.c.Frightened) {                         // the roll-off at the end of the turn, against whoever caused it
      const me = side(st, 'Charisma', scareVal(st), { own: false }), spec = [Object.assign(foeSide(st, i, e.b.Nerve, { own: true }), {}), Object.assign(me, { answer: 'Absorb' })], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, 'The ' + e.b.kind, 'Nerve', 'You', 'Charisma');
      if (r.win === 'attack') { delete e.c.Frightened; tell(st, 'steady', i); }
      else if (LEAVERS.indexOf(e.b.kind) >= 0 && !e.near && !stuck(e) && (!e.corner || e.b.kind === 'Herbivore')) { tell(st, 'flees', i); return out(st, rng, i, 'fled', false); }
    }
    f.struckIt = f.struckIt || {}; f.struckIt[i] = 0; next(st, rng);
  }
  const stuck = e => !!(e.c.Held || e.c.Bound || e.c.Crippled || e.c.Dismembered || e.c.Prone);
  function foeStep(st, rng, i) {                  // one thing a beast does, by the card of its kind
    const f = F(st), me = f.me, e = f.foes[i], b = e.b, kind = b.kind, d = e.did, spend = n => { e.act -= n; }, stop = () => { e.act = 0; };
    if (e.leaving) { e.leaving = false; if (!e.near) return; e.near = false; tell(st, kind === 'Charger' || kind === 'Herbivore' ? 'past' : 'backs', i); if (me.c.Held === 1 + i) delete me.c.Held; return; }
    if (e.c.Burning) { spend(1); delete e.c.Burning; tell(st, 'f_douse', i); return; }
    if (e.c.Choking || e.c.Held === 1) {          // your hold: a choke takes two actions, each a won roll-off
      spend(1); const s = side(st, 'Strength', valueOf(st.char, 'Strength'), { own: false }), spec = [foeSide(st, i, b.Attack, { own: true, body: true, dis: has(st, 'Iron Grip') }), Object.assign(s, { answer: 'Absorb' })]; d.tries = (d.tries || 0) + 1; if (d.tries > 1) spec[0].attackNo = d.tries; const r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, 'The ' + kind, 'to break free', 'You', 'Strength');
      if (r.win === 'attack') { d.free = (d.free || 0) + 1; if (!e.c.Choking || d.free > 1) { delete e.c.Choking; delete e.c.Held; tell(st, 'f_loose', i); } else tell(st, 'f_loose_no', i); } else tell(st, 'f_loose_no', i); return;
    }
    if (e.c.Held === 2) { if (e.near && !d.atk) return strike(st, i); stop(); if (!e.near) tell(st, 'f_lost', i); return; }
    if (e.c.Bound) { if (e.act >= 2) { spend(2); const spec = [foeSide(st, i, b.Attack, { own: true, body: true }), { level: st.char.level, raised: st.char.curse || 0, number: valueOf(st.char, 'Awareness'), answer: 'Absorb' }], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, 'The ' + kind, 'to break free', 'You', 'your binding'); if (r.win === 'attack') { delete e.c.Bound; tell(st, 'f_loose', i); } else tell(st, 'f_loose_no', i); } else if (!d.atk && e.near) return strike(st, i); else stop(); return; }
    if (e.c.Prone) { spend(1); delete e.c.Prone; tell(st, 'f_stand', i); return; }
    if (me.hid && !(kind === 'Prowler' && e.hid)) {      // it lost you: an action on Sense, with advantage, against the roll that still stands
      if (d.look) { if (me.hid === 'suspected' && e.near) { me.hid = ''; } else { stop(); return; } }
      else { d.look = 1; spend(1); const spec = [{ level: st.char.level, raised: st.char.curse || 0, number: me.hs.n, fixed: me.hs.d, plus: me.hs.p || 0, bare: st.char.bare || 0 }, Object.assign(foeSide(st, i, b.Sense, { adv: true }), { answer: 'Absorb' })], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, 'You', 'your hiding still stands', 'The ' + kind, 'Sense'); const found = r.win !== 'attack'; if (found) { me.hid = r.answer.total - r.attack.total >= 5 || r.answer.die === 20 ? '' : 'suspected'; } tell(st, found && !me.hid ? 'f_found' : 'f_look', i); return; }
    }
    const scared = !!e.c.Frightened, maimed = !!(e.c.Crippled || e.c.Dismembered);
    if (scared && LEAVERS.indexOf(kind) >= 0 && (!e.corner || kind === 'Herbivore') && !maimed) { if (e.near) { spend(1); d.backed = 1; return leaveMe(st, i); } stop(); if (!d.backed) tell(st, 'cower', i); return; }
    if (!e.near && (scared || maimed)) { stop(); tell(st, 'cower', i); return; }      // frightened: it cannot move closer
    const go = n => { spend(n || 1); e.near = true; tell(st, 'come', i, null, TF.come[kind] ? kind : 'Prowler'); };
    switch (kind) {
      case 'Charger': if (!e.near && d.atk) return stop(); if (!e.near) { d.charge = 1; return go(); } if (!d.atk) return strike(st, i); if (!d.past && !maimed && me.c.Held !== 1 + i) { d.past = 1; spend(1); return leaveMe(st, i); } return stop();
      case 'Juggernaut': if (!e.near) return go(); if ((d.atk || 0) < 2) return strike(st, i); return stop();
      case 'Scavenger': if (!e.near && d.atk) return stop(); if (!e.near) return go(); if (!d.atk) return strike(st, i); if (!d.past && !maimed) { d.past = 1; spend(1); return leaveMe(st, i); } return stop();
      case 'Herbivore':
        if (!e.near && d.atk) return stop();
        if (e.wayOut || (!e.near && !(f.struckIt && f.struckIt[i]) && f.round > 1)) { if (!stuck(e)) { tell(st, 'young', i); return out(st, rng, i, 'fled', false); } }
        if (!e.near) { stop(); tell(st, 'f_circle', i); return; } if (!d.atk) return strike(st, i); if (!d.past && !maimed) { d.past = 1; spend(1); return leaveMe(st, i); } return stop();
      case 'Ambusher':
        if (e.bait) { e.bait = 0; e.first = 1; e.hid = ''; spend(1); tell(st, 'baited', i); nerve(st, rng, i, 'kind'); return; }
        if (!e.near) { stop(); if (!e.hid) return sneak(st, rng, i, 'f_hide', 'f_hide_no'); tell(st, 'f_wait', i); return; }
        if (me.c.Held === 1 + i) { if (!d.drag && !d.atk) { d.drag = 1; spend(1); tell(st, 'f_drag', i); return; } if ((d.atk || 0) < 2) return strike(st, i); return stop(); }
        if (!d.atk) return strike(st, i); if (!d.grab) { d.grab = 1; return strike(st, i, true); } return stop();
      default:                                    // Prowler
        if (!e.near) {
          if (e.act < 2) { stop(); if (!e.hid) return sneak(st, rng, i, 'f_hide', 'f_hide_no'); tell(st, 'f_wait', i); return; }
          spend(2); d.crept = 1; if (e.hid !== 'hidden') { sneak(st, rng, i, '', 'f_seen'); if (!e.hid && F(st) === f && !e.out) { if (nerve(st, rng, i, 'kind')) return; if (e.c.Frightened) { stop(); return; } } }
          e.near = true; if (e.hid) tell(st, 'come', i, null, 'Prowler'); return;
        }
        if (!d.atk) return strike(st, i); if (d.crept || maimed) return stop();
        if (!d.past) { d.past = 1; spend(1); return leaveMe(st, i); } stop(); if (!e.near) return sneak(st, rng, i, 'f_hide', 'f_hide_no');
    }
  }
  function sneak(st, rng, i, good, bad) {         // its Stealth against your Sense; the state is read from the margin
    const e = F(st).foes[i], spec = [foeSide(st, i, e.b.Stealth || 0, { own: true, body: true }), Object.assign(side(st, 'Awareness', valueOf(st.char, 'Awareness'), { own: false }), { answer: 'Absorb' })]; if (has(st, 'The Quarry') && quarry(st, i)) { e.hid = ''; return; }
    if (alive(st).length > 1 && !has(st, 'Light Sleeper')) spec[1].dis = true;
    const r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, 'The ' + e.b.kind, 'Stealth', 'You', 'Sense'); e.hid = r.win === 'attack' ? 'hidden' : r.answer.total - r.attack.total >= 5 || r.attack.die === 1 ? '' : 'suspected';
    if (e.hid && good) tell(st, good, i); if (!e.hid && bad) tell(st, bad, i); if (e.hid) gfirst(st, 'full_hidden', vars(st));
  }
  function strike(st, i, grab) {                  // a blow of a beast: it waits for your answer
    const f = F(st), e = f.foes[i]; e.act--; if (!grab) { e.n++; e.did.atk = (e.did.atk || 0) + 1; }
    if (grab && (has(st, 'Nothing Moves Me') || f.free)) { tell(st, 'choke_hold', i); return; }
    const k = on(st, i, () => mods(st, 'def')), sur = e.hid; e.hid = '';
    if (!grab && (k.skip || k.self)) {
      const m = f.mods.find(x => (x.on == null || x.on === i) && (x.k.skip || x.k.self));
      if (k.skip) { put(st, 'text', sayUse(st, 'skip', { say: m.nm }, { beast: e.b.kind }), { part: 'held back' }); return spendMarks(st, 'def', i); }
      const d = rollExpr(st, rngOf(st), e.b.damage), n = Math.max(0, d.total); e.hp = Math.max(0, e.hp - n); put(st, 'text', sayUse(st, 'self', { say: m.nm }, { dmg: n, beast: e.b.kind }), { part: 'held back' }); put(st, 'num', 'Damage: ' + e.b.damage + ' = ' + n + shown(d.dice) + '. ' + foeHp(e)); spendMarks(st, 'def', i); if (e.hp <= 0) fall(st, rngOf(st), i, false); return;
    }
    // while you hold a beast, it can stand in the way of the blow of another
    const s = has(st, 'Living Shield') && !f.shield && !grab ? f.foes.findIndex((x, j) => j !== i && !x.out && x.c.Held) : -1;
    if (s >= 0) { f.shield = 1; const h = f.foes[s], spec = [foeSide(st, i, e.b.Attack, { own: true, body: true }), foeSide(st, s, h.b.Absorb, {})], r = rollOff(st, rngOf(st), spec[0], Object.assign(spec[1], { answer: 'Absorb' })); tell(st, 'shield', s); putRoll(st, r, 'The ' + e.b.kind, 'Attack', 'The ' + h.b.kind, 'Absorb'); if (r.win === 'attack') { const d = rollExpr(st, rngOf(st), e.b.damage), n = Math.max(0, d.total); h.hp = Math.max(0, h.hp - n); put(st, 'num', 'Damage: ' + e.b.damage + ' = ' + n + shown(d.dice) + '. ' + foeHp(h)); if (h.hp <= 0) fall(st, rngOf(st), s, false); } return; }
    f.blow = { i: i, n: grab ? 1 : e.n, sur: sur, grab: grab ? 1 : 0, then: '' };
  }
  function leaveMe(st, i) {                       // a beast leaves your reach: you may strike, or follow your Quarry
    const f = F(st), e = f.foes[i]; e.leaving = true; if (!e.near || e.hid === 'hidden') return;
    const free = has(st, 'Long Stride') && !f.follow, follow = has(st, 'No Escape') && quarry(st, i);
    if ((canReact(st) && meleeReady(st)) || (follow && !ME(st).c.Held)) f.re = { i: i, why: 'leaves', follow: follow ? (free ? 2 : 1) : 0, strike: canReact(st) && meleeReady(st) ? 1 : 0 };
  }
  const meleeReady = st => !(shoots(st) && !blade(st)) && !(curse(st, 26) && F(st).round === 1) && !(ME(st).hid);

  // ---------- your answer to a blow
  function answer(st, rng, id, r) {
    const f = F(st), me = f.me, bl = f.blow, e = f.foes[bl.i], x = id === 'best' ? bestAnswer(st, bl, r).x : myAnswers(st, bl).find(y => y.id === id); if (!x) throw new Error('you cannot answer that way now');
    if (r) { if (!canReact(st)) throw new Error('you have no action to give for it'); }
    const spec = foeBlowSpec(st, bl, x, r); if (r) payReact(st);
    if (x.id === 'Evade') me.ans.e++; else if (x.id === 'Deflect') { me.ans[x.hand]++; me.fg = 0; } else if (x.id === 'Absorb' && st.char.selfAbs) me.ans.a++; if (r === 'guard') me.guard = 1;
    me.after10 = 0; if (!bl.grab) { me.guard = 0; e.ome = 0; } f.blow = null; st.phase = 'fight';
    const roll = rollOff(st, rng, spec[0], spec[1]); putRoll(st, roll, 'The ' + e.b.kind, bl.grab ? 'Grapple' : 'Attack', 'You', x.name + (r === 'brace' ? ', braced' : '')); gwhy(st, roll, spec, false, e.b.kind);
    return settle(st, rng, { k: 'answer', f: 1, i: bl.i, a: x.id, n: x.name, grab: bl.grab, sur: bl.sur, then: bl.then, beast: e.b.kind, charge: e.did.charge || 0 }, roll, spec);
  }
  function answerDone(st, rng, c, r) {
    const f = F(st), me = f.me, e = f.foes[c.i], b = e.b, k = on(st, c.i, () => mods(st, 'def')), first = !e.first; if (!c.grab) e.first = 1;
    if (c.grab) { if (r.win) { if (freeHold(st)) { tell(st, 'choke_hold', c.i); } else { addMine(st, rng, 'Held', c.i); tell(st, 'f_grab', c.i); } } else tell(st, 'f_grab_no', c.i); if (r.dt - r.at >= OPEN && !r.win) e.open = Math.max(e.open, 1); return run(st, rng); }
    const margin = r.at - r.dt;
    if (r.win) {
      let expr = b.damage; if (k.fs) expr = String(expr).replace(/\d*d\d+(\s*\+\s*d\d+)?/, m => stepUp(m, -1)); if (me.legs) me.legs = 2;
      const crit = r.ad === 20 && r.at > r.dt, m = /^(.*?)([+-]\d+)?$/.exec(expr.replace(/\s+/g, '')), dice = m[1], add = Number(m[2] || 0), one = rollExpr(st, rng, dice), two = crit ? rollExpr(st, rng, dice) : null, main = two ? Math.max(one.total + two.total, diceMax(dice)) : one.total, full = Math.max(0, main + add), soak = Math.min(full, Math.max(0, (st.char.absorb || 0) - ceilingOf(st.char)));
      const after = full - soak, dmg = k.half ? Math.floor(after / 2) : after; st.hp = Math.max(0, st.hp - dmg);
      tell(st, crit ? 'foe_crit' : 'foe_hit', c.i, { dmg: dmg }, crit ? null : b.kind);
      put(st, 'num', 'Damage: ' + dice + (crit ? ' twice' : '') + (add ? ' ' + plus(add) : '') + ' = ' + full + shown(one.dice.concat(two ? two.dice : [])) + (soak ? ', your armour takes ' + soak : '') + (k.half ? ', halved: ' + dmg : '') + '. You: ' + st.hp + ' of ' + st.hpMax + '.');
      f.hurt = 1; if (k.back && after > dmg) { const n = after - dmg; e.hp = Math.max(0, e.hp - n); put(st, 'text', sayUse(st, 'back', { say: f.mods.find(m => m.k.back).nm }, { dmg: n, beast: b.kind }), { part: 'back' }); put(st, 'num', foeHp(e)); }
      if (crit) { gfirst(st, 'full_crit', vars(st)); if (EDGED.indexOf(b.kind) >= 0 && dmg) addMine(st, rng, 'Bleeding', c.i); }
      f.mods = f.mods.filter(m => m.span !== 'hit' || (m.on != null && m.on !== c.i));
      if (margin >= OPEN) { e.ome = 2; if (curse(st, 23)) addMine(st, rng, 'Crippled', c.i); }
      if (dmg * 4 >= st.hpMax) { if (curse(st, 28)) costMe(st, 1); if (curse(st, 43)) me.wild = 1; }
      spendMarks(st, 'def', c.i);
      if (st.hp <= 0 && drop(st, rng)) return st;
      if (e.hp <= 0) { fall(st, rng, c.i, false); if (F(st) !== f) return st; }
    } else {
      tell(st, c.a === 'Pane' ? 'held_plain' : 'held_' + c.a, c.i); spendMarks(st, 'def', c.i); const won5 = -margin >= 5, won10 = -margin >= OPEN;
      if (won10 || (won5 && c.a === 'Deflect' && has(st, 'Turn the Blade')) || on(st, c.i, () => st.char && f.mods.some(m => m.nm === 'Untouched'))) { e.open = Math.max(e.open, 1); gfirst(st, 'full_open', vars(st)); }
      if (won10) after10(st);
      if (curse(st, 58) && !f.did.laugh) { f.did.laugh = 1; const spec = [side(st, 'Resilience', valueOf(st.char, 'Resilience'), { own: false }), { level: 1, number: 0, answer: 'Absorb' }], q = rollOff(st, rng, spec[0], spec[1]); putRoll(st, q, 'You', 'Resilience', 'The laughter', 'a plain die'); if (q.win !== 'attack') { tell(st, 'laugh'); costMe(st, 1); } }
      if (c.a === 'Evade' && won5 && !f.wrong && has(st, 'Wrong Target')) { const o = f.foes.findIndex((x, j) => j !== c.i && !x.out && x.near); if (o >= 0) { f.wrong = 1; const w = f.foes[o], an = foeAnswer(st, o, {}), spec = [foeSide(st, c.i, b.Attack, { own: true, body: true }), answerSide(st, o, an, {})], q = rollOff(st, rng, spec[0], spec[1]); putRoll(st, q, 'The ' + b.kind, 'Attack', 'The ' + w.b.kind, an.name); if (q.win === 'attack') { const d = rollExpr(st, rng, b.damage), n = Math.max(0, d.total); w.hp = Math.max(0, w.hp - n); tell(st, 'wrong', c.i, { dmg: n }); put(st, 'num', 'Damage: ' + b.damage + ' = ' + n + shown(d.dice) + '. ' + foeHp(w)); if (w.hp <= 0) fall(st, rng, o, false); } } }
      if (F(st) !== f) return st;
      if (first && b.kind === 'Ambusher') nerve(st, rng, c.i, 'kind'); else if (b.kind === 'Charger' && c.charge && !c.then) { const wall = e.wall; e.wall = 0; if (wall) tell(st, 'wall_hit', c.i); nerve(st, rng, c.i, 'kind', wall); }
      if (F(st) !== f) return st;
      if (!e.out && !c.then && e.near && meleeReady(st)) {
        const rip = c.a === 'Deflect' && (has(st, 'Quicker Answer') ? (won5 ? 2 : 1) : has(st, 'Riposte') ? (won10 ? 2 : won5 ? 1 : 0) : 0);
        if (rip === 2) f.re = { i: c.i, why: 'riposte', free: 1, strike: 1 }; else if ((rip || won10) && canReact(st)) f.re = { i: c.i, why: rip ? 'riposte' : 'open', strike: 1 };
      }
    }
    if (c.then) { leave(st, rng, c.then); }
    return run(st, rng);
  }
  function after10(st) { const me = ME(st); if (curse(st, 55)) { me.after10 = 1; if (day(st, 'noon') < 2) { spendDay(st, 'noon'); me.two = 1; } } }
  const freeHold = st => { const n = [9, 40, 52].indexOf(st.char.curseId) >= 0; if (!n || day(st, 'knot')) return false; spendDay(st, 'knot'); F(st).free = 1; return true; };
  function drop(st, rng) {                        // you are at 0 Hit Points: what may keep you up, or the end. true: the fight is over
    const f = F(st), me = f.me, m = f.mods.find(x => x.k.no1), h = m ? { say: m.nm } : held(st.char).find(x => x.x.k.save && !lacks(st, x));
    if (h) { if (!m) pay(st, h); st.hp = 1; put(st, 'text', sayUse(st, 'save', h, { beast: tgt(st).b.kind }), { part: 'save' }); put(st, 'num', 'You: 1 of ' + st.hpMax + ' Hit Points.'); return false; }
    if (curse(st, 23) && day(st, 'roof') < 2) { spendDay(st, 'roof'); st.hp = 1; tell(st, 'stay_up'); put(st, 'num', 'The Stripped Roof: you stand at 1 of ' + st.hpMax + ' Hit Points.'); return false; }
    if (f.rage >= 4) { tell(st, 'stay_up'); me.empty++; return false; }
    if (has(st, 'Last Legs') && !me.legs) { me.legs = 1; me.act = Math.min(me.act, 1); tell(st, 'stay_up'); put(st, 'num', 'Last Legs: one action a turn, until you are healed or hit again.'); return false; }
    tell(st, 'down'); const n = Math.max(1, st.char.scores.Stamina || 0); put(st, 'num', 'The count of the dying: it passes your Stamina (' + n + ') after ' + (n + 1) + ' of your turns, and nobody is here to end it.');
    result(st, false, null, false, true); st.fight = null; finish(st); return true;
  }

  // ---------- what a blow of yours does
  function blow(st, rng, i, o) {                  // o: part, react, id (an ability that is a blow), sweep
    const f = F(st), me = f.me, e = f.foes[i], q = blowSpec(st, i, o), h = o.id ? held(st.char).find(x => x.id === o.id) : null, dice = h ? on(st, i, () => powerDice(st, h)) : null;
    if (!o.react) { me.atk++; me.rolled++; me.rep.attack = me.atk; me.carry = 0; if (q.n > 1 && q.spec[0].second && me.cup) me.cup = 0; if (q.n > 1) gfirst(st, 'full_repeat', vars(st)); }
    const sur = me.hid; me.hid = ''; me.hs = null; const lent = o.react ? null : spent(st, q.name); e.open = 0; e.any = 0; e.calm = 0; f.struckIt = f.struckIt || {}; f.struckIt[i] = 1; e.struck = 1;
    if (h) pay(st, h);
    const r = rollOff(st, rng, q.spec[0], q.spec[1]); if (q.ans.type === 'Evade') e.ans++;
    putRoll(st, r, 'You', q.name + (o.part ? ', at the ' + o.part : '') + (h ? ', ' + h.say : '') + (lent ? ', with ' + lent : '') + (o.react ? ', a reaction' : ''), 'The ' + e.b.kind, q.ans.name); gwhy(st, r, q.spec, true, e.b.kind);
    me.last = i;
    return settle(st, rng, { k: 'fblow', f: 1, i: i, part: o.part || '', react: o.react ? 1 : 0, id: o.id || '', dice: dice, ans: q.ans.name, lent: lent, beast: e.b.kind, sur: sur }, r, q.spec);
  }
  function blowDone(st, rng, c, r) { blowEffect(st, rng, c, r); return run(st, rng); }
  function blowEffect(st, rng, c, r) {
    const f = F(st), me = f.me, e = f.foes[c.i], margin = r.at - r.dt, h = c.id ? held(st.char).find(x => x.id === c.id) : null;
    if (!r.win) {
      if (h) put(st, 'text', sayUse(st, 'a_loss', h, { beast: e.b.kind }), { part: 'power', eff: 'a', win: false, nm: h.say }); else tell(st, 'miss_' + (TF['miss_' + c.ans] ? c.ans : 'Absorb'), c.i, null, null, { part: 'full miss' }); lentLine(st, c.lent, false); spendMarks(st, 'blow', c.i); if (h) spendMarks(st, 'spell', c.i);
      if (-margin >= OPEN) e.ome = Math.max(e.ome, 1); return;
    }
    const clean10 = margin >= OPEN && !plainWin(st), w = on(st, c.i, () => blowDice(st)), a = auto(st.char); let dmg, line, dice = [], crit = false, ends = false;
    if (h && h.x.arg === 'kill') { dmg = e.hp; line = 'all it has left'; }
    else if (h && h.x.arg === 'lay') { dmg = Math.min(st.pool.lay, e.hp); st.pool.lay -= dmg; line = 'from Lay on Hands'; }
    else {
      const die1 = h && c.dice ? c.dice.expr.split(' + ')[0] : w.die, rest = h && c.dice ? c.dice.expr.split(' + ').slice(1).join(' + ') : ''; let base = h && c.dice ? weaponDie(st.char, st.char.weapon, 0) : w.die, extra = '';
      if (h && c.dice) { extra = c.dice.expr.slice(base.length).replace(/^\s*\+\s*/, ''); if (c.dice.expr.indexOf(base) !== 0) { base = die1; extra = rest; } }
      if (me.dp1 && !c.react) { base = stepUp(base, 1); me.dp1 = 0; }
      crit = (r.ad === 20 && r.at > r.dt) || w.crit; const one = rollExpr(st, rng, base), two = crit || w.best ? rollExpr(st, rng, base) : null, more = w.more && !h ? rollExpr(st, rng, w.more) : extra ? rollExpr(st, rng, extra) : null, off = !h && w.two && (has(st, 'Storm of Steel') || r.ad === 20 || r.at - 5 > r.dt || (!me.off && a.pair)) ? rollExpr(st, rng, w.two) : null; if (off) me.off = 1;
      const main = crit ? Math.max(one.total + two.total, diceMax(base)) : w.best ? Math.max(one.total, two.total) : one.total, add = (h && c.dice ? c.dice.add : w.add) + (curse(st, 26) && me.atk === 1 && !c.react ? 2 : 0) + (curse(st, 55) && st.hp >= st.hpMax ? 2 : 0);
      dice = one.dice.concat(two ? two.dice : [], more ? more.dice : [], off ? off.dice : []); dmg = Math.max(0, main + (more ? more.total : 0) + (off ? off.total : 0) + add);
      line = base + (crit ? ' twice' : w.best ? ' twice, the higher kept' : '') + (more ? ' + ' + (h ? extra : w.more) : '') + (off ? ' + ' + w.two + ' for the second blade' : '') + (add ? ' ' + plus(add) : '');
      if (c.half) { dmg = Math.floor(dmg / 2); line += ', halved'; }
    }
    e.hp = Math.max(0, e.hp - dmg); me.hits++; if (dmg) me.drew = 1; const real = c.part && !(r.ad === 20 && r.at <= r.dt) ? c.part : '';
    if (h) put(st, 'text', sayUse(st, 'a_win', h, { dmg: dmg, beast: e.b.kind }), { part: 'power', eff: 'a', win: true, nm: h.say }); else tell(st, crit ? 'crit' : real ? 'hit_part' : 'hit', c.i, { dmg: dmg, part: real }, null, { part: 'full hit' });
    put(st, 'num', 'Damage: ' + line + ' = ' + dmg + shown(dice) + '. ' + foeHp(e)); lentLine(st, c.lent, true); spendMarks(st, 'blow', c.i); if (h) spendMarks(st, 'spell', c.i);
    if (clean10 || (a.edge5 && margin >= 5)) { e.open = c.react ? 1 : 2; gfirst(st, 'full_open', vars(st)); } if (margin >= OPEN) after10(st);
    if (crit && r.ad === 20) {
      gfirst(st, 'full_crit', vars(st)); const bare = !st.char.weapon || st.char.weapon === 'Unarmed', shot = st.char.weapon === 'Mechanical';
      if (real === 'head' && !shot) ends = true; else if (real && !shot) addFoe(st, rng, c.i, bare ? 'Crippled' : 'Dismembered', 1); else if (!bare && dmg) addFoe(st, rng, c.i, 'Bleeding', 1);
    }
    if (e.hp <= 0 || ends) { if (ends) e.hp = 0; return fall(st, rng, c.i, margin >= OPEN && !plainWin(st, true)); }
    if (real === 'leg' && e.b.kind === 'Juggernaut' && !e.tests.leg) { e.tests.leg = 1; if (nerve(st, rng, c.i, 'kind')) return; }
    afterWound(st, rng, c.i);
  }
  const plainWin = (st, peek) => { if (!curse(st, 3) || st.here.plain) return false; if (!peek) st.here.plain = 1; return true; };      // the first win by 10 of an encounter is a plain win
  function afterWound(st, rng, i) {               // the World Master calls the nerve test at first blood and at half its Hit Points
    const f = F(st), e = f.foes[i]; if (e.hp * 2 <= e.max && !e.tests.half) { e.tests.half = e.tests.first = 1; return nerve(st, rng, i, 'half'); }
    if (!e.tests.first && e.hp < e.max) { e.tests.first = 1; if (e.b.kind !== 'Juggernaut') return nerve(st, rng, i, 'first'); } return false;
  }
  function nerve(st, rng, i, why, adv) {               // free for you: Charisma + Intimidating against its Nerve. true: it is gone
    const f = F(st), e = f.foes[i]; if (e.out || e.c.Frightened) return false; if (why === 'half') { if (e.tests.half === 2) return false; e.tests.half = 2; }
    const a = side(st, 'Charisma', scareVal(st), { own: false, dis: e.corner, adv: !!adv }), spec = [a, Object.assign(foeSide(st, i, e.b.Nerve, {}), { answer: 'Absorb' })], r = rollOff(st, rng, spec[0], spec[1]);
    putRoll(st, r, 'You', 'Charisma, its nerve is tested', 'The ' + e.b.kind, 'Nerve'); gfirst(st, 'full_nerve', vars(st));
    if (r.win !== 'attack') { tell(st, 'nerve_no', i); return false; }
    if (r.attack.total - r.answer.total >= OPEN) { tell(st, 'flees', i); out(st, rng, i, 'fled', false); return true; }
    e.c.Frightened = 1; tell(st, 'nerve_' + why, i); gfirst(st, 'cond_Frightened', vars(st)); return false;
  }
  function addFoe(st, rng, i, name, lv, echo) {   // a condition on a beast
    const f = F(st), e = f.foes[i]; if (e.out) return;
    if (name === 'lose1') e.lose += 1; else if (name === 'Stunned') { e.c.Stunned = 1; e.lose += 2; } else if (name === 'Crippled' || name === 'Dismembered') { e.c[name] = 1; e.c.Prone = 1; if (name === 'Dismembered') e.c.Bleeding = 1; } else e.c[name] = lv || 1;
    if (name === 'Choking') e.choke = 0; gfirst(st, 'cond_' + name, vars(st));
    if (!echo && f.twin === i && !f.did.twinned && ['Bleeding', 'Held', 'Crippled', 'Stunned', 'Dazed', 'Weakened'].indexOf(name) >= 0) { f.did.twinned = 1; addMine(st, rng, name); }
  }
  function fall(st, rng, i, clean) { const e = F(st).foes[i]; e.hp = 0; tell(st, 'falls', i); return out(st, rng, i, 'down', clean); }
  function out(st, rng, i, how, clean) {          // a beast is out of the fight: down, fled, or gone its way
    const f = F(st), me = f.me, e = f.foes[i]; e.out = how; e.act = 0; e.leaving = false; if (me.c.Held === 1 + i) delete me.c.Held; if (f.blow && f.blow.i === i) f.blow = null; if (f.re && f.re.i === i) f.re = null;
    if (how === 'down') { if (f.mods.some(m => m.k.brand && (m.on == null || m.on === i))) st.pool.Favours = Math.min(poolMax(st.char, 'Favours'), (st.pool.Favours || 0) + 1); if (has(st, 'Carry Through') && f.ord[f.at] === 'you') me.carry = 1; if (f.rage && auto(st.char).harvest) st.hp = Math.min(st.hpMax, st.hp + Math.max(0, st.char.scores.Stamina || 0)); }
    f.mods = f.mods.filter(m => m.on !== i); if (how !== 'words') f.words = 0; const l = alive(st);
    if (l.length) { f.tgt = l[0]; tell(st, 'other', i); if (how === 'down' && has(st, 'Rampage') && !f.foes[l[0]].near && f.ord[f.at] === 'you') { f.foes[l[0]].near = true; tell(st, 'close', l[0]); } return true; }
    win(st, how === 'words' ? 'words' : 'force', clean); return true;
  }
  function close(st) { const f = F(st); if (curse(st, 47)) st.winded = true; const t = f.foes[0]; st.beast = { hp: Math.max(1, t.hp), max: t.max, full: 1 }; st.fight = null; rumourCheck(st); }
  function win(st, way, clean) {
    const f = F(st), up = f.me.legs || (f.rage >= 4 && has(st, 'Last Legs')); if (st.hp <= 0 && !up) { f.rage = 0; if (drop(st, null)) return; } if (st.hp <= 0) st.hp = 1;
    put(st, 'text', say(st, 'gone') + ' ' + heldLine(st), { part: 'win' }); if (clean) gfirst(st, 'clean', vars(st)); if (way === 'words') st.lastWay = 'words'; close(st); won(st, way, clean);
  }

  // ---------- the abilities in a full fight
  const isCost = c => c.p === 'cast';
  function costOf(st, h, q) {                     // in actions, by its own text
    const x = h.x, full = x.e === 'f' && FULL[noClass(h.name)]; if (full) return full.cost; if (x.e === 'e') return 0; if (q === 1) return 1;
    if (PW.ACTIONS && PW.ACTIONS[h.name] != null) return PW.ACTIONS[h.name]; const force = x.e === 'a' && /Telekinesis/.test(h.name) && has(st, 'Quick Force') && st.pool.Flux > 0;
    if (x.cost.some(isCost)) return force ? 1 : auto(st.char).cast5 && F(st) && ME(st).act === 3 ? 3 : 2; const m = x.cost.find(c => c.p === 'm' || c.p === 'mv'); if (m) return m.p === 'm' && m.n === 1 ? 1 : 2;
    const t = /(\d) actions?/.exec(h.text); if (t) return Number(t[1]); if (/a reaction|held or borrowed/.test(h.text)) return h.name === 'Jinx' && has(st, 'Every Thread') ? 0 : 1; return h.x.t === 'round' ? 2 : 0;
  }
  const quickable = h => h.x.cost.some(isCost) && ['point', '2d4'].indexOf(h.x.arg) >= 0 && h.x.e === 'a' && !(h.least > 1) && !/least Spell Level/.test(h.text) && h.name !== 'Grave Grip' && h.name !== 'Lance of Thought';
  function whyNot(st, h, q) {
    const f = F(st), me = f.me, x = h.x, e = tgt(st), fu = x.e === 'f' ? FULL[noClass(h.name)] : null; if (x.e === 'f' && !fu) return x.why; if (x.t === 'auto' || (fu && fu.how === 'auto')) return 'it is always on';
    if (st.phase !== 'fight') return 'not now: a blow is coming'; if (x.e === 'd') return 'not in the middle of a fight'; if (me.wild) return 'your temper has broken: this turn holds only attacks'; if (curse(st, 60) && st.here['did ' + h.id]) return 'The Measured Cup: once an encounter';
    if (x.e === 'e') { if (st.edged) return st.lend ? 'an edge is already waiting for your next roll' : 'one edge an encounter, and it is used'; return lacks(st, h); }
    if (x.e === 'b' && st.hp >= st.hpMax && !me.c.Bleeding) return 'you are not hurt'; const cost = costOf(st, h, q); if (me.act < cost) return 'it takes ' + cost + ' actions, and you have ' + me.act;
    if (fu) {
      const n = noClass(h.name); if (fu.once === 'day' && st.uses[h.id]) return 'used today: a night brings it back'; if (fu.once === 'fight' && f.did[h.id]) return 'used in this fight';
      if (n === 'Chokehold') return !e.c.Held ? 'you must hold the beast first' : e.c.Choking ? 'it is choking already' : ''; if (n === 'Sweeping') return me.atk > 2 ? 'three attacks a turn at most' : alive(st).filter(i => f.foes[i].near).length < 2 ? 'it needs two foes near you' : (curse(st, 26) && f.round === 1) ? 'not in the first round, says your curse' : '';
      if (n === 'Wide Net') return alive(st).length < 2 ? 'it needs two foes' : me.wide ? 'it is ready' : ''; if (n === 'Empty the Cylinder') return st.char.weapon !== 'Mechanical' ? 'it needs a gun in your hand' : alive(st).length < 2 ? 'it needs two foes' : me.atk > 2 ? 'three attacks a turn at most' : ''; if (/^Destiny/.test(n)) { const m = 5; return f.twin != null ? 'it is in force' : (st.char.scores.Conviction || 0) < m ? 'it needs Conviction ' + m : (st.pool.mir || 0) < m ? 'not enough miracle levels left today' : ''; } return '';
    }
    if (x.e === 'a') { if (me.atk > 2) return 'three attacks a turn at most'; if (e.hid === 'hidden') return 'the beast is hidden'; if (isBlow(h) && !reach(st, f.tgt)) return 'the beast is far: close in first'; if (h.name === 'Lay Trap' && (f.round > 1 || me.atk || e.did.atk)) return 'a trap is laid before the fight'; if (isBlow(h) && curse(st, 26) && f.round === 1) return 'not in the first round, says your curse'; }
    if (q === 1) { if (me.qc >= (has(st, 'Many Hands') ? 2 : 1)) return 'one Quick Cast a turn'; if (!(st.pool.cast > 0) && !(auto(st.char).freecast && !st.here.freecast)) return 'no casts left today'; return ''; }
    if (x.k.rage) return f.rage ? 'you already rage' : fatigue(st) ? 'not while you are Winded or Spent' : lacks(st, h); if (f.mods.some(m => m.id === h.id)) return 'it is in force'; if (h.name === 'Reckless Striker' && fatigue(st)) return 'never while you are Winded or Spent';
    if (h.name === 'Nature: Moderate miracle' && !e.near) return lacks(st, h); return lacks(st, h);
  }
  function castSpec(st, h, q) {                   // a spell, a miracle or a trick that rolls: { spec, name, vs }
    const f = F(st), i = f.tgt; if (h.x.e === 'a' && isBlow(h)) { const b = blowSpec(st, i, { vs: h.x.vs === 'Evade' ? 'Evade' : '' }); return { spec: b.spec, name: b.name, vs: b.ans.name, blow: 1 }; }
    return on(st, i, () => {
      const p = powerRoll(st, h), a = p.spec[0], d = p.spec[1], k = mods(st, 'spell'), over = !q && auto(st.char).cast5 && isCast(h) && f.me.act === 3 ? 5 : 0, n = q ? Math.min(3, f.me.qc + 1) : 1, s = side(st, p.name, a.number, { n: n, plus: (k.h5 ? 5 : 0) + over - (f.me.wide && h.x.e === 'a' && h.x.cost.some(isCost) ? 5 : 0), adv: !!(k.ha || f.foes[i].any || f.foes[i].open > 0 || f.foes[i].c.Stunned || f.me.hid === 'hidden') });
      if (h.x.e === 'a') unsuited(st, s); let vs = p.vs, dd = d; if (h.x.vs === 'body' || h.x.vs === 'Evade') { const an = foeAnswer(st, i, k, h.x.vs === 'Evade' ? 'Evade' : ''); vs = an.name; dd = answerSide(st, i, an, k); } else { dd = foeSide(st, i, d.number, { dis: !!k.hd }); dd.answer = 'Absorb'; }
      return { spec: [s, dd], name: p.name, vs: vs };
    });
  }
  function use(st, m, rng) {
    const id = m.a, q = m.q === 1 ? 1 : 0, h = held(st.char).find(x => x.id === id); if (!h) throw new Error('your character does not hold that ability'); if (q && !quickable(h)) throw new Error('that is no Quick Cast'); const no = whyNot(st, h, q); if (no) throw new Error(no);
    const f = F(st), me = f.me, i = f.tgt, e = f.foes[i], x = h.x, n0 = noClass(h.name), cost = costOf(st, h, q), tag = (ef, w) => Object.assign({ part: 'power', eff: ef, nm: h.say }, w == null ? {} : { win: w }), sn = { beast: e.b.kind };
    st.steps.push(q ? { c: 'use', a: id, q: 1, d: [] } : { c: 'use', a: id, d: [] }); put(st, 'you', (q ? 'Quick Cast: ' : 'Use an ability: ') + h.name + '.', { nm: h.say, eff: x.e }); if (curse(st, 60)) st.here['did ' + h.id] = 1;
    if (x.e === 'e') { pay(st, h); st.edged = true; st.lend = { id: id, nm: h.say, sc: x.arg }; put(st, 'text', sayUse(st, 'e_call', h, sn), tag('e')); gfirst(st, 'edge', vars(st)); return run(st, rng); }
    if (x.e === 'f') return special(st, rng, h, n0, cost);
    const over = !q && cost === 3 && isCast(h) && auto(st.char).cast5, force = cost === 1 && !q && /Telekinesis/.test(h.name) && has(st, 'Quick Force') && isCast(h); 
    if (x.e === 'b') {
      let expr = '', n, d = null; const p = x.arg.split('*'), miss = st.hpMax - st.hp, mi = mirOf(st, h), had = st.hp, ch = st.char; me.act -= cost;
      if (x.arg === 'lay') { n = Math.min(miss, st.pool.lay); st.pool.lay -= n; } else if (x.arg === 'wind') n = 10 + (ch.scores.Stamina || 0); else if (x.arg === 'half') { const g = Math.min(miss, Math.floor(st.hpMax / 2)); n = g - Math.floor(g / 2); }
      else { expr = manyDice(p[0], p[1] === 'SL' ? spellLevel(ch) : Math.max(1, mi.n)); d = rollExpr(st, rng, expr); n = d.total; }
      pay(st, h); st.hp = Math.min(st.hpMax, st.hp + n); if (me.legs && st.hp > 0) me.legs = 0; const blood = me.c.Bleeding; delete me.c.Bleeding; if (x.arg === 'lay' && has(st, 'Hands That Mend')) { const c = ['Burning', 'Freezing', 'Weakened', 'Stunned', 'Dazed'].find(y => me.c[y]); if (c) delete me.c[c]; }
      put(st, 'text', sayUse(st, 'b', h, sn), tag('b')); put(st, 'num', 'Hit Points back: ' + (d ? expr + ' = ' + n + shown(d.dice) : n) + '. You: ' + st.hp + ' of ' + st.hpMax + ' (' + (st.hp - had) + ' more).' + (blood ? ' The bleeding stops.' : '')); return run(st, rng);
    }
    const s = x.e === 'a' || x.roll ? castSpec(st, h, q) : null; 
    if (x.e === 'a' && isBlow(h)) { me.act -= cost; return blow(st, rng, i, { id: h.id, vs: x.vs }); }
    if (s) {
      const strikes = x.e === 'a', dice = strikes ? on(st, i, () => powerDice(st, h, q ? -1 : 0, q ? 1 : 0)) : null; me.act -= cost; if (q) me.qc++; if (strikes) { me.atk++; me.rolled++; me.last = i; f.struckIt = f.struckIt || {}; f.struckIt[i] = 1; e.struck = 1; e.calm = 0; }
      const lent = spent(st, s.name), sur = me.hid, wide = strikes && me.wide && x.cost.some(isCost); if (strikes) { me.hid = ''; me.hs = null; } e.open = 0; e.any = 0; if (force) st.pool.Flux--; pay(st, h); if (wide) me.wide = 0;
      const r = rollOff(st, rng, s.spec[0], s.spec[1]); if (s.vs === 'Evade' && s.spec[1].answer === 'Evade') e.ans++; putRoll(st, r, 'You', s.name + ', ' + h.say + (lent ? ', with ' + lent : ''), 'The ' + e.b.kind, s.vs); gwhy(st, r, s.spec, true, e.b.kind);
      return settle(st, rng, { k: strikes ? 'fspell' : 'ftrick', f: 1, id: id, i: i, lent: lent, dice: dice, q: q, over: over ? 1 : 0, wide: wide ? 1 : 0, beast: e.b.kind }, r, s.spec);
    }
    me.act -= cost; pay(st, h); setMark(st, h, 'c_set'); return run(st, rng);
  }
  const TURN = ['Reckless Striker', 'Unstoppable'], FIRST = ['Chosen at the start of a fight'], FOE_ONLY = ['The Quarry', 'Patron\u2019s Brand', 'Evil Eye', 'Menace', 'The Verdict', 'Under Seal', 'The End Foreseen', 'Untouched', 'Shrink', 'Judgement', 'Bladeless'];
  function setMark(st, h, kind) {                 // a shield, a stance or a bonus begins
    const f = F(st), x = h.x, i = f.tgt, k = Object.assign({}, x.k); put(st, 'text', sayUse(st, kind, h, { beast: f.foes[i].b.kind }), Object.assign({ part: 'power', eff: 'c', nm: h.say }, kind === 'c_win' ? { win: true } : {}));
    const lays = PW.LAYS && PW.LAYS[h.name]; let more = '';
    if (k.rage) { rageOn(st); more = 'a rage of tier ' + f.rage; }
    else if (lays) { addFoe(st, rngOf(st), i, lays, lays === 'Held' && h.name !== 'Strings' ? 2 : 1); more = lays === 'lose1' ? 'it loses one action of its next turn' : 'the ' + f.foes[i].b.kind + ' is ' + lays; if (k.ab && lays !== 'Paralysed') delete k.ab; }
    else {
      const m = { id: h.id, nm: h.say, span: TURN.indexOf(h.name) >= 0 ? 'turn' : x.span, k: k }; if (k.burn) { delete k.burn; k.stays = 1; } if (h.name === 'Entropic Pulse') { f.again = 1; delete k.skip; m.span = 'turn'; }
      if (k.mirror && auto(st.char).mirrors) m.n = 3; if (FIRST.indexOf(h.name) >= 0) m.first = 1; if (h.name === 'Evil Eye') m.firstF = 1; if (h.name === 'The Verdict') m.firstHit = 1;
      if (FOE_ONLY.indexOf(h.name) >= 0 && !(k.brand && has(st, 'Brand of the House'))) m.on = i; f.mods.push(m); more = h.name === 'Entropic Pulse' ? 'a second turn follows this one, and it cannot Evade' : k.stays ? 'if your next spell lands, it burns' : saysOf(k, SAYS); if (h.name === 'The Quarry') f.foes[i].hid = '';
    }
    put(st, 'num', upperFirst(h.say) + ': ' + (more || 'in force') + '.');
  }
  const birthRage = ch => (/goblin|kobold|orc|troll|bugbear/i.test(ch.people || '') ? 1 : 0), rageTier = st => Math.min(5, held(st.char).filter(y => y.x.k.rage).length + birthRage(st.char));
  function rageOn(st) { const f = F(st); f.rage = Math.max(1, rageTier(st)); f.me.empty = 0; f.me.drew = 0; if (f.rage >= 1) gfirst(st, 'full_rage', vars(st)); }
  function special(st, rng, h, n, cost) {         // the abilities that only a full fight plays
    const f = F(st), me = f.me, i = f.tgt, e = f.foes[i], fu = FULL[n]; if (fu.once === 'day') st.uses[h.id] = 1; if (fu.once === 'fight') f.did[h.id] = 1; me.act -= cost;
    if (n === 'Chokehold') { const q = testSpec(st, i, 'grapple'); countUse(st, 'grapple'); e.any = 0; const lent = spent(st, q.name), r = rollOff(st, rng, q.spec[0], q.spec[1]); putRoll(st, r, 'You', 'Strength and Agility, ' + h.say, 'The ' + e.b.kind, q.vs); gwhy(st, r, q.spec, true, e.b.kind); return settle(st, rng, { k: 'ftest', f: 1, t: 'choke', i: i, lent: lent, beast: e.b.kind, id: h.id }, r, q.spec); }
    if (n === 'Wide Net') { me.wide = 1; put(st, 'text', sayUse(st, 'c_set', h, { beast: e.b.kind }), { part: 'power', eff: 'c', nm: h.say }); put(st, 'num', 'Wide Net: your next spell strikes both, at 5 less.'); return run(st, rng); }
    if (/^Destiny/.test(n)) { st.pool.mir -= 5; f.twin = i; put(st, 'text', sayUse(st, 'c_set', h, { beast: e.b.kind }), { part: 'power', eff: 'c', nm: h.say }); put(st, 'num', upperFirst(h.say) + ': what the ' + e.b.kind + ' lays on you lands on it too.'); return run(st, rng); }
    // one roll against several foes: Sweeping and Empty the Cylinder. Each answers on its own; a Fortune Die is not offered
    const gun = n === 'Empty the Cylinder', list = alive(st).filter(j => gun || f.foes[j].near), wide = has(st, 'Wide Arc') && ['Strong', 'Ultra'].indexOf(st.char.weapon) >= 0; let fixed = 0; const n0 = me.atk;
    put(st, 'text', sayUse(st, 'c_set', h, { beast: e.b.kind }), { part: 'power', eff: 'c', nm: h.say }); let lent = null;
    for (const j of list) { me.atk = n0; const q = blowSpec(st, j, { fixed: fixed }), y = f.foes[j]; if (!fixed) lent = spent(st, q.name); y.open = 0; y.any = 0; y.struck = 1; f.struckIt = f.struckIt || {}; f.struckIt[j] = 1; const r = rollOff(st, rng, q.spec[0], q.spec[1]); fixed = r.attack.die; if (q.ans.type === 'Evade') y.ans++; putRoll(st, r, 'You', q.name + ', ' + h.say, 'The ' + y.b.kind, q.ans.name); me.atk = n0 + 1; blowEffect(st, rng, { i: j, part: '', react: 0, id: '', ans: q.ans.name, lent: null, half: !gun && !wide }, small(r)); if (F(st) !== f) return st; }
    me.rolled++; me.rep.attack = me.atk; return run(st, rng);
  }
  function spellDone(st, rng, c, r) {
    const f = F(st), h = held(st.char).find(x => x.id === c.id), one = (j, rr) => spellEffect(st, rng, c, h, j, rr); one(c.i, r);
    if (c.wide && F(st) === f) { const j = alive(st).find(y => y !== c.i); if (j != null) { const t = f.tgt; f.tgt = j; f.me.wide = 1; const s = castSpec(st, h, c.q); f.me.wide = 0; f.tgt = f.foes[t].out ? j : t; s.spec[0].fixed = r.ad; s.spec[0].adv = s.spec[0].dis = false; const q = rollOff(st, rng, s.spec[0], s.spec[1]); putRoll(st, q, 'You', s.name + ', ' + h.say, 'The ' + f.foes[j].b.kind, s.vs); one(j, small(q)); } }
    return run(st, rng);
  }
  function spellEffect(st, rng, c, h, i, r) {
    const f = F(st), me = f.me, e = f.foes[i], x = h.x, a = auto(st.char), margin = r.at - r.dt, sn = { beast: e.b.kind }, stays = f.mods.find(m => m.k.stays);
    if (!r.win) { put(st, 'text', sayUse(st, 'a_loss', h, sn), { part: 'power', eff: 'a', win: false, nm: h.say }); lentLine(st, c.lent, false); spendMarks(st, 'spell', i); if (-margin >= OPEN) e.ome = Math.max(e.ome, 1); return; }
    let q = c.dice, dice = [], up = 0; const el = PW.ELEMENT && PW.ELEMENT[h.name], heat = has(st, 'Break by Heat and Cold') && ((el === 'Frost' && e.c.Burning) || (el === 'Fire' && e.c.Freezing)); if (a.even && isCast(h) && r.ad % 2 === 0) up++; if (heat) { up++; delete e.c.Burning; delete e.c.Freezing; }
    if (up) q = on(st, i, () => powerDice(st, h, up - (c.q ? 1 : 0), c.q ? 1 : 0)); let d = rollExpr(st, rng, q.expr); dice = d.dice; if (x.arg === 'best') { const y = rollExpr(st, rng, q.expr); dice = dice.concat(y.dice); if (y.total > d.total) d = y; }
    const half = x.arg === 'half' && !a.real; let dmg = Math.max(0, d.total + q.add); if (half) dmg = Math.floor(dmg / 2); e.hp = Math.max(0, e.hp - dmg); me.hits++; if (dmg) me.drew = 1;
    put(st, 'text', sayUse(st, 'a_win', h, Object.assign({ dmg: dmg }, sn)), { part: 'power', eff: 'a', win: true, nm: h.say }); put(st, 'num', 'Damage: ' + q.expr + (x.arg === 'best' ? ' twice, the higher kept' : '') + (q.add ? ' ' + plus(q.add) : '') + (half ? ', halved' : '') + ' = ' + dmg + shown(dice) + '. ' + foeHp(e)); lentLine(st, c.lent, true);
    if (x.k.drain) { const n = Math.min(dmg, st.tithed, st.hpMax - st.hp); if (n > 0) { st.tithed -= n; st.hp += n; put(st, 'num', 'Hit Points back: ' + n + '. You: ' + st.hp + ' of ' + st.hpMax + '.'); } }
    spendMarks(st, 'spell', i); const open = margin >= OPEN && !plainWin(st); if (open) { e.open = 2; gfirst(st, 'full_open', vars(st)); after10(st); }
    if (e.hp <= 0) return fall(st, rng, i, open);
    if (stays) { f.mods = f.mods.filter(m => m !== stays); addFoe(st, rng, i, el === 'Frost' ? 'Freezing' : 'Burning', Math.max(1, spellLevel(st.char))); } const by = PW.BY5 && PW.BY5[h.name]; if (by && margin >= 5) addFoe(st, rng, i, by, 1);
    afterWound(st, rng, i);
  }
  function trickDone(st, rng, c, r) {
    const f = F(st), h = held(st.char).find(x => x.id === c.id), sn = { beast: f.foes[c.i].b.kind }; spendMarks(st, 'spell', c.i);
    if (r.win) { lentLine(st, c.lent, true); if (h.name === 'Menace' && auto(st.char).dread && r.at - r.dt >= OPEN) { put(st, 'text', sayUse(st, 'yields', h, sn), { part: 'full' }); out(st, rng, c.i, 'words', false); return run(st, rng); } setMark(st, h, 'c_win'); }
    else { put(st, 'text', sayUse(st, 'c_loss', h, sn), { part: 'power', eff: 'c', win: false, nm: h.say }); lentLine(st, c.lent, false); } return run(st, rng);
  }

  // ---------- your actions that are no blow and no ability
  function test(st, rng, kind, cost) {
    const f = F(st), me = f.me, i = f.tgt, e = f.foes[i], q = testSpec(st, i, kind); me.act -= cost; countUse(st, q.key); e.any = 0; const lent = spent(st, q.name), what = { talk: 'Charisma' + (buildN(st.char, 'Persuasive') ? ' and Persuasive' : ''), scare: 'Charisma' + (buildN(st.char, 'Intimidating') ? ' and Intimidating' : ''), grapple: 'Strength and Agility', free: q.name, hide: 'Mind and Agility', sense: 'Awareness' }[kind];
    const r = rollOff(st, rng, q.spec[0], q.spec[1]); putRoll(st, r, 'You', what + (lent ? ', with ' + lent : ''), 'The ' + e.b.kind, q.vs); gwhy(st, r, q.spec, true, e.b.kind); gfirst(st, 'full_' + kind, vars(st));
    return settle(st, rng, { k: 'ftest', f: 1, t: kind, i: i, lent: lent, beast: e.b.kind }, r, q.spec);
  }
  function testDone(st, rng, c, r) {
    const f = F(st), me = f.me, e = f.foes[c.i], margin = r.at - r.dt, win10 = r.win && margin >= OPEN && !plainWin(st); if (r.win && margin >= OPEN) after10(st); if (!r.win && -margin >= OPEN) e.ome = Math.max(e.ome, 1);
    if (c.t === 'talk') { if (!r.win) tell(st, 'calm_no', c.i); else { e.calm += win10 ? 2 : 1; e.calmR = f.round; if (e.calm >= 2) { tell(st, 'calmed', c.i); lentLine(st, c.lent, true); out(st, rng, c.i, 'words', win10); return run(st, rng); } tell(st, 'calm', c.i); addMark(st, 'your voice', c.i, { fd: 1 }); } }
    else if (c.t === 'scare') { if (!r.win) tell(st, 'scare_no', c.i); else if (win10 || e.c.Frightened) { tell(st, 'flees', c.i); lentLine(st, c.lent, true); out(st, rng, c.i, 'words', win10); return run(st, rng); } else { e.c.Frightened = 1; e.fearR = f.round; tell(st, 'scare', c.i); gfirst(st, 'cond_Frightened', vars(st)); } }
    else if (c.t === 'grapple') { if (r.win) { addFoe(st, rng, c.i, 'Held', 1); tell(st, 'grab', c.i); } else tell(st, 'grab_no', c.i); }
    else if (c.t === 'choke') { if (r.win) { addFoe(st, rng, c.i, 'Choking', 1); put(st, 'text', sayUse(st, 'c_win', held(st.char).find(x => x.id === c.id), { beast: e.b.kind }), { part: 'power', eff: 'c', win: true, nm: 'Chokehold' }); } else put(st, 'text', sayUse(st, 'c_loss', held(st.char).find(x => x.id === c.id), { beast: e.b.kind }), { part: 'power', eff: 'c', win: false, nm: 'Chokehold' }); }
    else if (c.t === 'free') { if (r.win) { delete me.c.Held; delete me.c.Bound; tell(st, 'free', c.i); } else tell(st, 'free_no', c.i); }
    else if (c.t === 'hide') { me.hid = r.win ? 'hidden' : -margin >= 5 ? '' : 'suspected'; if (me.hid) me.hs = { d: r.ad, n: r.an, p: st.char.bare ? -BARE : 0 }; tell(st, me.hid === 'hidden' ? 'hide' : me.hid ? 'hide_half' : 'hide_no', c.i); }
    else if (c.t === 'sense') { if (r.win) { e.hid = ''; tell(st, 'sense', c.i); if (e.b.kind === 'Prowler' && nerve(st, rng, c.i, 'kind')) return run(st, rng); } else { tell(st, 'sense_no', c.i); } }
    if (F(st) === f) lentLine(st, c.lent, r.win); return run(st, rng);
  }
  function ownMove(st, m, rng) {
    if (st.phase !== 'fight') throw new Error('a blow is coming: answer it first'); const o = readOwn(st, m), big = m.big ? 1 : 0, f = F(st), me = f.me; if (me.act < 1 + big) throw new Error('a big move takes two actions, and you have ' + me.act); if (me.wild) throw new Error('your temper has broken: this turn holds only attacks');
    const s = { c: 'own', t: o.t, s: o.sc.name }; if (big) s.big = 1; s.d = []; st.steps.push(s); const q = ownSpecOf(st, o.sc), i = f.tgt, e = f.foes[i]; me.act -= 1 + big; countUse(st, 'own ' + o.sc.name); e.any = 0;
    put(st, 'you', 'Your own move, with ' + o.sc.name + (big ? ', a big one' : '') + ': ' + quoted(o.t), { own: o.t }); gfirst(st, 'full_own', vars(st)); const lent = spent(st, o.sc.name), r = rollOff(st, rng, q.spec[0], q.spec[1]);
    putRoll(st, r, 'You', o.sc.name + (o.sc.build ? ' and ' + o.sc.build.name : '') + (lent ? ', with ' + lent : ''), 'The ' + e.b.kind, q.vs); gwhy(st, r, q.spec, true, e.b.kind);
    return settle(st, rng, { k: 'fown', f: 1, i: i, t: o.t, s: o.sc.name, big: big, lent: lent, beast: e.b.kind }, r, q.spec);
  }
  function ownDone(st, rng, c, r) {
    const f = F(st), e = f.foes[c.i], margin = r.at - r.dt; if (!r.win) { tell(st, 'own_loss', c.i, null, null, { part: 'own loss' }); if (-margin >= OPEN) e.ome = Math.max(e.ome, 1); }
    else { tell(st, c.big ? 'own_big' : 'own_win', c.i, null, null, { part: 'own win' }); st.fightOwn = { t: c.t, s: c.s }; e.any = 1; addMark(st, 'your own move', c.i, c.big ? { skip: 1 } : { fd: 1 }); if (margin >= OPEN && !plainWin(st)) { e.lose += 1; after10(st); } put(st, 'num', 'Your next roll against the ' + e.b.kind + ' rolls two dice, the higher kept. Its next blow ' + (c.big ? 'does not come' : 'takes the lower of two') + '.' + (margin >= OPEN ? ' It loses an action.' : '')); }
    lentLine(st, c.lent, r.win); return run(st, rng);
  }
  const canLeave = me => !me.c.Held && !me.c.Prone && !me.c.Bound;
  function leave(st, rng, then) {                 // you leave the reach of the beasts near you: each that can strikes once
    const f = F(st), me = f.me, safe = has(st, 'Slip Away') || has(st, 'Wade In') || (f.round === 1 && !f.hurt && !(f.struckIt && Object.keys(f.struckIt).length)) || me.hid === 'hidden';
    if (!safe) for (const i of alive(st)) { const e = f.foes[i]; if (e.near && !e.reacted && STRIKERS.indexOf(e.b.kind) >= 0 && !e.c.Frightened && !e.c.Stunned && !stuck(e) && !e.c.Paralysed) { e.reacted = 1; e.lose += 1; tell(st, 'leave_strike', i); f.blow = { i: i, n: 1, sur: '', grab: 0, then: then }; return; } }
    if (then === 'away') { for (const i of alive(st)) f.foes[i].near = false; tell(st, 'away'); return; }
    st.fled++; st.fledHere++; tell(st, 'flee'); tick(st, 'tick'); close(st); lostTry(st);
  }
  function moveCost(st) { const me = ME(st); return me.c.Crippled || (curse(st, 39) && !me.moves) ? 2 : 1; }

  // ---------- one step of yours: { c: 'f', a: the act, i: a foe, r: a reaction }, a move of your own, or an ability
  function act(st, m, rng) {
    NOW = rng;
    if (m.macro === 'all') {                      // one tap for the whole turn: attack until nothing is left, or until something asks for a choice
      const f = F(st), rd = f.round, at = f.at; if (!ways(st, true).some(w => w.go.macro === 'all')) throw new Error('you cannot do that now'); if (!ways(st, true).some(w => w.id === 'attack')) { act(st, { c: 'f', a: 'close' }, rng); if (F(st) !== f || st.phase !== 'fight' || !ways(st, true).some(w => w.id === 'attack')) return st; }
      do act(st, { c: 'f', a: 'attack' }, rng); while (F(st) === f && st.phase === 'fight' && f.round === rd && f.at === at && f.mine && ways(st, true).some(w => w.id === 'attack')); return st;
    }
    if (m.c === 'use') return use(st, m, rng); if (m.c === 'own') return ownMove(st, m, rng); if (m.c !== 'f') throw new Error('unknown act: ' + m.c);
    const w = ways(st, true).find(x => x.go.a === m.a && (x.go.i == null || x.go.i === m.i) && (x.go.r || '') === (m.r || '')); if (!w) throw new Error('you cannot do that now');
    const f = F(st), me = f.me, s = { c: 'f', a: m.a }; if (m.i != null) s.i = m.i; if (m.r) s.r = m.r; s.d = []; st.steps.push(s); const i = f.tgt, a = m.a, you = t => put(st, 'you', t);
    if (st.phase === 'answer') return answer(st, rng, a, m.r || '');
    if (st.phase === 'react') {
      const re = f.re; f.re = null; st.phase = 'fight'; if (a === 'let') return run(st, rng); if (a === 'follow') { if (re.follow === 2) f.follow = 1; else payReact(st); f.foes[re.i].leaving = false; tell(st, 'close', re.i); return run(st, rng); }
      payReact(st); you('Strike back at the ' + f.foes[re.i].b.kind + '.'); return blow(st, rng, re.i, { react: true });
    }
    const kind = f.foes[i].b.kind;
    if (a === 'attack' || a === 'head' || a === 'arm' || a === 'leg') { you(a === 'attack' ? 'Attack the ' + kind + '.' : 'Attack the ' + kind + ': the ' + a + '.'); me.act -= blowCost(st); return blow(st, rng, i, { part: a === 'attack' ? '' : a }); }
    if (a === 'guard') { you('Raise your guard.'); me.act--; me.guard = 1; if (has(st, 'Firm Guard')) me.fg = 1; tell(st, 'guard'); gfirst(st, 'full_guard', vars(st)); return run(st, rng); }
    if (a === 'close') { const hid = me.hid === 'hidden'; you(hid ? 'Creep up on the ' + kind + '.' : 'Close in on the ' + kind + '.'); me.act -= moveCost(st) + (hid ? 1 : 0); me.moves++; f.foes[i].near = true; if (has(st, 'Hit and Run') && !me.hr) { me.hr = 1; me.free = 1; } tell(st, hid ? 'creep' : 'close', i); return run(st, rng); }
    if (a === 'away') { you('Move away from the ' + kind + '.'); if (me.free) { me.free = 0; } else me.act -= moveCost(st); me.moves++; leave(st, rng, 'away'); return run(st, rng); }
    if (a === 'flee') { you('Run from the fight.'); me.act -= 1; leave(st, rng, 'flee'); return run(st, rng); }
    if (a === 'talk') { you('Talk to the ' + kind + '.'); return test(st, rng, 'talk', 1); } if (a === 'scare') { you('Frighten the ' + kind + '.'); return test(st, rng, 'scare', 1); }
    if (a === 'grapple') { you('Seize the ' + kind + '.'); return test(st, rng, 'grapple', 1); } if (a === 'free') { you('Break free.'); return test(st, rng, 'free', curse(st, 40) ? 2 : 1); }
    if (a === 'hide') { you('Hide.'); return test(st, rng, 'hide', 1); } if (a === 'sense') { you('Look for the ' + kind + '.'); return test(st, rng, 'sense', 1); }
    if (a === 'hold') { you('Hold an action.'); me.act--; me.hold2++; if (holding(me) === 2 && curse(st, 26) && !f.did.pent) { f.did.pent = 1; me.dp1 = 1; } tell(st, 'hold'); gfirst(st, 'full_hold', vars(st)); return run(st, rng); }
    if (a === 'breath') { you('Catch your breath.'); me.act = 0; me.fresh = 2; tell(st, 'breath'); return run(st, rng); }
    if (a === 'bind') { you('Bind your wound.'); me.act -= 2; delete me.c.Bleeding; tell(st, 'bind'); return run(st, rng); }
    if (a === 'stand') { you('Stand up.'); me.act--; delete me.c.Prone; tell(st, 'stand'); const sc = alive(st).find(j => f.foes[j].b.kind === 'Scavenger'); if (sc != null) nerve(st, rng, sc, 'kind'); return run(st, rng); }
    if (a === 'target') { f.tgt = m.i; you('Turn to the ' + f.foes[m.i].b.kind + '.'); tell(st, 'turn_to', m.i); return run(st, rng); }
    if (a === 'rage') { you('Let the rage in.'); rageOn(st); tell(st, 'rage'); put(st, 'num', 'A rage of tier ' + f.rage + '.'); return run(st, rng); }
    if (a === 'calm') { you('Let the rage go.'); f.rage = 0; me.tired = Math.max(me.tired, 1); tell(st, 'rage_go'); if (st.hp <= 0 && drop(st, rng)) return st; return run(st, rng); }
    if (a === 'ploy') { const e = f.foes[i]; me.act--; you(PLOY[kind].you); if (kind === 'Charger') { e.wall = 1; tell(st, 'wall', i); } else if (kind === 'Ambusher') { e.bait = 1; tell(st, 'bait', i); } else { e.wayOut = 1; tell(st, 'way_out', i); } return run(st, rng); }
    if (a === 'curse') return curseAct(st, rng);
    if (a === 'end') { you('End your turn.'); if (f.again) { f.again = 0; me.hold2 = Math.min(2, me.hold2 + me.act); me.act = 3; me.atk = 0; me.rep = {}; me.rolled = 0; me.qc = 0; put(st, 'ask', 'Time stands still. You have a second turn.', { part: 'turn' }); return run(st, rng); } me.ended = 1; const left = me.act; endMine(st, rng); if (left && F(st)) gfirst(st, 'full_hold', vars(st)); return run(st, rng); }
    throw new Error('unknown act: ' + a);
  }
  const PLOY = {
    Charger: { act: 'Stand before something hard', you: 'Stand before something hard.', says: 'If its next charge misses you, its nerve breaks.' }, Ambusher: { act: 'Throw something ahead', you: 'Throw something ahead of you.', says: 'Its first strike goes there, and its nerve breaks.' },
    Herbivore: { act: 'Leave it a way out', you: 'Leave the Herbivore a way out.', says: 'On its turn it takes its young and goes.' } };
  const CURSE_ACT = { 32: ['The Long Years', 'End one condition on you', 1], 33: ['The Open Back Door', 'Move away from every foe', 1], 43: ['The Burst Dam', 'It can only Evade your next attack', 3], 47: ['The Dry Cup', 'Shake off Winded, +2 on your next roll', 2], 51: ['The Startled Heart', 'Roar: every foe loses one action', 3], 60: ['The Measured Cup', 'Your next repeated attack has no penalty', 2] };
  function curseCan(st) {
    const n = st.char.curseId, c = CURSE_ACT[n], f = F(st), me = f.me; if (!c || day(st, 'curse') >= c[2]) return null;
    if (n === 32 && !Object.keys(me.c).length && !me.tired) return null; if (n === 33 && !alive(st).some(i => f.foes[i].near)) return null; if (n === 43 && f.mods.some(m => m.id === 'x The Burst Dam')) return null; if (n === 47 && !fatigue(st)) return null; if (n === 60 && me.cup) return null; return c;
  }
  function curseAct(st, rng) {
    const n = st.char.curseId, c = CURSE_ACT[n], f = F(st), me = f.me; spendDay(st, 'curse'); put(st, 'you', 'Your curse, ' + c[0] + ': ' + lowerFirst(c[1]) + '.');
    if (n === 32) { const k = Object.keys(me.c)[0]; if (k) delete me.c[k]; else me.tired = 0; tell(st, 'shaken'); } else if (n === 33) { for (const i of alive(st)) f.foes[i].near = false; delete me.c.Held; tell(st, 'away'); } else if (n === 43) { addMark(st, 'The Burst Dam', f.tgt, { na: 1 }); tell(st, 'hold'); }
    else if (n === 47) { me.tired = Math.max(0, me.tired - 1); me.fresh = 9; me.two = 1; tell(st, 'shaken'); } else if (n === 51) { for (const i of alive(st)) f.foes[i].lose++; tell(st, 'roar'); } else if (n === 60) { me.cup = 1; tell(st, 'hold'); }
    return run(st, rng);
  }

  // ---------- what you can choose now: the first six stand on the page, the others in a fold
  const per = (n, of) => (Math.round(n * 10000 / of) / 100) + '%', acts = n => (n === 0 ? 'free' : n === 1 ? '1 action' : n + ' actions'), diceSay = a => (a.adv && a.dis ? '' : a.adv ? ', two dice, the higher' : a.dis ? ', two dice, the lower' : '');
  function shownSide(a) { const z = a.zone === 'head' ? { s: -5, d: 1 } : a.zone === 'limb' ? { s: -5 } : { s: 0 }, n = a.attackNo || 1, rep = X.repeat(n, a.second, a.third), dis = !!(a.dis || z.d || rep.dis), s = (a.plus || 0) + z.s + rep.step; return (s ? ' ' + plus(s) : '') + diceSay({ adv: a.adv, dis: dis }); }
  function ways(st, plain) {
    const f = F(st), me = f.me, G = st.guide && !plain, out = [], add = (id, act, label, x) => { const w = Object.assign({ id: id, go: { c: 'f', a: id }, name: act, score: '', bonus: 0, act: act, label: label, warn: '', detail: '', guide: null, full: 1 }, x); out.push(w); return w; }, capN = n => Math.min(n, ceilingOf(st.char));
    if (st.phase === 'answer') {
      const bl = f.blow, e = f.foes[bl.i], list = myAnswers(st, bl), say2 = (x, r) => { const s = foeBlowSpec(st, bl, x, r), o = plain ? null : odds(s), rep = X.repeat(x.type === 'Absorb' ? 1 : x.no, false, false), n = (s[1].plus || 0) + rep.step; return { o: o, label: plus(capN(x.number)) + (n ? ' ' + plus(n) : '') + diceSay({ adv: s[1].adv, dis: s[1].dis || rep.dis }) + (x.what ? ', with ' + x.what : '') + (x.bare ? ', untrained armour' : '') }; };
      for (const x of list) { const s = say2(x, ''); add(x.id, x.name, s.label, { chance: s.o && { win: holds(s.o), of: s.o.of }, guide: G ? 'Guide: ' + per(holds(s.o), s.o.of) + ' to stand.' : null }); }
      if (canReact(st)) for (const r of [['brace', 'Brace', '+5 on your best answer'], ['guard', 'Raise your guard', 'Its blow takes the lower of two dice, against your best answer']]) { if (r[0] === 'guard' && (me.guard || bl.grab || bannedGuard(st))) continue; if (plain) { add(r[0], r[1], '', { go: { c: 'f', a: 'best', r: r[0] } }); continue; } const b = bestAnswer(st, bl, r[0]); add(r[0], r[1], r[2] + ' (' + b.x.name + '). Costs ' + reactWord(st) + '.', { go: { c: 'f', a: 'best', r: r[0] }, chance: { win: holds(b.o), of: b.o.of }, guide: G ? 'Guide: ' + per(holds(b.o), b.o.of) + ' to stand.' : null }); }
      return out;
    }
    if (st.phase === 'react') {
      const re = f.re, e = f.foes[re.i];
      if (re.strike) { const o = plain ? null : odds(blowSpec(st, re.i, { react: true }).spec); add('strike', 'Strike', 'Costs ' + reactWord(st), { chance: o && { win: o.win, of: o.of }, guide: G ? 'Guide: ' + per(o.win, o.of) + ' to land.' : null }); }
      if (re.follow) add('follow', 'Stay with it', re.follow === 2 ? 'No Escape, for no action' : 'No Escape. Costs ' + reactWord(st)); add('let', 'Let it be', 'Keep your action'); return out;
    }
    if (st.phase !== 'fight') return out;
    const i = f.tgt, e = f.foes[i], k = e.b.kind, left = me.act, more = [], near = alive(st).filter(j => f.foes[j].near), bc = blowCost(st), fold = (id, a, l, x) => more.push(add(id, a, l, Object.assign({ more: true }, x))), wild = me.wild;
    const ch = (o, w) => (o ? { chance: { win: o.win, of: o.of }, guide: G ? 'Guide: ' + per(o.win, o.of) + ' ' + w : null } : {});
    const t2 = (kind, cost, a, l, w, m) => { if (left < cost) return; const q = testSpec(st, i, kind), o = plain ? null : odds(q.spec); (m ? fold : add)(kind, a, acts(cost) + '. ' + l + ' ' + plus(capN(q.spec[0].number)) + shownSide(q.spec[0]), ch(o, w)); };
    const strikeNo = me.atk > 2 ? 'three attacks a turn at most' : curse(st, 26) && f.round === 1 ? 'not in the first round, says your curse' : '';
    // 1. the blow, or the way to it
    if (reach(st, i) && e.hid !== 'hidden') { if (left >= bc && !strikeNo) { const q = blowSpec(st, i, {}), o = plain ? null : odds(q.spec); add('attack', me.hid === 'hidden' ? 'Strike unseen' : 'Attack', acts(bc) + '. ' + q.name + ' ' + plus(capN(q.spec[0].number)) + shownSide(q.spec[0]), Object.assign({ detail: 'Damage ' + on(st, i, () => blowText(st)) + '. ' + ['', 'First', 'Second', 'Third'][me.atk + 1] + ' attack of three.' }, ch(o, 'to land.')));
      if (left >= 2 * bc && me.atk < 2 && !me.c.Bleeding && !me.c.Held) add('all', 'Strike until my turn ends', Math.min(3 - me.atk, Math.floor(left / bc)) + ' attacks, one after the other', { go: { macro: 'all' } }); } }
    else if (e.hid === 'hidden') t2('sense', 1, 'Look for the ' + k, 'Awareness', 'to find it.');
    const mc = moveCost(st) + (me.hid === 'hidden' ? 1 : 0), canMove = canLeave(me) && !(curse(st, 52) && me.moves);
    if (!e.near && !wild && e.hid !== 'hidden' && canMove && left >= mc) {
      add('close', me.hid === 'hidden' ? 'Creep closer' : 'Close in', acts(mc) + '. ' + (me.hid === 'hidden' ? 'It does not see you' : 'Then you can strike'));
      if (!me.hid && !far(st) && !strikeNo && left - mc >= bc && !me.c.Bleeding) add('all', 'Close in and strike', acts(mc) + ' for the way, then attacks until your turn ends', { go: { macro: 'all' } });
    }
    if (!wild) {
      if (me.c.Held || me.c.Bound) t2('free', curse(st, 40) ? 2 : 1, 'Break free', 'Strength or Agility', 'to work.'); else if (me.c.Prone) { if (left >= 1) add('stand', 'Stand up', '1 action. On the ground you cannot Evade'); }
      const gb = bannedGuard(st); if (!me.guard && !gb && left >= 1) add('guard', 'Guard', '1 action. The next blow: the lower of two dice', { detail: has(st, 'Firm Guard') ? 'Your first Deflect takes +5.' : '' });
      if (me.c.Bleeding && left >= 2) add('bind', 'Bind your wound', '2 actions. You bleed ' + st.char.level + 'd4 a turn');
      if (near.length && canMove && (me.free || left >= moveCost(st))) add('away', 'Move away', (me.free ? 'free' : acts(moveCost(st))) + '. ' + (near.some(j => STRIKERS.indexOf(f.foes[j].b.kind) >= 0 && !f.foes[j].reacted) && !has(st, 'Slip Away') && !has(st, 'Wade In') ? 'It may strike as you go' : 'It lets you go'));
      if (e.calmR !== f.round) t2('talk', 1, 'Talk to it', 'Charisma', 'to reach it.');
    }
    if (canLeave(me) && left >= 1 && !wild) add('flee', 'Flee', 'One tick, and this try is lost' + (near.length ? '. It may strike as you go' : ''));
    if (!wild && !(e.c.Frightened && e.fearR === f.round)) t2('scare', 1, 'Frighten it', 'Charisma', 'to scare it.', true);
    if (wild && !(reach(st, i) && left >= bc && !strikeNo) && canMove && !e.near && left >= mc) add('close', 'Close in', acts(mc) + '. Your temper drives you');
    add('end', 'End my turn', left > 0 ? (me.c.Dazed || me.c.Stunned ? 'What is left is lost' : left > 1 ? 'You hold two actions' : 'You hold one action') : 'Nothing is left');
    if (reach(st, i) && e.hid !== 'hidden' && left >= bc && !strikeNo) for (const p of [['head', 'Aim at the head'], ['arm', 'Aim at the arm'], ['leg', 'Aim at the leg']]) { const q = blowSpec(st, i, { part: p[0] }), o = plain ? null : odds(q.spec); fold(p[0], p[1], acts(bc) + '. ' + q.name + ' ' + plus(capN(q.spec[0].number)) + shownSide(q.spec[0]), Object.assign({ detail: p[0] === 'leg' && k === 'Juggernaut' && !e.tests.leg ? 'A first blow to the leg tests its nerve.' : 'It pays on a critical hit.' }, ch(o, 'to land.'))); }
    if (!wild) {
      if (PLOY[k] && left >= 1 && !(k === 'Charger' ? e.wall : k === 'Ambusher' ? e.first || e.bait : e.wayOut)) fold('ploy', PLOY[k].act, '1 action. ' + PLOY[k].says);
      if (!me.hid && !near.length && zone(st).ground !== OPENLAND) t2('hide', 1, 'Hide', 'Mind and Agility', 'to vanish.', true);
      if (e.hid === 'suspected') t2('sense', 1, 'Look for the ' + k, 'Awareness', 'to find it.', true);
      if (e.near && !e.c.Held && !e.hid && (['Strong', 'Ultra', 'Mechanical'].indexOf(st.char.weapon) < 0 && !st.char.shield)) t2('grapple', 1, 'Seize it', 'Strength and Agility', 'to hold it.', true);
      if (!me.c.Dazed && !me.c.Stunned && holding(me) < 2 && left >= 2) fold('hold', 'Hold an action', holding(me) ? '1 action. Two held: +5 and the higher of two dice' : '1 action. +5 on your next roll, or a reaction');
      if (fatigue(st) && me.act === Math.min(3, me.base || 3) && !me.atk && !me.fresh) fold('breath', 'Catch your breath', 'The whole turn. You are fresher until the end of your next turn');
      if (birthRage(st.char) && !f.rage && !fatigue(st) && !held(st.char).some(h => h.x.k.rage)) fold('rage', 'Let the rage in', 'free. More damage the more you are hurt; it feeds on blood');
      if (f.rage) fold('calm', 'Let the rage go', 'free. You are Winded instead of Spent');
      const cu = curseCan(st); if (cu) fold('curse', cu[1], 'free. Your curse, ' + cu[0] + ': ' + (cu[2] - day(st, 'curse')) + ' left today');
    }
    for (const j of alive(st)) if (j !== i) fold('target', 'Turn to the ' + f.foes[j].b.kind, 'free. It has ' + f.foes[j].hp + ' of ' + f.foes[j].max + ' Hit Points', { go: { c: 'f', a: 'target', i: j } });
    // six at most stand before the fold
    const first = out.filter(w => !w.more); if (first.length > 6) for (const id of ['away', 'guard', 'talk', 'all', 'flee']) { if (out.filter(w => !w.more).length <= 6) break; const w = out.find(x => x.id === id && !x.more); if (w) w.more = true; }
    return out.filter(w => !w.more).concat(out.filter(w => w.more));
  }
  function question(st) {                         // what the page asks, when it is not simply your turn
    const f = F(st); if (st.phase === 'answer') { const e = f.foes[f.blow.i]; return 'The ' + e.b.kind + (f.blow.grab ? ' tries to seize you' : ' strikes' + (f.blow.sur === 'hidden' ? ' from hiding' : f.blow.n > 1 ? ' again' : '')) + '. How do you meet it?'; }
    if (st.phase === 'react') { const e = f.foes[f.re.i]; return 'The ' + e.b.kind + (f.re.why === 'leaves' ? ' is leaving your reach.' : ' has left itself open.') + ' Do you strike?'; } return '';
  }
  function autoStep(st) {                         // "answer for me": always the best chance; a borrowed blow is taken, unless you bleed or are nearly down
    const f = F(st); if (!f || !f.full) return null; if (st.phase === 'answer') return { c: 'f', a: bestAnswer(st, f.blow, '').x.id };
    if (st.phase === 'react') { const me = f.me; return { c: 'f', a: f.re.strike && !me.c.Bleeding && (st.hp * 4 > st.hpMax || holding(me) > 0) ? 'strike' : 'let' }; } return null;
  }

  // ---------- the box for a move of your own, and the list of abilities, in a full fight
  function own(st, words, list, diceWords) {
    if (st.phase !== 'fight' || ME(st).wild) return null; const f = F(st), e = tgt(st); let best = null;
    const l = list.map(o => { const q = ownSpecOf(st, o), a = q.spec[0], c = st.guide ? odds(q.spec) : null, rep = X.repeat(q.n, false, false), x = { name: o.name, kind: o.kind, bonus: o.bonus, way: o.way, use: q.n, step: rep.step, dis: !!a.dis || rep.dis, adv: !!a.adv, guide: null }; if (o.build) x.build = o.build.name; x.label = o.name + ' ' + plus(o.bonus) + (o.build ? ' with ' + o.build.name : '') + shownSide(a) + ' against its ' + q.vs; x.dice = ''; if (c) { x.chance = { win: c.win, of: c.of }; x.guide = 'Guide: ' + o.name + ' has ' + per(c.win, c.of) + ' to win.'; if (!best || c.win * best.c.of > best.c.win * c.of) best = { c: c, name: o.name }; } return x; });
    return { list: l, max: K.OWN_MAX, fight: true, full: true, big: f.me.act >= 2, left: f.me.act, best: best ? best.name : l.reduce((a, x) => (x.bonus > a.bonus ? x : a), l[0]).name, about: 'One action, or two if it is a big move. Win: your next roll against the ' + e.b.kind + ' has two dice, and its next blow is unsure; a big one stops that blow.', detail: '', advice: '' };
  }
  function item(st, h) {                          // what play.js adds to one line of the list: { why, does, cost, chance, quick }
    const x = h.x, why = whyNot(st, h, 0), fu = x.e === 'f' ? FULL[noClass(h.name)] : null, roll = x.e === 'a' || (x.roll && x.e === 'c'), c = costOf(st, h, 0), o = { why: why, act: x.t === 'auto' || (fu && fu.how === 'auto') || (x.e === 'f' && !fu) || x.e === 'd' ? '' : c ? acts(c) : 'no action' };
    if (fu) o.does = (fu.how === 'auto' ? 'Always on in a full fight: ' : 'In a full fight: ') + fu.says + '.';
    if (roll && !why && reach1(st, h)) { const q = castSpec(st, h, 0); o.chance = odds(q.spec); }
    if (quickable(h) && !whyNot(st, h, 1)) { const q = castSpec(st, h, 1), d = powerDice(st, h, -1, 1), od = odds(q.spec); o.quick = { go: { c: 'use', a: h.id, q: 1 }, label: 'Quick Cast: 1 action, ' + d.expr + (d.add ? ' ' + plus(d.add) : ''), chance: od, guide: st.guide ? 'Guide: ' + per(od.win, od.of) + '.' : null }; }
    return o;
  }
  const reach1 = (st, h) => tgt(st).hid !== 'hidden' && (!isBlow(h) || reach(st, F(st).tgt));

  // ---------- the Guide: one plain advice a turn, by stated rules
  // rough reckoning for the advice: a turn of blows, a round of words, and how long both sides last
  function chanceNo(st, i, n) {                   // your n-th blow of a fresh turn, against the answer it will meet
    const ans = foeAnswer(st, i, {}), at = wayScore(st, 'force'), fat = fatigue(st), a = { level: st.char.level, raised: st.char.curse || 0, number: at.value, attackNo: n }, d = { level: F(st).foes[i].b.level, number: ans.number, answer: ans.type }; if (n > 1 && lifted(st, i, n)) a.second = a.third = true; if (fat) a.plus = -5; if (clockFull(st) || fat > 1) a.dis = true; if (ans.type === 'Evade') d.answerNo = n;
    const o = odds([a, d]); return o.win / o.of;
  }
  const roundOf = (st, i, kind) => { let miss = 1; for (let n = 1; n <= 3; n++) { const q = testSpec(st, i, kind), a = Object.assign({}, q.spec[0], { attackNo: n }), o = odds([a, q.spec[1]]); miss *= 1 - o.win / o.of; } return 1 - miss; };      // one won word in a round of three tries
  const foeRate = (st, j) => { const e = F(st).foes[j], b = bestAnswer(st, { i: j, n: 1, sur: '', then: '' }, ''); return (b.o.win / b.o.of) * average(e.b.damage) * (e.b.kind === 'Juggernaut' ? 1.6 : 1); };
  const RUNS = { Charger: 1, Scavenger: 1, Herbivore: 1, Prowler: 1 };                 // they are far again when your turn comes: one action goes into the way
  function plan(st) {                             // { go, kind, v }: the act the Guide would take now
    const f = F(st), me = f.me, w = ways(st, false), can = id => w.find(x => x.id === id), i = f.tgt, e = f.foes[i], v = { beast: e.b.kind, hp: st.hp, hpmax: st.hpMax }, P = x => (x && x.chance ? x.chance.win / x.chance.of : 0), pc = x => (x && x.chance ? per(x.chance.win, x.chance.of) : ''), take = (x, kind, more) => ({ go: x.go, kind: kind, v: Object.assign(v, more) });
    if (st.phase === 'answer' || st.phase === 'react') { const s = autoStep(st), y = w.find(x => x.go.a === s.a && !x.go.r); return { go: s, kind: st.phase === 'answer' ? 'answer' : s.a === 'strike' ? 'react' : 'react_no', v: Object.assign(v, { answer: y ? y.name : '', pct: pc(y) }) }; }
    const wd = on(st, i, () => blowDice(st)), avg = average(wd.die) + average(wd.more || '0') + wd.add + (wd.two ? average(wd.two) * 0.5 : 0), att = can('attack'), foes = alive(st), maxB = Math.max(...foes.map(j => diceMax(f.foes[j].b.damage))), items = held(st.char).filter(h => ['a', 'b', 'c'].indexOf(h.x.e) >= 0 && h.x.t !== 'auto' && !whyNot(st, h, 0)), heal = items.find(h => h.x.e === 'b'), quiet = why => (can('guard') && e.near ? take(can('guard'), why) : take(can('end'), why));
    let best = null; for (const h of items) if (h.x.e === 'a' && reach1(st, h)) { const q = castSpec(st, h, 0), o = odds(q.spec), d = on(st, i, () => powerDice(st, h)), n = Math.max(1, costOf(st, h, 0)), hit = o.win / o.of * Math.min(e.hp, h.x.arg === 'kill' ? e.hp : h.x.arg === 'lay' ? st.pool.lay : (average(d.expr) + d.add) * (h.x.arg === 'half' && !auto(st.char).real ? 0.5 : 1)); if (!best || hit / n > best.m) best = { m: hit / n, hit: hit, n: n, h: h, o: o }; }
    const shots = far(st) ? Math.floor(3 / blowCost(st)) : RUNS[e.b.kind] ? 2 : 3, blows = [1, 2, 3].slice(0, shots).reduce((n, k) => n + chanceNo(st, i, k), 0) * avg, all = foes.reduce((n, j) => n + f.foes[j].hp, 0), casts = best && isCast(best.h) ? st.pool.cast : best ? 1 : 0, spell = best ? best.hit * Math.max(1, Math.floor(3 / best.n)) : 0;
    const toKill = spell > blows && casts ? (casts * best.hit >= all ? all / Math.max(1, spell) : casts / Math.max(1, Math.floor(3 / best.n)) + (all - casts * best.hit) / Math.max(1, blows)) : all / Math.max(1, blows), toDie = st.hp / Math.max(0.5, foes.reduce((n, j) => n + foeRate(st, j), 0)), leaver = LEAVERS.indexOf(e.b.kind) >= 0 && (!e.corner || e.b.kind === 'Herbivore') && !stuck(e);
    if (can('stand')) return take(can('stand'), 'stand'); if (me.c.Bleeding && !heal && can('bind') && toKill > 1) return take(can('bind'), 'bind');
    if (heal && st.hp * 2 < st.hpMax) return { go: { c: 'use', a: heal.id }, kind: 'heal', v: Object.assign(v, { ability: heal.name, Ability: heal.name }) };
    if (!me.wild && foes.length < 2 && e.calm && !can('talk')) return quiet('wait'); if (!me.wild && foes.length < 2 && e.c.Frightened && leaver) return quiet('letgo');
    const talk = can('talk'), scare = can('scare'), rt = talk ? (e.calm ? 1 : 2) / Math.max(0.01, roundOf(st, i, 'talk')) : 99, rs = scare ? (e.c.Frightened || leaver ? 1.2 : 2) / Math.max(0.01, roundOf(st, i, 'scare')) : 99, word = rs < rt ? scare : talk, rounds = Math.min(rs, rt);
    if (word && P(word) >= 0.12 && (rounds < toKill || (toDie < toKill && rounds < toDie * 2))) return take(word, word === talk ? 'talk' : 'scare', { pct: pc(word) });
    if (toDie < toKill && (st.hp <= maxB || st.hp * 5 < st.hpMax) && can('flee')) return take(can('flee'), 'flee', { maxdmg: maxB });
    if (can('ploy') && ((e.b.kind === 'Herbivore' && foes.length < 2) || e.b.kind === 'Ambusher')) return take(can('ploy'), 'ploy', { ploy: lowerFirst(PLOY[e.b.kind].act) });
    const up = items.find(h => h.x.e === 'c' && !h.x.roll && costOf(st, h, 0) === 0 && !h.x.k.fa); if (up && f.round < 5) return { go: { c: 'use', a: up.id }, kind: 'power', v: Object.assign(v, { ability: up.name, Ability: up.name }) };
    const blowM = P(att) * Math.min(avg, e.hp) / blowCost(st), closeM = !att && can('close') ? chanceNo(st, i, 1) * Math.min(avg, e.hp) * 0.7 : 0;
    if (best && best.m > Math.max(blowM, closeM)) return { go: { c: 'use', a: best.h.id }, kind: 'spell', v: Object.assign(v, { ability: best.h.name, Ability: best.h.name, pct: per(best.o.win, best.o.of) }) };
    if (can('free')) return take(can('free'), 'free', { pct: pc(can('free')) }); if (can('sense') && e.hid === 'hidden') return take(can('sense'), 'sense', { pct: pc(can('sense')) });
    if (!att && can('close') && me.act >= 2) return take(can('close'), 'close');
    if (att && (P(att) >= 0.22 || !can('guard'))) return take(att, me.atk ? 'again' : 'attack', { pct: pc(att) });
    return can('guard') ? take(can('guard'), 'guard') : take(can('end'), 'end');
  }
  const advice = st => { if (!st.guide) return ''; const p = plan(st); return gsay(st, 'full_adv_' + p.kind, Object.assign(vars(st), p.v)); };
  const badge = (o, x) => Object.keys(o).filter(k => o[k]).concat(x.filter(Boolean));
  function strip(st) {                            // both sides, for the strip of the page
    const f = F(st), me = f.me, fat = fatigue(st);
    return { full: true, round: f.round, last: LAST, mine: f.ord[f.at] === 'you' && st.phase === 'fight', act: Math.max(0, me.act), max: 3, atk: me.atk, tgt: f.tgt, me: badge(me.c, [fat === 1 ? 'Winded' : fat ? 'Spent' : '', me.guard ? 'On guard' : '', me.hid === 'hidden' ? 'Hidden' : me.hid ? 'Half hidden' : '', holding(me) ? 'Holding ' + holding(me) : '', f.rage ? 'Rage ' + f.rage : '', me.legs ? 'Last Legs' : '', f.foes.some(e => !e.out && e.ome > 0) ? 'Open' : '']),
      foes: f.foes.map((e, i) => ({ kind: e.b.kind, size: sizeWord(e.b), hp: e.hp, max: e.max, near: e.near, out: e.out, tgt: i === f.tgt, c: badge(e.c, [foeFat(st) ? 'Winded' : '', e.hid === 'hidden' ? 'Hidden' : e.hid ? 'Half hidden' : '', e.open > 0 || e.any ? 'Open' : '', e.calm ? 'Listening' : '']) })) };
  }
  const resolve = (st, rng, c, r) => (NOW = rng, {  fblow: blowDone, answer: answerDone, fspell: spellDone, ftrick: trickDone, ftest: testDone, fown: ownDone }[c.k](st, rng, c, r));
  return { begin: begin, act: act, ways: ways, own: own, item: item, whyNot: whyNot, advice: advice, plan: plan, autoStep: autoStep, question: question, strip: strip, resolve: resolve, sizedOf: sizedOf, secondOf: secondOf, foeLine: foeLine, costOf: costOf, blowSpec: blowSpec, foeBlowSpec: foeBlowSpec, myAnswers: myAnswers, testSpec: testSpec, castSpec: castSpec, fatigue: fatigue, LAST: LAST };
}
root.PLAYFIGHT3MC = { make: make, FULL_SIMPLIFIES: FULL_SIMPLIFIES, LAST: LAST };
if (typeof module !== 'undefined') module.exports = root.PLAYFIGHT3MC;
})(typeof window !== 'undefined' ? window : globalThis);
