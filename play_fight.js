/* 3MC - play solo: THE FULL FIGHT. Turn by turn: three actions a turn, each told at once with its dice, against a beast that acts by the card of its kind.
   Pure game logic, no page needed. play.js makes it and hands it its own tools (the dice, the roll helper, the tale, the clock), so every die stands in the saved step that rolled it.
   A game plays it when it holds the mark fights: 'full'. Without that mark, or without this file, a fight is one choice a round, as before.
   The rules are those of the rulebook (1.1.1, 1.2, 1.3, 2.3.1 and 2.3.2). What is simplified stands in FULL_SIMPLIFIES and on the page. */
(function (root) {
'use strict';
const LAST = 20;                                                  // a fight that reaches the end of this round is broken off
const FULL_SIMPLIFIES = [
  'The full fight: you begin it, so the beast is known to you and gives its warning first. Each side rolls d20 + Agility for the first turn, equal totals again; a beast has no Agility, so its Evade number stands for it. Only an Ambusher may begin hidden: its Stealth against your Sense; hidden, it takes its first turn before anyone rolls.',
  'Two distances, near and far, for each beast. A Move takes you from one to the other. The free Step of 5 ft changes neither, so it is not offered, and Give ground is not either: a beast follows with its own Step. The ground (stairs, mud, narrow doors, cover) changes no number.',
  'A turn has three actions. An attack, a Guard, a Move, a word, a hold cost 1; a spell 2 with both hands, or 1 with one hand when it does damage, its dice one step smaller; a miracle 2, a Minor miracle 1; Lay on Hands on yourself 2. An ability costs what its text says; a reaction ability is made ready on your turn for 1 action. An ability whose text names no action costs none.',
  'The repeat rule: the second attack of a turn rolls at 5 less, the third at 5 less and with a disadvantage die; a word, a threat, a grapple or a score of your own move used again in the turn follows the same rule. A turn never holds more than three attacks; a spell that strikes counts as one.',
  'What you have left when you end your turn is held, two actions at most: a reaction before your next turn ends, or +5 on your next roll (two held: an advantage die too). Without a held action you may borrow one from your next turn, once a round. The reactions here: +5 on an answer, raise your guard, strike a beast that leaves your reach or left itself open.',
  'The weapon in a full fight: its Deflect, its Absorb, its Evade and its trick count. A bow, a crossbow and a gun cost 2 actions a shot, loading included; a thrown weapon costs 1, never runs out, and a throw at a foe who is far takes 5 less, except a javelin or a throw with Mastery. A short-spear may be thrown for 2 actions, one of them to have it back. A weapon for both hands leaves the shield on the back. The second blade is a twin of the first; beside a keen one it is a wakizashi. Arcane and Divine weapons take the shape of another. Bare hands Deflect only with Empty Hand.',
  'A weapon that reaches 10 ft also strikes a foe one step away: a person, a Prowler, a Scavenger or an Ambusher that has just backed off, whoever was pushed, and in a narrow place whoever stands behind the first. A run is a Move that brings you to a foe who was not one step away. A saddle, a climb and the two kinds of harm of Galvaknuckles do not come up here.',
  'The techniques of a weapon class: a blow and a silent attack of each are played, with a button under Use an ability or by themselves; the third kind parries a bolt, and nobody here throws one. The Fisher has nothing to fetch, the sheet names no charges for Two at Once, and nobody walks beside you for No Trumpets. Called to Account counts a foe that struck you while you were Prone, Held, Bound or Stunned.',
  'A silent weapon (every Fast one, a small thrown one, a Mid-Range one with Mastery) may leave you unseen after a blow from hiding: the roll of your hiding stands, everybody else answers it once more with Sense, and whoever you struck knows at least that you are near. An opening, for a blow that Pierces: a foe who is Prone, Held, bound, open or surprised, or who came at you since your last turn. For whoever strikes at you it is the same. Momentum counts the hits in a row, your reactions included.',
  'Your answers: Absorb (your armour on the body, your shield, your weapon) never tires, except armour of the self; Evade and each Deflecting hand tire apart: clean, 5 less, then 5 less and a disadvantage die. A beast answers as its card says: a Charger, a Juggernaut and an Ambusher Absorb, a Prowler and a Scavenger Evade, a Herbivore Evades once and then Absorbs. No beast here Deflects.',
  'An aimed blow (head, arm, leg) costs 5, the head also a disadvantage die; Accuracy points give back the 5. It pays on a critical hit, and with the leg of a Juggernaut. Beasts always strike at the body.',
  'A critical hit: a natural 20 whose total also wins. The dice of the weapon are rolled twice and count no less than half of what they could give. Slash and Pierce leave the beast Bleeding; on an arm or a leg Slash and Chop leave it Dismembered, Crush leaves it Crippled; on the head it is beaten, unless it was a shot. Horns, claws and teeth leave you Bleeding.',
  'Conditions that this fight plays: Frightened, Panicked, Stunned, Dazed, Bound, Held, Prone, Open, Weakened, Winded, Spent, Bleeding, Burning, Freezing, Choking, Crippled, Dismembered, Paralysed. They end as the table of the rulebook says, and at the latest with the fight: when it is over you bind what bleeds. Silenced and Poisoned do not come up. A beast does not bind its wounds.',
  'From round 6 everyone is Winded: 5 less on the rolls of your own turn. A beast never catches its breath; you may, for a whole turn. After ' + LAST + ' rounds both break off, and the side that lost the larger share of its Health Points gives ground.',
  'A rage follows its table: it is free to begin on your turn, it feeds on blood, it leaves you Spent when it starves, and its tiers forbid the Guard. A goblinkin people gives one tier by birth. That it must strike the nearest foe is your own affair.',
  'The beast has the size that the campaign page shows: a Large one rolls damage dice one step bigger, a Colossal one two steps, with its Health Points counted twice. A swarm of tiny ones is one beast. A Gargantuan one is a place, not a fighter: here you meet the part of it that reaches you, with the numbers of its kind.',
  'Its turn by the card. Charger: a Move, one attack, a Move past you. Prowler: Sneak and a surprise attack, then attack, Move, Hide. Juggernaut: a Move and two attacks. Herbivore: one kick when you are near, then it runs; it is there because of its young, and if you stay away and do not strike, it leaves with them. Ambusher: it waits, then an attack, a Grapple and a drag. Scavenger: a Move, one bite, a Move away.',
  'Nerve: at first blood (not a Juggernaut), at half its Health Points, and at the moment its card names, Charisma + Intimidating rolls against its Nerve for no action. Lost, it is Frightened; lost by 10, or frightened twice by your own threats, it flees. With its young behind it or no way out you roll the lower of two dice. A frightened Prowler, Herbivore, Ambusher or Scavenger backs off and is gone if it does not find its courage at the end of its turn; a Charger and a Juggernaut fight on, frightened. A Fortune Die is not offered on this free roll.',
  'Talking it down (Charisma + Persuasive against its Nerve): two wins in two rounds, or one by 10, and it goes its way; after one, its next blow is unsure. The rulebook gives the roll and its cost; the number of wins, and one round between them, are a choice of this game. A beast that flees, is talked down or driven off ends the fight as won. When your words or your threats ended it, it counts as by words, otherwise as by force.',
  'Each kind also has a way of its own that is no trade of blows: stand before something hard for a Charger, look for a Prowler, go for the leg of a Juggernaut, leave a Herbivore a way out, throw something ahead of you for an Ambusher.',
  'Your own move costs 1 action, or 2 if it is big. A score of Body rolls against the better answer of the beast, one of Mind against its Sense or its Nerve, one of Spirit against its Nerve. Won, your next roll against it has an advantage die and its next blow a disadvantage die; big, its next blow does not come at all. A win by 10 also takes one action from its next turn.',
  'Fleeing costs one action and a tick; it works whenever you can move. A Charger, a Prowler, a Juggernaut or an Ambusher that you leave, by fleeing or by a Move, strikes once as you go (it borrows the action), unless you leave in the first round before any blow.',
  'When the clock of the zone is full, its second tenant may come: in half of the fights, at the end of the round. Two foes at most. Your rolls keep the disadvantage die of a full clock.',
  'At 0 Health Points you are Down, and the count of the dying runs: you are alone, nobody ends it, so the game ends there, unless an ability keeps you up.',
  'In a full fight an edge is still one advantage die, once an encounter, for no action. A sure thing is not for the middle of a fight. Fortune Dice work as in a quick one.'
];
const SIZE_WORD = { 'Miniscule, Tiny': 'Tiny (a swarm)' };
const BAD = ['Bleeding', 'Burning', 'Freezing', 'Poisoned'];
const LEAVERS = ['Prowler', 'Herbivore', 'Ambusher', 'Scavenger'];                 // frightened, they go; the others fight on
const STRIKERS = ['Charger', 'Prowler', 'Juggernaut', 'Ambusher'];                 // they strike whoever leaves their reach
const EDGED = ['Charger', 'Prowler', 'Ambusher', 'Scavenger'];                     // horns, claws and teeth: a critical hit leaves you Bleeding
const EVADERS = { Prowler: 1, Scavenger: 1, Herbivore: 2 };
const WILL_FIGHT = /guard|soldier|trooper|warrior|mercenar|bandit|raider|pirate|captain|sergeant|knight|fighter|gladiator|bouncer|officer|watch(?:man|woman)|bailiff|warden|jailer|deserter|duel|trainer|sword|boxer|wrestler|thug|enforcer|bodyguard|hangman|hangwoman|executioner|commander|marshal/i, SLY = /thief|pickpocket|smuggl|spy|poacher|burglar|assassin|gambler|forger|swindler|cutpurse/i, FAR_HAND = /hunter|poacher|falconer|shepherd|archer|slinger|gunner|sniper|scout|ranger|fisher|juggler/i, STRONG_ARM = /smith|miner|mason|quarry|lumber|woodcutter|charcoal|butcher|carpenter|dock|carrier|farmer|welder|driller|trawler|wrestler|salt|tanner/i, LEADS = /captain|boss|lord|lady|chief|commander|director|chairman|king|queen|master|judge|head|sergeant|marshal|dean/i;
const HARD = 'Deep, closed, one way in', OPENLAND = 'Open and flat';

const DUEL_SIMPLIFIES = [
  'A fight that stands alone is a full fight without a campaign around it: the same turns, answers, conditions and abilities. What only a campaign plays (a clock, a fallen hazard) is not in it. Two foes at once at most; the others wait behind, and one steps in when a place is empty. If one of theirs is out already, the nerve of the next one is tested first: lost, that one leaves (not the one who leads, nor an Indoctrinated one).',
  'People have the numbers of the rulebook for a person with a trade: the ceiling of the level on the trade, a bare d20 on the rest. For whoever fights by trade that is the attack, the Absorb and the Sense, and 12 Health Points for each level; anyone else has 10 and strikes with a bare die. The rulebook names no damage: here it is the die of the weapon, and for a fighter the number of the attack on top. They hold a weapon of the rulebook and wear what their trade wears, unless the world around the fight says otherwise; their blows have a kind too, and climb on what you wear. The tricks of the weapons are yours alone.',
  'A person answers a blow with the better of Absorb and Deflect. The number of the Deflect is that of the weapon class or of the shield (Small 2, Large 3, Tower 4), held to the ceiling; it tires within a turn like yours. A shield protects a person of any trade that much. Nobody Deflects a shot without a shield.',
  'Four ways to fight, drawn by the trade, the trait and the weapon, or named by the world around it: holding the line (a guard first, then two blows and a guard), going for your back (out of sight, one blow, away), one hard blow (an action to aim gives it 5 more) and a step away, hanging back to shoot or throw.',
  'A word or an offer of money follows the reaction table. Whoever fights you is Hostile unless the world around it says otherwise. Money moves the agenda one step, and so does a word when what they love is in danger; for a Greedy one money is the price itself. What someone loves or believes is not for sale: no money for an Indoctrinated one, or when what they love is in danger. Lost, that door is shut until something changes: first blood, half the Health Points, fear, a lost weapon, one of theirs gone. How much is paid is settled by whoever runs the world.',
  'Calling on a person to yield is Charisma (with Intimidating or Persuasive, the higher) against Nerve. It ends the fight for one who is afraid, disarmed, at half the Health Points or no fighter, and for anyone when you win by 10; otherwise it only frightens. Lost, that door is shut too, until something has changed.',
  'The nerve of a person is tested at first blood and at half the Health Points; an Emotional one at every wound, an Indoctrinated one only when their leader falls or runs. Lost by 10, or lost twice, a person near you yields and one out of reach runs. A Free-thinking one offers a bargain first. What they love in danger, or no way out, gives you the lower of two dice.',
  'The three dials of obedience: your face and name (one action), a leader who is not here, a comrade who refuses or gives up. The order rolls with the ceiling of the leader, or of the follower when no leader is known here, 5 less for each dial. The one who gives up a turn loses it; the one who changes sides steps out of the fight.',
  'To disarm is a blow at the arm: 5 less, no harm, and the weapon falls. An action picks it up again; won by 10, it is out of reach for the rest of the fight, and bare hands do d4 - 1. With the flat of the weapon the last blow leaves a person alive, and nothing else changes.',
  'The ground: in the dark whoever strikes rolls the lower of two dice (beasts are at home in it, and so is a people that sees there); in a narrow place one foe reaches you at a time, heavy weapons swing at 5 less and no second blade follows; the high ground costs two actions, and blows from below take the lower of two dice; cover costs one, and a shot at you is 5 less. On bad footing an Evade takes the lower of two dice.',
  'After ' + LAST + ' rounds, 6 more for each foe who waited, both sides break off, as in a full fight. A Gargantuan foe is met with the numbers of a Colossal one. What stays with you after the fight: a broken limb, weakness, bleeding if you left or gave up, Winded or Spent.'
];

function make(K) {
  const { S, CG, DATA, C, T, X, PW, num, upperFirst, lowerFirst, plus, fill, put, die, rollExpr, odds, putRoll, gput, settle, small, unsuited, BARE, zone, zoneIx, camp, clockFull, scene, vars, held, auto, valueOf, ceilingOf,
    wayScore, tick, won, lostTry, result, finish, rumourCheck, heldLine, useLend, lendFits, spellLevel, powerRoll, powerDice, average, diceMax, pay, lacks, isBlow, isCast, saysOf, SAYS, mods, serves, blowDice, blowText, weaponDie, stepUp, answerList, rankOf, sideView, sideText,
    OPEN, LETTER, ASPECT_OF, shown, mirOf, tale, pickOf, poolMax, fillPools, rageDis, readOwn, quoted, noClass, weaponDice, hpMaxOf, buildN, manyDice, listArms, gsay } = K;
  const gwhy = (st, r, spec, mine, who) => { const f = st.fight, n = st.log.length; if (st.duel && f && f.told === st.steps.length) return; K.gwhy(st, r, spec, mine, who); if (st.duel && f && st.log.length > n) f.told = st.steps.length; };
  // one new rule of the Guide a step, so that the last action and the next choices stay on one screen; another waits for its next time
  function gfirst(st, key, v, i) {
    const f = st.fight; if (!st.guide || (f && f.told === st.steps.length)) return; const n = st.log.length, e = f && f.foes[i == null ? f.tgt : i];
    const fk = man(e) ? [key, key.replace(/^full_/, '')].find(x => K.hasGuide('first_folk_' + x)) : null; if (fk) K.gfirst(st, 'folk_' + fk, Object.assign({}, v, words(e))); else if (!st.duel || K.hasGuide('first_' + key)) K.gfirst(st, key, v);
    if (f && st.log.length > n) f.told = st.steps.length;
  }
  const FOE_WORDS = [[/\bagainst its /g, 'against '], [/\bits answer to your blow\b/g, 'the answer to your blow'], [/\bit cannot (Evade|Absorb)\b/g, 'the other side cannot $1'], [/\bit must use its weaker answer\b/g, 'the weaker answer must do'], [/\bit answers your blows with its Nerve\b/g, 'your blows are answered with Nerve'], [/\byou answer its blow\b/g, 'you answer the next blow'], [/\bits next blow strikes itself\b/g, 'the next blow falls back on whoever strikes it'], [/\b([Ii])ts next blow\b/g, (m, c) => (c === 'I' ? 'The' : 'the') + ' next blow against you'], [/\b([Ii])ts blow\b/g, (m, c) => (c === 'I' ? 'The' : 'the') + ' blow against you'], [/\bits blows do\b/g, 'the blows against you do'], [/\bit takes the other half itself\b/g, 'whoever strikes you takes the other half'], [/\bits damage dice are one step smaller\b/g, 'the damage dice against you are one step smaller'], [/\bit flees\b/g, 'the other side flees'], [/\ba beast dropped in a rage\b/g, 'whoever you drop in a rage']];
  const foeWords = (st, t) => (st.duel ? FOE_WORDS.reduce((x, p) => x.replace(p[0], p[1]), t) : t);
  const FULL = PW.FULL || {}, FULL_MAN = PW.FULL_MAN || {}, TF = T.full, kinds = DATA.tables.beasts.kinds.map(k => k.kind);
  const F = st => st.fight, ME = st => st.fight.me, curse = (st, n) => st.char.curseId === n;
  const has = (st, name) => held(st.char).some(h => { if (noClass(h.name) !== name) return false; const e = listArms(h.name), m = / \((\w+)\)$/.exec(h.name); return !m || !e || m[1] === (st.char.weapon || 'Unarmed'); });
  const day = (st, k) => st.uses[k] || 0, spendDay = (st, k) => { st.uses[k] = day(st, k) + 1; };
  const alive = st => F(st).foes.map((e, i) => i).filter(i => !F(st).foes[i].out);      // the foes that stand before you (in a duel others may wait behind)
  const man = e => !!(e && e.b.person), duel = st => st.duel || null, lawOf = K.lawOf;
  const tgt = st => F(st).foes[F(st).tgt];
  const cap1 = upperFirst; let NOW = null; const rngOf = () => NOW || Math.random;      // the dice of the step that is being played

  // ---------- names. In a line {beast} always follows "the": a proper name takes the place of both words. {who}, {he}, {his} and the like are for people
  const NAME = '\u0002', OTHER = '\u0003', bare = e => (e.nm || e.b.kind), the = e => (e.proper ? bare(e) : 'the ' + bare(e)), The = e => cap1(the(e));
  const named = (t, e, o) => t.replace(/\b([Tt])he ([\u0002\u0003])/g, (m, c, w) => { const y = w === NAME ? e : o || e; return c === 'T' ? The(y) : the(y); }).replace(/\u0002/g, () => bare(e)).replace(/\u0003/g, () => bare(o || e));
  const SHE = { he: 'she', him: 'her', his: 'her', himself: 'herself' }, HE = { he: 'he', him: 'him', his: 'his', himself: 'himself' }, IT = { he: 'it', him: 'it', his: 'its', himself: 'itself' }, pro = e => (!man(e) ? IT : e.b.she ? SHE : HE);
  function words(e) {                             // the words that stand for one foe in a line
    if (!e) return {}; const q = pro(e), w = the(e), arm = e.b.arm ? q.his + ' ' + e.b.arm : q.his + ' ' + (e.b.shield ? 'shield' : 'fists'), blade = e.lost ? q.his + ' bare hands' : e.b.arm ? arm : q.his + ' fists', parry = e.b.shield && !e.axed && e.hook !== 1 && e.by !== 'w' ? q.his + ' shield' : blade;
    return { who: w, Who: cap1(w), he: q.he, He: cap1(q.he), him: q.him, his: q.his, His: cap1(q.his), himself: q.himself, blade: blade, Blade: cap1(blade), dropped: arm, parry: parry, Parry: cap1(parry) };
  }
  // where it happens: in a duel the place has a few ways to be named, taken in turn
  function here(st, k) { const l = st.duel && st.duel.spots; if (!l || !l.length) return null; const p = l[k % l.length]; return { noun: p[0], at: p[1] }; }
  // ---------- the telling: one line of a kind, never the same twice running
  const smooth = (st, t) => (st.duel ? cap1(t.replace(/\bin (in|on|at|by) /g, 'up $1 ').replace(/\bclose close by\b/g, 'close').replace(/\bclose right here\b/g, 'close')) : t);
  function say(st, kind, i, x, sub) {
    const f = F(st), e = f.foes[i == null ? f.tgt : i], bank = man(e) && T.folk && T.folk[kind] ? T.folk : TF, list = sub ? bank[kind][sub] || bank[kind].Prowler || Object.values(bank[kind])[0] : bank[kind], key = kind + (sub || '') + (bank === TF ? '' : '~'), k = f.said[key] = (f.said[key] == null ? S.draw(st.seed, 'full ' + key + ' ' + st.at, list.length) : f.said[key] + 1);
    const o = f.foes.find((y, j) => j !== (i == null ? f.tgt : i)), arm = armWord(st), v = Object.assign({}, scene(st), here(st, k), { beast: NAME, other: OTHER, who2: o ? the(o) : '', Who2: o ? The(o) : '', arm: arm, Arm: cap1(arm), its: e ? (man(e) ? TF.with_arm.none : TF.with_arm[e.b.kind] || TF.with_arm.none) : '', guard: guardWord(st), Guard: cap1(guardWord(st)), round: f.round, hide: e && lawOf(st) > 2 ? K.skinOf(e.b).word : 'hide' }, words(e), x);
    v.Zone = cap1(v.zone); if (!e) v.beast = 'beast'; if (x && x.other) v.other = x.other;
    let t = smooth(st, named(fill(list[k % list.length], v), e, o)); if (t === f.lastSaid && list.length > 1) { f.said[key]++; t = smooth(st, named(fill(list[(k + 1) % list.length], v), e, o)); }
    f.lastSaid = t; return t;
  }
  function sayUse(st, kind, h, x, i) {            // the lines of an ability, the same rule: never the same one twice running
    const f = F(st), e = f.foes[i == null ? f.tgt : i], folk = man(e) && T.useFolk && T.useFolk[kind], list = folk || T.use[kind], key = 'use ' + kind + (folk ? '~' : ''); f.said[key] = f.said[key] == null ? S.draw(st.seed, 'full ' + key + ' ' + st.at, list.length) : f.said[key] + 1; const v = Object.assign(tale(st, h, x), here(st, f.said[key]), words(e)); if (x && x.dmg != null) v.dmg = x.dmg; v.beast = NAME; let t = smooth(st, named(fill(list[f.said[key] % list.length], v), e));
    if (t === f.lastSaid) { f.said[key]++; t = smooth(st, named(fill(list[f.said[key] % list.length], v), e)); } f.lastSaid = t; return t;
  }
  const lentLine = (st, lent, win) => { if (!lent) return; if (!st.duel) return K.lentLine(st, lent, win); if (F(st)) put(st, 'text', sayUse(st, win ? 'e_win' : 'e_loss', { say: lent }, {}), { part: 'edge', win: win, nm: lent }); };
  const tag1 = e => (e.proper || e.nm ? the(e) : e.b.kind);      // how play.js names the other side of a roll that luck may turn
  const tell = (st, kind, i, x, sub, tag) => put(st, 'text', say(st, kind, i, x, sub), Object.assign({ part: 'full' }, tag));
  const armWord0 = st => { const f = F(st); if (f && f.mods.some(m => m.k.mid || m.k.aw)) return TF.arm.Mid; return TF.arm[st.char.weapon || 'none'] || TF.arm.Mid; };
  // the weapon by its name: gr = everything about it (null in a game without names), trickIs = this very weapon, and no blade of force in its place
  const gr = st => K.gear(st.char), forced = st => F(st).mods.some(m => m.k.mid || m.k.aw), trickIs = (st, n) => { const g = gr(st); return !!g && g.n === n && !forced(st); };
  const ARM_WORD = { Claws: 'clawed hand', Knuckles: 'iron fist', Galvaknuckles: 'charged fist', Star: 'throwing star', Longbow: 'arrow', 'Great Bow': 'great arrow', Crossbow: 'bolt', Pistol: 'shot', 'Long gun': 'shot', 'Hand-cannon': 'shot' }, SHAPE_WORD = { Arcane: 'arcane ', Divine: 'bright ' };
  const armWord = st => { const g = gr(st); if (!g) return armWord0(st); if (F(st) && forced(st)) return TF.arm.Mid; if (g.bare) return TF.arm.none; return 'your ' + (st.duel && st.duel.word ? st.duel.word : (SHAPE_WORD[g.cls] || '') + (ARM_WORD[g.n] || g.n.toLowerCase())); };
  const guardWord = st => (gr(st) && !gr(st).bare && !(st.char.shield && !gr(st).noShield) ? (gr(st).shot && !(st.duel && st.duel.word) ? 'your ' + gr(st).n.toLowerCase() : armWord(st)) : gr(st) && gr(st).bare && !st.char.shield ? 'your open hand' : guardWord0(st));
  const guardWord0 = st => (st.char.shield ? 'your shield' : !st.char.weapon || st.char.weapon === 'Unarmed' ? 'your open hand' : armWord0(st));
  // a roll of a foe whose rhythm is spoiled takes 5 less, once
  function rollOff(st, rng, a, d) { const x = K.rollOff(st, rng, a, d); for (const y of [a, d]) if (y.sp) { const f = F(st); if (f && f.foes[y.sp - 1]) f.foes[y.sp - 1].spoil = 0; delete y.sp; } return x; }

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
    const lv = b.level, big = (DATA.tables.beasts.sizes || []).find(s => s.size === b.size), max = Math.max(1, num(b.HP) || 1), q = { kind: b.kind, level: lv, damage: lawOf(st) > 2 ? K.levelled(b.damage, lv) : b.damage, size: b.size || '', Stamina: Math.max(0, Math.round(max / ((big && big.hp_times) || 1) / lv) - 10) };
    for (const k of ['Attack', 'Absorb', 'Evade', 'Stealth', 'Sense', 'Nerve']) q[k] = num(b[k]); if (b.skin) q.skin = b.skin;
    return { b: q, hp: hp || max, max: max, near: !!near, hid: '', c: {}, lose: 0, act: 0, n: 0, ans: 0, tests: {}, calm: 0, corner: b.kind === 'Herbivore' || (!st.duel && zone(st).ground === HARD), did: {}, reacted: 0, open: 0, ome: 0, out: '' };
  }
  const sizeWord = b => SIZE_WORD[b.size] || b.size || '';
  // ---------- PEOPLE (rulebook 1.2.1.2): a person with a trade rolls the ceiling of the level on that trade and a bare d20 on the rest; the trade of a fighter is the attack, the Absorb and the Sense
  const WEAPONS = C.weapons.classes.map(w => w.class).concat(K.AR ? Object.keys(K.AR.classes) : []).filter((c, i, l) => l.indexOf(c) === i), splitDie = x => { const m = /^(\d*d\d+(?:\+\d*d\d+)*)([+-]\d+)?$/.exec(String(x).replace(/\s+/g, '').replace(/\u2212/g, '-')); return m ? { dice: m[1], add: Number(m[2] || 0) } : { dice: 'd4', add: -1 }; }, withAdd = (x, n) => { const p = splitDie(x), a = p.add + n; return p.dice + (a ? (a > 0 ? '+' : '') + a : ''); };
  function mkPerson(st, q, key) {
    const lv = Math.min(30, Math.max(1, Math.round(Number(q.level)) || 1)), top = K.ceiling(lv), trade = String(q.trade || (kinds.indexOf(q.kind) >= 0 ? '' : q.kind) || ''), fighter = q.fighter == null ? WILL_FIGHT.test(trade) : !!q.fighter, trait = ['Emotional', 'Free-thinking', 'Indoctrinated'].find(t => t === q.trait) || null, pick = (n, l) => l[S.draw(st.seed, key + ' ' + n, l.length)];
    const law3 = lawOf(st) > 2, said = law3 ? [q.weaponName, q.weapon, q.arm].map(K.armRow).find(Boolean) || null : null;      // a weapon of the rulebook, by its name
    let cls = (said && said.cls) || [q.weapon, q.weaponClass, q['weapon class'], q.class].find(w => WEAPONS.indexOf(w) >= 0) || (/bow|sling|shot|gun|rifle|pistol/i.test(String(q.weapon || q.arm || '')) ? 'Mechanical' : null);
    // four ways to fight, drawn by the trade, the trait and what is in the hand
    const w = { line: 2, back: 1, hard: 1, far: 1 }; if (fighter) w.line += 2; if (SLY.test(trade)) w.back += 5; if (FAR_HAND.test(trade)) w.far += 5; if (STRONG_ARM.test(trade)) w.hard += 4; if (trait === 'Indoctrinated') w.line += 4; if (trait === 'Emotional') w.hard += 3; if (trait === 'Free-thinking') { w.back += 2; w.far += 2; } if (cls === 'Mechanical') w.far += 30; if (cls === 'Strong' || cls === 'Ultra') w.hard += 3; if (cls === 'Fast') w.back += 2; if (cls === 'Mid') w.line += 2;
    let style = ['line', 'back', 'hard', 'far'].indexOf(q.style) >= 0 ? q.style : ''; if (!style) { let n = S.draw(st.seed, key + ' way', w.line + w.back + w.hard + w.far); for (const k of ['line', 'back', 'hard', 'far']) if (!style && (n -= w[k]) < 0) style = k; }
    if (!cls) cls = fighter ? { line: 'Mid', back: 'Fast', hard: 'Strong', far: pick('weapon', ['Mechanical', 'Fast']) }[style] : pick('weapon', ['Unarmed', 'Fast', 'Mid']);
    const shield = q.shield ? (['Small', 'Large', 'Tower'].indexOf(q.shield) >= 0 ? q.shield : 'Small') : '', bareH = cls === 'Unarmed', shoot = style === 'far', skill = fighter || (shoot && FAR_HAND.test(trade)) ? top : 0, base = K.weaponDice(cls, false), dp = shield ? { Small: 2, Large: 3, Tower: 4 }[shield] : Math.max(1, num((K.W1.classes.find(x => x.class === cls) || {}).base_DP) || 1);
    const b = { kind: trade || 'stranger', person: true, she: q.she == null ? S.draw(st.seed, key + ' she', 2) === 1 : !!q.she, level: lv, trade: trade, trait: trait, fighter: fighter, style: style, weapon: cls, shield: shield, arm: bareH ? '' : String(q.arm || (typeof q.weapon === 'string' && WEAPONS.indexOf(q.weapon) < 0 ? q.weapon : '') || { Fast: 'knife', Strong: 'heavy weapon', Ultra: 'great weapon' }[cls] || 'weapon').slice(0, 24), size: '',
      Attack: skill, Absorb: fighter ? top : shield ? Math.min(top, { Small: 2, Large: 3, Tower: 4 }[shield]) : 0, Evade: 0, Deflect: bareH && !shield ? null : fighter ? Math.min(top, dp) : 0, Sense: fighter || FAR_HAND.test(trade) ? top : 0, Stealth: SLY.test(trade) || FAR_HAND.test(trade) ? top : 0, Nerve: 0, Strength: fighter || STRONG_ARM.test(trade) ? top : 0, Charisma: LEADS.test(trade) || q.leads ? top : 0, Stamina: fighter ? 2 : 0,
      damage: withAdd(base, skill), fists: withAdd('d4-1', skill), shot: shoot ? (cls === 'Mechanical' ? 2 : 1) : 0, bond: q.bond === true || q.bond === 1 || q.danger === true, order: q.order == null ? !!q.leader : !!q.order, near: !!q.leader, leads: !!q.leads, agenda: String(q.agenda || 'Hostile'), says: q.says && typeof q.says === 'object' ? q.says : null, price: q.price == null ? '' : String(q.price).slice(0, 30) };
    if (law3) armMan(b, q, said, pick, { cls: cls, shoot: shoot, skill: skill, top: top });
    else if (shoot && cls !== 'Mechanical') b.damage = cls === 'Fast' ? b.damage : withAdd('d4-1', skill);      // what is at hand is thrown: a knife with its own die, anything else like a bare fist
    const max = (fighter ? 12 : 10) * lv; return Object.assign(mkBare(b, max), { hp: Math.max(1, Math.min(max, Math.round(Number(q.hp)) || max)), defl: 0, dials: {} });
  }
  // what a person holds and wears, by the weapons of the rulebook: a named one, else one of the class; its dice, its Deflect and its kinds of blow. The tricks are the hero's alone
  const WEARS = [['Heavy', /plate|splint|cuirass|full armou?r|heavy/i], ['Medium', /mail|scale|leather|lamellar|brigandine|hide|medium/i], ['Light', /padded|quilt|gambeson|cloth|light/i]], IN_PLATE = /knight|paladin|champion|templar|marshal/i, IN_MAIL = /guard|soldier|trooper|warrior|mercenar|captain|sergeant|gladiator|warden|jailer|officer|bodyguard|bailiff|commander/i, IN_CLOTH = /bandit|raider|pirate|hunter|scout|ranger|poacher|smuggl|deserter|duel|archer|slinger|watch|thug|enforcer/i;
  function armMan(b, q, said, pick, o) {
    const AR = K.AR, handy = o.cls === 'Fast' ? ['Dagger', 'Knuckles'] : o.cls === 'Mid' ? ['Longsword', 'Mace', 'Waraxe', 'Flail', 'Short-spear', 'Warhammer'] : o.cls === 'Strong' ? ['Greatsword', 'Greataxe', 'Maul', 'Spear', 'Poleaxe', 'Broadsword'] : null, l = K.allArms.filter(w => w.cls === o.cls && (!handy || handy.indexOf(w.n) >= 0) && w.dp !== null), nw = said || (o.cls === 'Unarmed' || !l.length ? null : b.fighter ? pick('named', l) : l.find(w => w.n === 'Longsword') || l[0]), f = AR.classes[nw ? nw.cls : 'Unarmed'], t = f.steps || {}, thrown = o.shoot && nw && nw.cls !== 'Mechanical' && nw.dp !== null && nw.cls !== 'Thrown' && nw.cls !== 'Fast';
    const step = nw && nw.step ? nw.step : t.small ? t[nw.size || 'small'][0] : t.one && t.two ? (b.shield ? t.one : t.two)[0] : (t.two || t.one || [2])[0], hands = b.shield && ['Flowing', 'Sweeping'].indexOf(nw && nw.cls) >= 0; if (hands) b.shield = '';
    b.a3 = nw && !thrown ? { n: nw.n, form: nw.cls, size: nw.size || '', kinds: nw.kinds.slice(), bare: false, step: step } : { n: '', form: 'Unarmed', size: '', kinds: ['Crush'], bare: true, step: 2 };      // at a distance anything that is no knife is thrown like a bare fist
    const less = b.a3.bare ? f.less || 1 : 0; b.skill = o.skill; b.damage = withAdd(K.levelled(K.rung(b.a3.step), b.level), o.skill - (b.a3.bare ? 1 : 0)); b.fists = withAdd(K.levelled('d4', b.level), o.skill - 1); if (less) b.a3.less = 1;
    b.dpArm = nw ? (b.fighter ? Math.min(o.top, nw.dp || f.dp || 1) : 0) : null; b.dpShield = b.shield ? (b.fighter ? Math.min(o.top, { Small: 2, Large: 3, Tower: 4 }[b.shield]) : 0) : null; b.Deflect = b.shield ? b.dpShield : b.dpArm; if (o.shoot && nw && nw.dp === null) b.shot = 2;
    if (nw && b.arm && (said || b.fighter) && (!q.arm || K.armRow(q.arm))) b.arm = ({ Claws: 'hooked glove', Knuckles: 'iron glove', Galvaknuckles: 'charged glove', Star: 'throwing star' })[nw.n] || nw.n.toLowerCase();
    const word = String(q.armour || q.armor || q.wears || ''), w0 = ['None', 'Light', 'Medium', 'Heavy'].indexOf(word) >= 0 ? word : (WEARS.find(x => x[1].test(word)) || [''])[0]; b.armour = w0 === 'None' ? '' : w0 || (word || !b.fighter ? '' : IN_PLATE.test(b.trade) ? 'Heavy' : IN_MAIL.test(b.trade) ? 'Medium' : IN_CLOTH.test(b.trade) ? 'Light' : ['', 'Light', 'Medium'][Math.min(2, Math.floor(b.level / 5))]);
    b.worn = word && !/^(?:None|Light|Medium|Heavy)$/.test(word) && w0 ? word.toLowerCase().slice(0, 24) : K.WORN[b.armour];
  }
  const mkBare = (b, max) => ({ b: b, hp: max, max: max, near: false, hid: '', c: {}, lose: 0, act: 0, n: 0, ans: 0, tests: {}, calm: 0, corner: false, did: {}, reacted: 0, open: 0, ome: 0, out: '' });
  const leaves = e => (man(e) ? !e.b.fighter && e.b.trait !== 'Indoctrinated' : LEAVERS.indexOf(e.b.kind) >= 0), strikesBack = e => (man(e) ? e.b.fighter && !e.lost && !e.b.shot : STRIKERS.indexOf(e.b.kind) >= 0), draws = e => (man(e) ? !e.lost && e.b.weapon !== 'Unarmed' : EDGED.indexOf(e.b.kind) >= 0);      // who runs when afraid; who strikes at your back; whose critical hit draws blood

  // ---------- who can do what
  const shoots = st => { const g = gr(st); if (g) return g.shot; const w = st.char.weapon; return w === 'Mechanical' || ((w === 'Strong' || w === 'Ultra') && held(st.char).some(h => h.cls === 'Bowmaster')); };
  const inForce = (st, re) => F(st).mods.some(m => re.test(m.nm)), blade = st => inForce(st, /^The Blade$/);
  const blowCost = st => (shoots(st) && !blade(st) ? (st.char.weapon === 'Mechanical' || !has(st, 'Quickshot') ? 2 : 1) + (F(st).me.reload ? 1 : 0) : 1);
  const throws = st => !!(gr(st) && gr(st).thrown);
  const far = st => ((shoots(st) || throws(st)) && !blade(st)) || (blade(st) && has(st, 'Throw and Recall')) || inForce(st, /^Reach of Thought$/);
  // a long weapon also strikes a foe who is one step away: who has just backed off or was pushed, and in a narrow place whoever stands behind the first
  const oneStep = (st, i) => { const f = F(st), e = f.foes[i]; return !e.near && !!(e.step || (st.duel && st.duel.narrow && f.foes.some((x, j) => j !== i && !x.out && x.near))); };
  const reach = (st, i) => F(st).foes[i].near || far(st) || (!!gr(st) && gr(st).long && !blade(st) && oneStep(st, i));
  // the techniques of the weapon in the hand; iron on the knuckles still counts as an empty hand
  const tech = (st, n) => { const g = gr(st); return !!g && !forced(st) && held(st.char).some(h => { if (h.name !== n) return false; const c = (listArms(n) || {}).cls; return c === g.cls || (c === 'Unarmed' && g.empty); }); };
  const busy = st => { const me = ME(st), e = me.busy ? F(st).foes[me.busy - 1] : null; return e && !e.out && e.c.Held === 1 ? me.busy : 0; };      // the weapon that holds somebody strikes nobody
  // what a blow of yours meets: what the foe wears, whether it is an opening, a run, a tired answer, and the steps of momentum
  function meets(st, i) {
    const f = F(st), me = f.me, e = f.foes[i], w = K.skinOf(e.b); return { wear: w.wear, word: w.word, open: !!(e.c.Prone || e.c.Held || e.c.Bound || e.c.Paralysed || e.open > 0 || e.came || me.hid === 'hidden'), ran: !!me.ran, tired: e.ans > 0 || e.defl > 0, up: forced(st) ? 0 : K.flowOf(gr(st), me.flow), only: trickIs(st, 'Kusarigama') ? (e.near ? 'Slash' : 'Crush') : '' };
  }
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
  function bannedGuard(st) { const r = F(st).rage; if (!r || has(st, 'The Rage Obeys')) return ''; return r >= 3 ? 'the rage will not let you' : r === 2 && st.hp * 2 < st.hpMax ? 'the rage will not let you, below half your Health Points' : ''; }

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
    let p = 0, adv = !!(o.adv || (o.own !== false && (st.edge || lendFits(st, name)))), dis = !!(o.dis || me.dis1 || clockFull(st) || rageDis(st, name) || fat >= 2);
    if ((o.own !== false && fat >= 1) || fat >= 2) p -= 5;
    if (o.own !== false && me.minus) p -= 5;
    if (o.hold !== false && o.own !== false) { const h = holding(me); if (h) p += 5; if (h > 1) adv = true; }
    if (o.n > 1) a.attackNo = o.n;
    if (adv) a.adv = true; if (dis) a.dis = true; if (p + (o.plus || 0)) a.plus = p + (o.plus || 0); return a;
  }
  function foeSide(st, i, value, o) {             // the side of a beast; o.own = on its own turn, o.body = a roll of its body
    const e = F(st).foes[i], a = { level: e.b.level, number: value || 0 }; let p = 0;
    if (o.own && foeFat(st)) p -= 5; if (o.body && e.c.Weakened) p -= 5; if (e.c.Frightened || o.dis) a.dis = true; if (o.adv) a.adv = true; if (e.spoil) { p -= 5; a.sp = i + 1; } if (p + (o.plus || 0)) a.plus = p + (o.plus || 0); return a;
  }
  const lifted = (st, i, n) => { const me = ME(st); return me.cup || (n === 2 ? has(st, 'Second Strike') || (has(st, 'Two Fronts') && me.last != null && me.last !== i) || (has(st, 'Closing In') && quarry(st, i)) || (has(st, 'Two Edges') && blade(st)) : has(st, 'Third Strike')); };
  function manGuard(st, e) {                      // what a person can Deflect with now, and what is left of the Absorb: a shield can be passed by, hooked aside or weighed down
    const b = e.b; if (lawOf(st) < 3 || !b.a3) return { deflect: b.Deflect, absorb: b.Absorb || 0, shield: !!b.shield, empty: !!e.lost }; const sh = !!b.shield && !e.axed && e.hook !== 1 && !trickIs(st, 'Flail'), arm = e.lost || e.hook === 2 ? null : b.dpArm;
    return { deflect: sh ? b.dpShield : arm, absorb: b.shield && !sh && !b.fighter ? 0 : b.Absorb || 0, shield: sh, second: !!b.shield, arm: arm, empty: false };
  }
  function foeAnswer(st, i, k, vs) {              // how the beast answers a blow or a spell of the body: by its card, and by what it still can do
    const e = F(st).foes[i], b = e.b, can = b.Evade != null && !e.c.Held && !e.c.Bound && !e.c.Prone && !e.c.Paralysed && !k.ab, ev = { name: 'Evade', number: b.Evade || 0, type: 'Evade' }, ab = { name: 'Absorb', number: b.Absorb || 0, type: 'Absorb' };
    if (man(e)) {
      const gd = manGuard(st, e), free = !e.c.Held && !e.c.Bound && !e.c.Prone && !e.c.Paralysed, top = K.ceiling(b.level), me = F(st).me, cost = n => (n > 2 ? 9 : n > 1 ? 5 : 0), l = [], arrow = vs === 'spell' || vs === 'shot';
      if (vs !== 'Evade' && gd.deflect != null && !e.c.Paralysed && !gd.empty && !k.nd && !me.hid && !(arrow && !gd.shield)) l.push({ name: 'Deflect', number: gd.deflect, type: 'Deflect', no: (gd.second && !gd.shield ? e.defl2 || 0 : e.defl) + 1, hand: gd.second && !gd.shield ? 'w' : '' }); if (gd.shield && gd.arm != null && !arrow && vs !== 'Evade' && !e.c.Paralysed && !k.nd && !me.hid) l.push({ name: 'Deflect', number: gd.arm, type: 'Deflect', no: (e.defl2 || 0) + 1, hand: 'w' });      // a shield and a weapon tire each on its own
      if (free && !k.ab) l.push({ name: 'Evade', number: b.Evade || 0, type: 'Evade', no: e.ans + 1 }); if (vs !== 'Evade' && !k.na) l.push({ name: 'Absorb', number: gd.absorb, type: 'Absorb', no: 1 });
      if (!l.length) return { name: 'Evade', number: 0, type: 'Absorb', no: 1 }; const v = x => Math.min(top, x.number) - cost(x.no); let a = l[0]; for (const x of l) if (k.wa ? v(x) < v(a) : v(x) > v(a)) a = x;
      if (k.an && (b.Nerve || 0) < v(a)) a = { name: 'Nerve', number: b.Nerve || 0, type: 'Absorb', no: 1 }; return a;
    }
    let a; if (vs === 'Evade' || k.na) a = can ? ev : { name: 'Evade', number: 0, type: 'Absorb' };
    else { const by = EVADERS[b.kind]; a = can && (by === 1 || (by === 2 && !e.ans)) ? ev : ab; if (k.wa && can) a = ev.number < ab.number ? ev : ab; }
    if (k.an && (b.Nerve || 0) < a.number) a = { name: 'Nerve', number: b.Nerve || 0, type: 'Absorb' }; return a;
  }
  function answerSide(st, i, a, k) {
    const e = F(st).foes[i], d = foeSide(st, i, a.number, { body: a.type === 'Evade', dis: !!k.hd }); d.answer = a.type; if (a.type === 'Evade' || a.type === 'Deflect') d.answerNo = a.no || e.ans + 1; if (a.type === 'Evade' && st.duel && st.duel.bad) d.dis = true; return d;
  }
  const answered = (e, a) => { if (a.type === 'Evade') e.ans++; else if (a.type === 'Deflect') { if (a.hand === 'w') e.defl2 = (e.defl2 || 0) + 1; else e.defl++; if (a.hand != null) e.by = a.hand; } };
  const useNo = (st, key) => { const me = ME(st); return Math.min(3, curse(st, 4) ? me.rolled + 1 : (me.rep[key] || 0) + 1); };
  function countUse(st, key) { const me = ME(st); me.rep[key] = (me.rep[key] || 0) + 1; me.rolled++; }
  function blowSpec(st, i, o) {                   // your blow: { spec, ans, name, n }
    o = o || {}; const f = F(st), me = f.me, e = f.foes[i];
    return on(st, i, () => {
      const k = mods(st, 'blow'), at = wayScore(st, 'force'), carry = me.carry && !o.react, n = o.react || carry ? 1 : curse(st, 4) ? useNo(st, 'attack') : Math.min(3, me.atk + 1), up = k.h5 ? 5 : 0;
      let zone = o.part ? (o.part === 'head' ? 'head' : 'limb') : 'body', p = up; const first = o.part && !e.struck && has(st, 'First Blood');
      if (first) zone = zone === 'head' ? 'limb' : 'body'; if (k.best || (o.part === 'leg' && trickIs(st, 'Naginata'))) zone = 'body'; if (zone !== 'body' && !(first && o.part === 'head')) p += Math.min(5, buildN(st.char, 'Accuracy'));
      if (first && o.part === 'head') p += Math.min(5, buildN(st.char, 'Accuracy'));
      if ((o.hurl || (throws(st) && !forced(st) && !trickIs(st, 'Javelin') && !(gr(st).rank > 0))) && !e.near && !oneStep(st, i)) p -= Math.max(0, 5 - buildN(st.char, 'Accuracy'));      // a throw is near up to 20 ft
      const a = side(st, at.name, k.top ? 99 : at.value, { own: !o.react, plus: p - (curse(st, 7) ? 1 : 0), adv: !!(k.ha || e.any || e.open > 0 || (e.c.Prone && e.near) || e.c.Stunned || (me.hid === 'hidden')), dis: e.hid === 'suspected' || !!me.c.Bound || !!st.char.raw });
      if (zone !== 'body') a.zone = zone; if (n > 1) { a.attackNo = n; if (lifted(st, i, n)) { a.second = true; a.third = true; } }
      unsuited(st, a); ground(st, i, a, far(st) && shoots(st)); if (o.fixed) { a.fixed = o.fixed; a.adv = a.dis = false; }
      const ans = foeAnswer(st, i, k, o.vs || (man(e) && shoots(st) && !blade(st) ? 'shot' : '')); return { spec: [a, answerSide(st, i, ans, k)], ans: ans, name: at.name, n: n };
    });
  }
  function ground(st, i, a, afar) {               // what the place does to a blow of yours
    const D = st.duel, e = F(st).foes[i]; if (e.guard) a.dis = true; if (!D) return a; const more = n => { const p = (a.plus || 0) + n; if (p) a.plus = p; else delete a.plus; };
    if (D.dark && !D.sight && !afar) a.dis = true; if (D.dark && !D.sight && afar) a.dis = true; if (afar && !e.near && e.cover && !F(st).me.aim) more(-5 + Math.min(5, buildN(st.char, 'Accuracy'))); if (!afar && D.narrow && (gr(st) ? gr(st).cramped && !forced(st) : ['Strong', 'Ultra'].indexOf(st.char.weapon) >= 0 && !(st.char.weapon === 'Strong' && rankOf(st.char, 'Strong').n > 0))) more(-5); return a;
  }
  function myAnswers(st, bl) {                    // the ways you can meet a blow: [{ name, id, number, type, no }]
    const f = F(st), me = f.me, ch = st.char, e = f.foes[bl.i], k = on(st, bl.i, () => mods(st, 'def')), list = on(st, bl.i, () => answerList(ch, st)), cap = ceilingOf(ch), out = [], down = curse(st, 55) && me.after10 ? 2 : 0;
    const absorb = list.find(x => x.name === 'Absorb'), evade = list.find(x => x.name === 'Evade'), pane = list.find(x => x.name === 'Arcane Construct');
    const put1 = (id, name, number, type, no, extra) => out.push(Object.assign({ id: id, name: name, number: k.topa ? 99 : number, type: type, no: no, down: down }, extra));      // what a curse takes is taken after the ceiling
    if (!bl.grab) put1('Absorb', 'Absorb', absorb.number + (curse(st, 52) && me.still ? 2 : 0), ch.selfAbs ? 'Evade' : 'Absorb', ch.selfAbs ? me.ans.a + 1 : 1);
    const g3 = gr(st); if (g3) { if (bl.sur !== 'hidden' && bl.sur !== 'suspected') {
      const steel = has(st, 'Wall of Steel'), hands = []; if (g3.dp && !busy(st) && (!g3.bare || has(st, 'Empty Hand'))) { hands.push(['w', g3.bare ? 'your open hand' : guardWord(st) === 'your shield' ? 'your weapon' : guardWord(st), g3.dp]); if (g3.off) hands.push(['v', 'your second weapon', K.armRow(g3.off).dp || 1]); } if (bl.shot) hands.length = 0; if (ch.shield && !g3.noShield) hands.push(['s', 'your shield', { Small: 2, Large: 3, Tower: 4 }[ch.shield] || 2]);
      let best = null; for (const h of hands) { const own = h[0] === 'w', used = me.ans[h[0]], no = steel || (own && me.staff) ? 1 : own && g3.n === 'Three-section staff' ? Math.max(1, used) : used + 1, v = Math.min(cap, h[2]) - (no > 2 ? 9 : no > 1 ? 5 : 0); if (!best || v > best.v) best = { v: v, h: h, no: no }; }      // two clean Deflects with a three-section staff, one that does not tire after a blow with a quarterstaff
      if (best) put1('Deflect', 'Deflect', best.h[2], 'Deflect', best.no, { hand: best.h[0], plus: (me.fg ? 5 : 0) - (me.lung ? 5 : 0), what: best.h[1] }); } }
    else if (bl.sur !== 'hidden' && bl.sur !== 'suspected') {      // it needs a blow seen coming
      const bare = !ch.weapon || ch.weapon === 'Unarmed', w = C.weapons.classes.find(x => x.class === (ch.weapon || 'Unarmed')), dp = Math.max(1, num(w && w.base_DP) || 1), steel = has(st, 'Wall of Steel'), hands = [];
      if (!bare || has(st, 'Empty Hand')) { hands.push(['w', bare ? 'your open hand' : 'your weapon', dp]); if (auto(ch).dual && !ch.shield && (ch.weapon === 'Fast' || ch.weapon === 'Mid')) hands.push(['v', 'your second weapon', dp]); }
      if (bl.shot) hands.length = 0;               // only a shield Deflects a shot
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
    const f = F(st), me = f.me, e = f.foes[bl.i], k = on(st, bl.i, () => mods(st, 'def')), a = foeSide(st, bl.i, e.b.Attack, { own: !bl.then, body: true, adv: !!(bl.sur === 'hidden' || (!bl.grab && (e.ome > 0 || me.c.Prone || me.c.Stunned || k.fa))), dis: !!((!bl.grab && (me.guard || k.fd)) || r === 'guard' || e.c.Bound), plus: (k.fm ? -5 : 0) + (bl.aim ? 5 : 0) + (bl.shot && me.cover ? -5 : 0) });
    if (st.duel && ((st.duel.dark && man(e)) || (me.high && !bl.shot))) a.dis = true;
    if (bl.n > 1) a.attackNo = bl.n; if (k.w10) a.by = OPEN;
    const fat = fatigue(st), d = { level: st.char.level, raised: st.char.curse || 0, number: ans.number, answer: ans.type, answerNo: ans.no };
    if (clockFull(st) || fat >= 2 || me.dis1 || (st.duel && st.duel.bad && ans.type === 'Evade')) d.dis = true; if (k.ga || curse(st, 10) && f.top === bl.i) d.adv = true; const p = (k.g5 ? 5 : 0) + (ans.plus || 0) - (ans.down || 0) + (r === 'brace' ? 5 : 0) - (fat >= 2 ? 5 : 0); if (p) d.plus = p; if (ans.bare) d.bare = 1; return [a, d];
  }
  const holds = o => o.of - o.win;                                 // of a blow against you: the pairs of dice in which your answer stands
  const bestAnswer = (st, bl, r) => { let b = null; for (const x of myAnswers(st, bl)) { const o = odds(foeBlowSpec(st, bl, x, r)); if (!b || holds(o) * b.o.of > holds(b.o) * o.of) b = { x: x, o: o }; } return b; };
  const scareVal = st => valueOf(st.char, 'Charisma') + buildN(st.char, 'Intimidating'), talkVal = st => valueOf(st.char, 'Charisma') + buildN(st.char, 'Persuasive') + (curse(st, 31) ? 3 : 0);
  function testSpec(st, i, kind) {                // a roll of yours that is no blow: { spec, name, vs, n }
    const f = F(st), e = f.foes[i], b = e.b, v = s => valueOf(st.char, s), body = foeAnswer(st, i, {}), y = (name, value, key, vs, number, o) => { const n = useNo(st, key), a = side(st, name, value, Object.assign({ n: n }, o, e.any ? { adv: true } : {})); if (o && o.bare) unsuited(st, a); return { spec: [a, Object.assign(foeSide(st, i, number, { body: !!(o && o.body), adv: o && o.fadv, dis: o && o.fdis }), { answer: 'Absorb' })], name: name, vs: vs, n: n, key: key }; };
    if (man(e) && (kind === 'talk' || kind === 'pay')) { const g = agenda(e, kind); return y('Charisma', talkVal(st), 'talk', 'Insight', 0, { plus: g.plus, dis: g.dis }); }      // the reaction (rulebook 1.2.1.2): the step of the agenda; whoever fights you is Hostile
    if (kind === 'yield') return y('Charisma', valueOf(st.char, 'Charisma') + Math.max(buildN(st.char, 'Intimidating'), buildN(st.char, 'Persuasive')), 'scare', 'Nerve', b.Nerve, { dis: e.corner || b.bond });
    if (kind === 'feint') return y('Charisma', v('Charisma') + buildN(st.char, 'Deceptive'), 'feint', 'Insight', 0);
    if (kind === 'talk') return y('Charisma', talkVal(st), 'talk', 'Nerve', b.Nerve);
    if (kind === 'scare') return y('Charisma', scareVal(st), 'scare', 'Nerve', b.Nerve, { dis: e.corner });
    if (kind === 'grapple') return y('Strength', v('Strength') + (st.char.scores.Agility || 0) + (st.char.agi || 0), 'grapple', 'Evade', body.type === 'Evade' ? b.Evade : e.c.Held ? 0 : b.Evade || 0, { body: true });
    if (kind === 'free') { const s = v('Strength') >= v('Agility') + (st.char.agi || 0) ? 'Strength' : 'Agility'; return y(s, s === 'Agility' ? v(s) + (st.char.agi || 0) : v(s), 'free', 'Strength', man(e) ? b.Strength : b.Attack); }
    if (kind === 'hide') return y('Agility', ((st.char.aspects || {}).Mind || 0) + (st.char.scores.Agility || 0) + (st.char.agi || 0) + buildN(st.char, 'Subterfuge'), 'hide', 'Sense', b.Sense, { dis: !!st.char.noisy, adv: !!(st.duel && st.duel.dark), fdis: alive(st).length > 1, bare: true });
    if (kind === 'sense') return y('Awareness', v('Awareness'), 'sense', 'Stealth', b.Stealth || 0, { adv: true });
    throw new Error('unknown roll: ' + kind);
  }
  const STEPS = ['Hostile', 'Unfriendly', 'Neutral', 'Helpful'];
  function agenda(e, kind) {                      // the step for a word or for money: money moves an agenda one step up, and so does a word that serves what a person loves
    let g = e.b.agenda === 'Greedy' ? (kind === 'pay' ? 2 : 0) : e.b.agenda === 'Devoted' ? 3 : Math.max(0, STEPS.indexOf(e.b.agenda)); if (e.b.agenda !== 'Greedy' && (kind === 'pay' || e.b.bond)) g = Math.min(3, g + 1); return { plus: [-5, -5, 0, 5][g], dis: g === 0 };
  }
  // a door that a lost word has closed opens again only when something has changed
  const doorOf = (st, e) => [e.hp < e.max, e.hp * 2 <= e.max, !!e.c.Frightened, !!e.lost, F(st).foes.concat(F(st).wait || []).filter(x => !x.out).length].join(' ');
  function ownSpecOf(st, o) {                     // a move of your own: Body against its better answer, Mind against Sense or Nerve, Spirit against Nerve
    const i = F(st).tgt, e = F(st).foes[i], b = e.b, fam = ASPECT_OF[o.name] || o.name, vs = fam === 'Body' ? ((b.Evade || 0) > (b.Absorb || 0) && !e.c.Held && !e.c.Prone ? ['Evade', b.Evade] : ['Absorb', b.Absorb]) : fam === 'Mind' ? ((b.Sense || 0) > (b.Nerve || 0) ? ['Sense', b.Sense] : ['Nerve', b.Nerve]) : ['Nerve', b.Nerve], n = useNo(st, 'own ' + o.name);
    const mine = side(st, o.name, o.value, { n: n, adv: !!e.any }); if (o.build && o.build.name === 'Subterfuge') unsuited(st, mine); return { spec: [mine, Object.assign(foeSide(st, i, vs[1], { body: fam === 'Body' }), { answer: 'Absorb' })], name: o.name, vs: vs[0], n: n };
  }
  function spent(st, name) {                      // what a roll of your own turn uses up
    const me = ME(st), l = lendFits(st, name) ? useLend(st, name) : null; st.edge = false; me.hold = me.hold2 = 0; me.minus = 0; me.two = 0; me.dis1 = 0; return l;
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
      const cap = ceilingOf(st.char), sheath = trickIs(st, 'Katana'), m = Math.min(cap, valueOf(st.char, 'Agility') + (st.char.agi || 0)) + (sheath ? 5 : 0), t = f.foes[0].b.Evade || 0; let x, y, g = 0; do { x = die(st, rng, 20); y = die(st, rng, 20); } while (x + m === y + t && ++g < 50);
      const v = (name, what, d, n) => ({ name: name, what: what, dice: [d], die: d, num: n, step: 0, adv: 0, total: d + n }), A = v('You', sheath ? 'Agility, the katana in its sheath' : 'Agility', x, m), B = v('The ' + b.kind, 'who begins', y, t), mine = A.total > B.total;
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
      if (f.deal) { st.phase = 'deal'; return st; }
      if (f.blow) { const l = myAnswers(st, f.blow), bl = f.blow; st.phase = 'answer'; if (l.length < 2 && !canReact(st)) { answer(st, rng, l[0].id, ''); if (F(st) === f && f.blow === bl) return st; continue; } return st; }
      if (f.re) { if (f.re.free) { const i = f.re.i; f.re = null; st.phase = 'fight'; blow(st, rng, i, { react: true }); continue; } st.phase = 'react'; return st; }
      st.phase = 'fight';
      const w = f.ord[f.at];
      if (w === 'you') {
        if (!f.mine) { startMine(st, rng); continue; }
        if (f.me.act <= 0) { endMine(st, rng); continue; }
        return st;
      }
      const e = f.foes[w]; if (e.out || e.since === f.round) { next(st, rng); continue; }
      if (!f.q) { startFoe(st, rng, w); continue; }
      if (e.act <= 0 && !e.leaving) { endFoe(st, rng, w); continue; }
      foeStep(st, rng, w);
    }
    throw new Error('the fight does not end');
  }
  const sync = st => { const f = F(st), e = f.foes[f.tgt]; if (e.out) { const l = alive(st); if (l.length) f.tgt = l[0]; } const t = f.foes[f.tgt]; st.beast = { hp: t.hp, max: t.max, full: 1 }; };
  const lastOf = f => f.last || LAST;
  function next(st, rng) {
    const f = F(st); f.mine = 0; f.q = 0; f.at++; if (f.at < f.ord.length) return;
    f.at = 0;
    if (f.round >= lastOf(f)) return breakOff(st, rng);
    f.round++; f.me.bor = 0; f.shield = 0; f.wrong = 0; f.follow = 0; for (const e of f.foes) e.reacted = 0;
    const n = 6; if (f.round === n) { if (!has(st, 'Long Fight') && !has(st, 'Tireless') && !f.rage && !curse(st, 3)) tell(st, 'winded'); gfirst(st, 'full_winded', vars(st)); }
    if (st.duel) { if (f.wait.length && alive(st).length < 2) stepIn(st, rng); return; }
    if (f.foes.length < 2 && clockFull(st) && S.draw(st.seed, 'fight second ' + st.at, 2) === 0) { const b = secondOf(st); if (b && b.kind !== f.foes[0].b.kind) { f.foes.push(mkFoe(st, b, false)); f.ord.push(f.foes.length - 1); f.top = Number(num(b.Attack) > f.foes[0].b.Attack); tell(st, 'second', 0, { other: b.kind }); put(st, 'num', foeLine(st, b)); gfirst(st, 'full_two', vars(st)); } }
  }
  const foeLine = (st, b) => b.kind + (b.size ? ', ' + sizeWord(b).toLowerCase() : '') + ', level ' + b.level + ': Attack ' + b.Attack + ', damage ' + (lawOf(st) > 2 ? K.levelled(b.damage, b.level) : b.damage) + ', Absorb ' + b.Absorb + ', Evade ' + b.Evade + ', Nerve ' + b.Nerve + ', ' + b.HP + ' Health Points.' + (lawOf(st) > 2 ? ' It wears ' + K.skinOf(b).word + '.' : '');
  function breakOff(st, rng) {
    const f = F(st), LAST = lastOf(f), sum = k => f.foes.reduce((n, e) => n + e[k], 0), foeLost = f.foe0 + f.foes.slice(1).reduce((n, e) => n + e.max, 0) - sum('hp'), meLost = f.hp0 - st.hp, yields = foeLost * st.hpMax > meLost * sum('max');
    tell(st, yields ? 'limit' : 'limit_you'); put(st, 'num', 'After ' + LAST + ' rounds: ' + (st.duel ? 'the other side' : 'it') + ' lost ' + foeLost + ' of ' + sum('max') + ' Health Points, you lost ' + meLost + ' of ' + st.hpMax + '.');
    if (st.duel) { for (const i of alive(st)) if (yields) f.foes[i].out = 'left'; return endDuel(st, yields, yields ? 'left' : 'I left'); }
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
    const f = F(st), me = f.me, a = auto(st.char); f.mine = 1; Object.assign(me, { atk: 0, hits: 0, rolled: 0, rep: {}, guard: 0, fg: 0, ans: { e: 0, w: 0, v: 0, s: 0, a: 0 }, moves: 0, still: 1, qc: 0, last: null, carry: 0, cup: 0, free: 0, hr: 0, off: 0, broke: 0 }); if (gr(st)) { me.gs = me.turned = me.aim = me.ran = me.staff = me.went = me.lunged = me.lung = 0; if (me.busy && !busy(st)) me.busy = 0; for (const e of f.foes) e.hook = 0; }
    f.mods = f.mods.filter(m => m.span !== 'turn');
    const base = me.legs ? 1 : me.c.Dazed || fatigue(st) >= 2 ? 2 : 3; me.max = 3; me.act = Math.max(0, base - me.lose - me.debt); me.lose = 0; me.debt = 0; me.base = base;
    const n = Math.max(0, st.char.scores.Stamina || 0) * (a.regen || 0); if (f.round > 1 && n && st.hp * 2 < st.hpMax) { st.hp = Math.min(st.hpMax, st.hp + n); put(st, 'num', 'Final Stand gives back ' + n + ' Health Points. You: ' + st.hp + ' of ' + st.hpMax + '.'); }
    if (f.round > 1 && a.breath && st.pool.Breath != null) st.pool.Breath = Math.min(poolMax(st.char, 'Breath'), st.pool.Breath + 1);
    if (me.c.Bleeding) { const x = bleed(st, rng, 'Bleeding', st.char.level, 4); st.hp = Math.max(0, st.hp - x.n); tell(st, 'bleed_you', null, { dmg: x.n }); put(st, 'num', x.line + '. You: ' + st.hp + ' of ' + st.hpMax + '.'); if (st.hp <= 0 && drop(st, rng)) return; }
    if (me.act > 0) put(st, 'ask', say(st, 'turn') + (me.act < 3 ? ' You have ' + (me.act === 1 ? 'one action.' : 'two actions.') : ''), { part: 'turn' }); else put(st, 'ask', 'Round ' + f.round + '. You have no action this turn.', { part: 'turn' });
    gfirst(st, 'full_turn', vars(st)); if (gr(st) && held(st.char).some(h => FULL[h.name] && FULL[h.name].tech && tech(st, h.name))) gfirst(st, 'tech', vars(st));
  }
  function endMine(st, rng) {
    const f = F(st), me = f.me; const left = Math.max(0, me.act), hold = me.c.Dazed || me.c.Stunned ? 0 : Math.min(2, me.hold2 + left); me.act = 0; me.hold = hold; me.hold2 = 0; me.still = me.moves ? 0 : 1; me.wild = 0; me.cup = 0; me.sweep = 0;
    if (me.c.Stunned) delete me.c.Stunned; if (me.c.Dazed) delete me.c.Dazed; if (me.fresh > 0) me.fresh--;
    for (const e of f.foes) { if (e.open > 0) e.open--; if (e.came) e.came = 0; } if (me.flow && !me.atk) me.flow = 0;      // a turn without a blow stops the momentum
    if (has(st, 'Shake It Off')) { const c = BAD.concat(['Weakened']).find(x => me.c[x]); if (c) { const lv = f.foes[f.tgt].b.level, spec = [Object.assign(side(st, 'Stamina', valueOf(st.char, 'Stamina'), { hold: false }), { adv: false }), { level: lv, number: f.foes[f.tgt].b.Attack, answer: 'Absorb' }], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, 'You', 'Stamina, Shake It Off', The(tgt(st)), 'the wound'); if (r.win === 'attack') { delete me.c[c]; tell(st, 'shaken'); } } }
    if (f.rage) {
      if (!me.drew && !(f.did.last)) me.empty++; me.drew = 0;
      if (me.empty > Math.max(0, st.char.scores.Stamina || 0) * (f.rage > 2 ? 2 : 1)) { if (has(st, 'Last One Standing') && !day(st, 'last')) { spendDay(st, 'last'); f.did.last = 1; } else { const t = f.rage; f.rage = 0; me.tired = t > 4 ? 1 : 2; tell(st, 'rage_end'); if (st.hp <= 0 && drop(st, rng)) return; } }
    }
    next(st, rng);
  }

  // ---------- the turn of a beast
  function startFoe(st, rng, i) {
    const f = F(st), e = f.foes[i]; f.q = 1; e.n = 0; e.ans = 0; e.did = {}; e.leaving = false; if (man(e)) { e.defl = 0; e.guard = 0; if (e.defl2) e.defl2 = 0; }
    let base = e.c.Dazed ? 2 : 3; if (e.c.Paralysed || e.c.Unconscious) base = 0; e.act = Math.max(0, base - e.lose); if (e.lose >= 2 && e.c.Stunned) e.act = Math.min(e.act, 1); e.lose = 0;
    for (const [name, sides, kind] of [['Bleeding', 4, 'bleed_foe'], ['Burning', 6, 'burn_foe'], ['Freezing', 4, 'cold_foe'], ['Choking', 4, 'choke_foe']]) if (e.c[name]) {
      const lv = name === 'Burning' || (name === 'Freezing' && e.c[name] > 1) ? e.c[name] : e.b.level, x = bleed(st, rng, name, lv, sides); e.hp = Math.max(0, e.hp - x.n); tell(st, kind, i, { dmg: x.n }); put(st, 'num', x.line + '. ' + foeHp(e)); if (name === 'Bleeding' || name === 'Choking') f.me.drew = 1;
      if (e.hp <= 0) return fall(st, rng, i, false);
      if (name === 'Choking' && ++e.choke > Math.max(1, e.b.Stamina)) { tell(st, 'limp', i); return out(st, rng, i, 'down', false); }
      if (e.hp * 2 <= e.max && nerve(st, rng, i, 'half')) return;
    }
    if (e.act <= 0) { tell(st, 'f_lost', i); }
  }
  const foeHp = e => cap1(bare(e)) + ': ' + e.hp + ' of ' + e.max + '.';      // short: the strip shows it too
  function endFoe(st, rng, i) {
    const f = F(st), e = f.foes[i]; e.act = 0; if (e.ome > 0) e.ome--; delete e.c.Stunned; delete e.c.Dazed; if (e.c.Paralysed) delete e.c.Paralysed; if (e.c.Held === 2) delete e.c.Held;
    if (e.c.Frightened) {                         // the roll-off at the end of the turn, against whoever caused it
      const me = side(st, 'Charisma', scareVal(st), { own: false }), spec = [Object.assign(foeSide(st, i, e.b.Nerve, { own: true }), {}), Object.assign(me, { answer: 'Absorb' })], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, The(e), 'Nerve', 'You', 'Charisma');
      if (r.win === 'attack') { delete e.c.Frightened; tell(st, 'steady', i); }
      else if (leaves(e) && !e.near && !stuck(e) && (!e.corner || e.b.kind === 'Herbivore')) { tell(st, 'flees', i); return out(st, rng, i, 'fled', false); }
      else if (st.duel) tell(st, 'afraid', i);
    }
    f.struckIt = f.struckIt || {}; f.struckIt[i] = 0; next(st, rng);
  }
  const stuck = e => !!(e.c.Held || e.c.Bound || e.c.Crippled || e.c.Dismembered || e.c.Prone);
  function foeStep(st, rng, i) {                  // one thing a beast does, by the card of its kind
    const f = F(st), me = f.me, e = f.foes[i], b = e.b, kind = b.kind, d = e.did, spend = n => { e.act -= n; }, stop = () => { e.act = 0; };
    if (e.leaving) { e.leaving = false; if (!e.near) return; e.near = false; e.step = (man(e) || kind === 'Scavenger' || kind === 'Prowler' || kind === 'Ambusher') && !e.c.Frightened ? 1 : 0; tell(st, kind === 'Charger' || kind === 'Herbivore' || (man(e) && !e.c.Frightened) ? 'past' : 'backs', i); if (me.c.Held === 1 + i) delete me.c.Held; return; }
    if (e.c.Burning) { spend(1); delete e.c.Burning; tell(st, 'f_douse', i); return; }
    if (e.pin) { spend(1); e.pin = 0; tell(st, 'trick', i, null, 'unpin'); return; }
    if (e.c.Choking || e.c.Held === 1) {          // your hold: a choke takes two actions, each a won roll-off
      spend(1); const s = side(st, 'Strength', valueOf(st.char, 'Strength'), { own: false }), spec = [foeSide(st, i, b.Attack, { own: true, body: true, dis: has(st, 'Iron Grip') }), Object.assign(s, { answer: 'Absorb' })]; d.tries = (d.tries || 0) + 1; if (d.tries > 1) spec[0].attackNo = d.tries; const r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, The(e), 'to break free', 'You', 'Strength');
      if (r.win === 'attack') { d.free = (d.free || 0) + 1; if (!e.c.Choking || d.free > 1) { delete e.c.Choking; delete e.c.Held; tell(st, 'f_loose', i); } else tell(st, 'f_loose_no', i); } else tell(st, 'f_loose_no', i); return;
    }
    if (e.c.Held === 2) { if (e.near && !d.atk) return strike(st, i); stop(); if (!e.near) tell(st, 'f_lost', i); return; }
    if (e.c.Bound) { if (e.act >= 2) { spend(2); const spec = [foeSide(st, i, b.Attack, { own: true, body: true }), { level: st.char.level, raised: st.char.curse || 0, number: valueOf(st.char, 'Awareness'), answer: 'Absorb' }], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, The(e), 'to break free', 'You', 'your binding'); if (r.win === 'attack') { delete e.c.Bound; tell(st, 'f_loose', i); } else tell(st, 'f_loose_no', i); } else if (!d.atk && e.near) return strike(st, i); else stop(); return; }
    if (e.c.Prone) { spend(1); delete e.c.Prone; tell(st, 'f_stand', i); return; }
    if (me.hid && !(kind === 'Prowler' && e.hid)) {      // it lost you: an action on Sense, with advantage, against the roll that still stands
      if (d.look) { if (me.hid === 'suspected' && e.near) { me.hid = ''; } else { stop(); return; } }
      else { d.look = 1; spend(1); const spec = [{ level: st.char.level, raised: st.char.curse || 0, number: me.hs.n, fixed: me.hs.d, plus: me.hs.p || 0, bare: st.char.bare || 0 }, Object.assign(foeSide(st, i, b.Sense, { adv: true }), { answer: 'Absorb' })], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, 'You', 'your hiding still stands', The(e), 'Sense'); const found = r.win !== 'attack'; if (found) { me.hid = r.answer.total - r.attack.total >= 5 || r.answer.die === 20 ? '' : 'suspected'; } tell(st, found && !me.hid ? 'f_found' : 'f_look', i); return; }
    }
    const scared = !!e.c.Frightened, maimed = !!(e.c.Crippled || e.c.Dismembered); if (man(e)) return manTurn(st, rng, i, scared, maimed);
    if (scared && leaves(e) && (!e.corner || kind === 'Herbivore') && !maimed) { if (e.near) { spend(1); d.backed = 1; return leaveMe(st, i); } stop(); if (!d.backed) tell(st, 'cower', i); return; }
    if (!e.near && (scared || maimed)) { stop(); tell(st, 'cower', i); return; }      // frightened: it cannot move closer
    const go = n => { spend(n || 1); e.near = true; e.came = 1; e.step = 0; tell(st, 'come', i, null, TF.come[kind] ? kind : 'Prowler'); comes(st, i); };
    switch (kind) {
      case 'Charger': if (!e.near && d.atk) return stop(); if (!e.near) { d.charge = 1; return go(); } if (!d.atk) return strike(st, i); if (!d.past && !maimed && me.c.Held !== 1 + i) { d.past = 1; spend(1); return leaveMe(st, i); } return stop();
      case 'Juggernaut': if (!e.near) return go(); if ((d.atk || 0) < 2) return strike(st, i); return stop();
      case 'Scavenger': if (!e.near && d.atk) return stop(); if (!e.near) return go(); if (!d.atk) return strike(st, i); if (!d.past && !maimed) { d.past = 1; spend(1); return leaveMe(st, i); } return stop();
      case 'Herbivore':
        if (!e.near && d.atk) return stop();
        if (e.wayOut || (!e.near && !(f.struckIt && f.struckIt[i]) && f.round > 1)) { if (!stuck(e)) { tell(st, 'young', i); e.how = 'left'; return out(st, rng, i, 'fled', false); } }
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
          e.near = true; e.came = 1; e.step = 0; if (e.hid) tell(st, 'come', i, null, 'Prowler'); return;
        }
        if (!d.atk) return strike(st, i); if (d.crept || maimed) return stop();
        if (!d.past) { d.past = 1; spend(1); return leaveMe(st, i); } stop(); if (!e.near) return sneak(st, rng, i, 'f_hide', 'f_hide_no');
    }
  }
  // four ways to fight for people: they hold the line, circle for the back, hit hard once and step away, or hang back and shoot or throw
  const crowded = (st, i) => !!(st.duel && st.duel.narrow && alive(st).some(j => j !== i && F(st).foes[j].near));      // a narrow place: one foe at a time can reach you
  function manTurn(st, rng, i, scared, maimed) {
    const f = F(st), e = f.foes[i], b = e.b, d = e.did, spend = n => { e.act -= n; }, stop = () => { e.act = 0; }, guard = () => { stop(); if (!e.guard) { e.guard = 1; tell(st, 'f_guard', i); } };
    if (e.axed) { spend(1); e.axed = 0; tell(st, 'trick', i, null, 'unstuck'); return; }
    if (e.lost === 1 && (e.near || !scared)) { spend(1); e.lost = 0; tell(st, 'f_pick', i); return; }
    if (e.c.Bleeding && e.act >= 2 && !d.atk && e.hp * 2 <= e.max) { spend(2); delete e.c.Bleeding; tell(st, 'f_bind', i); return; }
    if (scared && leaves(e) && !e.corner && !maimed) { if (e.near) { spend(1); d.backed = 1; return leaveMe(st, i); } stop(); if (!d.backed) tell(st, 'cower', i); return; }
    const shot = b.shot && !e.lost, style = shot ? 'far' : b.style === 'far' ? 'line' : b.style, go = () => { spend(1); e.near = true; e.came = 1; e.step = 0; e.cover = 0; tell(st, 'come', i, null, style); comes(st, i); };
    if (!e.near && !shot && (scared || maimed || crowded(st, i))) return guard();
    if (style === 'line') { if (!e.near) { if (f.round === 1 && !f.hurt && !(f.struckIt && Object.keys(f.struckIt).length)) return guard(); return go(); } if ((d.atk || 0) < 2) return strike(st, i); return guard(); }
    if (style === 'back') {
      if (!e.near && d.atk) return guard();
      if (!e.near) { if (e.act > 2 && (hiding(st) || alive(st).some(j => j !== i && f.foes[j].near))) { spend(2); d.crept = 1; if (e.hid !== 'hidden') sneak(st, rng, i, '', 'f_seen'); e.near = true; e.came = 1; e.step = 0; e.cover = 0; if (e.hid) tell(st, 'come', i, null, 'back'); return; } return go(); }
      if (!d.atk) return strike(st, i); if (d.crept || maimed || d.past) return guard(); d.past = 1; spend(1); return leaveMe(st, i);
    }
    if (style === 'hard') {
      if (!e.near) return d.atk ? guard() : go(); if (!d.atk) { if (!d.aim && e.act > 2) { spend(1); d.aim = 1; tell(st, 'f_aim', i); return; } return strike(st, i); }
      if (d.past || maimed) return guard(); d.past = 1; spend(1); return leaveMe(st, i);
    }
    if (e.near && !maimed && !d.past) { d.past = 1; spend(1); return leaveMe(st, i); }
    if (e.act >= b.shot && (d.atk || 0) < 2) return strike(st, i); if (st.duel && st.duel.cover && !e.cover && !e.near && e.act > 0) { stop(); e.cover = 1; tell(st, 'f_wait', i); return; } return guard();
  }
  function sneak(st, rng, i, good, bad) {         // its Stealth against your Sense; the state is read from the margin
    const e = F(st).foes[i], spec = [foeSide(st, i, e.b.Stealth || 0, { own: true, body: true }), Object.assign(side(st, 'Awareness', valueOf(st.char, 'Awareness'), { own: false }), { answer: 'Absorb' })]; if (has(st, 'The Quarry') && quarry(st, i)) { e.hid = ''; return; }
    if (alive(st).length > 1 && !has(st, 'Light Sleeper')) spec[1].dis = true;
    const r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, The(e), 'Stealth', 'You', 'Sense'); e.hid = r.win === 'attack' ? 'hidden' : r.answer.total - r.attack.total >= 5 || r.attack.die === 1 ? '' : 'suspected';
    if (e.hid && good) tell(st, good, i); if (!e.hid && bad) tell(st, bad, i); if (e.hid) gfirst(st, 'full_hidden', vars(st));
  }
  function strike(st, i, grab) {                  // a blow of a beast: it waits for your answer
    const f = F(st), e = f.foes[i], shot = man(e) && e.b.shot && !e.lost ? e.b.shot : 0, hurts = foeDamage(e); e.act -= shot || 1; if (!grab) { e.n++; e.did.atk = (e.did.atk || 0) + 1; }
    if (grab && (has(st, 'Nothing Moves Me') || f.free)) { tell(st, 'choke_hold', i); return; }
    const k = on(st, i, () => mods(st, 'def')), sur = e.hid; e.hid = '';
    if (!grab && (k.skip || k.self)) {
      const m = f.mods.find(x => (x.on == null || x.on === i) && (x.k.skip || x.k.self));
      if (k.skip) { put(st, 'text', sayUse(st, 'skip', { say: m.nm }, {}, i), { part: 'held back' }); return spendMarks(st, 'def', i); }
      const d = rollExpr(st, rngOf(st), hurts), n = Math.max(0, d.total); e.hp = Math.max(0, e.hp - n); put(st, 'text', sayUse(st, 'self', { say: m.nm }, { dmg: n }, i), { part: 'held back' }); put(st, 'num', 'Damage: ' + hurts + ' = ' + n + shown(d.dice) + '. ' + foeHp(e)); spendMarks(st, 'def', i); if (e.hp <= 0) fall(st, rngOf(st), i, false); return;
    }
    // while you hold a beast, it can stand in the way of the blow of another
    const s = has(st, 'Living Shield') && !f.shield && !grab ? f.foes.findIndex((x, j) => j !== i && !x.out && x.c.Held) : -1;
    if (s >= 0) { f.shield = 1; const h = f.foes[s], spec = [foeSide(st, i, e.b.Attack, { own: true, body: true }), foeSide(st, s, h.b.Absorb, {})], r = rollOff(st, rngOf(st), spec[0], Object.assign(spec[1], { answer: 'Absorb' })); tell(st, 'shield', s); putRoll(st, r, The(e), 'Attack', The(h), 'Absorb'); if (r.win === 'attack') { const d = rollExpr(st, rngOf(st), hurts), n = Math.max(0, d.total); h.hp = Math.max(0, h.hp - n); put(st, 'num', 'Damage: ' + hurts + ' = ' + n + shown(d.dice) + '. ' + foeHp(h)); if (h.hp <= 0) fall(st, rngOf(st), s, false); } return; }
    if (!grab && (me1 => me1.c.Prone || me1.c.Held || me1.c.Bound || me1.c.Stunned)(f.me)) e.shame = 1;      // it struck the helpless
    f.blow = { i: i, n: grab ? 1 : e.n, sur: sur, grab: grab ? 1 : 0, then: '' }; if (shot) f.blow.shot = 1; if (e.did.aim) { f.blow.aim = 1; e.did.aim = 2; }
  }
  const foeDamage = e => (man(e) && e.lost ? e.b.fists : e.b.damage);
  function leaveMe(st, i) {                       // a beast leaves your reach: you may strike, or follow your Quarry
    const f = F(st), e = f.foes[i]; e.leaving = true; if (!e.near || e.hid === 'hidden') return;
    const free = has(st, 'Long Stride') && !f.follow, follow = has(st, 'No Escape') && quarry(st, i);
    if ((canReact(st) && meleeReady(st)) || (follow && !ME(st).c.Held)) f.re = { i: i, why: 'leaves', follow: follow ? (free ? 2 : 1) : 0, strike: canReact(st) && meleeReady(st) ? 1 : 0 };
  }
  const comes = (st, i) => { const f = F(st), g = gr(st); if (g && g.form === 'Sweeping' && !g.shaped && g.rank > 0 && !forced(st) && f.foes[i].hid !== 'hidden' && canReact(st) && meleeReady(st)) f.re = { i: i, why: 'comes', follow: 0, strike: 1 }; };
  const meleeReady = st => !busy(st) && !(shoots(st) && !blade(st)) && !(curse(st, 26) && F(st).round === 1) && !(ME(st).hid);

  // ---------- your answer to a blow
  function answer(st, rng, id, r) {
    const f = F(st), me = f.me, bl = f.blow, e = f.foes[bl.i], x = id === 'best' ? bestAnswer(st, bl, r).x : myAnswers(st, bl).find(y => y.id === id); if (!x) throw new Error('you cannot answer that way now');
    if (r) { if (!canReact(st)) throw new Error('you have no action to give for it'); }
    const spec = foeBlowSpec(st, bl, x, r); if (r) payReact(st);
    if (x.id === 'Evade') me.ans.e++; else if (x.id === 'Deflect') { if (x.hand === 'w' && me.staff) me.staff = 0; else me.ans[x.hand]++; me.fg = 0; me.lung = 0; } else if (x.id === 'Absorb' && st.char.selfAbs) me.ans.a++; if (r === 'guard') me.guard = 1;
    const hb = !bl.grab && man(e) && e.b.a3 && !e.lost ? K.biteOf(e.b.a3, onMe(st, bl)) : null;
    me.after10 = 0; me.dis1 = 0; if (!bl.grab) { me.guard = 0; e.ome = 0; } f.blow = null; st.phase = 'fight';
    const roll = rollOff(st, rng, spec[0], spec[1]); putRoll(st, roll, The(e), bl.grab ? 'Grapple' : 'Attack', 'You', x.name + (r === 'brace' ? ', braced' : '')); gwhy(st, roll, spec, false, tag1(e));
    return settle(st, rng, { k: 'answer', f: 1, i: bl.i, a: x.id, n: x.name, grab: bl.grab, sur: bl.sur, then: bl.then, beast: tag1(e), charge: e.did.charge || 0, shot: bl.shot || 0, hb: hb }, roll, spec);
  }
  function onMe(st, bl) {                         // what a blow meets on you
    const me = ME(st), e = F(st).foes[bl.i], k = on(st, bl.i, () => mods(st, 'def')), lv = spellLevel(st.char), suit = k.arm ? (lv >= 4 ? 'Heavy' : lv >= 2 ? 'Medium' : 'Light') : '', wear = suit || st.char.wears || ''; return { wear: wear, word: K.WORN[wear], open: !!(me.c.Prone || me.c.Held || me.c.Bound || me.c.Stunned || e.ome > 0 || bl.sur === 'hidden' || me.went === bl.i + 1) };
  }
  function manHurts(st, e, hb) {                  // the dice of a person with the steps of the kind of blow
    const b = e.b, n = b.a3.step + (hb ? hb.n : 0), most = K.AR.ladder.length; return withAdd(K.levelled(K.rung(n), b.level), b.skill - (b.a3.bare ? 1 : 0) + Math.max(0, n - most));
  }
  function answerDone(st, rng, c, r) {
    const f = F(st), me = f.me, e = f.foes[c.i], b = e.b, k = on(st, c.i, () => mods(st, 'def')), first = !e.first; if (!c.grab) e.first = 1;
    if (c.grab) { if (r.win) { if (freeHold(st)) { tell(st, 'choke_hold', c.i); } else { addMine(st, rng, 'Held', c.i); tell(st, 'f_grab', c.i); } } else tell(st, 'f_grab_no', c.i); if (r.dt - r.at >= OPEN && !r.win) e.open = Math.max(e.open, 1); return run(st, rng); }
    const margin = r.at - r.dt;
    if (r.win) {
      let expr = c.hb && c.hb.n ? manHurts(st, e, c.hb) : foeDamage(e); if (c.hb && c.hb.n) { const t = c.hb.k + ' on ' + c.hb.on + ': ' + splitDie(e.b.damage).dice.replace(/\+/g, ' + ') + ' becomes ' + splitDie(expr).dice.replace(/\+/g, ' + '); if (e.bit !== t) { e.bit = t; put(st, 'num', t + '.', { part: 'bite' }); } } if (k.fs) expr = String(expr).replace(/\d*d\d+(\s*\+\s*d\d+)?/, m => stepUp(m, -1)); if (me.legs) me.legs = 2;
      const crit = r.ad === 20 && r.at > r.dt, m = /^(.*?)([+-]\d+)?$/.exec(expr.replace(/\s+/g, '')), dice = m[1], add = Number(m[2] || 0), one = rollExpr(st, rng, dice), two = crit ? rollExpr(st, rng, dice) : null, main = two ? Math.max(one.total + two.total, diceMax(dice)) : one.total, full = Math.max(0, main + add), soak = Math.min(full, Math.max(0, (st.char.absorb || 0) - ceilingOf(st.char)));
      const after = full - soak, dmg = k.half ? Math.floor(after / 2) : after; st.hp = Math.max(0, st.hp - dmg);
      if (!dmg && st.duel) tell(st, 'foe_harmless', c.i); else tell(st, crit ? 'foe_crit' : 'foe_hit', c.i, { dmg: dmg }, crit ? null : man(e) ? (e.lost || b.weapon === 'Unarmed' ? 'hands' : c.shot ? 'shot' : 'arm') : b.kind);
      put(st, 'num', 'Damage: ' + dice + (crit ? ' twice' : '') + (add ? ' ' + plus(add) : '') + ' = ' + full + (lawOf(st) > 2 ? K.shownMany : shown)(one.dice.concat(two ? two.dice : [])) + (soak ? ', your armour takes ' + soak : '') + (k.half ? ', halved: ' + dmg : '') + '. You: ' + st.hp + ' of ' + st.hpMax + '.'); if (dmg) speak(st, c.i, st.hp * 4 < st.hpMax ? 'winning' : 'hits', 3);
      f.hurt = 1; if (k.back && after > dmg) { const n = after - dmg; e.hp = Math.max(0, e.hp - n); put(st, 'text', sayUse(st, 'back', { say: f.mods.find(m => m.k.back).nm }, { dmg: n }, c.i), { part: 'back' }); put(st, 'num', foeHp(e)); }
      if (crit) { gfirst(st, 'full_crit', vars(st)); if (draws(e) && dmg && !(e.b.a3 && ((c.hb && c.hb.k) || e.b.a3.kinds[0]) === 'Crush')) addMine(st, rng, 'Bleeding', c.i); }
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
      if (c.a === 'Evade' && won5 && !f.wrong && has(st, 'Wrong Target')) { const o = f.foes.findIndex((x, j) => j !== c.i && !x.out && x.near); if (o >= 0) { f.wrong = 1; const w = f.foes[o], an = foeAnswer(st, o, {}), spec = [foeSide(st, c.i, b.Attack, { own: true, body: true }), answerSide(st, o, an, {})], q = rollOff(st, rng, spec[0], spec[1]); putRoll(st, q, The(e), 'Attack', The(w), an.name); if (q.win === 'attack') { const d = rollExpr(st, rng, foeDamage(e)), n = Math.max(0, d.total); w.hp = Math.max(0, w.hp - n); tell(st, 'wrong', c.i, { dmg: n }); put(st, 'num', 'Damage: ' + foeDamage(e) + ' = ' + n + shown(d.dice) + '. ' + foeHp(w)); if (w.hp <= 0) fall(st, rng, o, false); } } }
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
  function drop(st, rng) {                        // you are at 0 Health Points: what may keep you up, or the end. true: the fight is over
    const f = F(st), me = f.me, m = f.mods.find(x => x.k.no1), h = m ? { say: m.nm } : held(st.char).find(x => x.x.k.save && !lacks(st, x));
    if (h) { if (!m) pay(st, h); st.hp = 1; put(st, 'text', sayUse(st, 'save', h, {}), { part: 'save' }); put(st, 'num', 'You: 1 of ' + st.hpMax + ' Health Points.'); return false; }
    if (curse(st, 23) && day(st, 'roof') < 2) { spendDay(st, 'roof'); st.hp = 1; tell(st, 'stay_up'); put(st, 'num', 'The Stripped Roof: you stand at 1 of ' + st.hpMax + ' Health Points.'); return false; }
    if (f.rage >= 4) { tell(st, 'stay_up'); me.empty++; return false; }
    if (has(st, 'Last Legs') && !me.legs) { me.legs = 1; me.act = Math.min(me.act, 1); tell(st, 'stay_up'); put(st, 'num', 'Last Legs: one action a turn, until you are healed or hit again.'); return false; }
    tell(st, 'down'); const n = Math.max(1, st.char.scores.Stamina || 0); put(st, 'num', 'The count of the dying: it passes your Stamina (' + n + ') after ' + (n + 1) + ' of your turns' + (st.duel ? '.' : ', and nobody is here to end it.')); if (st.duel) { endDuel(st, false, 'down'); return true; }
    result(st, false, null, false, true); st.fight = null; finish(st); return true;
  }

  // ---------- what a blow of yours does
  function blow(st, rng, i, o) {                  // o: part, react, id (an ability that is a blow), sweep
    const met = gr(st) ? meets(st, i) : null, tn = o.tech || '', f = F(st), me = f.me, e = f.foes[i], q = blowSpec(st, i, o), h = o.id ? held(st.char).find(x => x.id === o.id) : null, dice = h ? on(st, i, () => powerDice(st, h)) : null;
    if (!o.react) { me.atk++; me.rolled++; me.rep.attack = me.atk; me.carry = 0; if (q.n > 1 && q.spec[0].second && me.cup) me.cup = 0; if (q.n > 1) gfirst(st, 'full_repeat', vars(st)); }
    const sur = me.hid, sly = sur === 'hidden', still = sly && !me.moves && tech(st, 'Held Breath'), soft = !!met && sly && !forced(st) && (gr(st).silent || still || !!me.cloth || tech(st, 'Sleeping Light') || (throws(st) && tech(st, 'Look Over There')) || (!e.near && oneStep(st, i) && tech(st, 'Long Shadow'))), leaf = !!met && sly && !soft && tech(st, 'A Leaf Falls'), hush1 = !!met && sly && !soft && tech(st, 'Hand Over the Mouth'), hs = soft || leaf || hush1 ? me.hs : null;      // the last two are silent only when the target falls, or is held
    if (met && !forced(st)) { const g = gr(st), xd = (still ? 1 : 0) + (sly && tech(st, 'Nobody Hears It Twice') ? 1 : 0) + (g.form === 'Keen' && !me.drawn && tech(st, 'The Draw') ? 1 : 0) + (tn === 'Both Barrels' ? 1 : 0) + (e.shame && tech(st, 'Called to Account') ? 1 : 0); if (xd) met.xd = xd; if (g.form === 'Keen') me.drawn = 1; if (g.shot) { me.cloth = 0; me.reload = tn === 'Both Barrels' ? 1 : 0; } if (tn === 'Lunge') me.lunged = me.lung = 1; }
    me.hid = ''; me.hs = null; const lent = o.react ? null : spent(st, q.name); e.open = 0; e.any = 0; e.calm = 0; f.struckIt = f.struckIt || {}; f.struckIt[i] = 1; e.struck = 1;
    if (h) pay(st, h);
    let r = rollOff(st, rng, q.spec[0], q.spec[1]); answered(e, q.ans); e.guard = 0; if (trickIs(st, 'Quarterstaff')) me.staff = 1; const what = q.name + (o.disarm ? ', at the weapon' : o.part ? ', at the ' + o.part : '') + (h ? ', ' + h.say : '') + (lent ? ', with ' + lent : '') + (o.react ? ', a reaction' : '') + (o.hurl ? ', thrown' : '') + (tn ? ', ' + tn : ''); putRoll(st, r, 'You', what, The(e), q.ans.name);
    if (r.win !== 'attack' && !me.turned && r.answer.total - r.attack.total < 5 && trickIs(st, 'Washing Pole')) { me.turned = 1; tell(st, 'trick', i, null, 'back'); r = rollOff(st, rng, q.spec[0], q.spec[1]); putRoll(st, r, 'You', what + ', again', The(e), q.ans.name); }      // once a turn a narrow miss is rolled again
    gwhy(st, r, q.spec, true, tag1(e)); me.last = i;
    return settle(st, rng, { k: 'fblow', f: 1, i: i, part: o.part || '', disarm: o.disarm ? 1 : 0, react: o.react ? 1 : 0, id: o.id || '', dice: dice, ans: q.ans.name, lent: lent, beast: tag1(e), sur: sur, met: met, hurl: o.hurl ? 1 : 0, hs: hs, only: leaf ? 'leaf' : hush1 ? 'mouth' : '', tech: tn, step: !e.near && oneStep(st, i) ? 1 : 0 }, r, q.spec);
  }
  function blowDone(st, rng, c, r) { const f = F(st); blowEffect(st, rng, c, r); if (c.hs && F(st) === f) hush(st, rng, c); return run(st, rng); }
  function hush(st, rng, c) {                     // a silent weapon (rulebook 1.3, After the blow): the roll of your hiding stands, and whoever could have heard the blow answers it once more with Sense. The one you struck knows that you are near, at best
    const f = F(st), me = f.me, t = f.foes[c.i], hs = c.hs; if (me.hid) return; let state = t.out ? 'hidden' : 'suspected';
    if ((c.only === 'leaf' && !t.out) || (c.only === 'mouth' && !t.out && !t.c.Held)) return; const deaf = (t.out && tech(st, 'A Leaf Falls')) || (c.step && tech(st, 'Long Shadow')); for (const j of deaf ? [] : alive(st)) { if (j === c.i || !state || (tech(st, 'Between Two Breaths') && !f.foes[j].near)) continue; const spec = [{ level: st.char.level, raised: st.char.curse || 0, number: hs.n, fixed: hs.d, plus: hs.p || 0, bare: st.char.bare || 0 }, Object.assign(foeSide(st, j, f.foes[j].b.Sense, { dis: tech(st, 'Look Over There') }), { answer: 'Absorb' })], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, 'You', 'your hiding still stands', The(f.foes[j]), 'Sense'); if (r.win !== 'attack') state = r.answer.total - r.attack.total >= 5 || r.answer.die === 20 ? '' : 'suspected'; }
    me.hid = state; me.hs = state ? hs : null; tell(st, 'quiet', c.i, null, state || 'found');
  }
  function blowEffect(st, rng, c, r) {
    const f = F(st), me = f.me, e = f.foes[c.i], margin = r.at - r.dt, h = c.id ? held(st.char).find(x => x.id === c.id) : null;
    if (!r.win) {
      if (h) put(st, 'text', sayUse(st, 'a_loss', h, {}, c.i), { part: 'power', eff: 'a', win: false, nm: h.say }); else tell(st, afar3(st, c) ? 'miss_far' : 'miss_' + (TF['miss_' + c.ans] || (man(e) && T.folk['miss_' + c.ans]) ? c.ans : 'Absorb'), c.i, null, null, { part: 'full miss' }); lentLine(st, c.lent, false); spendMarks(st, 'blow', c.i); if (h) spendMarks(st, 'spell', c.i);
      if (-margin >= OPEN) e.ome = Math.max(e.ome, 1); if (me.flow) me.flow = gr(st).rank > 0 ? me.flow - 1 : 0; if (c.ans === 'Deflect' && e.b.a3 && e.by !== 'w' && manGuard(st, e).shield && trickIs(st, 'Throwing axe')) { e.axed = 1; tell(st, 'trick', c.i, null, 'stuck'); }
      if (c.ans === 'Deflect' && -margin < 5 && !h && tech(st, 'Through the Shield')) { const n = Math.min(e.hp, Math.max(0, st.char.scores.Strength || 0)); if (n) { e.hp -= n; me.drew = 1; tell(st, 'trick', c.i, { dmg: n }, 'shield'); put(st, 'num', 'Damage: Strength = ' + n + '. ' + foeHp(e)); if (e.hp <= 0) down(st, rng, c.i); else afterWound(st, rng, c.i); } } return;
    }
    if (c.disarm) {                               // aimed at the arm: it does no harm, and the weapon falls; by 10 it flies out of reach
      const far10 = margin >= OPEN; if (r.ad === 20 && r.at <= r.dt) { tell(st, 'miss_Absorb', c.i); return; } e.lost = far10 ? 2 : 1; e.fell = 1; me.hits++; tell(st, far10 ? 'disarm_far' : 'disarm', c.i, null, null, { part: 'full hit' }); spendMarks(st, 'blow', c.i); lentLine(st, c.lent, true); if (far10) { e.open = c.react ? 1 : 2; after10(st); } speak(st, c.i, 'disarmed', 0); gfirst(st, 'disarm', vars(st), c.i); return;
    }
    if (margin >= 5 && (c.tech === 'Open Palm' || c.tech === 'The Chain Holds')) {      // no harm: Dazed, or Held by the weapon itself
      me.hits++; if (c.tech === 'Open Palm') { addFoe(st, rng, c.i, 'Dazed', 1); tell(st, 'trick', c.i, null, 'dazed'); } else { addFoe(st, rng, c.i, 'Held', 1); me.busy = c.i + 1; tell(st, 'trick', c.i, null, 'wound'); } lentLine(st, c.lent, true); spendMarks(st, 'blow', c.i); if (margin >= OPEN) { if (!plainWin(st)) { e.open = c.react ? 1 : 2; gfirst(st, 'full_open', vars(st)); } after10(st); } return;
    }
    if (margin >= 5 && c.tech === 'Hook and Haul') c.half = 1;
    const clean10 = margin >= OPEN && !plainWin(st), w = on(st, c.i, () => blowDice(st)), a = auto(st.char); let dmg, line, dice = [], crit = false, ends = false, w3 = null;
    if (h && h.x.arg === 'kill') { dmg = e.hp; line = 'all it has left'; }
    else if (h && h.x.arg === 'lay') { dmg = Math.min(st.pool.lay, e.hp); st.pool.lay -= dmg; line = 'from Lay on Hands'; }
    else if (gr(st)) { const x = armHurts(st, rng, c, r, h); dmg = x.dmg; line = x.line; dice = x.dice; crit = x.crit; w3 = x.w; }
    else {
      const die1 = h && c.dice ? c.dice.expr.split(' + ')[0] : w.die, rest = h && c.dice ? c.dice.expr.split(' + ').slice(1).join(' + ') : ''; let base = h && c.dice ? weaponDie(st.char, st.char.weapon, 0) : w.die, extra = '';
      if (h && c.dice) { extra = c.dice.expr.slice(base.length).replace(/^\s*\+\s*/, ''); if (c.dice.expr.indexOf(base) !== 0) { base = die1; extra = rest; } }
      if (me.dp1 && !c.react) { base = stepUp(base, 1); me.dp1 = 0; }
      crit = (r.ad === 20 && r.at > r.dt) || w.crit; const one = rollExpr(st, rng, base), two = crit || w.best ? rollExpr(st, rng, base) : null, more = w.more && !h ? rollExpr(st, rng, w.more) : extra ? rollExpr(st, rng, extra) : null, off = !h && w.two && !(st.duel && st.duel.narrow) && (has(st, 'Storm of Steel') || r.ad === 20 || r.at - 5 > r.dt || (!me.off && a.pair)) ? rollExpr(st, rng, w.two) : null; if (off) me.off = 1;
      const main = crit ? Math.max(one.total + two.total, diceMax(base)) : w.best ? Math.max(one.total, two.total) : one.total, add = (h && c.dice ? c.dice.add : w.add) + (curse(st, 26) && me.atk === 1 && !c.react ? 2 : 0) + (curse(st, 55) && st.hp >= st.hpMax ? 2 : 0) + ((st.duel && !h && st.duel.bonus) || 0);
      dice = one.dice.concat(two ? two.dice : [], more ? more.dice : [], off ? off.dice : []); dmg = Math.max(0, main + (more ? more.total : 0) + (off ? off.total : 0) + add);
      line = base + (crit ? ' twice' : w.best ? ' twice, the higher kept' : '') + (more ? ' + ' + (h ? extra : w.more) : '') + (off ? ' + ' + w.two + ' for the second blade' : '') + (add ? ' ' + plus(add) : '');
      if (c.half) { dmg = Math.floor(dmg / 2); line += ', halved'; }
    }
    const spare = Math.max(0, dmg - e.hp); e.hp = Math.max(0, e.hp - dmg); me.hits++; if (dmg) me.drew = 1; const real = c.part && !(r.ad === 20 && r.at <= r.dt) ? c.part : '';
    if (h) put(st, 'text', sayUse(st, 'a_win', h, { dmg: dmg }, c.i), { part: 'power', eff: 'a', win: true, nm: h.say }); else if (!dmg && st.duel) tell(st, 'harmless', c.i, null, null, { part: 'full hit' }); else tell(st, crit ? 'crit' : real ? 'hit_part' : afar3(st, c) ? 'hit_far' : 'hit', c.i, { dmg: dmg, part: real }, null, { part: 'full hit' });
    if (w3) { const b = K.biteSay(w3); if (b && f.bit !== b) { f.bit = b; put(st, 'num', b + '.', { part: 'bite' }); gfirst(st, w3.bite.k === 'Pierce' ? 'opening' : 'kinds', vars(st)); } if (w3.g.form === 'Flowing' && !w3.force) me.flow = Math.min(3, Math.max(me.flow || 0, K.flowOf(w3.g, 0)) + 1); if (me.flow > 1) gfirst(st, 'momentum', vars(st)); if (st.char.level > 9) gfirst(st, 'level_die', vars(st)); }
    put(st, 'num', 'Damage: ' + line + ' = ' + dmg + (w3 ? K.shownMany : shown)(dice) + '. ' + foeHp(e)); lentLine(st, c.lent, true); spendMarks(st, 'blow', c.i); if (h) spendMarks(st, 'spell', c.i);
    if (clean10 || (a.edge5 && margin >= 5)) { e.open = c.react ? 1 : 2; gfirst(st, 'full_open', vars(st)); } if (margin >= OPEN) after10(st);
    if (crit && r.ad === 20) {
      gfirst(st, 'full_crit', vars(st)); const bare = !st.char.weapon || st.char.weapon === 'Unarmed', shot = w3 ? w3.g.shot && !w3.force : st.char.weapon === 'Mechanical', kd = w3 ? w3.bite.k : '';
      if (real === 'head' && !shot) ends = true; else if (kd) { if (real && kd !== 'Pierce') addFoe(st, rng, c.i, kd === 'Crush' ? 'Crippled' : 'Dismembered', 1); else if (dmg && (kd === 'Pierce' || kd === 'Slash')) addFoe(st, rng, c.i, 'Bleeding', 1); } else if (real && !shot) addFoe(st, rng, c.i, bare ? 'Crippled' : 'Dismembered', 1); else if (!bare && dmg) addFoe(st, rng, c.i, 'Bleeding', 1);
    }
    if (w3 && (!h || h.x.arg === 'strike') && tricks(st, rng, c, r, w3, dmg)) return; if (w3 && !h && techHits(st, rng, c, margin, real)) return;
    if (man(e) && c.ans === 'Deflect' && margin >= 5 && has(st, 'Breaker') && !me.broke && !e.lost && e.hp > 0) { me.broke = 1; e.lost = 1; e.fell = 1; tell(st, 'disarm', c.i); }
    if (man(e) && curse(st, 23) && margin >= OPEN && !f.did.breaks && e.hp > 0 && (e.b.shield || (!e.lost && e.b.arm))) { f.did.breaks = 1; const what = e.b.shield ? 'shield' : e.b.arm; f.broken.push(the(e) + ': ' + what); if (e.b.shield) { e.b.shield = ''; e.b.Deflect = e.b.weapon === 'Unarmed' ? null : e.b.Deflect; } else { e.lost = 2; } put(st, 'num', 'The Stripped Roof: ' + pro(e).his + ' ' + what + ' breaks.'); }
    if ((e.hp <= 0 || ends) && man(e) && me.flat && !h) { e.hp = 0; tell(st, 'taken', c.i); return out(st, rng, c.i, 'taken', clean10); }
    if (e.hp <= 0 || ends) { if (ends) e.hp = 0; const done = fall(st, rng, c.i, margin >= OPEN && !plainWin(st, true)); if (w3 && spare > 0 && F(st) === f) goesOn(st, rng, spare); return done; }
    if (real === 'leg' && e.b.kind === 'Juggernaut' && !e.tests.leg) { e.tests.leg = 1; if (nerve(st, rng, c.i, 'kind')) return; }
    if (!afterWound(st, rng, c.i) && F(st) === f && man(e) && !e.out && !f.deal) speak(st, c.i, e.hp * 2 <= e.max ? 'low' : 'hurt', 2);
  }
  const afar3 = (st, c) => !!gr(st) && !forced(st) && (!!c.hurl || shoots(st) || (throws(st) && !blade(st)));      // the words of a shot or a throw
  function armHurts(st, rng, c, r, h) {           // the damage of a named weapon: { dmg, line, dice, crit, w }
    const me = ME(st), D = st.duel, a = auto(st.char), met = Object.assign({}, c.met || meets(st, c.i)); if (me.dp1 && !c.react) { met.up = (met.up || 0) + 1; me.dp1 = 0; }
    const w = on(st, c.i, () => blowDice(st, met)), g = w.g, crit = (r.ad === 20 && r.at > r.dt) || w.crit, roll = x => K.rollArm(st, rng, x, w.least), one = roll(w.die), two = crit || w.best ? roll(w.die) : null, extra = h && c.dice ? c.dice.extra || '' : '', more = extra ? rollExpr(st, rng, extra) : w.more && !h ? roll(w.more) : null;
    const off = !h && w.two && (!(D && D.narrow) || g.off === 'Wakizashi') && (has(st, 'Storm of Steel') || r.ad === 20 || r.at - 5 > r.dt || (!me.off && a.pair)) ? roll(w.two) : null; if (off) me.off = 1;
    const knives = !h && !w.force && g.n === 'Throwing knife' ? [5, 10].filter(by => r.ad === 20 || r.at - by > r.dt).map(() => roll(w.die)) : [], main = crit ? Math.max(one.total + two.total, diceMax(w.die)) : w.best ? Math.max(one.total, two.total) : one.total;      // the second and the third knife of one throw
    const add = (h ? w.plain : w.add) + (curse(st, 26) && me.atk === 1 && !c.react ? 2 : 0) + (curse(st, 55) && st.hp >= st.hpMax ? 2 : 0) + ((D && D.bonus) || 0), rest = [more, off].concat(knives).filter(Boolean); let dmg = Math.max(0, main + rest.reduce((n, x) => n + x.total, 0) + add);
    let line = w.die + (crit ? ' twice' : w.best ? ' twice, the higher kept' : '') + (w.least ? ', no die under half' : '') + (more ? ' + ' + (h ? extra : w.more) : '') + (off ? ' + ' + w.two + ' for the second blade' : '') + (knives.length ? ' + ' + (knives.length > 1 ? 'twice ' : '') + w.die + ' for ' + (knives.length > 1 ? 'two more knives' : 'a second knife') : '') + (add ? ' ' + plus(add) : ''); if (c.half) { dmg = Math.floor(dmg / 2); line += ', halved'; }
    return { dmg: dmg, line: line, dice: one.dice.concat(two ? two.dice : [], ...rest.map(x => x.dice)), crit: crit, w: w };
  }
  const down = (st, rng, j) => { if (man(F(st).foes[j]) && ME(st).flat) { tell(st, 'taken', j); return out(st, rng, j, 'taken', false); } return fall(st, rng, j, false); };      // with the flat of the weapon the last blow leaves a person alive, whoever it hits
  function also(st, rng, j, n, line, sub) {       // somebody else is hit by the same blow. true: the fight is over
    const f = F(st), e = f.foes[j]; e.hp = Math.max(0, e.hp - n); e.struck = 1; f.struckIt = f.struckIt || {}; f.struckIt[j] = 1; e.calm = 0; if (sub) tell(st, 'trick', j, { dmg: n }, sub); put(st, 'num', 'Damage: ' + line + ' = ' + n + '. ' + foeHp(e)); if (e.hp <= 0) down(st, rng, j); else afterWound(st, rng, j); return F(st) !== f;
  }
  function tricks(st, rng, c, r, w, dmg) {        // what a named weapon does besides its damage. true: the fight is over
    const f = F(st), me = f.me, e = f.foes[c.i], g = w.g, n = w.force ? '' : g.n, by = r.at - r.dt, still = r.ad === 20 || r.at - 5 > r.dt, up = e.hp > 0, say1 = k => tell(st, 'trick', c.i, null, k), push = () => { if (!e.near || e.c.Held) return; e.near = false; e.step = 1; e.came = 0; say1('push'); };
    const next = near => alive(st).find(j => j !== c.i && (!near || f.foes[j].near) && f.foes[j].hid !== 'hidden'), alone = j => { const x = on(st, j, () => blowDice(st, meets(st, j))); return { die: x.die, add: x.add, roll: K.rollArm(st, rng, x.die, x.least) }; };
    if (up && !e.c.Prone && ((n === 'Great Maul' && by >= 5) || (n === 'Maul' && by >= OPEN))) { addFoe(st, rng, c.i, 'Prone', 1); say1('prone'); }
    if (up && n === 'Warhammer' && by >= OPEN && (man(e) ? e.b.armour : K.skinOf(e.b).wear === 'Heavy') && e.b.Absorb > 0) { e.b.Absorb--; say1('dent'); put(st, 'num', The(e) + ': Absorb ' + e.b.Absorb + ' now.'); }
    if (up && n === 'Waraxe' && by >= 5 && e.b.a3 && !e.hook && (e.b.shield || (!e.lost && e.b.dpArm != null))) { e.hook = e.b.shield ? 1 : 2; say1('hook'); }
    if (up && n === 'Star') { e.spoil = 1; say1('star'); }
    if (up && n === 'Kusarigama' && by >= 5 && !e.near && w.bite.k === 'Crush') { e.near = true; e.step = 0; say1('drag'); }
    if (up && ((n === 'Guandao' && by >= 5) || (g.form === 'Ultra' && !w.force && g.rank > 2 && by >= OPEN))) push();
    const j = still && (n === 'Greatsword' ? (!me.gs ? next(true) : null) : n === 'Chakram' || n === 'Great Bow' ? next(false) : null); if (j == null || j === false) return false; if (n === 'Greatsword') me.gs = 1;
    const x = alone(j), full = n === 'Great Bow'; return also(st, rng, j, Math.max(0, x.roll.total + (full ? x.add : 0)), x.die + (full && x.add ? ' ' + plus(x.add) : ''), full ? 'through' : 'also');
  }
  function techHits(st, rng, c, margin, real) {   // the techniques that go with a blow that lands. true: the fight is over
    const f = F(st), me = f.me, e = f.foes[c.i], up = e.hp > 0, by5 = margin >= 5, say1 = k => tell(st, 'trick', c.i, null, k), small1 = man(e) || ['Small', 'Miniscule, Tiny', ''].indexOf(e.b.size) >= 0;
    if (up && by5 && c.tech === 'Hook and Haul') { if (!e.near) { e.near = true; e.step = 0; } if (!e.c.Prone) addFoe(st, rng, c.i, 'Prone', 1); say1('haul'); }
    if (up && by5 && real === 'arm' && man(e) && !e.lost && e.b.arm && tech(st, 'Cut the Strap')) { e.lost = 1; e.fell = 1; tell(st, 'disarm', c.i); }
    if (up && by5 && (c.hurl || throws(st)) && tech(st, 'Nailed Down') && !e.pin) { e.pin = 1; say1('pinned'); }
    if (up && c.sur === 'hidden' && small1 && !e.c.Held && tech(st, 'Hand Over the Mouth')) { addFoe(st, rng, c.i, 'Held', 1); say1('mouth'); }
    if (c.sur === 'hidden' && tech(st, 'Nobody Hears It Twice')) for (const j of alive(st)) { if (f.foes[j].hp > 0) nerve(st, rng, j, 'kind'); if (F(st) !== f) return true; } return e.out ? true : false;
  }
  function goesOn(st, rng, spare) {               // the damage that a fallen foe leaves goes to the next one in reach: once with a greataxe, on and on with an ultra greataxe
    const all = trickIs(st, 'Ultra Greataxe'); if (!all && !trickIs(st, 'Greataxe')) return; let n = spare; for (let k = 0; k < 6 && n > 0; k++) { const f = F(st), j = alive(st).find(x => f.foes[x].near && f.foes[x].hid !== 'hidden'); if (j == null) return; const left = f.foes[j].hp; if (also(st, rng, j, n, 'what is left of the blow', 'also')) return; n -= left; if (!all) return; }
  }
  const plainWin = (st, peek) => { if (!curse(st, 3) || st.here.plain) return false; if (!peek) st.here.plain = 1; return true; };      // the first win by 10 of an encounter is a plain win
  function afterWound(st, rng, i) {               // the World Master calls the nerve test at first blood and at half its Health Points
    const f = F(st), e = f.foes[i]; if (e.hp * 2 <= e.max && !e.tests.half) { e.tests.half = e.tests.first = 1; return nerve(st, rng, i, 'half'); }
    if (man(e) && e.b.trait === 'Emotional') return nerve(st, rng, i, e.tests.first ? 'wound' : (e.tests.first = 1, 'first'));
    if (!e.tests.first && e.hp < e.max) { e.tests.first = 1; if (e.b.kind !== 'Juggernaut') return nerve(st, rng, i, 'first'); } return false;
  }
  function nerve(st, rng, i, why, adv) {               // free for you: Charisma + Intimidating against its Nerve. true: it is gone
    const f = F(st), e = f.foes[i]; if (man(e)) return nerveMan(st, rng, i, why); if (e.out || e.c.Frightened) return false; if (why === 'half') { if (e.tests.half === 2) return false; e.tests.half = 2; }
    const a = side(st, 'Charisma', scareVal(st), { own: false, dis: e.corner, adv: !!adv }), spec = [a, Object.assign(foeSide(st, i, e.b.Nerve, {}), { answer: 'Absorb' })], r = rollOff(st, rng, spec[0], spec[1]);
    putRoll(st, r, 'You', 'Charisma, its nerve is tested', The(e), 'Nerve'); gfirst(st, 'full_nerve', vars(st));
    if (r.win !== 'attack') { tell(st, 'nerve_no', i); return false; }
    if (r.attack.total - r.answer.total >= OPEN) { tell(st, 'flees', i); out(st, rng, i, 'fled', false); return true; }
    e.c.Frightened = 1; tell(st, 'nerve_' + why, i); gfirst(st, 'cond_Frightened', vars(st)); return false;
  }
  // the nerve test for people, with its three changes: they may yield instead of fleeing; a bond in danger costs you a disadvantage die; the trait bends it
  function nerveMan(st, rng, i, why) {
    const f = F(st), e = f.foes[i], b = e.b; if (e.out || f.deal) return false; if (b.trait === 'Indoctrinated' && why !== 'leader') return false; if (why === 'half') e.tests.half = 2;
    const a = side(st, 'Charisma', scareVal(st), { own: false, dis: e.corner || b.bond }), spec = [a, Object.assign(foeSide(st, i, b.Nerve, {}), { answer: 'Absorb' })], r = rollOff(st, rng, spec[0], spec[1]);
    putRoll(st, r, 'You', 'Charisma, the nerve is tested', The(e), 'Nerve'); gfirst(st, 'full_nerve', vars(st), i);
    if (r.win !== 'attack') { tell(st, 'nerve_no', i); speak(st, i, e.hp * 2 <= e.max ? 'low' : 'hurt', 2); return false; }
    return broken(st, rng, i, r.attack.total - r.answer.total >= OPEN, why);
  }
  function broken(st, rng, i, far10, why) {       // the nerve is gone: a free thinker bargains; by 10, or for the second time, a person yields or runs. true: out of the fight
    const f = F(st), e = f.foes[i], b = e.b; if (b.trait === 'Free-thinking' && !far10) { f.deal = { i: i }; tell(st, 'bargain', i); speak(st, i, 'bargain', 0); gfirst(st, 'deal', vars(st), i); return false; }
    if (far10 || e.c.Frightened) { const stays = e.near || e.corner || stuck(e); tell(st, stays ? 'yields' : 'flees', i); if (stays) speak(st, i, 'yield', 0); out(st, rng, i, stays ? 'yielded' : 'fled', false); return true; }
    e.c.Frightened = 1; tell(st, 'nerve_' + why, i); gfirst(st, 'cond_Frightened', vars(st), i); return false;
  }
  // ---------- the three dials of obedience, for whoever obeys a bad order: 1 the victim is near and has a name, 2 the master is far, 3 a comrade refuses
  function dial(st, rng, i, n) {
    const f = F(st), e = f.foes[i]; if (!e || e.out || !man(e) || !e.b.order || e.dials[n]) return; e.dials[n] = 1; tell(st, n === 1 ? 'name' : 'dial_' + n, i); gfirst(st, 'order', vars(st), i);
    const k = Object.keys(e.dials).length; if (e.b.trait === 'Indoctrinated' && !e.dials[3]) { tell(st, 'order_holds', i); return; }
    if (k > 2) { tell(st, 'lays_down', i); return out(st, rng, i, 'yielded', false); }
    const L = f.foes.concat(f.wait || []).find(x => !x.out && x.b.leads), lv = L ? L.b.level : e.b.level, spec = [{ level: lv, number: K.ceiling(lv), plus: -5 * k }, { level: e.b.level, number: 0, answer: 'Absorb' }], r = rollOff(st, rng, spec[0], spec[1]);
    putRoll(st, r, 'The order', 'Charisma of the leader', The(e), 'Conviction'); if (r.win === 'attack') { tell(st, 'order_holds', i); speak(st, i, 'order', 1); return; }
    if (r.answer.total - r.attack.total >= OPEN) { tell(st, 'changes', i); return out(st, rng, i, 'changed', false); } e.lose += 3; tell(st, 'hesitates', i); speak(st, i, 'order', 1);
  }
  function ripple(st, rng, i) {                   // what it does to the others that one of them is out
    const f = F(st), g = f.foes[i], no = ['yielded', 'changed', 'calmed'].indexOf(g.out) >= 0; for (const e of (f.wait || []).filter(man)) { if (g.b.leads) { e.dials[2] = 1; e.b.near = false; } if (no && man(g)) e.dials[3] = 1; }
    for (const j of alive(st)) { const e = f.foes[j]; if (F(st) !== f) return; if (e.out || !man(e)) continue; if (g.b.leads || (e.b.near && g.b.leads)) { e.b.near = false; speak(st, j, 'leader', 0); dial(st, rng, j, 2); if (F(st) === f && !e.out && e.b.trait === 'Indoctrinated') nerveMan(st, rng, j, 'leader'); } if (F(st) === f && !e.out && no && man(g)) dial(st, rng, j, 3); }
  }
  // what a person says: one short line a round at most. odds: 0 = always, 1 = one time in two, 2 = one in three. The world may bring its own lines (says)
  const OWN_SAYS = { refuse: 'refuse', accept: 'thank' };
  function speak(st, i, what, odds1) {
    const f = F(st), e = f.foes[i]; if (!man(e) || !T.speech || f.spoke === f.round || e.c.Choking) return; if (odds1 && S.draw(st.seed, 'speaks ' + st.steps.length + ' ' + what, odds1 + 1)) return;
    const b = T.speech[what] || {}, own = e.b.says && OWN_SAYS[what] && typeof e.b.says[OWN_SAYS[what]] === 'string' ? [e.b.says[OWN_SAYS[what]]] : null, any = b.any || [], mine = (e.b.trait && b[e.b.trait]) || [], draw = S.draw(st.seed, 'says ' + st.steps.length + ' ' + what, 6), l = (own || (mine.length && draw < 4 ? mine : any.length ? any : mine)).filter(x => !f.lines[x]); if (!l.length) return;
    const line = l[draw % l.length]; f.lines[line] = 1; f.spoke = f.round; put(st, 'text', The(e) + ': \u201c' + line + '\u201d', { part: 'speech', who: bare(e), r: f.round });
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
    f.mods = f.mods.filter(m => m.on !== i); if (how !== 'words') f.words = 0; if (f.deal && f.deal.i === i) f.deal = null; if (st.duel) { f.lastOut = i; ripple(st, rng, i); if (F(st) !== f) return true; if (!alive(st).length) stepIn(st, rng); if (F(st) !== f) return true; } const l = alive(st);
    if (l.length) { if (f.foes[f.tgt].out) f.tgt = l[0]; if (!st.duel || !f.stepped) tell(st, 'other', i); f.stepped = 0; if (how === 'down' && has(st, 'Rampage') && !f.foes[l[0]].near && f.ord[f.at] === 'you') { f.foes[l[0]].near = true; tell(st, 'close', l[0]); } return true; }
    if (F(st) === f) win(st, how === 'words' ? 'words' : 'force', clean); return true;
  }
  function close(st) { const f = F(st); if (curse(st, 47)) st.winded = true; const t = f.foes[0]; st.beast = { hp: Math.max(1, t.hp), max: t.max, full: 1 }; st.fight = null; rumourCheck(st); }
  function win(st, way, clean) {
    const f = F(st), up = f.me.legs || (f.rage >= 4 && has(st, 'Last Legs')); if (st.hp <= 0 && !up) { f.rage = 0; if (drop(st, null)) return; } if (st.hp <= 0) st.hp = 1;
    if (st.duel) { put(st, 'text', say(st, 'gone', f.lastOut), { part: 'win' }); return endDuel(st, true, HOW[f.foes[f.lastOut].how || f.foes[f.lastOut].out]); }
    put(st, 'text', say(st, 'gone') + ' ' + heldLine(st), { part: 'win' }); if (clean) gfirst(st, 'clean', vars(st)); if (way === 'words') st.lastWay = 'words'; close(st); won(st, way, clean);
  }

  // ---------- the abilities in a full fight
  const isCost = c => c.p === 'cast';
  function costOf(st, h, q) {                     // in actions, by its own text
    const x = h.x, full = manFull(st, h) || (x.e === 'f' && FULL[noClass(h.name)]); if (full) return h.name === 'Both Barrels' ? blowCost(st) : full.cost; if (x.e === 'e') return 0; if (q) return 1; if (x.arg === 'lay' && x.e === 'b' && lawOf(st) > 1) return 2;
    if (PW.ACTIONS && PW.ACTIONS[h.name] != null) return PW.ACTIONS[h.name]; const force = x.e === 'a' && /Telekinesis/.test(h.name) && has(st, 'Quick Force') && st.pool.Flux > 0;
    if (x.cost.some(isCost)) return force ? 1 : auto(st.char).cast5 && F(st) && ME(st).act === 3 ? 3 : 2; const m = x.cost.find(c => c.p === 'm' || c.p === 'mv'); if (m) return m.p === 'm' && m.n === 1 ? 1 : 2;
    const t = /(\d) actions?/.exec(h.text); if (t) return Number(t[1]); if (/a reaction|held or borrowed/.test(h.text)) return h.name === 'Jinx' && has(st, 'Every Thread') ? 0 : 1; return h.x.t === 'round' ? 2 : 0;
  }
  const oneHand = (st, h) => lawOf(st) > 1 && h.x.e === 'a' && h.x.cost.some(isCost) && ['point', 'nova', '2d4'].indexOf(h.x.arg) >= 0 && h.name !== 'Grave Grip' && h.name !== 'Lance of Thought';      // a spell that does damage, cast with one hand: 1 action, its die one step smaller (the two class abilities name their own price)
  const quickable = h => h.x.cost.some(isCost) && ['point', '2d4'].indexOf(h.x.arg) >= 0 && h.x.e === 'a' && !(h.least > 1) && !/least Spell Level/.test(h.text) && h.name !== 'Grave Grip' && h.name !== 'Lance of Thought';
  // Feint and Breaker work on whoever Deflects: on people
  const manFull = (st, h) => (st.duel && F(st) && alive(st).some(i => man(F(st).foes[i])) ? FULL_MAN[noClass(h.name)] : null);
  function whyNoTech(st, n) {                     // why a technique cannot be used now, or ''
    const f = F(st), me = f.me, i = f.tgt, e = f.foes[i]; if (!tech(st, n)) return n === 'Open Palm' ? 'it needs your empty hand' : 'it needs a weapon of its own class in your hand';
    if (n === 'The Draw') return me.drawn ? '' : 'the blade is in its sheath'; if (n === 'Wet Cloth') return me.cloth ? 'it is ready' : '';
    if (busy(st)) return 'your weapon holds ' + the(f.foes[busy(st) - 1]); if (me.atk > 2) return 'three attacks a turn at most'; if (curse(st, 26) && f.round === 1) return 'not in the first round, says your curse';
    if (n === 'The Harvest') return alive(st).filter(j => reach(st, j) && f.foes[j].hid !== 'hidden').length < 2 ? 'it needs two foes in your reach' : ''; if (e.hid === 'hidden') return (st.duel ? the(e) : 'the beast') + ' is hidden';
    if (n === 'Lunge') return me.lunged ? 'once a turn' : e.near || !oneStep(st, i) ? 'it needs a foe one step away' : ''; if (!reach(st, i)) return (st.duel ? the(e) : 'the beast') + ' is far: close in first';
    if (n === 'The Pommel') return me.hid !== 'hidden' ? 'it needs a foe that does not see you' : e.b.level > st.char.level ? 'only a foe of your level or lower' : e.pommel ? 'once on each foe' : ''; return '';
  }
  function whyNot(st, h, q) {
    const f = F(st), me = f.me, x = h.x, e = tgt(st), fu = manFull(st, h) || (x.e === 'f' ? FULL[noClass(h.name)] : null); if (x.e === 'f' && !fu) return x.why; if (x.t === 'auto' || (fu && fu.how === 'auto')) return 'it is always on';
    if (st.phase !== 'fight') return 'not now: a blow is coming'; if (x.e === 'd') return 'not in the middle of a fight'; if (me.wild) return 'your temper has broken: this turn holds only attacks'; if (curse(st, 60) && st.here['did ' + h.id]) return 'The Measured Cup: once an encounter';
    if (x.e === 'e' && !fu) { if (st.edged) return st.lend ? 'an edge is already waiting for your next roll' : 'one edge an encounter, and it is used'; return lacks(st, h); }
    if (x.e === 'b' && st.hp >= st.hpMax && !me.c.Bleeding) return 'you are not hurt'; const cost = costOf(st, h, q); if (me.act < cost) return 'it takes ' + cost + ' actions, and you have ' + me.act;
    if (fu && fu.tech) return whyNoTech(st, h.name);
    if (fu) {
      const n = noClass(h.name); if (n === 'Feint') return !man(e) ? 'a beast does not Deflect' : f.mods.some(m => m.nm === 'a feint' && m.on === f.tgt) ? 'it is in force' : ''; if (fu.once === 'day' && st.uses[h.id]) return 'used today: a night brings it back'; if (fu.once === 'fight' && f.did[h.id]) return 'used in this fight';
      if (n === 'Chokehold') return !e.c.Held ? 'you must hold ' + (st.duel ? the(e) : 'the beast') + ' first' : e.c.Choking ? pro(e).he + ' is choking already' : ''; if (n === 'Sweeping') return me.atk > 2 ? 'three attacks a turn at most' : alive(st).filter(i => f.foes[i].near).length < 2 ? 'it needs two foes near you' : (curse(st, 26) && f.round === 1) ? 'not in the first round, says your curse' : '';
      if (n === 'Wide Net') return alive(st).length < 2 ? 'it needs two foes' : me.wide ? 'it is ready' : ''; if (n === 'Empty the Cylinder') return st.char.weapon !== 'Mechanical' ? 'it needs a gun in your hand' : alive(st).length < 2 ? 'it needs two foes' : me.atk > 2 ? 'three attacks a turn at most' : ''; if (/^Destiny/.test(n)) { const m = 5; return f.twin != null ? 'it is in force' : (st.char.scores.Conviction || 0) < m ? 'it needs Conviction ' + m : (st.pool.mir || 0) < m ? 'not enough miracle levels left today' : ''; } return '';
    }
    if (x.e === 'a') { if (me.atk > 2) return 'three attacks a turn at most'; if (isBlow(h) && busy(st)) return 'your weapon holds ' + the(f.foes[busy(st) - 1]); if (e.hid === 'hidden') return (st.duel ? the(e) : 'the beast') + ' is hidden'; if (isBlow(h) && !reach(st, f.tgt)) return (st.duel ? the(e) : 'the beast') + ' is far: close in first'; if (h.name === 'Lay Trap' && (f.round > 1 || me.atk || e.did.atk)) return 'a trap is laid before the fight'; if (isBlow(h) && curse(st, 26) && f.round === 1) return 'not in the first round, says your curse'; }
    if (q === 1) { if (me.qc >= (has(st, 'Many Hands') ? 2 : 1)) return 'one Quick Cast a turn'; if (!(st.pool.cast > 0) && !(auto(st.char).freecast && !st.here.freecast)) return 'no casts left today'; return ''; }
    if (x.k.rage) return f.rage ? 'you already rage' : fatigue(st) ? 'not while you are Winded or Spent' : lacks(st, h); if (f.mods.some(m => m.id === h.id)) return 'it is in force'; if (h.name === 'Reckless Striker' && fatigue(st)) return 'never while you are Winded or Spent';
    if (h.name === 'Nature: Moderate miracle' && !e.near) return lacks(st, h); return lacks(st, h);
  }
  function castSpec(st, h, q) {                   // a spell, a miracle or a trick that rolls: { spec, name, vs }
    const f = F(st), i = f.tgt; if (h.x.e === 'a' && isBlow(h)) { const b = blowSpec(st, i, { vs: h.x.vs === 'Evade' ? 'Evade' : '' }); return { spec: b.spec, name: b.name, vs: b.ans.name, blow: 1 }; }
    return on(st, i, () => {
      const p = powerRoll(st, h), a = p.spec[0], d = p.spec[1], k = mods(st, 'spell'), over = !q && auto(st.char).cast5 && isCast(h) && f.me.act === 3 ? 5 : 0, n = q || lawOf(st) > 1 ? Math.min(3, f.me.qc + 1) : 1, s = side(st, p.name, a.number, { n: n, plus: (k.h5 ? 5 : 0) + over - (f.me.wide && h.x.e === 'a' && h.x.cost.some(isCost) ? 5 : 0), adv: !!(k.ha || f.foes[i].any || f.foes[i].open > 0 || f.foes[i].c.Stunned || f.me.hid === 'hidden') });
      if (h.x.e === 'a') unsuited(st, s); let vs = p.vs, dd = d, hit = null; if (h.x.vs === 'body' || h.x.vs === 'Evade') { const an = foeAnswer(st, i, k, h.x.vs === 'Evade' || (lawOf(st) > 1 && K.isBolt(h)) ? 'Evade' : man(f.foes[i]) ? 'spell' : ''); vs = an.name; dd = answerSide(st, i, an, k); hit = an; } else { dd = foeSide(st, i, d.number, { dis: !!k.hd }); dd.answer = 'Absorb'; }
      if (h.x.e === 'a') ground(st, i, s, true); return { spec: [s, dd], name: p.name, vs: vs, ans: hit };
    });
  }
  function use(st, m, rng) {
    const id = m.a, q = m.q === 1 || m.q === 2 ? m.q : 0, h = held(st.char).find(x => x.id === id); if (!h) throw new Error('your character does not hold that ability'); if (q === 1 && !quickable(h)) throw new Error('that is no Quick Cast'); if (q === 2 && !oneHand(st, h)) throw new Error('that takes both hands'); const no = whyNot(st, h, q); if (no) throw new Error(no);
    const f = F(st), me = f.me, i = f.tgt, e = f.foes[i], x = h.x, n0 = noClass(h.name), cost = costOf(st, h, q), tag = (ef, w) => Object.assign({ part: 'power', eff: ef, nm: h.say }, w == null ? {} : { win: w });
    st.steps.push(q ? { c: 'use', a: id, q: q, d: [] } : { c: 'use', a: id, d: [] }); put(st, 'you', (q === 2 ? 'With one hand: ' : q ? 'Quick Cast: ' : 'Use an ability: ') + h.name + '.', { nm: h.say, eff: x.e }); if (curse(st, 60)) st.here['did ' + h.id] = 1;
    if (manFull(st, h) && n0 === 'Feint') return test(st, rng, 'feint', 1);
    if (x.e === 'e') { pay(st, h); st.edged = true; st.lend = { id: id, nm: h.say, sc: x.arg }; put(st, 'text', sayUse(st, 'e_call', h, {}), tag('e')); gfirst(st, 'edge', vars(st)); return run(st, rng); }
    if (x.e === 'f') return special(st, rng, h, n0, cost);
    const over = !q && cost === 3 && isCast(h) && auto(st.char).cast5, force = cost === 1 && !q && /Telekinesis/.test(h.name) && has(st, 'Quick Force') && isCast(h); 
    if (x.e === 'b') {
      let expr = '', n, d = null; const p = x.arg.split('*'), miss = st.hpMax - st.hp, mi = mirOf(st, h), had = st.hp, ch = st.char; me.act -= cost;
      if (x.arg === 'lay') { n = Math.min(miss, st.pool.lay); st.pool.lay -= n; } else if (x.arg === 'wind') n = 10 + (ch.scores.Stamina || 0); else if (x.arg === 'half') { const g = Math.min(miss, Math.floor(st.hpMax / 2)); n = g - Math.floor(g / 2); }
      else { expr = manyDice(p[0], p[1] === 'SL' ? spellLevel(ch) : Math.max(1, mi.n)); d = rollExpr(st, rng, expr); n = d.total; }
      pay(st, h); st.hp = Math.min(st.hpMax, st.hp + n); if (me.legs && st.hp > 0) me.legs = 0; const blood = me.c.Bleeding; delete me.c.Bleeding; if (x.arg === 'lay' && has(st, 'Hands That Mend')) { const c = ['Burning', 'Freezing', 'Weakened', 'Stunned', 'Dazed'].find(y => me.c[y]); if (c) delete me.c[c]; }
      put(st, 'text', sayUse(st, 'b', h, {}), tag('b')); put(st, 'num', 'Health Points back: ' + (d ? expr + ' = ' + n + shown(d.dice) : n) + '. You: ' + st.hp + ' of ' + st.hpMax + ' (' + (st.hp - had) + ' more).' + (blood ? ' The bleeding stops.' : '')); return run(st, rng);
    }
    const s = x.e === 'a' || x.roll ? castSpec(st, h, q) : null; 
    if (x.e === 'a' && isBlow(h)) { me.act -= cost; return blow(st, rng, i, { id: h.id, vs: x.vs }); }
    if (s) {
      const strikes = x.e === 'a', dice = strikes ? on(st, i, () => powerDice(st, h, q ? -1 : 0, q === 1 ? 1 : 0)) : null; me.act -= cost; if (q || (strikes && lawOf(st) > 1 && isCast(h))) me.qc++; if (strikes) { me.atk++; me.rolled++; me.last = i; f.struckIt = f.struckIt || {}; f.struckIt[i] = 1; e.struck = 1; e.calm = 0; }
      const lent = spent(st, s.name), sur = me.hid, wide = strikes && me.wide && x.cost.some(isCost); if (strikes) { me.hid = ''; me.hs = null; } e.open = 0; e.any = 0; if (force) st.pool.Flux--; pay(st, h); if (wide) me.wide = 0;
      const r = rollOff(st, rng, s.spec[0], s.spec[1]); if (s.ans) { answered(e, s.ans); if (strikes) e.guard = 0; } putRoll(st, r, 'You', s.name + ', ' + h.say + (lent ? ', with ' + lent : ''), The(e), s.vs); gwhy(st, r, s.spec, true, tag1(e));
      return settle(st, rng, { k: strikes ? 'fspell' : 'ftrick', f: 1, id: id, i: i, lent: lent, dice: dice, q: q, over: over ? 1 : 0, wide: wide ? 1 : 0, beast: tag1(e) }, r, s.spec);
    }
    me.act -= cost; pay(st, h); setMark(st, h, 'c_set'); return run(st, rng);
  }
  const TURN = ['Reckless Striker', 'Unstoppable'], FIRST = ['Chosen at the start of a fight'], FOE_ONLY = ['The Quarry', 'Patron\u2019s Brand', 'Evil Eye', 'Menace', 'The Verdict', 'Under Seal', 'The End Foreseen', 'Untouched', 'Shrink', 'Judgement', 'Bladeless'];
  function setMark(st, h, kind) {                 // a shield, a stance or a bonus begins
    const f = F(st), x = h.x, i = f.tgt, k = Object.assign({}, x.k); put(st, 'text', sayUse(st, kind, h, {}, i), Object.assign({ part: 'power', eff: 'c', nm: h.say }, kind === 'c_win' ? { win: true } : {}));
    const lays = PW.LAYS && PW.LAYS[h.name]; let more = '';
    if (k.rage) { rageOn(st); more = 'a rage of tier ' + f.rage; }
    else if (lays) { addFoe(st, rngOf(st), i, lays, lays === 'Held' && h.name !== 'Strings' ? 2 : 1); more = lays === 'lose1' ? pro(f.foes[i]).he + ' loses one action of ' + pro(f.foes[i]).his + ' next turn' : the(f.foes[i]) + ' is ' + lays; if (k.ab && lays !== 'Paralysed') delete k.ab; }
    else {
      const m = { id: h.id, nm: h.say, span: TURN.indexOf(h.name) >= 0 ? 'turn' : x.span, k: k }; if (k.burn) { delete k.burn; k.stays = 1; } if (h.name === 'Entropic Pulse') { f.again = 1; delete k.skip; m.span = 'turn'; }
      if (k.mirror && auto(st.char).mirrors) m.n = 3; if (FIRST.indexOf(h.name) >= 0) m.first = 1; if (h.name === 'Evil Eye') m.firstF = 1; if (h.name === 'The Verdict') m.firstHit = 1;
      if (FOE_ONLY.indexOf(h.name) >= 0 && !(k.brand && has(st, 'Brand of the House'))) m.on = i; f.mods.push(m); more = h.name === 'Entropic Pulse' ? 'a second turn follows this one, and it cannot Evade' : k.stays ? 'if your next spell lands, it burns' : saysOf(k, SAYS); if (h.name === 'The Quarry') f.foes[i].hid = '';
    }
    put(st, 'num', upperFirst(h.say) + ': ' + (more ? foeWords(st, more) : 'in force') + '.');
  }
  const birthRage = ch => (/goblin|kobold|orc|troll|bugbear/i.test(ch.people || '') ? 1 : 0), rageTier = st => Math.min(5, held(st.char).filter(y => y.x.k.rage).length + birthRage(st.char));
  function rageOn(st) { const f = F(st); f.rage = Math.max(1, rageTier(st)); f.me.empty = 0; f.me.drew = 0; if (f.rage >= 1) gfirst(st, 'full_rage', vars(st)); }
  function pommelSpec(st, i) {                    // a blow without harm, answered by Stamina
    const e = F(st).foes[i], q = blowSpec(st, i, {}); return { name: q.name, spec: [q.spec[0], Object.assign(foeSide(st, i, e.b.Stamina || 0, {}), { answer: 'Absorb' })] };
  }
  function technique(st, rng, h, n) {             // the actions are paid
    const f = F(st), me = f.me, i = f.tgt, e = f.foes[i], say1 = k => tell(st, 'trick', i, null, k);
    if (n === 'The Draw') { me.drawn = 0; say1('sheath'); return run(st, rng); } if (n === 'Wet Cloth') { me.cloth = 1; say1('cloth'); return run(st, rng); }
    if (n !== 'The Pommel') return blow(st, rng, i, { tech: n });
    const q = pommelSpec(st, i), hs = me.hs; me.atk++; me.rolled++; me.rep.attack = me.atk; me.hid = ''; me.hs = null; e.pommel = 1; e.calm = 0; f.struckIt = f.struckIt || {}; f.struckIt[i] = 1; const lent = spent(st, q.name), r = rollOff(st, rng, q.spec[0], q.spec[1]); putRoll(st, r, 'You', q.name + ', ' + h.say, The(e), 'Stamina'); gwhy(st, r, q.spec, true, tag1(e));
    return settle(st, rng, { k: 'ftest', f: 1, t: 'pommel', i: i, lent: lent, beast: tag1(e), id: h.id, hs: hs }, r, q.spec);
  }
  function special(st, rng, h, n, cost) {         // the abilities that only a full fight plays
    const f = F(st), me = f.me, i = f.tgt, e = f.foes[i], fu = FULL[n]; if (fu.tech && n !== 'The Harvest') { me.act -= cost; return technique(st, rng, h, n); } if (fu.once === 'day') st.uses[h.id] = 1; if (fu.once === 'fight') f.did[h.id] = 1; me.act -= cost;
    if (n === 'Chokehold') { const q = testSpec(st, i, 'grapple'); countUse(st, 'grapple'); e.any = 0; const lent = spent(st, q.name), r = rollOff(st, rng, q.spec[0], q.spec[1]); putRoll(st, r, 'You', 'Strength and Agility, ' + h.say, The(e), q.vs); gwhy(st, r, q.spec, true, tag1(e)); return settle(st, rng, { k: 'ftest', f: 1, t: 'choke', i: i, lent: lent, beast: tag1(e), id: h.id }, r, q.spec); }
    if (n === 'Wide Net') { me.wide = 1; put(st, 'text', sayUse(st, 'c_set', h, {}, i), { part: 'power', eff: 'c', nm: h.say }); put(st, 'num', 'Wide Net: your next spell strikes both, at 5 less.'); return run(st, rng); }
    if (/^Destiny/.test(n)) { st.pool.mir -= 5; f.twin = i; put(st, 'text', sayUse(st, 'c_set', h, {}, i), { part: 'power', eff: 'c', nm: h.say }); put(st, 'num', upperFirst(h.say) + ': what ' + the(e) + ' lays on you lands on ' + pro(e).him + ' too.'); return run(st, rng); }
    // one roll against several foes: Sweeping and Empty the Cylinder. Each answers on its own; a Fortune Die is not offered
    const gun = n === 'Empty the Cylinder', harvest = n === 'The Harvest', list = alive(st).filter(j => gun || (harvest ? reach(st, j) && f.foes[j].hid !== 'hidden' : f.foes[j].near)), wide = has(st, 'Wide Arc') && ['Strong', 'Ultra'].indexOf(st.char.weapon) >= 0; let fixed = 0; const n0 = me.atk;
    put(st, 'text', sayUse(st, 'c_set', h, {}, i), { part: 'power', eff: 'c', nm: h.say }); let lent = null;
    for (const j of list) { me.atk = n0; const q = blowSpec(st, j, { fixed: fixed }), y = f.foes[j]; if (!fixed) lent = spent(st, q.name); y.open = 0; y.any = 0; y.struck = 1; f.struckIt = f.struckIt || {}; f.struckIt[j] = 1; const r = rollOff(st, rng, q.spec[0], q.spec[1]); fixed = r.attack.die; answered(y, q.ans); y.guard = 0; putRoll(st, r, 'You', q.name + ', ' + h.say, The(y), q.ans.name); me.atk = n0 + 1; blowEffect(st, rng, { i: j, part: '', react: 0, id: '', ans: q.ans.name, lent: null, half: !gun && !wide && !harvest }, small(r)); if (F(st) !== f) return st; }
    me.rolled++; me.rep.attack = me.atk; return run(st, rng);
  }
  function spellDone(st, rng, c, r) {
    const f = F(st), h = held(st.char).find(x => x.id === c.id), one = (j, rr) => spellEffect(st, rng, c, h, j, rr); one(c.i, r);
    if (c.wide && F(st) === f) { const j = alive(st).find(y => y !== c.i); if (j != null) { const t = f.tgt; f.tgt = j; f.me.wide = 1; const s = castSpec(st, h, c.q); f.me.wide = 0; f.tgt = f.foes[t].out ? j : t; s.spec[0].fixed = r.ad; s.spec[0].adv = s.spec[0].dis = false; const q = rollOff(st, rng, s.spec[0], s.spec[1]); putRoll(st, q, 'You', s.name + ', ' + h.say, The(f.foes[j]), s.vs); one(j, small(q)); } }
    return run(st, rng);
  }
  function spellEffect(st, rng, c, h, i, r) {
    const f = F(st), me = f.me, e = f.foes[i], x = h.x, a = auto(st.char), margin = r.at - r.dt, stays = f.mods.find(m => m.k.stays);
    if (!r.win) { put(st, 'text', sayUse(st, 'a_loss', h, {}, i), { part: 'power', eff: 'a', win: false, nm: h.say }); lentLine(st, c.lent, false); spendMarks(st, 'spell', i); if (-margin >= OPEN) e.ome = Math.max(e.ome, 1); return; }
    let q = c.dice, dice = [], up = 0; const el = PW.ELEMENT && PW.ELEMENT[h.name], heat = has(st, 'Break by Heat and Cold') && ((el === 'Frost' && e.c.Burning) || (el === 'Fire' && e.c.Freezing)); if (a.even && isCast(h) && r.ad % 2 === 0) up++; if (heat) { up++; delete e.c.Burning; delete e.c.Freezing; }
    if (up) q = on(st, i, () => powerDice(st, h, up - (c.q ? 1 : 0), c.q === 1 ? 1 : 0)); let d = rollExpr(st, rng, q.expr); dice = d.dice; if (x.arg === 'best') { const y = rollExpr(st, rng, q.expr); dice = dice.concat(y.dice); if (y.total > d.total) d = y; }
    const half = x.arg === 'half' && !a.real; let dmg = Math.max(0, d.total + q.add); if (half) dmg = Math.floor(dmg / 2); e.hp = Math.max(0, e.hp - dmg); me.hits++; if (dmg) me.drew = 1;
    put(st, 'text', sayUse(st, 'a_win', h, { dmg: dmg }, i), { part: 'power', eff: 'a', win: true, nm: h.say }); put(st, 'num', 'Damage: ' + q.expr + (x.arg === 'best' ? ' twice, the higher kept' : '') + (q.add ? ' ' + plus(q.add) : '') + (half ? ', halved' : '') + ' = ' + dmg + shown(dice) + '. ' + foeHp(e)); lentLine(st, c.lent, true);
    if (x.k.drain) { const n = Math.min(dmg, st.tithed, st.hpMax - st.hp); if (n > 0) { st.tithed -= n; st.hp += n; put(st, 'num', 'Health Points back: ' + n + '. You: ' + st.hp + ' of ' + st.hpMax + '.'); } }
    spendMarks(st, 'spell', i); const open = margin >= OPEN && !plainWin(st); if (open) { e.open = 2; gfirst(st, 'full_open', vars(st)); after10(st); }
    if (e.hp <= 0) return fall(st, rng, i, open);
    if (stays) { f.mods = f.mods.filter(m => m !== stays); addFoe(st, rng, i, el === 'Frost' ? 'Freezing' : 'Burning', Math.max(1, spellLevel(st.char))); } const by = PW.BY5 && PW.BY5[h.name]; if (by && margin >= 5) addFoe(st, rng, i, by, 1);
    afterWound(st, rng, i);
  }
  function trickDone(st, rng, c, r) {
    const f = F(st), h = held(st.char).find(x => x.id === c.id); spendMarks(st, 'spell', c.i);
    if (r.win) { lentLine(st, c.lent, true); if (h.name === 'Menace' && auto(st.char).dread && r.at - r.dt >= OPEN) { put(st, 'text', sayUse(st, 'yields', h, {}, c.i), { part: 'full' }); f.foes[c.i].how = man(f.foes[c.i]) ? 'yielded' : 'fled'; out(st, rng, c.i, 'words', false); return run(st, rng); } setMark(st, h, 'c_win'); }
    else { put(st, 'text', sayUse(st, 'c_loss', h, {}, c.i), { part: 'power', eff: 'c', win: false, nm: h.say }); lentLine(st, c.lent, false); } return run(st, rng);
  }

  // ---------- your actions that are no blow and no ability
  function test(st, rng, kind, cost) {
    const f = F(st), me = f.me, i = f.tgt, e = f.foes[i], q = testSpec(st, i, kind); me.act -= cost; if (st.duel && me.hid && ['talk', 'pay', 'yield', 'scare'].indexOf(kind) >= 0) { me.hid = ''; me.hs = null; } countUse(st, q.key); e.any = 0; const lent = spent(st, q.name), what = { talk: 'Charisma' + (buildN(st.char, 'Persuasive') ? ' and Persuasive' : ''), scare: 'Charisma' + (buildN(st.char, 'Intimidating') ? ' and Intimidating' : ''), grapple: 'Strength and Agility', free: q.name, hide: 'Mind and Agility', sense: 'Awareness', yield: 'Charisma', pay: 'Charisma' + (buildN(st.char, 'Persuasive') ? ' and Persuasive' : ''), feint: 'Charisma' + (buildN(st.char, 'Deceptive') ? ' and Deceptive' : '') }[kind];
    const r = rollOff(st, rng, q.spec[0], q.spec[1]); putRoll(st, r, 'You', what + (lent ? ', with ' + lent : ''), The(e), q.vs); gwhy(st, r, q.spec, true, tag1(e)); gfirst(st, 'full_' + kind, vars(st));
    return settle(st, rng, { k: 'ftest', f: 1, t: kind, i: i, lent: lent, beast: tag1(e) }, r, q.spec);
  }
  function testDone(st, rng, c, r) {
    const f = F(st), me = f.me, e = f.foes[c.i], margin = r.at - r.dt, win10 = r.win && margin >= OPEN && !plainWin(st); if (r.win && margin >= OPEN) after10(st); if (!r.win && -margin >= OPEN) e.ome = Math.max(e.ome, 1);
    if (man(e) && (c.t === 'talk' || c.t === 'pay')) {
      if (!r.win) { tell(st, c.t === 'pay' ? 'paid_no' : 'calm_no', c.i); e.shut = doorOf(st, e); speak(st, c.i, 'refuse', 0); }
      else { tell(st, c.t === 'pay' ? 'paid' : 'calmed', c.i); speak(st, c.i, 'accept', 0); if (win10) e.tells = 1; if (c.t === 'pay') e.paid = 1; else e.promised = 1; lentLine(st, c.lent, true); out(st, rng, c.i, 'calmed', win10); return run(st, rng); }
    }
    else if (c.t === 'yield') {
      if (!r.win) { tell(st, 'scare_no', c.i); e.door = doorOf(st, e); speak(st, c.i, 'refuse', 1); }
      else if (win10 || e.c.Frightened || e.hp * 2 <= e.max || e.lost || !e.b.fighter) { if (e.b.trait === 'Free-thinking' && !win10) { f.deal = { i: c.i }; tell(st, 'bargain', c.i); speak(st, c.i, 'bargain', 0); gfirst(st, 'deal', vars(st), c.i); } else { tell(st, 'yields', c.i); speak(st, c.i, 'yield', 0); lentLine(st, c.lent, true); out(st, rng, c.i, 'yielded', win10); return run(st, rng); } }
      else { e.c.Frightened = 1; tell(st, 'scare', c.i); gfirst(st, 'cond_Frightened', vars(st), c.i); }
    }
    else if (c.t === 'feint') { if (r.win) { tell(st, 'feint', c.i); addMark(st, 'a feint', c.i, { nd: 1 }); } else tell(st, 'feint_no', c.i); }
    else if (c.t === 'talk') { if (!r.win) tell(st, 'calm_no', c.i); else { e.calm += win10 ? 2 : 1; e.calmR = f.round; if (e.calm >= 2) { tell(st, 'calmed', c.i); lentLine(st, c.lent, true); out(st, rng, c.i, 'words', win10); return run(st, rng); } tell(st, 'calm', c.i); addMark(st, 'your voice', c.i, { fd: 1 }); } }
    else if (c.t === 'scare') { if (!r.win) tell(st, 'scare_no', c.i); else if (win10 || e.c.Frightened) { tell(st, 'flees', c.i); lentLine(st, c.lent, true); e.how = 'fled'; out(st, rng, c.i, 'words', win10); return run(st, rng); } else { e.c.Frightened = 1; e.fearR = f.round; tell(st, 'scare', c.i); gfirst(st, 'cond_Frightened', vars(st)); } }
    else if (c.t === 'grapple') { if (r.win) { addFoe(st, rng, c.i, 'Held', 1); tell(st, 'grab', c.i); } else tell(st, 'grab_no', c.i); }
    else if (c.t === 'choke') { if (r.win) { addFoe(st, rng, c.i, 'Choking', 1); put(st, 'text', sayUse(st, 'c_win', held(st.char).find(x => x.id === c.id), {}, c.i), { part: 'power', eff: 'c', win: true, nm: 'Chokehold' }); } else put(st, 'text', sayUse(st, 'c_loss', held(st.char).find(x => x.id === c.id), {}, c.i), { part: 'power', eff: 'c', win: false, nm: 'Chokehold' }); }
    else if (c.t === 'pommel') { if (r.win) { tell(st, 'trick', c.i, null, 'pommel'); lentLine(st, c.lent, true); out(st, rng, c.i, 'taken', false); } else tell(st, 'trick', c.i, null, 'pommel_no'); if (F(st) === f) { if (c.hs) hush(st, rng, c); if (!r.win) lentLine(st, c.lent, false); } return run(st, rng); }
    else if (c.t === 'free') { if (r.win) { delete me.c.Held; delete me.c.Bound; tell(st, 'free', c.i); } else tell(st, 'free_no', c.i); }
    else if (c.t === 'hide') { me.hid = r.win ? 'hidden' : -margin >= 5 ? '' : 'suspected'; if (me.hid) me.hs = { d: r.ad, n: r.an, p: st.char.bare ? -BARE : 0 }; tell(st, me.hid === 'hidden' ? 'hide' : me.hid ? 'hide_half' : 'hide_no', c.i); }
    else if (c.t === 'sense') { if (r.win) { e.hid = ''; tell(st, 'sense', c.i); if (e.b.kind === 'Prowler' && nerve(st, rng, c.i, 'kind')) return run(st, rng); } else { tell(st, 'sense_no', c.i); } }
    if (F(st) === f) lentLine(st, c.lent, r.win); return run(st, rng);
  }
  function ownMove(st, m, rng) {
    if (st.phase !== 'fight') throw new Error('a blow is coming: answer it first'); const o = readOwn(st, m), big = m.big ? 1 : 0, f = F(st), me = f.me; if (me.act < 1 + big) throw new Error('a big move takes two actions, and you have ' + me.act); if (me.wild) throw new Error('your temper has broken: this turn holds only attacks');
    const s = { c: 'own', t: o.t, s: o.sc.name }; if (big) s.big = 1; s.d = []; st.steps.push(s); const q = ownSpecOf(st, o.sc), i = f.tgt, e = f.foes[i]; me.act -= 1 + big; countUse(st, 'own ' + o.sc.name); e.any = 0;
    put(st, 'you', 'Your own move, with ' + o.sc.name + (big ? ', a big one' : '') + ': ' + quoted(o.t), { own: o.t }); gfirst(st, 'full_own', vars(st)); const lent = spent(st, o.sc.name), r = rollOff(st, rng, q.spec[0], q.spec[1]);
    putRoll(st, r, 'You', o.sc.name + (o.sc.build ? ' and ' + o.sc.build.name : '') + (lent ? ', with ' + lent : ''), The(e), q.vs); gwhy(st, r, q.spec, true, tag1(e));
    return settle(st, rng, { k: 'fown', f: 1, i: i, t: o.t, s: o.sc.name, big: big, lent: lent, beast: tag1(e) }, r, q.spec);
  }
  function ownDone(st, rng, c, r) {
    const f = F(st), e = f.foes[c.i], margin = r.at - r.dt; if (!r.win) { tell(st, 'own_loss', c.i, null, null, { part: 'own loss' }); if (-margin >= OPEN) e.ome = Math.max(e.ome, 1); }
    else { tell(st, c.big ? 'own_big' : 'own_win', c.i, null, null, { part: 'own win' }); st.fightOwn = { t: c.t, s: c.s }; e.any = 1; addMark(st, 'your own move', c.i, c.big ? { skip: 1 } : { fd: 1 }); if (margin >= OPEN && !plainWin(st)) { e.lose += 1; after10(st); } put(st, 'num', 'Your next roll against ' + the(e) + ' rolls two dice, the higher kept. ' + (man(e) ? 'The' : 'Its') + ' next blow ' + (c.big ? 'does not come' : 'takes the lower of two') + '.' + (margin >= OPEN ? (man(e) ? ' One action is lost.' : ' It loses an action.') : '')); }
    lentLine(st, c.lent, r.win); return run(st, rng);
  }
  const canLeave = me => !me.c.Held && !me.c.Prone && !me.c.Bound;
  function leave(st, rng, then) {                 // you leave the reach of the beasts near you: each that can strikes once
    const f = F(st), me = f.me, safe = has(st, 'Slip Away') || has(st, 'Wade In') || (f.round === 1 && !f.hurt && !(f.struckIt && Object.keys(f.struckIt).length)) || me.hid === 'hidden';
    if (!safe) for (const i of alive(st)) { const e = f.foes[i]; if (e.near && !e.reacted && strikesBack(e) && !e.c.Frightened && !e.c.Stunned && !stuck(e) && !e.c.Paralysed) { e.reacted = 1; e.lose += 1; tell(st, 'leave_strike', i); f.blow = { i: i, n: 1, sur: '', grab: 0, then: then }; return; } }
    if (then === 'away') { for (const i of alive(st)) { f.foes[i].near = false; f.foes[i].step = 0; } tell(st, 'away'); return; }
    if (st.duel) { tell(st, 'flee'); return endDuel(st, false, 'I left'); }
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
    if (st.phase === 'deal') { const j = f.deal.i, e = f.foes[j]; f.deal = null; st.phase = 'fight'; if (a === 'deal') { you('Take the bargain.'); tell(st, 'bargain_yes', j); e.bargain = 1; out(st, rng, j, 'yielded', false); return run(st, rng); } you('Refuse.'); tell(st, 'bargain_no', j); e.c.Frightened = 1; return run(st, rng); }
    if (st.phase === 'react') {
      const re = f.re; f.re = null; st.phase = 'fight'; if (a === 'let') return run(st, rng); if (a === 'follow') { if (re.follow === 2) f.follow = 1; else payReact(st); f.foes[re.i].leaving = false; tell(st, 'close', re.i); return run(st, rng); }
      payReact(st); you('Strike back at ' + the(f.foes[re.i]) + '.'); return blow(st, rng, re.i, { react: true });
    }
    const kind = f.foes[i].b.kind, it = the(f.foes[i]);
    if (a === 'attack' || a === 'head' || a === 'arm' || a === 'leg') { you(a === 'attack' ? 'Attack ' + it + '.' : 'Attack ' + it + ': the ' + a + '.'); me.act -= blowCost(st); return blow(st, rng, i, { part: a === 'attack' ? '' : a }); }
    if (a === 'unwind') { you('Let the chain go.'); delete f.foes[busy(st) - 1].c.Held; me.busy = 0; tell(st, 'trick', i, null, 'unwind'); return run(st, rng); }
    if (a === 'hurl') { you('Throw the spear at ' + it + '.'); me.act -= 2; return blow(st, rng, i, { hurl: 1 }); } if (a === 'aim') { you('Take aim.'); me.act--; me.aim = 1; tell(st, 'trick', i, null, 'aim'); return run(st, rng); }
    if (a === 'disarm') { you('Disarm ' + it + '.'); me.act -= blowCost(st); return blow(st, rng, i, { part: 'arm', disarm: 1 }); }
    if (a === 'flat') { me.flat = me.flat ? 0 : 1; you(me.flat ? 'Strike with the flat from now on.' : 'Strike to kill again.'); gfirst(st, 'flat', vars(st)); return run(st, rng); }
    if (a === 'yield') { you('Call on ' + it + ' to yield.'); return test(st, rng, 'yield', 1); } if (a === 'pay') { you('Offer ' + (f.foes[i].b.price || 'money') + ' to ' + it + '.'); return test(st, rng, 'pay', 1); }
    if (a === 'name') { you('Say your name to ' + it + '.'); me.act--; me.hid = ''; me.hs = null; dial(st, rng, i, 1); return run(st, rng); }
    if (a === 'cover') { you('Take cover.'); me.act--; me.moves++; me.cover = 1; me.high = 0; tell(st, 'cover'); return run(st, rng); } if (a === 'high') { you('Take the high ground.'); me.act -= 2; me.moves++; me.high = 1; me.cover = 0; tell(st, 'high'); return run(st, rng); }
    if (a === 'give') { you('Give up.'); const p = alive(st).find(j => man(f.foes[j])); if (p == null) throw new Error('nobody here would understand that'); tell(st, 'give', p); return endDuel(st, false, 'I yielded'); }
    if (a === 'guard') { you('Raise your guard.'); me.act--; me.guard = 1; if (has(st, 'Firm Guard')) me.fg = 1; tell(st, 'guard'); gfirst(st, 'full_guard', vars(st)); return run(st, rng); }
    if (a === 'close') { const hid = me.hid === 'hidden'; you(hid ? 'Creep up on ' + it + '.' : 'Close in on ' + it + '.'); me.act -= moveCost(st) + (hid ? 1 : 0); me.moves++; me.cover = me.high = 0; if (gr(st)) { if (!oneStep(st, i)) me.ran = 1; me.went = i + 1; if (gr(st).form === 'Keen' && gr(st).rank > 0) me.drawn = 0; }      // with Mastery a keen blade goes back into its sheath as you move
      f.foes[i].near = true; f.foes[i].step = 0; f.foes[i].cover = 0; if (has(st, 'Hit and Run') && !me.hr) { me.hr = 1; me.free = 1; } tell(st, hid ? 'creep' : 'close', i); return run(st, rng); }
    if (a === 'away') { you('Move away from ' + it + '.'); if (me.free) { me.free = 0; } else me.act -= moveCost(st); me.moves++; me.cover = me.high = 0; if (gr(st) && gr(st).form === 'Keen' && gr(st).rank > 0) me.drawn = 0; leave(st, rng, 'away'); return run(st, rng); }
    if (a === 'flee') { you('Run from the fight.'); me.act -= 1; leave(st, rng, 'flee'); return run(st, rng); }
    if (a === 'talk') { you('Talk to ' + it + '.'); return test(st, rng, 'talk', 1); } if (a === 'scare') { you('Frighten ' + it + '.'); return test(st, rng, 'scare', 1); }
    if (a === 'grapple') { you('Seize ' + it + '.'); return test(st, rng, 'grapple', 1); } if (a === 'free') { you('Break free.'); return test(st, rng, 'free', curse(st, 40) ? 2 : 1); }
    if (a === 'hide') { you('Hide.'); return test(st, rng, 'hide', 1); } if (a === 'sense') { you('Look for ' + it + '.'); return test(st, rng, 'sense', 1); }
    if (a === 'hold') { you('Hold an action.'); me.act--; me.hold2++; if (holding(me) === 2 && curse(st, 26) && !f.did.pent) { f.did.pent = 1; me.dp1 = 1; } tell(st, 'hold'); gfirst(st, 'full_hold', vars(st)); return run(st, rng); }
    if (a === 'breath') { you('Catch your breath.'); me.act = 0; me.fresh = 2; tell(st, 'breath'); return run(st, rng); }
    if (a === 'bind') { you('Bind your wound.'); me.act -= 2; delete me.c.Bleeding; tell(st, 'bind'); return run(st, rng); }
    if (a === 'stand') { you('Stand up.'); me.act--; delete me.c.Prone; tell(st, 'stand'); const sc = alive(st).find(j => f.foes[j].b.kind === 'Scavenger'); if (sc != null) nerve(st, rng, sc, 'kind'); return run(st, rng); }
    if (a === 'target') { f.tgt = m.i; you('Turn to ' + the(f.foes[m.i]) + '.'); tell(st, 'turn_to', m.i); return run(st, rng); }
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
  const CURSE_ACT = { 32: ['The Long Years', 'End one condition on you', 1], 33: ['The Open Back Door', 'Move away from every foe', 1], 43: ['The Burst Dam', 'Your next attack can only be Evaded', 3], 47: ['The Dry Cup', 'Shake off Winded, +2 on your next roll', 2], 51: ['The Startled Heart', 'Roar: every foe loses one action', 3], 60: ['The Measured Cup', 'Your next repeated attack has no penalty', 2] };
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
      if (canReact(st)) for (const r of [['brace', 'Brace', '+5 on your best answer'], ['guard', 'Raise your guard', (st.duel ? 'That' : 'Its') + ' blow takes the lower of two dice, against your best answer']]) { if (r[0] === 'guard' && (me.guard || bl.grab || bannedGuard(st))) continue; if (plain) { add(r[0], r[1], '', { go: { c: 'f', a: 'best', r: r[0] } }); continue; } const b = bestAnswer(st, bl, r[0]); add(r[0], r[1], r[2] + ' (' + b.x.name + '). Costs ' + reactWord(st) + '.', { go: { c: 'f', a: 'best', r: r[0] }, chance: { win: holds(b.o), of: b.o.of }, guide: G ? 'Guide: ' + per(holds(b.o), b.o.of) + ' to stand.' : null }); }
      return out;
    }
    if (st.phase === 'deal') { const q = words(f.foes[f.deal.i]); add('deal', 'Take the bargain', q.He + ' gives up. What was offered comes after'); add('nodeal', 'Refuse', q.He + ' fights on, Frightened'); return out; }
    if (st.phase === 'react') {
      const re = f.re, e = f.foes[re.i];
      if (re.strike) { const o = plain ? null : odds(blowSpec(st, re.i, { react: true }).spec); add('strike', 'Strike', 'Costs ' + reactWord(st), { chance: o && { win: o.win, of: o.of }, guide: G ? 'Guide: ' + per(o.win, o.of) + ' to land.' : null }); }
      if (re.follow) add('follow', 'Stay with ' + pro(e).him, re.follow === 2 ? 'No Escape, for no action' : 'No Escape. Costs ' + reactWord(st)); add('let', 'Let it be', 'Keep your action'); return out;
    }
    if (st.phase !== 'fight') return out;
    const i = f.tgt, e = f.foes[i], k = e.b.kind, left = me.act, more = [], near = alive(st).filter(j => f.foes[j].near), bc = blowCost(st), fold = (id, a, l, x) => more.push(add(id, a, l, Object.assign({ more: true }, x))), wild = me.wild;
    const ch = (o, w) => (o ? { chance: { win: o.win, of: o.of }, guide: G ? 'Guide: ' + per(o.win, o.of) + ' ' + w : null } : {});
    const t2 = (kind, cost, a, l, w, m) => { if (left < cost) return; const q = testSpec(st, i, kind), o = plain ? null : odds(q.spec); (m ? fold : add)(kind, a, acts(cost) + '. ' + l + ' ' + plus(capN(q.spec[0].number)) + shownSide(q.spec[0]), ch(o, w)); };
    const him = pro(e).him, mine = man(e), D = st.duel, shut = mine && e.shut === doorOf(st, e), ready = mine && (e.c.Frightened || e.hp * 2 <= e.max || e.lost || !e.b.fighter), reachable = e.b.trait !== 'Indoctrinated' || !e.b.order;
    const strikeNo = me.atk > 2 ? 'three attacks a turn at most' : curse(st, 26) && f.round === 1 ? 'not in the first round, says your curse' : busy(st) ? 'the weapon is busy' : '';
    if (busy(st)) add('unwind', 'Let the chain go', 'free. Your weapon holds ' + the(f.foes[busy(st) - 1]) + ', and strikes nobody');
    // 1. the blow, or the way to it
    if (reach(st, i) && e.hid !== 'hidden') { if (left >= bc && !strikeNo) { const q = blowSpec(st, i, {}), o = plain ? null : odds(q.spec); add('attack', me.hid === 'hidden' ? 'Strike unseen' : 'Attack', acts(bc) + '. ' + q.name + ' ' + plus(capN(q.spec[0].number)) + shownSide(q.spec[0]), Object.assign({ detail: 'Damage ' + on(st, i, () => blowText(st)) + '. ' + ['', 'First', 'Second', 'Third'][me.atk + 1] + ' attack of three.' }, ch(o, 'to land.')));
      if (left >= 2 * bc && me.atk < 2 && !me.c.Bleeding && !me.c.Held) add('all', 'Strike until my turn ends', Math.min(3 - me.atk, Math.floor(left / bc)) + ' attacks, one after the other', { go: { macro: 'all' } }); } }
    else if (e.hid === 'hidden') t2('sense', 1, 'Look for ' + the(e), 'Awareness', 'to find ' + him + '.');
    const mc = moveCost(st) + (me.hid === 'hidden' ? 1 : 0), canMove = canLeave(me) && !(curse(st, 52) && me.moves);
    if (!e.near && !wild && e.hid !== 'hidden' && canMove && left >= mc) {
      add('close', me.hid === 'hidden' ? 'Creep closer' : 'Close in', acts(mc) + '. ' + (me.hid === 'hidden' ? cap1(pro(e).he) + ' does not see you' : 'Then you can strike'));
      if (!me.hid && !far(st) && !strikeNo && left - mc >= bc && !me.c.Bleeding) add('all', 'Close in and strike', acts(mc) + ' for the way, then attacks until your turn ends', { go: { macro: 'all' } });
    }
    if (!wild) {
      if (me.c.Held || me.c.Bound) t2('free', curse(st, 40) ? 2 : 1, 'Break free', 'Strength or Agility', 'to work.'); else if (me.c.Prone) { if (left >= 1) add('stand', 'Stand up', '1 action. On the ground you cannot Evade'); }
      const gb = bannedGuard(st); if (!me.guard && !gb && left >= 1) add('guard', 'Guard', '1 action. The next blow: the lower of two dice', { detail: has(st, 'Firm Guard') ? 'Your first Deflect takes +5.' : '' });
      if (me.c.Bleeding && left >= 2) add('bind', 'Bind your wound', '2 actions. You bleed ' + st.char.level + 'd4 a turn');
      if (near.length && canMove && (me.free || left >= moveCost(st))) add('away', 'Move away', (me.free ? 'free' : acts(moveCost(st))) + '. ' + (near.some(j => strikesBack(f.foes[j]) && !f.foes[j].reacted) && !has(st, 'Slip Away') && !has(st, 'Wade In') ? (D ? 'You may be struck as you go' : 'It may strike as you go') : D ? 'Nobody stops you' : 'It lets you go'));
      if (!mine && e.calmR !== f.round) t2('talk', 1, 'Talk to it', 'Charisma', 'to reach it.');
      if (mine) {                                 // a person: call on them to yield, offer a word or money, say your name to whoever obeys an order
        if (reachable && e.door !== doorOf(st, e)) t2('yield', 1, 'Call on ' + him + ' to yield', 'Charisma', ready ? 'to end it.' : 'to frighten ' + him + '.', !ready);
        if (!shut) t2('talk', 1, 'Offer a word', 'Charisma', 'to stop ' + him + '.', ready && reachable); if (!shut && !e.b.bond && e.b.trait !== 'Indoctrinated' && !D.poor) t2('pay', 1, e.b.price ? 'Offer ' + e.b.price : 'Offer money', 'Charisma', 'to stop ' + him + '.', true);
        if (e.b.order && !e.dials[1] && e.near && left >= 1) add('name', 'Say your name', '1 action. ' + cap1(pro(e).he) + ' obeys an order; it is harder against a face');
      }
    }
    if (canLeave(me) && left >= 1 && !wild) add('flee', D ? 'Leave the fight' : 'Flee', D ? '1 action. ' + (near.some(j => strikesBack(f.foes[j]) && !f.foes[j].reacted) ? 'They may strike as you go' : 'Nobody stops you') : 'One tick, and this try is lost' + (near.length ? '. It may strike as you go' : ''));
    if (!mine && !wild && !(e.c.Frightened && e.fearR === f.round)) t2('scare', 1, 'Frighten it', 'Charisma', 'to scare it.', true);
    if (wild && !(reach(st, i) && left >= bc && !strikeNo) && canMove && !e.near && left >= mc) add('close', 'Close in', acts(mc) + '. Your temper drives you');
    add('end', 'End my turn', left > 0 ? (me.c.Dazed || me.c.Stunned ? 'What is left is lost' : left > 1 ? 'You hold two actions' : 'You hold one action') : 'Nothing is left');
    if (reach(st, i) && e.hid !== 'hidden' && left >= bc && !strikeNo) for (const p of [['head', 'Aim at the head'], ['arm', 'Aim at the arm'], ['leg', 'Aim at the leg']]) { const q = blowSpec(st, i, { part: p[0] }), o = plain ? null : odds(q.spec); fold(p[0], p[1], acts(bc) + '. ' + q.name + ' ' + plus(capN(q.spec[0].number)) + shownSide(q.spec[0]), Object.assign({ detail: p[0] === 'leg' && k === 'Juggernaut' && !e.tests.leg ? 'A first blow to the leg tests its nerve.' : 'It pays on a critical hit.' }, ch(o, 'to land.'))); }
    if (trickIs(st, 'Short-spear') && !e.near && !blade(st) && e.hid !== 'hidden' && left >= 2 && !strikeNo) { const q = blowSpec(st, i, { hurl: 1 }), o = plain ? null : odds(q.spec); fold('hurl', 'Throw the spear', '2 actions, one to throw it and one to have it back. ' + q.name + ' ' + plus(capN(q.spec[0].number)) + shownSide(q.spec[0]), ch(o, 'to land.')); }
    if (trickIs(st, 'Longbow') && e.cover && !e.near && !me.aim && left > bc && !strikeNo) add('aim', 'Take aim', '1 action. Your next shot this turn ignores the cover');
    if (mine && !e.lost && e.b.arm && reach(st, i) && e.hid !== 'hidden' && left >= bc && !strikeNo) { const q = blowSpec(st, i, { part: 'arm' }), o = plain ? null : odds(q.spec); fold('disarm', 'Disarm ' + him, acts(bc) + '. At the arm, ' + q.name + ' ' + plus(capN(q.spec[0].number)) + shownSide(q.spec[0]) + '. No harm, the weapon falls', ch(o, 'to land.')); }
    if (alive(st).some(j => man(f.foes[j]))) fold('flat', me.flat ? 'Strike to kill again' : 'Strike with the flat', me.flat ? 'free. Now your last blow leaves people alive' : 'free. Your last blow leaves people alive');
    if (!wild) {
      if (PLOY[k] && !mine && (k !== 'Charger' || !D || D.hard) && left >= 1 && !(k === 'Charger' ? e.wall : k === 'Ambusher' ? e.first || e.bait : e.wayOut)) fold('ploy', PLOY[k].act, '1 action. ' + PLOY[k].says);
      if (!me.hid && !near.length && hiding(st)) t2('hide', 1, 'Hide', 'Mind and Agility', 'to vanish.', true);
      if (e.hid === 'suspected') t2('sense', 1, 'Look for ' + the(e), 'Awareness', 'to find ' + him + '.', true);
      if (D && D.cover && !me.cover && !near.length && left >= 1) fold('cover', 'Take cover', '1 action. A shot at you rolls 5 less, until you move'); if (D && D.high && !me.high && !near.length && left >= 2) fold('high', 'Take the high ground', '2 actions. Blows from below roll the lower of two dice, until you move');
      if (e.near && !e.c.Held && !e.hid && (gr(st) ? gr(st).n === 'Claws' || (!st.char.shield && !gr(st).off && !gr(st).shot && ['Strong', 'Ultra', 'Flowing', 'Sweeping', 'Mechanical'].indexOf(gr(st).form) < 0) : ['Strong', 'Ultra', 'Mechanical'].indexOf(st.char.weapon) < 0 && !st.char.shield)) t2('grapple', 1, 'Seize ' + him, 'Strength and Agility', 'to hold ' + him + '.', true);
      if (!me.c.Dazed && !me.c.Stunned && holding(me) < 2 && left >= 2) fold('hold', 'Hold an action', holding(me) ? '1 action. Two held: +5 and the higher of two dice' : '1 action. +5 on your next roll, or a reaction');
      if (fatigue(st) && me.act === Math.min(3, me.base || 3) && !me.atk && !me.fresh) fold('breath', 'Catch your breath', 'The whole turn. You are fresher until the end of your next turn');
      if (birthRage(st.char) && !f.rage && !fatigue(st) && !held(st.char).some(h => h.x.k.rage)) fold('rage', 'Let the rage in', 'free. More damage the more you are hurt; it feeds on blood');
      if (f.rage) fold('calm', 'Let the rage go', 'free. You are Winded instead of Spent');
      const cu = curseCan(st); if (cu) fold('curse', cu[1], 'free. Your curse, ' + cu[0] + ': ' + (cu[2] - day(st, 'curse')) + ' left today');
    }
    for (const j of alive(st)) if (j !== i) fold('target', 'Turn to ' + the(f.foes[j]), 'free. ' + cap1(pro(f.foes[j]).he) + ' has ' + f.foes[j].hp + ' of ' + f.foes[j].max + ' Health Points', { go: { c: 'f', a: 'target', i: j } });
    if (D && !wild && alive(st).some(j => man(f.foes[j]))) fold('give', 'Give up', 'The fight stops. What follows is up to them');
    // six at most stand before the fold
    const first = out.filter(w => !w.more); if (first.length > 6) for (const id of mine ? ['away', 'guard', 'name', 'talk', 'all', 'flee'] : ['away', 'guard', 'talk', 'all', 'flee']) { if (out.filter(w => !w.more).length <= 6) break; const w = out.find(x => x.id === id && !x.more); if (w) w.more = true; }
    return out.filter(w => !w.more).concat(out.filter(w => w.more));
  }
  function question(st) {                         // what the page asks, when it is not simply your turn
    const f = F(st); if (st.phase === 'deal') { const e = f.foes[f.deal.i]; return The(e) + ' offers to give up, for a price. Do you take it?'; } if (st.phase === 'answer') { const e = f.foes[f.blow.i]; return The(e) + (f.blow.grab ? ' tries to seize you' : (f.blow.shot ? ' shoots' : ' strikes') + (f.blow.sur === 'hidden' ? ' from hiding' : f.blow.n > 1 ? ' again' : '')) + '. How do you meet it?'; }
    if (st.phase === 'react') { const e = f.foes[f.re.i]; return The(e) + (f.re.why === 'comes' ? ' is coming into your reach.' : f.re.why === 'leaves' ? ' is leaving your reach.' : ' has left ' + pro(e).himself + ' open.') + ' Do you strike?'; } return '';
  }
  function autoStep(st) {                         // "answer for me": always the best chance; a borrowed blow is taken, unless you bleed or are nearly down
    const f = F(st); if (!f || !f.full) return null; if (st.phase === 'answer') return { c: 'f', a: bestAnswer(st, f.blow, '').x.id };
    if (st.phase === 'react') { const me = f.me; return { c: 'f', a: f.re.strike && !me.c.Bleeding && (st.hp * 4 > st.hpMax || holding(me) > 0) ? 'strike' : 'let' }; } return null;
  }

  // ---------- the box for a move of your own, and the list of abilities, in a full fight
  function own(st, words, list, diceWords) {
    if (st.phase !== 'fight' || ME(st).wild) return null; const f = F(st), e = tgt(st); let best = null;
    const l = list.map(o => { const q = ownSpecOf(st, o), a = q.spec[0], c = st.guide ? odds(q.spec) : null, rep = X.repeat(q.n, false, false), x = { name: o.name, kind: o.kind, bonus: o.bonus, way: o.way, use: q.n, step: rep.step, dis: !!a.dis || rep.dis, adv: !!a.adv, guide: null }; if (o.build) x.build = o.build.name; x.label = o.name + ' ' + plus(o.bonus) + (o.build ? ' with ' + o.build.name : '') + shownSide(a) + (man(e) ? ' against ' : ' against its ') + q.vs; x.dice = ''; if (c) { x.chance = { win: c.win, of: c.of }; x.guide = 'Guide: ' + o.name + ' has ' + per(c.win, c.of) + ' to win.'; if (!best || c.win * best.c.of > best.c.win * c.of) best = { c: c, name: o.name }; } return x; });
    return { list: l, max: K.OWN_MAX, fight: true, full: true, big: f.me.act >= 2, left: f.me.act, best: best ? best.name : l.reduce((a, x) => (x.bonus > a.bonus ? x : a), l[0]).name, about: 'One action, or two if it is a big move. Win: your next roll against ' + the(e) + ' has two dice, and ' + (man(e) ? 'the' : 'its') + ' next blow is unsure; a big one stops that blow.', detail: '', advice: '' };
  }
  function item(st, h) {                          // what play.js adds to one line of the list: { why, does, cost, chance, quick }
    const x = h.x, why = whyNot(st, h, 0), fu = manFull(st, h) || (x.e === 'f' ? FULL[noClass(h.name)] : null), roll = x.e === 'a' || (x.roll && x.e === 'c'), c = costOf(st, h, 0), o = { why: why, act: x.t === 'auto' || (fu && fu.how === 'auto') || (x.e === 'f' && !fu) || x.e === 'd' ? '' : c ? acts(c) : 'no action' };
    if (fu && fu.tech && fu.how === 'act' && !why && ['The Draw', 'Wet Cloth'].indexOf(h.name) < 0) o.chance = odds(h.name === 'The Pommel' ? pommelSpec(st, F(st).tgt).spec : blowSpec(st, F(st).tgt, { tech: h.name }).spec);
    if (fu) { o.does = (fu.how === 'auto' ? 'Always on in a full fight: ' : 'In a full fight: ') + fu.says + '.'; if (manFull(st, h)) { o.always = fu.how === 'auto'; o.man = true; if (fu.how === 'act' && !why) o.chance = odds(testSpec(st, F(st).tgt, 'feint').spec); } }
    if (roll && !why && reach1(st, h)) { const q = castSpec(st, h, 0); o.chance = odds(q.spec); }
    if (lawOf(st) > 1 && noClass(h.name) === 'Many Hands') o.does = 'Always on, and not needed here: a spell that does damage goes with one hand as often as you have actions.';
    if (oneHand(st, h)) { if (!whyNot(st, h, 2)) { const q = castSpec(st, h, 2), d = powerDice(st, h, -1), od = odds(q.spec); o.quick = { go: { c: 'use', a: h.id, q: 2 }, label: 'With one hand: 1 action, ' + d.expr + (d.add ? ' ' + plus(d.add) : ''), chance: od, guide: st.guide ? 'Guide: ' + per(od.win, od.of) + '.' : null }; } }
    else if (quickable(h) && !whyNot(st, h, 1)) { const q = castSpec(st, h, 1), d = powerDice(st, h, -1, 1), od = odds(q.spec); o.quick = { go: { c: 'use', a: h.id, q: 1 }, label: 'Quick Cast: 1 action, ' + d.expr + (d.add ? ' ' + plus(d.add) : ''), chance: od, guide: st.guide ? 'Guide: ' + per(od.win, od.of) + '.' : null }; }
    return o;
  }
  const reach1 = (st, h) => tgt(st).hid !== 'hidden' && (!isBlow(h) || reach(st, F(st).tgt));

  // ---------- the Guide: one plain advice a turn, by stated rules
  // rough reckoning for the advice: a turn of blows, a round of words, and how long both sides last
  function chanceNo(st, i, n) {                   // your n-th blow of a fresh turn, against the answer it will meet
    const ans = foeAnswer(st, i, {}), at = wayScore(st, 'force'), fat = fatigue(st), a = { level: st.char.level, raised: st.char.curse || 0, number: at.value, attackNo: n }, d = { level: F(st).foes[i].b.level, number: ans.number, answer: ans.type }; if (n > 1 && lifted(st, i, n)) a.second = a.third = true; if (fat) a.plus = -5; if (st.char.bare) a.plus = (a.plus || 0) - BARE; if (clockFull(st) || fat > 1) a.dis = true; if (ans.type === 'Evade' || ans.type === 'Deflect') d.answerNo = n; if (man(st.fight.foes[i]) && n > 1 && ans.type !== 'Absorb') { d.answer = 'Absorb'; d.number = Math.max(F(st).foes[i].b.Absorb || 0, Math.min(K.ceiling(d.level), ans.number) - 5); }
    const o = odds([a, d]); return o.win / o.of;
  }
  const roundOf = (st, i, kind) => { let miss = 1; for (let n = 1; n <= 3; n++) { const q = testSpec(st, i, kind), a = Object.assign({}, q.spec[0], { attackNo: n }), o = odds([a, q.spec[1]]); miss *= 1 - o.win / o.of; } return 1 - miss; };      // one won word in a round of three tries
  const foeRate = (st, j) => { const e = F(st).foes[j], b = bestAnswer(st, { i: j, n: 1, sur: '', then: '' }, ''); return (b.o.win / b.o.of) * average(foeDamage(e)) * (e.b.kind === 'Juggernaut' || (man(e) && (e.b.style === 'line' || e.b.shot === 1)) ? 1.6 : 1); };
  const WEIGH = { kill: 1, die: 1 };
  const RUNS = { Charger: 1, Scavenger: 1, Herbivore: 1, Prowler: 1 };                 // they are far again when your turn comes: one action goes into the way
  function plan(st) {                             // { go, kind, v }: the act the Guide would take now
    const f = F(st), me = f.me, w = ways(st, false), can = id => w.find(x => x.id === id), i = f.tgt, e = f.foes[i], v = { beast: e.b.kind, hp: st.hp, hpmax: st.hpMax }, P = x => (x && x.chance ? x.chance.win / x.chance.of : 0), pc = x => (x && x.chance ? per(x.chance.win, x.chance.of) : ''), take = (x, kind, more) => ({ go: x.go, kind: kind, v: Object.assign(v, more) });
    if (st.phase === 'deal') return { go: { c: 'f', a: 'deal' }, kind: 'deal', v: v };
    if (st.phase === 'answer' || st.phase === 'react') { const s = autoStep(st), y = w.find(x => x.go.a === s.a && !x.go.r); return { go: s, kind: st.phase === 'answer' ? 'answer' : s.a === 'strike' ? 'react' : 'react_no', v: Object.assign(v, { answer: y ? y.name : '', pct: pc(y) }) }; }
    const wd = on(st, i, () => blowDice(st)), avg = average(wd.die) + average(wd.more || '0') + wd.add + (wd.two ? average(wd.two) * 0.5 : 0), att = can('attack'), foes = alive(st), maxB = Math.max(...foes.map(j => diceMax(foeDamage(f.foes[j])))), items = held(st.char).filter(h => ['a', 'b', 'c'].indexOf(h.x.e) >= 0 && h.x.t !== 'auto' && !whyNot(st, h, 0)), heal = items.find(h => h.x.e === 'b'), quiet = why => (can('guard') && e.near ? take(can('guard'), why) : take(can('end'), why));
    let best = null; for (const h of items) if (h.x.e === 'a' && reach1(st, h)) { const q = castSpec(st, h, 0), o = odds(q.spec), d = on(st, i, () => powerDice(st, h)), n = Math.max(1, costOf(st, h, 0)), hit = o.win / o.of * Math.min(e.hp, h.x.arg === 'kill' ? e.hp : h.x.arg === 'lay' ? st.pool.lay : (average(d.expr) + d.add) * (h.x.arg === 'half' && !auto(st.char).real ? 0.5 : 1)); if (!best || hit / n > best.m) best = { m: hit / n, hit: hit, n: n, h: h, o: o };
      if (oneHand(st, h) && !whyNot(st, h, 2)) { const q2 = castSpec(st, h, 2), o2 = odds(q2.spec), d2 = on(st, i, () => powerDice(st, h, -1)), h2 = o2.win / o2.of * Math.min(e.hp, average(d2.expr) + d2.add), m2 = h2 * (st.pool.cast > 3 || me.act < 2 || h2 >= e.hp * 0.6 ? 1 : 0.6); if (!best || m2 > best.m) best = { m: m2, hit: h2, n: 1, h: h, o: o2, q: 2 }; } }
    const shots = far(st) ? Math.floor(3 / blowCost(st)) : RUNS[e.b.kind] || (man(e) && (e.b.style === 'hard' || e.b.style === 'back' || e.b.style === 'far')) ? 2 : 3, blows = [1, 2, 3].slice(0, shots).reduce((n, k) => n + chanceNo(st, i, k), 0) * avg, all = foes.reduce((n, j) => n + f.foes[j].hp, 0), casts = best && isCast(best.h) ? st.pool.cast : best ? 1 : 0, spell = best ? best.hit * Math.max(1, best.q ? 2 : Math.floor(3 / best.n)) : 0;
    const toKill = spell > blows && casts ? (casts * best.hit >= all ? all / Math.max(1, spell) : casts / Math.max(1, Math.floor(3 / best.n)) + (all - casts * best.hit) / Math.max(1, blows)) : all / Math.max(1, blows), toDie = st.hp / Math.max(0.5, foes.reduce((n, j) => n + foeRate(st, j), 0)), leaver = leaves(e) && (!e.corner || e.b.kind === 'Herbivore') && !stuck(e);
    WEIGH.kill = toKill; WEIGH.die = toDie; if (can('stand')) return take(can('stand'), 'stand'); if (me.c.Bleeding && !heal && can('bind') && toKill > 1) return take(can('bind'), 'bind');
    if (heal && st.hp * 2 < st.hpMax) return { go: { c: 'use', a: heal.id }, kind: 'heal', v: Object.assign(v, { ability: heal.name, Ability: heal.name }) };
    if (man(e) && !me.wild && (!me.hid || !e.b.fighter)) {                     // a person: a name for whoever obeys, a call to yield when they are ready for it, an offer while the door is open
      const yl = can('yield'), ready = e.c.Frightened || e.hp * 2 <= e.max || e.lost || !e.b.fighter, l = [can('talk'), can('pay')].filter(Boolean).sort((a, b) => P(b) - P(a)); if (can('name')) return take(can('name'), 'name'); if (yl && ready && P(yl) >= 0.2) return take(yl, 'yield', { pct: pc(yl) });
      if (l.length && P(l[0]) >= (toDie < toKill && st.hp * 2 < st.hpMax ? 0.2 : 0.4)) return take(l[0], l[0].id, { pct: pc(l[0]) }); if (yl && !ready && P(yl) >= 0.3) return take(yl, 'yield1', { pct: pc(yl) });
    }
    if (!me.wild && foes.length < 2 && e.calm && !can('talk')) return quiet('wait'); if (!me.wild && foes.length < 2 && e.c.Frightened && leaver) return quiet('letgo');
    const talk = man(e) ? null : can('talk'), scare = can('scare'), rt = talk ? (e.calm ? 1 : 2) / Math.max(0.01, roundOf(st, i, 'talk')) : 99, rs = scare ? (e.c.Frightened || leaver ? 1.2 : 2) / Math.max(0.01, roundOf(st, i, 'scare')) : 99, word = rs < rt ? scare : talk, rounds = Math.min(rs, rt);
    if (word && P(word) >= 0.12 && (rounds < toKill || (toDie < toKill && rounds < toDie * 2))) return take(word, word === talk ? 'talk' : 'scare', { pct: pc(word) });
    if (toDie < toKill && (st.hp <= maxB || st.hp * 5 < st.hpMax) && can('flee')) return take(can('flee'), 'flee', { maxdmg: maxB });
    if (can('ploy') && ((e.b.kind === 'Herbivore' && foes.length < 2) || e.b.kind === 'Ambusher')) return take(can('ploy'), 'ploy', { ploy: lowerFirst(PLOY[e.b.kind].act) });
    const up = items.find(h => h.x.e === 'c' && !h.x.roll && costOf(st, h, 0) === 0 && !h.x.k.fa); if (up && f.round < 5) return { go: { c: 'use', a: up.id }, kind: 'power', v: Object.assign(v, { ability: up.name, Ability: up.name }) };
    const blowM = P(att) * Math.min(avg, e.hp) / blowCost(st), closeM = !att && can('close') ? chanceNo(st, i, 1) * Math.min(avg, e.hp) * 0.7 : 0;
    if (best && best.m > Math.max(blowM, closeM)) return { go: Object.assign({ c: 'use', a: best.h.id }, best.q ? { q: best.q } : {}), kind: best.q ? 'spell1' : 'spell', v: Object.assign(v, { ability: best.h.name, Ability: best.h.name, pct: per(best.o.win, best.o.of) }) };
    if (gr(st)) for (const n of ['The Pommel', 'The Harvest', 'Lunge']) { const h = held(st.char).find(x => x.name === n); if (!h || whyNot(st, h, 0)) continue; const o = odds(n === 'The Pommel' ? pommelSpec(st, i).spec : blowSpec(st, i, { tech: n }).spec), c = o.win / o.of; if (c >= (n === 'The Pommel' ? 0.4 : n === 'The Harvest' ? P(att) * 0.9 : 0.22)) return { go: { c: 'use', a: h.id }, kind: 'tech', v: Object.assign(v, { ability: n, Ability: n, pct: per(o.win, o.of) }) }; }
    if (can('free')) return take(can('free'), 'free', { pct: pc(can('free')) }); if (can('sense') && e.hid === 'hidden') return take(can('sense'), 'sense', { pct: pc(can('sense')) });
    if (!att && can('close') && me.act >= 2) return take(can('close'), 'close');
    if (att && (P(att) >= 0.22 || !can('guard'))) return take(att, me.atk ? 'again' : 'attack', { pct: pc(att) });
    return can('guard') ? take(can('guard'), 'guard') : take(can('end'), 'end');
  }
  const advice = st => {
    if (!st.guide) return ''; const p = plan(st), f = F(st), i = st.phase === 'answer' && f.blow ? f.blow.i : st.phase === 'react' && f.re ? f.re.i : st.phase === 'deal' ? f.deal.i : f.tgt, e = f.foes[i], v = Object.assign({}, vars(st), words(e), p.v, { beast: NAME }), key = man(e) && K.hasGuide('folk_adv_' + p.kind) ? 'folk_adv_' : 'full_adv_';
    return named(gsay(st, key + p.kind, v), e);
  };
  const badge = (o, x) => Object.keys(o).filter(k => o[k]).concat(x.filter(Boolean));
  function strip(st) {                            // both sides, for the strip of the page
    const f = F(st), me = f.me, fat = fatigue(st);
    return { full: true, round: f.round, last: LAST, mine: f.ord[f.at] === 'you' && st.phase === 'fight', act: Math.max(0, me.act), max: 3, atk: me.atk, tgt: f.tgt, me: badge(me.c, [fat === 1 ? 'Winded' : fat ? 'Spent' : '', me.guard ? 'On guard' : '', me.hid === 'hidden' ? 'Hidden' : me.hid ? 'Half hidden' : '', holding(me) ? 'Holding ' + holding(me) : '', f.rage ? 'Rage ' + f.rage : '', gr(st) && K.flowOf(gr(st), me.flow) ? 'Momentum ' + K.flowOf(gr(st), me.flow) : '', me.aim ? 'Aiming' : '', busy(st) ? 'Weapon busy' : '', me.cloth ? 'Silent shot' : '', me.legs ? 'Last Legs' : '', f.foes.some(e => !e.out && e.ome > 0) ? 'Open' : '']),
      wait: f.wait ? f.wait.length : 0, ground: st.duel ? [me.cover ? 'Behind cover' : '', me.high ? 'On high ground' : '', me.flat ? 'With the flat' : ''].filter(Boolean) : [],
      foes: f.foes.map((e, i) => ({ kind: st.duel ? cap1(bare(e)) : e.b.kind, person: !!e.b.person, she: man(e) ? e.b.she : null, trade: e.b.trade || '', size: sizeWord(e.b), hp: e.hp, max: e.max, near: e.near, out: e.out, tgt: i === f.tgt, c: badge(e.c, [foeFat(st) ? 'Winded' : '', e.hid === 'hidden' ? 'Hidden' : e.hid ? 'Half hidden' : '', e.open > 0 || e.any ? 'Open' : '', e.calm ? 'Listening' : '', e.guard ? 'On guard' : '', e.lost ? 'Empty hands' : '', e.axed || e.hook === 1 ? 'No shield' : e.hook === 2 ? 'Weapon aside' : '', e.spoil ? 'Off balance' : '', e.pin ? 'Pinned' : '', e.cover ? 'Behind cover' : '', !e.near && !e.out && gr(st) && gr(st).long && oneStep(st, i) ? 'One step away' : '']) })) };
  }
  // ---------- A FIGHT THAT STANDS ALONE. No campaign, no zone, no clock: only two sides, a place and what is left of you
  const STATE = { killed: 'falls', fled: 'flees', yielded: 'yields', taken: 'yields', changed: 'yields', calmed: 'talked', left: 'leaves' };
  const HOW = { down: 'killed', killed: 'killed', fled: 'fled', words: 'calmed', calmed: 'calmed', yielded: 'yielded', changed: 'yielded', taken: 'yielded', left: 'left' };
  // is there anything to hide behind? In the open there is not, unless it is dark
  function hiding(st) { const D = st.duel; return D ? !!(D.cover || D.dark || D.dim || D.woods) : zone(st).ground !== OPENLAND; }
  const clone = x => (x === undefined ? undefined : JSON.parse(JSON.stringify(x))), count = n => (T.counting && T.counting[n]) || String(n);
  const ONE = { wolves: 'wolf', mice: 'mouse', men: 'man', women: 'woman', people: 'person', geese: 'goose', oxen: 'ox', thieves: 'thief', calves: 'calf', children: 'child', lice: 'louse', elves: 'elf', dwarves: 'dwarf', leeches: 'leech', foxes: 'fox' };
  function single(many, words) {                  // the name of one of them, when only the group has a name
    const p = many.split(' '), w = p[p.length - 1], low = w.toLowerCase(), l = (Array.isArray(words) ? words : []).map(x => String(x).toLowerCase()); let o = ONE[low] || l.find(x => x !== low && x.length > 2 && (x + 's' === low || x + 'es' === low || x.replace(/y$/, 'ies') === low)) || (/[^aeiou]ies$/.test(low) ? low.replace(/ies$/, 'y') : /(?:ch|sh|x|ss)es$/.test(low) ? low.slice(0, -2) : /[^s]s$/.test(low) ? low.slice(0, -1) : low);
    p[p.length - 1] = /^[A-Z]/.test(w) ? cap1(o) : o; return p.join(' ');
  }
  const many1 = (raw, words) => { const w = raw.split(' ').pop().toLowerCase(); return !!ONE[w] || (Array.isArray(words) && words.some(x => String(x).toLowerCase() + 's' === w)); };
  function nameFoe(e, q, n) {                     // "a striped hunter" -> the striped hunter; "Ambar" -> Ambar; "rats", three of them -> the rat
    let raw = String((Array.isArray(q.name) ? q.name[0] : q.name) || '').replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, 40); if (!raw) raw = man(e) ? e.b.kind : ''; if (!raw) return;
    const big = !/^(?:An?|The|Some)\s/.test(raw) && kinds.indexOf(raw) < 0 && raw.toLowerCase() !== String(e.b.trade || '').toLowerCase() && raw.split(' ').every(w => /^[^a-z]/.test(w) || /^(?:of|the|van|von|de|la|le|du|der|den|and|in|on|at|to|al|el|bin)$/.test(w)), own = big && n < 2; raw = raw.replace(/^(?:an?|the|some)\s+/i, ''); if (own) { e.nm = raw; e.proper = 1; return; }
    if (n > 1 || many1(raw, q.words) || (man(e) && !big)) raw = single(raw, q.words); e.nm = kinds.indexOf(raw) >= 0 || big ? raw : lowerFirst(raw); if (!man(e) && e.nm === e.b.kind) delete e.nm;
  }
  const ORDINAL = ['', '', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'], AS_KIND = { Charger: 'hard', Prowler: 'back', Juggernaut: 'line', Herbivore: 'far', Ambusher: 'back', Scavenger: 'far' };
  function makeFoes(st, foes) {                   // every foe on its own, in the order given
    const list = [], L = DATA.tables.beasts.sizes || []; (Array.isArray(foes) ? foes : []).forEach((q0, k) => {
      if (!q0 || typeof q0 !== 'object') return; const n = Math.min(12, Math.max(1, Math.round(Number(q0.n)) || 1)), person = !!q0.person || !!q0.folk, kd = AS_KIND[q0.kind], q = person ? Object.assign({}, q0.person ? {} : { fighter: true }, kd ? { style: kd } : {}, q0, { trade: q0.trade || (q0.person ? (kd ? '' : q0.kind) : (Array.isArray(q0.name) ? q0.name[0] : q0.name)) || '' }) : q0;
      for (let j = 0; j < n && list.length < 24; j++) {
        let e; const hp = Array.isArray(q.hp) ? q.hp[j] : j ? null : q.hp;
        if (person) e = mkPerson(st, Object.assign({}, q, { hp: hp }), 'foe ' + k + (q.style || n < 2 ? '' : ' ' + j));
        else { const kind = kinds.find(x => x.toLowerCase() === String(q.kind || '').toLowerCase()) || 'Scavenger', lv = Math.min(30, Math.max(1, Math.round(Number(q.level)) || 1)), as = String(q.size || '').toLowerCase(), size = L.find(z => z.size.toLowerCase().split(', ').concat(z.size.toLowerCase()).indexOf({ huge: 'colossal', gargantuan: 'colossal' }[as] || as) >= 0) || L.find(z => z.size === 'Small'), b = CG.beast(kind, lv, DATA), z = size && CG.sized ? CG.sized(b, size, DATA) : b, max = Math.max(1, num(z.HP) || 1); e = mkFoe(st, z, false, Math.max(1, Math.min(max, Math.round(Number(hp)) || max))); }
        if (q.hurt && hp == null) e.hp = Math.max(1, Math.round(e.max * 0.6)); if (!person && ['fur', 'hide', 'shell'].indexOf(q.skin) >= 0) e.b.skin = q.skin; nameFoe(e, q, n); e.from = k; e.no = j; if (q.cornered) e.corner = true; if (q.hidden) e.hid = 'hidden'; list.push(e);
      }
    });
    const seen = {}; for (const e of list) if (!e.proper) { const w = bare(e); seen[w] = (seen[w] || 0) + 1; if (seen[w] > 1) e.nm = (ORDINAL[seen[w]] || 'last') + ' ' + w; }
    // who gives the orders here: the one marked so, or else the highest of those who do not look up to somebody
    const folk = list.filter(man), said = folk.filter(e => e.b.near); if (said.length === 1 && !folk.some(e => e.b.leads) && !folk.some(e => !e.b.near && e.b.level > said[0].b.level)) {      // the only one marked is the highest: that is the leader, and the others stand under his eyes
      said[0].b.leads = true; for (const e of folk) if (e !== said[0]) { e.b.near = true; if (e.b.fighter) e.b.order = true; }
    }
    if (folk.length > 1 && !folk.some(e => e.b.leads) && folk.some(e => e.b.near)) { const top = folk.filter(e => !e.b.near).sort((a, b) => b.b.level - a.b.level)[0]; if (top) top.b.leads = true; }
    for (const e of folk) { if (e.b.leads) { e.b.order = false; e.b.Charisma = K.ceiling(e.b.level); } if (e.b.order && !e.b.near) e.dials[2] = 1; } return list;
  }
  const has1 = (v, re) => (typeof v === 'string' ? re.test(v) : false), SPOT = ['mountain', 'hills', 'plain', 'forest', 'coast', 'sea', 'river', 'desert', 'marsh', 'ice'];
  function placeOf(p) {                           // what the place gives to the fight, and how it is named in the tale
    p = p && typeof p === 'object' ? p : {}; const g = String(p.ground || '').toLowerCase(), l = p.light, dark = l === 0 || l === false || has1(l, /dark|unlit|pitch|none|black/i), D = { place: String(p.name || '').slice(0, 60), dark: dark, dim: !dark && (l === 1 || has1(l, /dim|dusk|dawn|moon|candle|torch|lantern/i)), narrow: !!p.narrow, cover: !!p.cover, high: !!p.high, hard: !!p.hard || !!p.inside || !!p.room, bad: !!p.bad || /mud|marsh|bog|swamp|rubble|scree|ice|snow|stair|water|undergrowth/.test(g), woods: /forest|wood|jungle|reed|marsh/.test(g) };
    const key = SPOT.find(k => g.indexOf(k) >= 0) || (/hill/.test(g) ? 'hills' : /wood|jungle/.test(g) ? 'forest' : /sand|dune/.test(g) ? 'desert' : /mud|bog|swamp/.test(g) ? 'marsh' : /snow/.test(g) ? 'ice' : /beach|shore/.test(g) ? 'coast' : /field|meadow|road/.test(g) ? 'plain' : ''), B = T.spots || {}, own = p.noun && p.at ? [[String(p.noun).slice(0, 40), String(p.at).slice(0, 40)]] : [];
    D.spots = own.concat(p.narrow ? B.narrow || [] : [], p.high ? B.high || [] : [], p.inside || p.room ? B.inside || [] : B[key] || (p.narrow || p.high ? [] : B.any || [['the ground', 'right here']])).slice(0, 6); D.sc = { zone: D.place || 'this place', beast: 'foe', noun: D.spots[0][0], at: D.spots[0][1], matter: '', Matter: '' }; return D;
  }
  function newDuel(opts, rng) {
    const o = opts && typeof opts === 'object' ? opts : {}, start = Object.assign({}, obj(o.start)), w = obj(o.weapon), c0 = clone(o.char || null), inner = c0 && c0.character && typeof c0.character === 'object' ? c0.character : c0; if (start.surprise === true) start.surprise = 'me';
    if (inner && o.level) inner.level = Number(o.level) || inner.level; const law = o.law == null ? K.LAW : Number(o.law) || 1, nw = law > 2 ? [w.name, w.n].map(K.armRow).find(Boolean) || null : null; if (inner && nw) { inner.wname = nw.n; if (['Arcane', 'Divine'].indexOf(w.cls) < 0) inner.weapon = nw.cls; else inner.weapon = w.cls; } else if (inner && WEAPONS.indexOf(w.cls) >= 0) { inner.weapon = w.cls; if (law > 2 && w.name) delete inner.wname; }      // the level of the world counts, and so does the weapon that is in the hand now
    const ch = K.character(c0); if (law < 3) K.nameless(ch); else if (w.trained === false) { if (ch.weapon === 'Ultra') { ch.weapon = null; K.nameArm(ch, K.EMPTY_HAND); } else { ch.raw = 1; K.nameArm(ch, ch.wname); } }      // untrained: the lower of two dice, and an Ultra weapon cannot be used at all
   
    const D = placeOf(o.place), used = o.used && typeof o.used === 'object' ? o.used : {}, max = K.hpMaxOf(ch);
    const seed = String(o.seed == null ? '0' : o.seed) + ' | ' + String(o.name == null ? 'fight' : o.name), st = { v: K.SAVE_V, duel: D, seed: seed, char: ch, hpMax: max, hp: Math.max(1, Math.min(max, o.hp == null || isNaN(Number(o.hp)) ? max : Math.round(Number(o.hp)))), at: 0, phase: 'fight', tries: 0, used: { force: 0, wits: 0, words: 0 }, clocks: [], came: [], beast: null, fight: null, fledHere: 0, results: [], fled: 0, log: [], steps: [], end: null, guide: o.guide !== false, seen: Object.assign({}, used.seen),
      usedBy: {}, edge: !!start.adv, looked: true, lastOwn: null, fightOwn: null, powers: true, fights: 'full', pool: {}, uses: {}, ever: {}, here: {}, lend: null, edged: false, rested: false, tithed: 0, fate: null, lastPow: null, winded: false, fought: false, idle: false };
    D.opts = clone(Object.assign({}, o, { rng: undefined, saved: undefined, law: law })); if (law > 2 && w.name && !nw && ch.weapon) D.word = lowerFirst(String(w.name).replace(/^(?:an?|the|your|his|her)\s+/i, '').replace(/[^\w' -]/g, '')).slice(0, 24); D.day = o.day == null ? null : Number(o.day); D.poor = o.purse === 0 || o.purse === false; if (whole(w.bonus)) D.bonus = Math.min(3, whole(w.bonus)); D.sight = /^Greys/.test(ch.people || '') || !!start.sight; D.result = null;
    useUp(st, used, o.luck); if (start.dis) D.dis = 1;
    const list = makeFoes(st, o.foes); if (!list.length) throw new Error('a fight needs somebody to fight'); st.steps.push({ c: 'start', d: [] }); return beginDuel(st, rng, list, start);
  }
  function beginDuel(st, rng, list, start) {
    const D = st.duel, two = list.slice(0, 2); NOW = rng;
    st.fight = { full: 1, round: 1, last: LAST + 6 * Math.max(0, list.length - 2), hp0: st.hp, foe0: two[0].hp, n: 1, adv: false, mods: [], did: {}, helped: 0, rage: 0, foes: two, wait: list.slice(2), tgt: 0, top: 0, ord: [], at: 0, mine: 0, q: 0, blow: null, re: null, deal: null, said: {}, lines: {}, broken: [], lastSaid: '', fresh: 1, words: 0,
      me: { act: 0, max: 3, atk: 0, hits: 0, rolled: 0, rep: {}, hold: 0, hold2: 0, guard: 0, fg: 0, ans: { e: 0, w: 0, v: 0, s: 0, a: 0 }, c: {}, lose: 0, debt: 0, bor: 0, fresh: 0, tired: st.winded ? 1 : 0, hid: '', hs: null, two: 0, minus: 0, moves: 0, still: 1, qc: 0, last: null, carry: 0, empty: 0, drew: 0, cover: 0, high: 0, flat: 0, dis1: D.dis || 0 } };
    K.fillPools(st, 'fight'); const f = F(st), me = f.me, a = f.foes[0], b = f.foes[1]; f.top = b && b.b.Attack > a.b.Attack ? 1 : 0; for (const e of f.foes) e.near = !!start.near;
    if (b) tell(st, 'pair', 0); if (f.wait.length) put(st, 'text', say(st, f.wait.length > 1 ? 'more' : 'more1', 0, { n: cap1(count(f.wait.length)) }), { part: 'full' });
    if (a.hid !== 'hidden' && start.surprise !== 'foe' && start.surprise !== 'me') { tell(st, 'warn', 0, null, man(a) ? a.b.style : a.b.kind); speak(st, 0, 'begin', 0); }
    if (st.char.bare) put(st, 'text', T.bare, { part: 'armour' });
    f.shown = {}; for (const e of f.foes) { const l = lineOf(e, lawOf(st) > 2); if (!f.shown[l.key]) { f.shown[l.key] = 1; put(st, 'num', l.text); } } gfirst(st, 'full_fight', vars(st)); gfirst(st, man(a) ? 'style_' + a.b.style : 'full_kind_' + a.b.kind, vars(st)); f.foes.forEach((e, i) => { if (man(e) && e.b.order && e.dials[2]) tell(st, 'dial_2', i); });
    if (curse(st, 11) && st.idle) costMe(st, 1);
    if (start.surprise === 'foe') for (const e of f.foes) e.hid = 'hidden';
    else if (start.surprise !== 'me' && !man(a) && a.b.kind === 'Ambusher' && !a.hid && !(D.opts.foes[a.from] || {}).seen) {      // it waits unseen: its Stealth against your Sense
      a.near = true; const spec = [{ level: a.b.level, number: a.b.Stealth || 0 }, { level: st.char.level, raised: st.char.curse || 0, number: valueOf(st.char, 'Awareness'), answer: 'Absorb' }], r = rollOff(st, rng, spec[0], spec[1]); putRoll(st, r, The(a), 'Stealth', 'You', 'Sense'); if (r.win === 'attack') a.hid = 'hidden';
    }
    const all = f.foes.map((e, i) => i), dark = all.filter(i => f.foes[i].hid === 'hidden'), open = all.filter(i => dark.indexOf(i) < 0);
    if (start.surprise === 'me') { me.hid = 'hidden'; const q = testSpec(st, 0, 'hide'); me.hs = { d: Math.min(20, Math.max(1, Math.round(Number(start.roll)) || 12)), n: q.spec[0].number, p: st.char.bare ? -BARE : 0 }; for (const e of f.foes) e.hid = ''; f.ord = ['you'].concat(all); tell(st, 'surprise_you', 0); }
    else if (dark.length) { f.ord = dark.concat(['you'], open); tell(st, 'surprise', dark[0]); if (curse(st, 51)) addMine(st, rng, 'Stunned'); }
    else if (curse(st, 33)) { f.ord = all.concat(['you']); tell(st, 'first_foe', 0); }
    else {                                        // each rolls d20 + Agility; equal totals roll again; a beast rolls with its Evade, a person with a bare die
      const sheath = trickIs(st, 'Katana'), m = Math.min(ceilingOf(st.char), valueOf(st.char, 'Agility') + (st.char.agi || 0)) + (sheath ? 5 : 0), roll0 = []; let x, g = 0; do { x = die(st, rng, 20); roll0.length = 0; for (const i of all) roll0.push(die(st, rng, 20)); } while (all.some((i, k) => x + m === roll0[k] + (f.foes[i].b.Evade || 0)) && ++g < 50); const v = (name, what, d, n) => ({ name: name, what: what, dice: [d], die: d, num: n, step: 0, adv: 0, total: d + n }), A = v('You', sheath ? 'Agility, the katana in its sheath' : 'Agility', x, m), before = [], after = [];
      for (const i of all) { const e = f.foes[i], t = e.b.Evade || 0, y = roll0[all.indexOf(i)]; const B = v(The(e), 'who begins', y, t), mine = A.total > B.total; put(st, 'roll', sideText(A) + '. ' + sideText(B) + '. ' + (mine ? 'You begin.' : cap1(pro(e).he) + ' begins.'), { a: A, b: B, win: mine ? 'a' : 'b', why: mine ? 'you begin' : pro(e).he + ' begins', mini: 1 }); (mine ? after : before).push([B.total, i]); }
      const by = l => l.sort((p, q) => q[0] - p[0] || p[1] - q[1]).map(p => p[1]); f.ord = by(before).concat(['you'], by(after)); if (f.ord[0] === 'you') tell(st, 'first_you', 0); else tell(st, 'first_foe', f.ord[0]);
    }
    return run(st, rng);
  }
  function lineOf(e, law3) {                            // the numbers of one foe, on one line; key: the same line is not told twice
    const b = e.b, n = cap1(e.proper ? bare(e) : bare(e).replace(/^(?:second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|last) /, '')); if (!man(e)) return { key: b.kind + b.level + b.size + n, text: n + (n === b.kind ? '' : ', a ' + b.kind) + (b.size ? ', ' + sizeWord(b).toLowerCase() : '') + ', level ' + b.level + ': Attack ' + plus(b.Attack || 0) + ', damage ' + b.damage + ', Absorb ' + (b.Absorb || 0) + ', Evade ' + (b.Evade == null ? 'none' : b.Evade) + ', Nerve ' + (b.Nerve || 0) + ', ' + e.max + ' Health Points.' + (law3 ? ' It wears ' + K.skinOf(b).word + '.' : '') };
    return { key: b.trade + b.level + b.weapon + b.fighter + (law3 ? b.a3.n + b.worn : '') + (e.proper ? n : ''), text: n + (b.trade && b.trade.toLowerCase() !== n.toLowerCase() ? ', ' + b.trade : '') + ', level ' + b.level + ': Attack ' + plus(b.Attack) + ', damage ' + b.damage + ', Absorb ' + b.Absorb + (b.Deflect == null ? '' : ', Deflect ' + b.Deflect) + ', Evade ' + b.Evade + ', Nerve ' + b.Nerve + ', ' + e.max + ' Health Points.' + (law3 ? ' ' + (b.a3.bare ? 'Bare hands' : cap1(b.a3.n.toLowerCase()) + ' (' + b.a3.kinds.join(', ') + ')') + (b.shield ? ' and shield' : '') + ', ' + (b.armour ? 'in ' + b.worn : 'no armour') + '.' : '') };
  }
  function stepIn(st, rng) {                      // whoever waited takes the empty place, unless the sight of the others takes the heart out of them
    const f = F(st), most = alive(st).length ? 2 : 1;
    while (F(st) === f && f.wait.length && alive(st).length < most) {
      const e = f.wait.shift(), i = f.foes.length; e.hid = ''; f.foes.push(e); if (f.foes.some(x => ['down', 'fled', 'yielded', 'taken', 'changed', 'words', 'calmed'].indexOf(x.out) >= 0) && !(man(e) && (e.b.trait === 'Indoctrinated' || e.b.leads))) {
        const spec = [side(st, 'Charisma', scareVal(st), { own: false, dis: e.corner || (man(e) && e.b.bond) }), Object.assign(foeSide(st, i, e.b.Nerve, {}), { answer: 'Absorb' })], q = rollOff(st, rng, spec[0], spec[1]); putRoll(st, q, 'You', man(e) ? 'Charisma, the nerve is tested' : 'Charisma, its nerve is tested', The(e), 'Nerve'); if (q.win === 'attack') { tell(st, 'loses_heart', i); e.out = 'fled'; e.how = 'fled'; continue; }
      }
      e.since = f.ord[f.at] === undefined || f.at === 0 ? undefined : f.round; f.ord.push(i); if (f.foes[f.tgt].out) f.tgt = i; f.stepped = 1; tell(st, 'steps_in', i); const l = lineOf(e, lawOf(st) > 2); if (!f.shown[l.key]) { f.shown[l.key] = 1; put(st, 'num', l.text); }
    }
  }
  function endDuel(st, won, how) {                // the fight is over: what is left of both sides, as plain data
    const f = F(st), D = st.duel, me = f.me, fat = fatigue(st), all = f.foes.concat(f.wait || []), stay = [], q = D.opts.foes || []; if (st.hp <= 0 && how !== 'down') st.hp = me.legs || f.rage ? 1 : st.hp;
    if (me.c.Crippled) stay.push('Crippled'); if (me.c.Weakened) stay.push('Weakened'); if (me.c.Bleeding && how !== 'down' && !won) stay.push('Bleeding'); if (curse(st, 47)) st.winded = true; if (fat > 1) stay.push('Spent'); else if (fat || st.winded) stay.push('Winded');
    const one = e => { const x = { hp: e.hp, out: e.out ? (e.out === 'down' ? 'killed' : e.how && e.out !== 'taken' ? e.how : e.out === 'words' ? 'calmed' : e.out) : '', name: bare(e) }; x.state = STATE[x.out] || 'stands'; for (const k of ['paid', 'promised', 'bargain', 'tells']) if (e[k]) x[k] = true; if (e.fell && e.lost) x.dropped = e.b.arm; return x; };
    const foes = q.map((y, k) => { const l = all.filter(e => e.from === k).map(one), last = l.filter(x => x.out).pop(), still = l.filter(x => !x.out); return l.length < 2 ? Object.assign({ n: l[0] && !l[0].out ? 1 : 0 }, l[0] || { hp: 0, out: '', state: 'falls' }) : { hp: still.length ? still[0].hp : last ? last.hp : 0, out: still.length ? '' : last.out, name: l[0].name, state: still.length ? 'stands' : last.state, n: still.length, each: l }; });
    D.strip = Object.assign(strip(st), { mine: false, act: 0 }); D.result = { won: !!won, how: how, end: how === 'down' ? 'lost' : how === 'I left' ? 'fled' : how === 'I yielded' ? 'given' : how === 'yielded' ? 'yielded' : how === 'calmed' ? 'talked' : foes.some(x => (x.each || [x]).some(y => y.out === 'killed')) ? 'won' : how === 'left' ? 'broken' : 'driven', hp: st.hp, used: usedOf(st), foes: foes, lasting: stay, broken: f.broken.slice(), rounds: f.round }; st.phase = 'end'; st.fight = null; st.beast = null; return st;
  }
  // what was used, in the shape that a world keeps by the day: day.cast, day.m (miracle levels), day.<pool>, day['a <ability>'], long.<pool> (until a long rest), ever.<ability> (once in a game), luck (Fortune Dice spent). A new day empties day, a long rest empties long
  const poolSpan = p => (p === 'luck' ? 'luck' : (PW.POOLS[p] || [])[1] || 'day'), poolKey = p => (p === 'mir' ? 'm' : p), whole = x => Math.max(0, Math.round(Number(x)) || 0), obj = x => (x && typeof x === 'object' ? x : {});
  function usedOf(st) {                           // counted from full, so that a level gained later keeps the count right
    const old = obj((st.duel.opts || {}).used), u = Object.assign({}, old, { day: Object.assign({}, obj(old.day)), long: Object.assign({}, obj(old.long)), ever: Object.assign({}, obj(old.ever)) }), put1 = (o, k, n) => { if (n > 0) o[k] = n; else delete o[k]; };
    for (const p of Object.keys(st.pool)) { const t = poolSpan(p), n = poolMax(st.char, p) - st.pool[p]; if (t === 'fight') continue; if (t === 'luck') put1(u, 'luck', n); else put1(u[t], poolKey(p), n); }
    for (const h of held(st.char)) { if (st.uses[h.id]) u.day['a ' + h.name] = st.uses[h.id]; if (st.ever[h.id]) u.ever[h.name] = st.ever[h.id]; } if (st.uses.ear) u.day['a ear'] = st.uses.ear; put1(u.day, 'tithed', st.tithed || 0);
    u.winded = !!st.winded; u.seen = Object.assign({}, st.seen); return u;
  }
  function useUp(st, used, left) {                // the same, read back at the start of a fight. left: the Fortune Dice that are left, when they are counted so
    const u = obj(used), d = obj(u.day), l = obj(u.long), e = obj(u.ever); K.fillPools(st, 'all');
    for (const p of Object.keys(st.pool)) { const t = poolSpan(p), n = t === 'luck' ? u.luck : t === 'long' ? l[p] : t === 'day' ? d[poolKey(p)] : 0; st.pool[p] = Math.max(0, st.pool[p] - whole(n)); } if (left != null && isFinite(left)) st.pool.luck = Math.min(poolMax(st.char, 'luck'), whole(left));
    for (const h of held(st.char)) { const n = whole(d['a ' + h.name]), g = whole(e[h.name]); if (n) st.uses[h.id] = n; if (g) st.ever[h.id] = g; } if (d['a ear']) st.uses.ear = 1; st.tithed = whole(d.tithed); st.winded = !!u.winded;
  }
  // what a rest gives back: 'breather' (ten minutes), 'dawn' (a new day), 'night' (a new day after a long rest). rng: for the coins of Fortune, one an hour
  function rested(used, char, how, rng) {
    const u = clone(obj(used)); u.winded = false; if (how === 'breather') return u; u.day = {}; if (how === 'night') { u.long = {}; if (u.luck > 0) { for (let h = 0; h < 8 && u.luck > 0; h++) if (typeof rng === 'function' ? rng() >= 0.5 : h % 2) u.luck--; if (!(u.luck > 0)) delete u.luck; } } return u;
  }
  const keyOf = w => (w.go.macro ? w.go.macro : w.go.c === 'luck' ? w.id : w.go.i != null ? w.id + ':' + w.go.i : w.go.r ? w.id : w.id);
  // the costs and the reasons of an ability, without the words of a campaign
  const PLAINER = FOE_WORDS.concat([[/no spirit and no undead holds a zone here/g, 'no spirit and no undead fights here'], [/the road between the zones is not played/g, 'this is no road'], [/it is void against a beast you attack first, and by force you always strike first/g, 'it is void against whoever you attack first'], [/the beasts here use no magic/g, 'nobody here uses magic'], [/^In a full fight: (.)/, (m, c) => c.toUpperCase()], [/ in a full fight(?=:)/g, '']]), plainer = x => (typeof x === 'string' ? K.fightWords(PLAINER.reduce((t, p) => t.replace(p[0], p[1]), x)) : Array.isArray(x) ? x.map(plainer) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).map(k => [k, k === 'text' || k === 'id' || k === 'name' ? x[k] : plainer(x[k])])) : x);
  function viewOf(st, words) {                    // what a page shows of a fight, alone or in a campaign: the same shape for both
    const over = st.phase === 'end', w1 = over ? [] : K.ways(st), p1 = over ? null : K.powers(st), D = st.duel, fight = st.fight && st.fight.full ? strip(st) : D && D.strip ? D.strip : null;
    return { log: st.log, phase: st.phase, over: over, result: D ? clone(D.result) : null, guide: !!st.guide, status: { hp: st.hp, hpMax: st.hpMax, phase: st.phase, fight: fight }, pools: K.pools(st), question: over ? '' : st.phase === 'fate' ? '' : question1(st), advice: over ? '' : K.advice(st), ways: w1.map(w => Object.assign({ key: keyOf(w) }, w)), own: over || st.phase !== 'fight' ? null : K.own(st, words || ''), powers: D && p1 ? plainer(p1) : p1, place: D ? D.place : '',
      round: fight ? fight.round : D && D.result ? D.result.rounds : 0, hp: st.hp, hpMax: st.hpMax, act: fight ? fight.act : 0, max: fight ? fight.max : 3, me: fight ? fight.me : [], waiting: (fight && fight.wait) || 0, weapon: gr(st) ? gr(st).n || K.EMPTY_HAND : '', foes: rowsOf(st, fight), moves: over ? [] : movesOf(st, w1, p1), events: [] };
  }
  function rowsOf(st, fight) {                    // whoever is in the fight now: i = the place in the list that was handed over
    const D = st.duel, f = st.fight && st.fight.full ? st.fight : null; if (!D || !f) return D && D.result ? D.result.foes.map((x, k) => ({ i: k, name: x.name, n: x.n || 0, hp: x.hp, state: x.state, person: !!((D.opts.foes || [])[k] || {}).person })) : [];
    return f.foes.map((e, k) => { const q = (D.opts.foes || [])[e.from] || {}, s = fight.foes[k] || {}; return { i: e.from, k: k, name: bare(e), n: e.out ? 0 : 1, hp: e.hp, hpMax: e.max, near: !!e.near, tgt: k === f.tgt, state: e.out ? STATE[HOW1(e)] || 'leaves' : 'stands', c: s.c || [], person: man(e), she: man(e) ? !!e.b.she : null, words: Array.isArray(q.words) ? q.words : [] }; });
  }
  const HOW1 = e => (e.out === 'down' ? 'killed' : e.how && e.out !== 'taken' ? e.how : e.out === 'words' ? 'calmed' : e.out);
  const VERB = { all: 'strike', attack: 'strike', strike: 'strike', head: 'aim', arm: 'aim', leg: 'aim', disarm: 'disarm', guard: 'guard', yield: 'threaten', scare: 'threaten', talk: 'talk', pay: 'pay', name: 'talk', flee: 'flee', away: 'back', hide: 'hide', grapple: 'grapple', give: 'surrender', close: 'go', sense: 'look', Absorb: 'block', Deflect: 'block', Evade: 'dodge', brace: 'block', end: 'wait', hold: 'wait', deal: 'accept', nodeal: 'refuse', use: 'cast', own: 'own' }, RISK = { strike: 3, aim: 3, disarm: 3, grapple: 3, cast: 2, flee: 1, surrender: 1, talk: 1, pay: 1, accept: 0, look: 1 };
  function movesOf(st, w1, p1) {                          // every choice as a move of the world: a short phrase, a second line, the chance
    const one = x => { const v = VERB[x.go && x.go.macro ? 'all' : x.id] || 'do', c = x.chance; return { id: keyOf(x), verb: v, label: lowerFirst(x.act || x.name), detail: x.label || '', odds: c ? Math.round(1000 * c.win / c.of) / 1000 : null, risk: RISK[v] == null ? 2 : RISK[v], more: !!x.more }; }, l = (w1 || K.ways(st)).map(one), pw = st.phase === 'fight' ? p1 || K.powers(st) : null;
    if (pw) for (const x of plainer(pw.items.filter(y => y.ok))) l.push({ id: 'use:' + x.id, verb: 'cast', label: 'use ' + x.name, detail: x.cost || x.does || '', odds: x.chance ? Math.round(1000 * x.chance.win / x.chance.of) / 1000 : null, risk: 2, more: true, ability: x.name }); return l;
  }
  const question1 = st => (st.fight ? question(st) : '');
  function goOf(st, id, words) {                  // a choice by its key, an ability as 'use:<id>' or 'quick:<id>', your own move as 'own' with your words, or a step as it is kept
    if (id && typeof id === 'object') return id; id = String(id); if (id === 'own') { const w = words && typeof words === 'object' ? words : { text: words }, o = K.own(st, String(w.text || w.t || '')); if (!o) throw new Error('not now: answer first'); const m = { c: 'own', t: String(w.text || w.t || ''), s: w.score || w.s || o.best }; if (w.big) m.big = 1; return m; }
    if (/^use:/.test(id)) return { c: 'use', a: id.slice(4) }; if (/^quick:/.test(id)) { const h = held(st.char).find(x => x.id === id.slice(6)); return { c: 'use', a: id.slice(6), q: h && oneHand(st, h) ? 2 : 1 }; } const w = K.ways(st).find(x => keyOf(x) === id) || K.ways(st).find(x => x.id === id); if (!w) throw new Error('you cannot do that now'); return w.go;
  }
  // the plain verbs of a world: strike means close in and strike until the turn ends, and so on. null: it is no such verb, or it is the key of a choice
  const PLAIN = { strike: ['all', 'attack', 'close', 'sense', 'end'], shoot: ['all', 'attack', 'close', 'sense', 'end'], aim: ['head', 'all', 'attack', 'close', 'sense', 'end'], guard: ['guard', 'end'], dodge: ['guard', 'end'], block: ['guard', 'end'], resist: ['guard', 'end'], wait: ['end'], threaten: ['yield', 'scare'], insult: ['yield', 'scare'], persuade: ['talk'], ask: ['talk'], calm: ['talk'], promise: ['talk'], bribe: ['pay'], buy: ['pay'], run: ['flee'], leave: ['flee'], back: ['away', 'flee'], surrender: ['give'], look: ['sense'], accept: ['deal'], refuse: ['nodeal'], talk: ['talk'], pay: ['pay'], flee: ['flee', 'away'], hide: ['hide'], grapple: ['grapple'], disarm: ['disarm'], struggle: ['free'], free: ['free'] };
  function verbGo(st, id) {
    const w = K.ways(st), has1 = k => w.find(x => keyOf(x) === k) || w.find(x => x.id === k); if (has1(id) && !(id === 'strike' && st.phase === 'fight')) return null; const l = PLAIN[id]; if (!l) return null; if (st.phase !== 'fight' && st.phase !== 'deal') return null;
    for (const k of l) { const x = has1(k); if (x) return x.go; } if (/^(talk|pay|threaten|insult|persuade|ask|calm|promise|bribe|buy)$/.test(id) && st.phase === 'fight') throw new Error('that door is shut until something changes'); throw new Error('you cannot do that now');
  }
  function eventsOf(st, from, was) {              // the new lines of the tale as plain events: who, whom, the roll, what it cost, and the words
    const D = st.duel, out = [], hp = Object.assign({}, was.hp), nameOf = {}, all = (st.fight ? st.fight.foes : []).concat(was.foes); for (const e of all) nameOf[The(e)] = e; let ev = null, base = null, asked = ''; const whoIs = s => (s.name === 'You' ? 'you' : nameOf[s.name] ? nameOf[s.name].from : null), open = x => { ev = Object.assign({ who: 'you', whom: null, verb: 'move', how: null, roll: null, out: null, n: 0, text: '' }, x); out.push(ev); if (ev.verb !== 'say') base = ev; };
    for (const e of st.log.slice(from)) {
      if (e.k === 'you') { ev = null; asked = /^(?:Call on|Frighten|Roar)/.test(e.t) ? 'threaten' : /^Offer a word|^Talk to/.test(e.t) ? 'talk' : /^Offer/.test(e.t) ? 'pay' : ''; continue; } if (e.k === 'guide' || e.k === 'ask') continue;
      if (e.k === 'roll' && e.a && e.b) {
        const a = whoIs(e.a), b = whoIs(e.b), blow = /^Attack/.test(e.a.what) || (a === 'you' && !/Charisma|Mind and|Awareness$|nerve/.test(e.a.what)), m = e.a.total - e.b.total, win = e.win === 'a';
        open({ who: a, whom: b, verb: /nerve is tested/.test(e.a.what) ? 'threaten' : /leader/.test(e.a.what) ? 'order' : /Charisma/.test(e.a.what) ? asked || 'talk' : /Stealth|Mind and|hiding/.test(e.a.what) ? 'hide' : e.b.what === 'who begins' ? 'begin' : /Sense|Awareness/.test(e.a.what) ? 'look' : /Nerve/.test(e.a.what) ? 'steady' : blow ? 'strike' : 'roll', how: win ? 'hit' : 'miss', roll: { me: e.a.dice.slice(), mine: e.a.total, num: e.a.num, them: e.b.dice.slice(), theirs: e.b.total, tnum: e.b.num, win: win, by: m, adv: e.a.adv, step: e.a.step, nat: e.a.die === 20 ? 20 : e.a.die === 1 ? 1 : null, vs: 'person' }, out: win ? (m >= OPEN ? 'win10' : 'win') : m === 0 ? 'tie' : m <= -OPEN ? 'loss10' : 'loss' }); continue;
      }
      if (e.k === 'num') { const m = /(?:^|[.] |, )([^.,:=]+): (\d+) of (\d+)/.exec(e.t); if (m) { const k = m[1] === 'You' ? 'you' : m[1], left = Number(m[2]); if (base && hp[k] != null && hp[k] > left) { base.n = hp[k] - left; base.left = left; base.max = Number(m[3]); } hp[k] = left; } continue; }
      if (!ev || e.part === 'speech') open(e.part === 'speech' ? { who: (all.find(y => bare(y) === e.who) || { from: null }).from, verb: 'say' } : {}); ev.text += (ev.text ? ' ' : '') + e.t; if (e.part === 'speech') ev = null;
    }
    for (const y of was.foes) if (y.out && !was.out[y.key]) { const last = out.slice().reverse().find(z => z.whom === y.from || z.who === y.from); if (last && !last.end) { last.end = STATE[HOW1(y)] || 'leaves'; last.fell = 1; } } return out;
  }
  const settleAll = (d, rng) => { if (d.state.duel.opts.auto) answerAll(d.state, rng); return d; }, answerAll = (st, rng) => { let a, n = 0; while (st.phase !== 'end' && n++ < 200 && (a = autoStep(st))) K.act(st, a, rng); };      // opts.auto: the blows are answered for the player, each with its own dice
  function wrap(st, rng) {
    return {
      state: st, view: words => viewOf(st, words), get over() { return st.phase === 'end'; }, get result() { return clone(st.duel.result); },
      act(id, words) {                            // one step; when it cannot be done, an error says why and nothing has changed
        if (st.phase === 'end') throw new Error('the fight is over'); const was = JSON.stringify(st), f = st.fight, all = f ? f.foes.concat(f.wait || []) : [], from = st.log.length, mark = { foes: all, out: all.map(e => e.out), hp: { you: st.hp } }; all.forEach((e, k) => { e.key = k; mark.hp[cap1(bare(e))] = e.hp; }); let m = null, no = '';
        if (typeof id === 'string' && PLAIN[id] && !K.ways(st).some(x => keyOf(x) === id && !(id === 'strike' && st.phase === 'fight'))) {      // a plain verb never fails: a blow that waits is answered first, and a shut door is said
          const meets = st.phase === 'answer' && /^(guard|dodge|block|resist)$/.test(id); if (meets) m = id === 'dodge' && K.ways(st).some(x => x.id === 'Evade') ? { c: 'f', a: 'Evade' } : autoStep(st);
          else { if (st.phase === 'answer' || st.phase === 'react') answerAll(st, rng); if (st.phase === 'fight' || st.phase === 'deal') try { m = verbGo(st, id); } catch (x) { no = x.message; } }
        } else try { m = goOf(st, id, words); } catch (x) { for (const e of all) delete e.key; throw x; }
        try { if (m) K.act(st, m, rng); if (st.duel.opts.auto) answerAll(st, rng); } catch (x) { const old = JSON.parse(was); for (const k of Object.keys(st)) delete st[k]; Object.assign(st, old); if (x && x.message) x.message = K.fightWords(x.message); throw x; } const v = viewOf(st); v.events = eventsOf(st, from, mark); if (no) v.refused = no; for (const e of all) delete e.key; return v;
      },
      moves: () => (st.phase === 'end' ? [] : movesOf(st)),
      own: words => (st.phase === 'fight' ? K.own(st, words || '') : null), auto: () => autoStep(st), plan: () => (st.phase === 'end' ? null : st.phase === 'fate' ? { go: K.ways(st)[0].go, kind: 'luck', v: {} } : plan(st)), setGuide(on) { st.guide = !!on; return this; }, save: () => clone({ v: K.SAVE_V, duel: 1, state: st }), export: () => clone({ v: K.SAVE_V, duel: 1, opts: st.duel.opts, steps: st.steps })
    };
  }
  const plainRng = r => (typeof r === 'function' ? r : Math.random);
  function duelMaker(opts) { const rng = plainRng(opts && opts.rng); return opts && opts.saved ? duelMaker.load(opts.saved, rng) : settleAll(wrap(newDuel(opts, rng), rng), rng); }
  duelMaker.load = (data, rng) => { const d = typeof data === 'string' ? JSON.parse(data) : clone(data); if (!d || d.duel !== 1 || !d.state || !d.state.duel || !Array.isArray(d.state.steps) || d.v !== K.SAVE_V) throw new Error('this is not a saved fight of this version'); return wrap(d.state, plainRng(rng)); };
  duelMaker.replay = (data, rng) => {            // the same fight again from its options and its dice
    const d = typeof data === 'string' ? JSON.parse(data) : clone(data), o = d && (d.opts || (d.state && d.state.duel.opts)), steps = d && (d.steps || (d.state && d.state.steps)); if (!o || !Array.isArray(steps) || !steps.length) throw new Error('this is not a saved fight'); const none = () => { throw new Error('the saved dice run out'); };
    const st = K.withDice(steps[0].d, () => newDuel(o, none)); for (const x of steps.slice(1)) K.withDice(x.d, () => K.act(st, x, none)); return wrap(st, plainRng(rng));
  };
  duelMaker.chance = opts => {                    // the chance to come out on top, before the first blow: from what a careful player would need and what the others deal
    let a = 41; const d = wrap(newDuel(Object.assign({}, opts, { rng: undefined, saved: undefined, auto: false, guide: false }), () => ((a = (a * 7 + 3) % 97) / 97)), () => 0.5), st = d.state; let g = 0; while (st.phase !== 'end' && st.phase !== 'fight' && g++ < 60) K.act(st, autoStep(st) || K.ways(st)[0].go, () => 0.5);
    if (st.phase === 'end') return st.duel.result.won ? 0.95 : 0.05; plan(st); const f = F(st), up = alive(st).reduce((n, i) => n + f.foes[i].hp, 0), all = up + f.wait.reduce((n, e) => n + e.hp, 0), e = f.foes[f.tgt], die1 = Math.max(0.2, WEIGH.die), ease = Math.max(0.02, roundOf(st, f.tgt, man(e) ? 'yield' : 'scare')), many = alive(st).length + f.wait.length;
    // two roads: to wear them down, or to take the heart out of each; the numbers were fitted to some thousand fights of the plan of the Guide
    const blows = 1 / (1 + Math.pow(0.8 * WEIGH.kill * all / Math.max(1, up) / die1, 2.6)), words1 = 1 / (1 + Math.pow(0.55 * many * (man(e) && !e.b.fighter ? 1 : 1.6) / ease / die1, 1.2)), p = 1 - (1 - blows) * (1 - words1); return Math.round(Math.max(0.03, Math.min(0.97, p)) * 100) / 100;
  };
  duelMaker.rest = rested; duelMaker.used = () => ({ day: {}, long: {}, ever: {} }); duelMaker.view = viewOf;
  // the same fight for a world that counts in other words: result.how is then 'won', 'driven', 'yielded', 'talked', 'broken', 'lost', 'fled' (you ran) or 'given' (you gave up)
  duelMaker.plain = o => { const d = duelMaker(o); return { state: d.state, view: w => d.view(w), moves: () => d.moves(), act: (id, w) => d.act(id, w), own: w => d.own(w), auto: () => d.auto(), plan: () => d.plan(), save: () => d.save(), export: () => d.export(), setGuide(on) { d.setGuide(on); return this; }, get over() { return d.over; }, get result() { const x = d.result; return x && Object.assign({}, x, { how: x.end, told: x.how }); } }; }; duelMaker.plain.chance = duelMaker.chance;
  const resolve = (st, rng, c, r) => (NOW = rng, {  fblow: blowDone, answer: answerDone, fspell: spellDone, ftrick: trickDone, ftest: testDone, fown: ownDone }[c.k](st, rng, c, r));
  return { meets: meets, pommelSpec: pommelSpec, duel: duelMaker, viewOf: viewOf, mkPerson: mkPerson, dial: dial, agenda: agenda, foeAnswer: foeAnswer, answerSide: answerSide, foeDamage: foeDamage, begin: begin, act: act, ways: ways, own: own, item: item, whyNot: whyNot, advice: advice, plan: plan, autoStep: autoStep, question: question, strip: strip, resolve: resolve, sizedOf: sizedOf, secondOf: secondOf, foeLine: foeLine, costOf: costOf, blowSpec: blowSpec, foeBlowSpec: foeBlowSpec, myAnswers: myAnswers, testSpec: testSpec, castSpec: castSpec, fatigue: fatigue, LAST: LAST };
}
root.PLAYFIGHT3MC = { make: make, FULL_SIMPLIFIES: FULL_SIMPLIFIES, DUEL_SIMPLIFIES: DUEL_SIMPLIFIES, LAST: LAST };
if (typeof module !== 'undefined') module.exports = root.PLAYFIGHT3MC;
})(typeof window !== 'undefined' ? window : globalThis);
