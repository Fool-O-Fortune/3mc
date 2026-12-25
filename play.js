/* 3MC - play solo: a first game master made from a seed. Pure game logic, no page needed.
   Needs SEED3MC, CAMPAIGN3MC, CAMPAIGN_DATA, RULES3MC, Roll3MC, PLAYTEXT3MC (Engine3MC, PLAYGUIDE3MC, ABILITIES3MC, PLAYPOWERS3MC, PLAYFIGHT3MC and CURSES3MC are optional).
   Every game number is read from the rules data or from the campaign of the seed.
   What is simplified is listed in SIMPLIFIES, and shown on the page.
   A game = the seed + the character + the steps (each choice with the dice it rolled; an own move also keeps its words and its score, a first look its score, an ability its name).
   A game begun with the mark 'powers' plays what the character is: main Aspect, build types, weapon, abilities, Fortune Dice and rest. A game without it keeps the earlier rules.
   A game that holds the mark fights: 'full' plays its fights turn by turn (play_fight.js); every other game keeps one choice a round.
   A game also keeps how many languages its place names were drawn from, so a longer list never renames the places of a game begun earlier.
   The Guide (on or off) explains and counts; it never changes a roll or the game. */
(function (root) {
'use strict';
const SAVE_V = 1;
const WAYS = ['force', 'wits', 'words'];
const WAY_NAME = { force: 'By force', wits: 'By wits', words: 'By words' };
const WAY_SCORES = { force: ['Strength', 'Agility'], wits: ['Awareness', 'Insight'], words: ['Charisma'] };
const ACTS = ['attack', 'guard', 'flee'];
const FIRST = ['Charisma', 'Conviction'];                          // the two scores a place can be met with, on sight
const OWN_MAX = 140;                                            // the longest text of a move of the player's own
const FIRST_TONGUES = 9, LATER_BLOCKED = ['Abe', 'Abdu', 'Abbad', 'Ide'];      // the languages of the first games, and the names blocked only since the list grew
const FAMILY = { Body: 'force', Mind: 'wits', Spirit: 'words' };  // what an own move counts with, for the ending and the catalyst
const EMPTY = 'Write what you do first, in a few words.';
const ENDINGS = ['triumph', 'revelation', 'sacrifice', 'defeat', 'escape', 'transformation', 'negotiation', 'uncertain survival'];
const SIMPLIFIES = [
  'Two kinds of fight. Quick: one choice a round. Full: turn by turn, three actions a turn, by the rules of the rulebook; its own list stands below. A new game begins with the kind you chose on this page, and you can change it at any moment outside a fight. A game begun before full fights existed stays quick until you change it. The lines here that speak of a round are for the quick fight.',
  'Armour worn without its Proficiency still protects. In a fight it takes 5 from your attacks, your Evade and your hiding, once, however many pieces you wear. The other ways past an obstacle do not count it.',
  'A bolt, which is a point spell that strikes the body, is answered by Evade. In a full fight a damage spell may be cast with one hand for one action, its dice one step smaller, and Lay on Hands on yourself costs two. A game begun before these rules plays on by the ones it began with.',
  'One character, alone: no party and no World Master at the table. The seed tells the campaign, the dice decide.',
  'The zones take the level of your character, through the level setting of the campaign generator. The campaign page shows the same zones at level 1.',
  'The five encounters walk the zone cards in order. With fewer than five zones the road comes back to the first ones, and their clocks keep their ticks.',
  'These lines are for games begun now. A game begun before abilities were played keeps the earlier rules to its end, and one begun before weapons had names keeps its weapon class and its earlier dice.',
  'An obstacle is one roll: your d20 + one Ability Score, with your main Aspect when the score belongs to it, held to the ceiling of your level, against the d20 of the zone + the ceiling of its level. You act and the zone answers, so a tie goes to the zone.',
  'Which score: by force, where there is nothing to fight, Strength or Agility, whichever is higher; by wits, Awareness or Insight, whichever is higher; by words, Charisma. A fight rolls the attack of your weapon instead.',
  'Build types: a point adds 1 to the rolls it names, and only where the words of the deed plainly are that roll. For the three ways the game reads its own words (to talk or to rally is Persuasive, to bluff is Deceptive, to face down or to shout is Intimidating); for a move of your own it reads yours (climb, jump or swim: Calisthenics; lift, push or pull: Powerlift; hide, sneak or creep: Subterfuge). The button says which. Reflex is always in your Evade. Accuracy cancels aiming penalties, and nothing is aimed here. Destiny is not played.',
  'Three tries at each obstacle. A score used again in the same encounter follows the repeat rule (second use: 5 less; third use: 5 less and a disadvantage die). After a third loss the objective is lost and the tale moves on.',
  'Your own move: the game does not judge your words, it only tells them back. It reads the score you chose: d20 + that number, held to the ceiling of your level, against the ground, like the other ways. It uses one of the three tries. It adds no tick by itself; a clean win takes one tick off, a loss adds one.',
  'The repeat rule goes by the score: the same score used again in the same encounter is a repeat, whether one of the three ways used it or a move of your own. An Aspect rolls with its own number; the Aspects are in the list only when the data of your character holds them (a quick character has none). An Aspect is never added to itself.',
  'For the ending and for the catalyst, a move made with Body or a Body score (Agility, Stamina, Strength) counts with force, with Mind or a Mind score (Awareness, Insight, Resilience) with wits, with Spirit or a Spirit score (Charisma, Conviction, Fortune) with words.',
  'Your own move in a fight is your whole round: your score against the better answer of the beast. Won, the beast does not strike that round and your next blow in this fight has an advantage die; a clean win gives the same. Lost, the beast strikes as in a normal round. The fight counts as one use of the score you strike with, and the number your blows roll with is set when the fight begins.',
  'Look around: once an encounter, outside a fight, Awareness against the ground. It is no try, and the repeat rule leaves it out. Won, your next roll in the encounter has an advantage die (an answer to a blow counts as a roll) and one true thing is told. Lost, one tick. An advantage die and a disadvantage die cancel.',
  'Allure, how a place takes you on sight: once for each zone, the first time you enter it, before the ways. The place rolls d20 + the ceiling of its level + up to 5 for the Sense of its tenant, never above 25; the tenant is the first beast on the card of the zone. You roll d20 + Charisma or Conviction, as you choose, held to your ceiling, + what your outfit adds. You must beat it: a tie is a loss. The main Aspect is added when the score belongs to it, as on the sheet. A Fortune Die is not offered on this roll.',
  'What Allure does here: a welcome tells you that the rumour of the zone is wrong; by 10 or more, or on a natural 20, you are admired and a helper also gives your next roll in the encounter an advantage die (a look around neither uses it nor adds a second one). A loss makes you a stranger: told, not played. A loss by 10 or more is an affront: one tick, and what the beast does to the rude is told, not played. To slip in unseen rolls nothing and changes nothing. None of it costs a try.',
  'At home, an advantage die on that roll: when the people of your character are the people of the campaign. A character without a people has no home and is no wonder. Out of place, a disadvantage die, is the call of a World Master and is not played.',
  'A wonder: when your people are not among the peoples of the era of the campaign. In an era where every people lives, nobody is a wonder. There is no middle result: you are admired, or your nerve is tested first, d20 + Charisma (held to your ceiling) against d20 + the Nerve of the tenant, and a tie is a loss. Won, the tenant flees, hides or kneels and no tick comes; it is back for the encounter. Lost, it is an affront. A natural 1, and a natural 20 in the nerve test, have no rule of their own here.',
  'The outfit: what your armour, your shield and their material add to Allure, 5 at most, read from the data of your character. A closed helm is taken off at the door, so it does not count; that is told, and it changes nothing in a fight. A quick character, the plain default, and a character kept without that data add 0.',
  'The sizes of the beasts are shown on the campaign page and played in a full fight only: in a quick one a beast has the damage and the Health Points of its kind and level.',
  'The clock: a loss adds a tick, choosing force adds a tick, fleeing adds a tick; a clean win (by 10 or more) by wits, by words or by a move of your own takes one off. While a clock is full, your rolls in that zone use a disadvantage die. "The zone moves one step worse" is told, not played.',
  'By force means a fight with the first beast on the card of the zone, with its numbers as the campaign gives them. In a quick fight one beast at a time: "in number", the second tenant and the trick of the beast are not played.',
  'In a quick fight a round is one choice, not three actions: Attack, Guard or Flee. Guard: the blow of the beast that round rolls with a disadvantage die. The beast answers with the better of its Absorb and Evade. You answer with the better of Evade (Agility, your main Aspect, Reflex, your shield, your weapon) and Absorb (the armour on your body, your shield, your weapon). Deflect and aimed blows are not played, so Firm Guard, Wall of Steel and Turn the Blade are not either.',
  'Your blow rolls d20 + Agility with every weapon, except an Ultra weapon, which rolls with Strength; a Mechanical weapon adds Mind. The Proficiency adds its point to hit, and its points of Absorb and Evade to your answers. The Agility that your armour costs you counts on the attack too.',
  'Your weapon has a name, its own numbers, its kinds of blow and one trick, all from the table of the rulebook. A sheet that names none gets the plain one of its class; you may change it before a game and between two scenes, for any weapon of a class you are trained in. An Arcane or a Divine weapon takes the shape of one whose class you could learn.',
  'Your damage: the die of the weapon with your Proficiency and your ranks of Mastery, plus the scores that its class adds; an unarmed blow is d4 \u2212 1, and a crossbow, a pistol, a long gun and a hand-cannon add no score. It never adds the number of the attack roll. A weapon for one hand or two goes in two hands when you hold no shield and no second blade. From level 10 the dice are rolled twice, from 20 three times, at 30 four times, for you, for beasts and for people; what is added is added once. Better work is met with the levels, as the sheet counts it for armour: 1 more from level 10, 2 from 20, 3 at 30. A critical hit is not played in a quick fight.',
  'The four kinds of blow: Slash climbs one step of the ladder of dice on fur, cloth and Light armour, Chop two on hide and Medium armour, Crush three on shell and Heavy armour, Pierce two on an opening. This game says what a beast wears by its kind: a Prowler and a Scavenger fur, a Charger and a Herbivore hide, a Juggernaut and an Ambusher shell. When a weapon has more than one kind, the one that bites best is named for you. In a quick fight an opening is the first round, and every round with a beast that runs in and out; the trick of the weapon is for full fights, except the dice of a mace and the momentum of a flowing weapon.',
  'Second Strike and Third Strike are not played in a quick fight, because a round is one choice. Dual Wield is: the second blade adds its die if the same roll would still win at 5 less.',
  'Your abilities: each one of the rulebook has one effect here, chosen by reading its text. A strike or a spell with its own dice is your round in a fight, or begins one. Healing gives back what its text says, to you, though many texts say an ally. A shield, a stance or a bonus holds for the next roll it serves or for the fight. A sure thing holds the task without a roll. An edge is an advantage die. The rest is grey in the list, with the reason.',
  'An edge is the call of a World Master: where a text helps but names no number that this game can play, it gives one advantage die on your next roll with a fitting score, one edge in each encounter.',
  'A sure thing is taken only where the text says that the thing simply happens, and only at the tasks it fits: to pass unseen or through a wall at a Recovery or an Escape, to be told what happened at an Investigation, to keep a door shut at a Protection. It counts with force, wits or words by its kind: spells with wits, miracles with words, a class ability by the Aspect of its class. It is never a clean win.',
  'Costs: your casts a day are your Awareness, and a spell is always cast at the highest Spell Level you have, your Insight, never above 10, with both hands (in a full fight you may choose one hand). Your miracle levels a day are three times your Conviction; a word that takes any number of levels spends as many as your Conviction. An ability with a pool of its class spends that pool. \u201cOnce an hour\u201d is played as once an encounter. Concentration, distance, components and Standing are not counted; the price of an ability is played only where it is Health Points, a pool or a die.',
  'In a quick fight, an ability that takes one action, a reaction or none goes with your round, one a round; one that takes two actions or more is your round, and the beast strikes after it. A creature that loses an action or is bound strikes with a disadvantage die; one that is stunned, held or calmed does not strike. A step of +5 or \u22125 counts once on a roll.',
  'What a beast answers with: its Nerve stands for Resilience, Conviction and will, its Attack for Strength. An attack of the mind meets the better of its Nerve and its Sense. An attack with a miracle rolls your Conviction.',
  'A rage lasts the whole of a quick fight. Its tier is the number of rage abilities you hold. The limits on guarding, and the weariness after it, are not played.',
  'A Fortune Die: one for each point of Luck. After a lost roll of yours the game stops before it tells what came of it, and you may roll your d20 again with an advantage die; the other side keeps its die. One die a roll. Lucky Monkey, Loom of the World and All In are sure things, once each time they are paid for. Destiny uses are not played.',
  'Rest: between two encounters you may go on, take a breather (10 + Stamina Health Points, once between two nights) or sleep (half your full Health Points, rounded up, and every pool). A night adds a tick to the clock of the zone ahead, because you sleep at its edge. Eight coins, one an hour, may bring spent Fortune Dice back. Nobody attacks you in the night.',
  'A quick fight stops before fatigue would begin. If both still stand, the one that lost the larger share of its Health Points gives ground; on equal shares it is you.',
  'Fleeing always works and costs a tick. In a quick fight the beast takes no parting blow.',
  'A curse: its rank raises your ceiling by 1, 2 or 3. A curse named with a World Master gives its Ability Points, and what it takes is not played. One of the sixty-four has its boon and its bane played where the text gives a number or a die that this game rolls; the list of your abilities says which, and why not. What names a fight is played in a full fight only. Where a boon names no cost in actions it costs none.',
  'At 0 Health Points the game ends, unless an ability keeps you standing; the count of the dying is not played. A beast beaten in a zone is not remembered if the road comes back.',
  'The quick character: the score points of its level, from the budget table, shared between its three best scores. Aspects are not checked. It carries the strongest weapon those scores can hold by the weapon table, and no armour. It has no main Aspect, no build types and no abilities, and its weapon follows the same rules.',
  'The names of the places come from a list of old languages. A game keeps how long that list was when it began, so its places keep their names; a link with a seed begins a new game, with the list as it is now.',
  'The signs are told with the beast that leaves them. One rumour is told in a game, and shown false after the first try in its zone or by a look around that wins. The safe square is told when you are hurt, when the clock warns or when a look around finds it. None of them changes a roll.',
  'The catalyst of the campaign enters as an event at the start of an encounter: after the same way has won two encounters running, or at the fourth encounter at the latest. It is told, not played.',
  'The telling is written from the campaign of the seed: its names, its places and its history only. A value of the tables of the World Master is told as something seen, never recited. Where a table gives a list of examples for a ground, one is chosen for the zone. An era is named, never described. By words, you speak to "the locals" or face the beast down.',
  'The ending is one of eight, chosen by the stated rules below from what you did.'
];
const ENDING_RULES = [
  'Health Points at 0: sacrifice if three or more objectives were held, otherwise defeat.',
  'Alive with fewer than two objectives held: escape if you ever fled, otherwise defeat.',
  'The last encounter lost: escape if you fled in it, otherwise uncertain survival.',
  'The last encounter won, and a clock filled along the way: transformation.',
  'The last encounter won, and Health Points below half: sacrifice.',
  'Three or more objectives held: triumph if force won the most, revelation if wits did, negotiation if words did (a move of your own counts with force, wits or words by its score). A tie goes to the latest of the tied ways.',
  'Otherwise: uncertain survival.'
];
const GUIDE_RULES = [
  'In a full fight it gives the exact chance of every attack, every answer, every word and every ability that rolls, and one advice at a time: heal below half, bind a wound, stand up, break free, talk or frighten when that looks shorter than killing, flee when you are nearly down and it is not, a way without blows where its kind has one, otherwise the spell or the blow that does the most, then Guard. On the small buttons a chance is rounded to two decimals.',
  'The Guide can be switched on and off at any moment. It never changes a roll or the game: the same seed, the same choices and the same dice give the same game with it or without it.',
  'Its chances are exact, not estimates: every pair of dice is counted with the rule of the roll itself (natural 1, natural 20, ties, the repeat rule, and the lower of two dice when the clock is full). A chance that two decimals cannot say exactly is followed by its count.',
  'Past an obstacle it names the better chance between wits and words. Force is a fight, several rolls and several choices, so it has no single chance: the Guide gives the chance of each blow, warns when the hardest blow of the beast would take all your Health Points, and reminds you of the tick when the clock is at two or more.',
  'When a place first sees you, it gives for each of the two scores the exact chance to be welcome or better, to be admired and to give an affront; for a wonder the nerve test is counted in. It names the score with the better chance to be welcome (then the smaller chance of an affront), or says to slip in unseen when an affront is likelier than a welcome.',
  'In a fight it says: Flee when the hardest blow of the beast would take all the Health Points you have left; Guard in the last round when you are ahead; otherwise Attack.',
  'For a move of your own it gives the exact chance of the score chosen in the list, and names the score with the best chance. For a look around it gives the exact chance to win. An advantage die is counted in every chance it touches.',
  'For an ability that rolls it gives the exact chance, with everything that is in force. It names a sure thing when you hold one that fits, healing when you are below half, and in a fight a spell or a strike that does more than your blow on the average, with the misses counted. After a lost roll it gives the exact chance of a Fortune Die. On the road it says: sleep below half your Health Points, take a breather when you are hurt, otherwise go on.',
  'It explains a rule the first time it shows, once a game, and after each roll it says what you needed on the die.'
];

function make(dep) {
  const S = dep.seed, CG = dep.campaign, DATA = dep.data, R = dep.rules, T = dep.text, G = dep.guide || {};
  const C = R.core, X = dep.roll.make(R, Math.random);
  const PW = dep.powers && dep.powers.magic ? dep.powers : null;  // what each ability does here; without that file no game plays abilities
  let FF = null;                                                // the full fight, made at the end when its file is there
  const CUT = (dep.curses && PW && PW.CURSES) || null;            // what is played of each of the sixty-four curses
  let EN = null; try { EN = dep.engine ? dep.engine.make(R) : null; } catch (e) { EN = null; }
  const W1 = C.weapons_before || C.weapons;                     // the weapon table of the first two versions of this game: their games go on with it, and so do the games with friends
  const AR = dep.weapons && dep.weapons.classes && dep.weapons.byName && Array.isArray(dep.weapons.ladder) ? dep.weapons : null;      // the weapons of the rulebook by name: their numbers, their kinds of blow, the level die. Without that file a new game keeps the plain classes
  const SCORES = C.ability_scores.list, ASPECTS = (C.aspects && C.aspects.list) || [], BY_ASPECT = C.ability_scores.by_aspect || {};
  const famOf = name => FAMILY[ASPECTS.indexOf(name) >= 0 ? name : ASPECTS.find(a => (BY_ASPECT[a] || []).indexOf(name) >= 0)] || 'wits';
  const OPEN = (C.open && C.open.margin) || 10;                 // a win by this much is a clean win
  const TRIES = WAYS.length;                                    // one try for each way
  const fat = /round\s+(\d+)/i.exec((C.turn && C.turn.fatigue) || '');
  const ROUNDS = Math.max(1, (fat ? Number(fat[1]) : 6) - 1);   // a fight stops before the round where fatigue begins
  const WARN_AT = 2;                                            // the zone card: a warning at two ticks
  const SCORE_CAP = (C.ability_cap && C.ability_cap.max_bonus) || 10;
  const TOTAL = (C.core_roll && C.core_roll.max_total) || 33;   // no total reads above this
  const AL = (EN && EN.ALLURE) || { outfit: 5, tenant: 5, top: 25 };   // Allure: the most an outfit adds, the most the tenant adds, the most a place can total
  const ceiling = lv => X.ceiling(lv);
  const ceilingOf = ch => ceiling(ch.level) + (ch.curse || 0);  // a curse raises the ceiling for good, by its rank
  const MOST = Math.max(0, ...Object.values(DATA.peoples || {}).map(e => ((e && e.peoples) || []).length));   // the era where every people of the game lives has this many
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

  // the words of an own move: kept as written, on one line (line breaks, control and direction marks become spaces); '' when there is nothing to read
  function ownText(t) {
    const s = String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]/g, ' ').trim();
    return /[^\s\u200b-\u200f\u2060\ufe00-\ufe0f\ufeff]/.test(s) ? s : '';
  }
  const quoted = (t, stop) => '\u201c' + t + '\u201d' + (stop && !/[.!?\u2026]$/.test(t) ? '.' : '');
  const fits = t => t.length <= 60;                              // short enough to be said again in a later sentence

  // ---------- the campaign of a seed, at the level of the character
  let lastKey = null, lastCamp = null, draws = {};
  // the sizes of the beasts are not played here: the campaign is made without them, so a beast keeps the damage and the Health Points of its kind
  const PLAIN = Object.assign({}, DATA);
  if (DATA.tables && DATA.tables.beasts && DATA.tables.beasts.sizes) { PLAIN.tables = Object.assign({}, DATA.tables, { beasts: Object.assign({}, DATA.tables.beasts) }); delete PLAIN.tables.beasts.sizes; }
  const TONGUES = (DATA.names && DATA.names.languages && DATA.names.languages.length) || 0, cutData = {};
  const tonguesOf = st => (Number.isInteger(st.tongues) && st.tongues > 0 ? Math.min(st.tongues, TONGUES) : Math.min(FIRST_TONGUES, TONGUES));      // a game without the number was made with the first nine
  function namesOf(n) {                           // the data with the list of languages as long as it was when the game began
    if (n >= TONGUES) return PLAIN;
    if (!cutData[n]) cutData[n] = Object.assign({}, PLAIN, { names: Object.assign({}, DATA.names, { languages: DATA.names.languages.slice(0, n), blocked: (DATA.names.blocked || []).filter(x => n > FIRST_TONGUES || LATER_BLOCKED.indexOf(x) < 0) }) });
    return cutData[n];
  }
  function camp(st) {
    const n = tonguesOf(st), k = st.char.level + '|' + n + '|' + st.seed;
    if (k !== lastKey) { lastCamp = CG.campaign(st.seed, Object.assign({}, namesOf(n), { level: st.char.level })); lastKey = k; draws = {}; }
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
  // ---------- the abilities a character holds, each with its line of the table (play_powers.js) and its text (the rulebook's lists)
  const ASPECT_OF = {}; for (const a of ASPECTS) for (const s of BY_ASPECT[a] || []) ASPECT_OF[s] = a;
  const LETTER = { A: 'Agility', T: 'Stamina', S: 'Strength', W: 'Awareness', I: 'Insight', R: 'Resilience', C: 'Charisma', V: 'Conviction', F: 'Fortune' };
  const TASK = { R: 'Recovery', P: 'Protection', I: 'Investigation', X: 'Escape', E: 'Elimination', N: 'Negotiation' };
  const BUILDS = {}, bys = (C.build_types && C.build_types.by_score) || {}; for (const s of Object.keys(bys)) for (const b of bys[s].types) BUILDS[b] = s;
  const LIST = { magic: {}, arms: {}, perks: {} }, CLASS = {}, ab = dep.abilities || {};
  for (const m of ab.magic || []) LIST.magic[m.n] = m;
  for (const m of ab.arms || []) LIST.arms[m.n] = m;
  for (const l of (C.perk_lines && C.perk_lines.lines) || []) for (const q of l.perks) LIST.perks[q.name] = { n: q.name, text: q.effect, told: (PW && PW.TEXT && PW.TEXT[q.name]) || q.effect, score: l.score };
  for (const c of R.classes || []) CLASS[c.name] = c;
  const GROUPS = { class: 'Class', weapon: 'Weapons and runes', spell: 'Spells and instincts', miracle: 'Miracles', perk: 'Perks', curse: 'Your curse' };
  const noClass = n => String(n).replace(/ \((?:Unarmed|Fast|Mid|Strong|Ultra|Mechanical|Arcane|Divine)\)$/, '');       // "Second Strike (Fast)" is the ability Second Strike, for one weapon class
  function parse(line) {                          // "c free next fd roll:W:Nerve @cast" -> its parts
    const w = line.code.split(' '), x = { e: w[0], k: {}, cost: [], span: 'next', t: 'free' };
    if (x.e === 'f') { const r = line.code.slice(2); x.why = r.charAt(0) === '=' ? r.slice(1) : PW.WHY[r]; return x; }
    for (const s of w.slice(1)) {
      if (s.charAt(0) === '@') { const m = /^@([A-Za-z]+?)(\d*)$/.exec(s); x.cost.push({ p: m[1], n: m[2] ? Number(m[2]) : 1 }); }
      else if (/^roll:/.test(s)) x.roll = s.split(':').slice(1);
      else if (s === 'free' || s === 'round' || s === 'auto') x.t = s;
      else if (s === 'next' || s === 'fight' || s === 'hit') x.span = s;
      else if (x.arg == null && x.e !== 'c') x.arg = s;
      else if (x.e === 'a' && x.vs == null) x.vs = s;
      else { const m = /^(xd|sd|dp)(\d)$/.exec(s); if (m) x.k[m[1]] = Number(m[2]); else x.k[s] = 1; }
    }
    return x;
  }
  const PARSED = new Map(), parsed = line => { let x = PARSED.get(line); if (!x) { x = parse(line); PARSED.set(line, x); } return x; };
  function shortName(name, line) {                // what the tale calls it: at most five words
    if (line && line.say) return line.say;
    const m = /^(.+?): (\w+) miracle$/.exec(name) || /^Domain: (.+)$/.exec(name); if (m) return 'a miracle of ' + m[1];
    return name.replace(/\s*\([^)]*\)/g, '').split(/[.,]/)[0].split(' ').slice(0, 5).join(' ');
  }
  const HELD = new WeakMap(), AUTOS = new WeakMap();
  function held(ch) {                             // every ability of the character, once each: [{ id, g, name, line, x, text, n }]
    if (!PW || !ch || !ch.pw) return [];
    if (HELD.has(ch)) return HELD.get(ch);
    const out = [], add = (id, g, name, line, src, more) => { const had = out.find(o => o.id === id); if (had) { had.n++; return; } if (line) out.push(Object.assign({ id: id, g: g, name: name, line: line, x: parsed(line), text: (src && (src.told || src.text || src.effect)) || '', say: shortName(name, line), n: 1, least: (src && src.least) || 0 }, more)); };
    for (const q of ch.classAbilities || []) { const c = CLASS[q.cls], src = c && c.abilities.find(a => a.name === q.name); if (src) add('c:' + q.cls + '|' + q.name, 'class', q.name, (PW.classes[q.cls] || {})[q.name], src, { cls: q.cls, way: FAMILY[c.aspect] || 'wits' }); }
    if (ch.first || ch.weapon) { const e = Object.values(LIST.arms).find(a => a.kind === 'proficiency' && a.cls === (ch.first || ch.weapon)); if (e) add('w:' + e.n, 'weapon', e.n, PW.arms[e.n], e, { way: 'force' }); }
    for (const n of ch.arms || []) { const e = LIST.arms[noClass(n)]; if (e && !(e.kind === 'technique' && !ch.wname)) add('w:' + n, 'weapon', n, PW.arms[e.n], e, { way: 'force' }); }
    for (const n of ch.magic || []) { const e = LIST.magic[n]; if (e) { const g = e.kind === 'miracle' || e.kind === 'domain' ? 'miracle' : e.kind === 'rune' ? 'weapon' : 'spell'; add('m:' + n, g, n, PW.magic[n], e, { kind: e.kind, sub: e.sub || '', way: g === 'miracle' ? 'words' : g === 'weapon' ? 'force' : 'wits' }); } }
    for (const n of ch.perks || []) { const e = LIST.perks[n]; if (e) add('p:' + n, 'perk', n, PW.perks[n], e, { way: famOf(e.score) }); }
    HELD.set(ch, out); return out;
  }
  function auto(ch) {                             // the marks of the abilities that are always on, added up
    if (!ch || !ch.pw) return {};
    if (!AUTOS.has(ch)) { const a = {}; for (const h of held(ch)) if (h.x.t === 'auto') for (const k of Object.keys(h.x.k)) a[k] = (a[k] || 0) + h.x.k[k] * h.n; AUTOS.set(ch, a); }
    return AUTOS.get(ch);
  }
  // the number of a score: with its Aspect when that is the main one (rulebook 1.1.1), and Conviction on Insight with Astral Perception; the ceiling comes at the roll
  function valueOf(ch, s) {
    let v = ch.scores[s] || 0; if (!ch.pw) return v;
    if (ch.main && ch.aspects && ASPECT_OF[s] === ch.main) v += ch.aspects[ch.main] || 0;
    if (s === 'Insight' && auto(ch).addV) v += ch.scores.Conviction || 0;
    if (s === 'Conviction' && ch.curseId === 1) v++;
    return v;
  }
  function partsOf(ch, s) {                       // what the number of a score is made of, in words
    const a = ASPECT_OF[s], out = [s + ' ' + plus(ch.scores[s] || 0)];
    if (ch.main === a && ch.aspects && ch.aspects[a]) out.push(a + ' ' + plus(ch.aspects[a]) + ' (your main Aspect)');
    if (s === 'Insight' && auto(ch).addV) out.push('Conviction ' + plus(ch.scores.Conviction || 0) + ' (Astral Perception)');
    return out;
  }
  // a build type counts where the words of the deed plainly are its roll, and only with the score that carries it (climbing also goes with Agility: rulebook 1.1.1)
  const DEEDS = [
    ['Calisthenics', ['Strength', 'Agility'], /\b(?:climb|clamber|jump|leap|vault|swim|hang from|hold on|swing)/i], ['Powerlift', ['Strength'], /\b(?:lift|push|pull|shove|drag|heave|haul|force open|break down)/i],
    ['Subterfuge', ['Agility'], /\b(?:hide|sneak|creep|crawl|slip past|slip by|unseen|tiptoe)/i],
    ['Deceptive', ['Charisma'], /\b(?:lie|lies|lying|bluff|trick|pretend|deceive|disguise|fool)\b/i], ['Intimidating', ['Charisma'], /\b(?:threat\w*|scare|frighten|intimidate|shout|roar|growl|stare)\b|\bface\b.*\bdown\b/i],
    ['Persuasive', ['Charisma'], /\b(?:persuade|convince|talk|ask|beg|plead|bargain|offer|rally|rouse|call to|promise|reason with|get the people)\b/i]];
  function buildOf(ch, score, words) {
    if (!ch.pw || !words || !ch.buildTypes) return null;
    for (const d of DEEDS) if (d[1].indexOf(score) >= 0 && d[2].test(words) && BUILDS[d[0]]) return ch.buildTypes[d[0]] > 0 ? { name: d[0], n: ch.buildTypes[d[0]] } : null;
    return null;
  }
  // what the Proficiency of a weapon class gives, read from the weapon table: to hit, Absorb, Evade
  const minus = s => String(s).replace(/\u2212/g, '-');
  function profOf(cls) {
    const w = W1.classes.find(x => x.class === cls), s = w ? minus(w.proficiency_gives) : '', n = re => { const m = re.exec(s); return m ? Number(m[1]) : 0; };
    return { hit: n(/([+-]\d+) hit/), ep: n(/([+-]\d+) EP/), ap: n(/([+-]\d+) AP/), mind: /Mind added to hit/i.test(s) };
  }
  function rankOf(ch, cls) {                      // the ranks of Mastery held for a weapon class; two = the two-handed line of a Mid weapon, which a shield forbids
    const r = { n: 0, two: false };
    for (const h of held(ch)) if (h.x.k.mast && (LIST.arms[h.name] || {}).cls === cls) { const two = /Two-Handed/.test(h.name); if (two && ch.shield) continue; if (h.n > r.n) { r.n = h.n; r.two = two; } }
    return r;
  }
  const stepUp = (die, n) => { const m = /^(.*?)(\s*[-+]\s*\d+)?$/.exec(minus(die)); const at = X.dieStep(m[1]); return n && Math.min(X.LADDER.length, Math.max(1, at + n)) !== at ? X.stepDie(m[1].trim(), n) + (m[2] || '') : die; };      // past either end the die stays what it is
  const manyDice = (die, n) => minus(die).split('+').map(s => { const m = /^\s*(\d*)d(\d+)\s*$/.exec(s); return m ? (Number(m[1] || 1) * n) + 'd' + m[2] : s.trim(); }).join(' + ');
  const oneDie = die => { const m = /d\d+/.exec(die); return m ? m[0] : 'd4'; };
  function weaponDie(ch, cls, steps) {            // the die of a weapon class with its Proficiency, the ranks of Mastery and any other step of Die Power
    const table = (W1.mastery && W1.mastery.table) || []; let die = weaponDice(cls);
    if ((!cls || cls === 'Unarmed') && auto(ch).fist) { const row = table.find(x => x.class === 'Strong'); if (row) die = String(row.rank_1).split(' or ')[0]; }
    else if (cls) {
      const r = rankOf(ch, cls), row = r.n ? table.find(x => x.class === cls || x.class === cls + '-Range, ' + (r.two ? 'two hands' : 'one hand')) : null;
      for (let i = r.n; row && i > 0; i--) if (/d\d/.test(row['rank_' + i] || '')) { die = String(row['rank_' + i]).split(' or ')[0]; break; }
    }
    return stepUp(die, steps || 0);
  }
  function blowScore(ch, cls) {                   // the number that a weapon adds to its damage (rulebook 1.3 and 2.3.1), never the number of the attack roll; the rulebook names none for an unarmed blow and for a Mechanical weapon
    const s = ch.scores, asp = ch.aspects || {};
    return cls === 'Fast' ? s.Agility || 0 : cls === 'Mid' ? Math.max(s.Agility || 0, s.Strength || 0) : cls === 'Strong' || cls === 'Ultra' ? s.Strength || 0 : cls === 'Arcane' ? asp.Mind || 0 : cls === 'Divine' ? asp.Spirit || 0 : 0;
  }
  function attackOf(ch) {                         // the attack roll: d20 + Agility with every weapon, + the Proficiency; an Ultra weapon rolls with Strength, a Mechanical one adds Mind
    const p = profFor(ch), name = p.by;
    let v = valueOf(ch, name); const parts = partsOf(ch, name); if (gear(ch) && name === 'Agility' && ch.agi) { v += ch.agi; parts.push('armour ' + plus(ch.agi)); }      // the weight of armour counts on every roll with Agility
    if (p.hit) { v += p.hit; parts.push('Proficiency ' + plus(p.hit)); }
    if (p.mind && ch.aspects) { v += ch.aspects.Mind || 0; parts.push('Mind ' + plus(ch.aspects.Mind || 0)); }
    return { name: name, value: v, parts: parts };
  }
  const spellLevel = ch => { const i = Math.max(0, ch.scores.Insight || 0); return Math.min(SCORE_CAP, i ? i + (auto(ch).level1 || 0) : 0); };      // never above the cap of a score
  const suitOf = lv => { const a = (C.armour.classes || []).find(x => x.class === (lv >= 4 ? 'Heavy' : lv >= 2 ? 'Medium' : 'Light')); return a ? a.pieces.torso : 0; };      // Arcane Armor: light at Spell Level 1, medium at 2, heavy at 4

  // ---------- THE WEAPON IN THE HAND, BY ITS NAME (the third version of this game). Its numbers, its kinds of blow and its trick are those of weapons_data.js; here stands only what the game does with them
  const GUNS = {}, GEAR = new WeakMap(), EMPTY_HAND = 'Empty hand', KINDS4 = ['Slash', 'Chop', 'Pierce', 'Crush'];      // the last: which kind is named when two bite alike
  const PLAINEST = { Fast: 'Dagger', Mid: 'Longsword', Strong: 'Greatsword', Ultra: 'Ultra Greatsword', Mechanical: 'Crossbow', Arcane: 'Longsword', Divine: 'Longsword' }, SHAPED = ['Arcane', 'Divine'], BOTH_HANDS = ['Flowing', 'Sweeping'], SHIELD_AP = { Small: 2, Large: 3, Tower: 4 }, SHIELD_EP = { Small: 2 };
  const rungs = AR ? AR.ladder.map(l => l.split(' or ')) : [], rungOf = d => rungs.findIndex(l => l.indexOf(d) >= 0) + 1;
  function rung(n, big) { const l = rungs[Math.min(rungs.length, Math.max(1, n)) - 1] || ['d4']; return l.length < 2 ? l[0] : l.find(x => /^d/.test(x) === !!big) || l[0]; }      // big: one big die where the ladder leaves a choice (d12 or 2d6, 2d10 or d20)
  if (AR && AR.classes.Mechanical) {              // the four that a mechanism shoots: the text of their class names their dice. Bolts and bullets pierce, the shot of a hand-cannon crushes
    const c = AR.classes.Mechanical, m = /A ([\w -]+?) or a ([\w -]+?) rolls (d\d+), a ([\w -]+?) or a ([\w -]+?) (d\d+(?: \+ d\d+)?)/.exec(c.text) || [];
    for (const [n, d] of [[m[2], m[3]], [m[1], m[3]], [m[4], m[6]], [m[5], m[6]]]) if (n) GUNS[upperFirst(n)] = { n: upperFirst(n), cls: 'Mechanical', dp: c.dp, ap: 0, ep: 0, kinds: [/cannon/.test(n) ? 'Crush' : 'Pierce'], trick: '', all: { dp: c.dp, ap: c.ap, ep: c.ep }, reach: 5, step: rungOf(d) };
  }
  const allArms = AR ? AR.weapons.concat(Object.values(GUNS)) : [], armRow = n => (AR && typeof n === 'string' && n ? AR.byName[n] || GUNS[n] || allArms.find(w => w.n.toLowerCase() === n.trim().toLowerCase()) || null : null);
  // the level die: a weapon's dice are rolled once more at each of these levels, for the hero, for beasts and for people; what is added to them is added once
  const timesDice = (d, n) => (n < 2 ? d : manyDice(d, n)), lvDice = lv => 1 + (AR && AR.levelDie ? AR.levelDie.filter(x => lv >= x).length : 0), levelled = (expr, lv) => { const n = lvDice(lv); return n < 2 ? String(expr) : String(expr).replace(/(\d*)d(\d+)/g, (m, a, b) => (Number(a) || 1) * n + 'd' + b); };
  const foeHurts = (st, b) => (lawOf(st) > 2 ? levelled(b.damage, b.level) : b.damage);
  const fineWork = ch => { const m = (C.armour && C.armour.material_by_level) || {}, lv = ch.level; return Number(lv >= 30 ? m['30'] : lv >= 20 ? m['20-29'] : lv >= 10 ? m['10-19'] : 0) || 0; };      // better work is met with the levels, as the creator counts it for armour
  const trainedIn = ch => [ch.first || ch.weapon].concat((ch.arms || []).map(n => LIST.arms[noClass(n)]).filter(e => e && e.kind === 'proficiency').map(e => e.cls)).filter((c, i, l) => c && l.indexOf(c) === i);
  function plainArm(ch, cls) {                    // the plain weapon of a class; who has learned the bow holds a bow
    if (!cls || cls === 'Unarmed') return EMPTY_HAND; const bow = allArms.find(w => w.cls === cls && w.dp === null); if (bow && held(ch).some(h => h.cls === 'Bowmaster')) return bow.n; const w = armRow(PLAINEST[cls]) || allArms.find(x => x.cls === cls); return w ? w.n : EMPTY_HAND;
  }
  function nameArm(ch, n) {                       // puts a named weapon into the hand; a name that does not fit becomes the plain one of the class
    const own = trainedIn(ch); let w = armRow(n); if (w && SHAPED.indexOf(ch.weapon) < 0 && w.cls !== ch.weapon) { if (own.indexOf(w.cls) >= 0) { if (!ch.first) ch.first = ch.weapon; ch.weapon = w.cls; } else w = null; }
    if (n === EMPTY_HAND && own.indexOf('Unarmed') >= 0 && ch.weapon !== 'Unarmed') { if (!ch.first) ch.first = ch.weapon; ch.weapon = 'Unarmed'; } if (ch.first === ch.weapon) delete ch.first;
    HELD.delete(ch); AUTOS.delete(ch); GEAR.delete(ch); ch.wname = w && ch.weapon && ch.weapon !== 'Unarmed' ? w.n : plainArm(ch, ch.weapon); HELD.delete(ch); AUTOS.delete(ch); GEAR.delete(ch); return ch;
  }
  function gear(ch, as) {                         // everything about the weapon in the hand; null in a game without names. as: { cls, n } another one, like a blade of force
    if (!AR || !ch || !ch.wname) return null; let box = GEAR.get(ch); if (!box) GEAR.set(ch, box = {}); const key = as ? as.cls + ' ' + as.n : ''; if (box[key]) return box[key];
    const cls = as ? as.cls : ch.weapon || 'Unarmed', c = AR.classes[cls] || AR.classes.Unarmed, w = armRow(as ? as.n : ch.wname), form = w ? w.cls : 'Unarmed', f = AR.classes[form], own = form === cls && !ch.raw, shaped = SHAPED.indexOf(cls) >= 0, a = auto(ch), t = f.steps || {}, at = (l, n) => l[Math.min(l.length - 1, n)];
    const rank = two => shaped ? 0 : Math.min(3, held(ch).reduce((n, h) => (h.x.k.mast && (LIST.arms[h.name] || {}).cls === form && (two == null || /Two-Handed/.test(h.name) === two) ? Math.max(n, h.n) : n), 0)), num1 = n => (ASPECTS.indexOf(n) >= 0 ? (ch.aspects || {})[n] : ch.scores[n]) || 0;
    const g = { n: w ? w.n : '', cls: cls, form: form, size: (w && w.size) || '', hands: 1, rank: 0, step: 2, less: 0, bare: !w, kinds: (w ? w.kinds : ['Crush']).slice().sort((x, y) => KINDS4.indexOf(x) - KINDS4.indexOf(y)), trick: w ? w.trick : '', reach: w ? w.reach : 5, shot: !!w && (w.cls === 'Mechanical' || w.dp === null), thrown: form === 'Thrown' };
    if (w && w.step) g.step = w.step;
    else if (t.small) { g.rank = rank(); g.step = at(t[g.size || 'small'], g.rank); }
    else if (t.one && t.two) { const mid = form === 'Mid', r1 = rank(mid ? false : null), r2 = rank(mid ? true : null), one = at(t.one, r1), two = ch.shield || a.dual ? 0 : at(t.two, r2); g.hands = two > one || (two === one && r2 >= r1) ? 2 : 1; g.rank = g.hands > 1 ? r2 : r1; g.step = Math.max(one, two); }
    else { g.hands = t.two ? 2 : 1; g.rank = rank(); g.step = at(t.two || t.one || [2], g.rank); }
    const adds = c.add || { sum: { [(new RegExp(g.size + ' one \\([^)]*\\) adds (\\w+)').exec(c.text) || [])[1] || 'Agility']: 1 } }; g.adds = adds.best ? [adds.best.reduce((x, y) => (num1(y) > num1(x) ? y : x))] : Object.keys(adds.sum);
    g.add = adds.best ? Math.max(...adds.best.map(num1)) : Object.keys(adds.sum).reduce((n, x) => n + Math.ceil(num1(x) * adds.sum[x]), 0); g.empty = !w || w.n === 'Knuckles';
    if (g.empty && a.fist) { g.step = Math.max(g.step, at(AR.classes.Strong.steps.two, 1)); if (num1('Strength') > g.add) { g.add = num1('Strength'); g.adds = ['Strength']; } } else if (!w) g.less = f.less || 0;
    g.shaped = shaped; g.ap = shaped ? c.ap || 0 : w ? (own ? w.all.ap : w.ap) : own ? f.ap : 0; g.ep = (shaped ? c.ep || 0 : w ? (own ? w.all.ep : w.ep) : own ? f.ep : 0) + (own && ((form === 'Strong' && g.rank > 0) || (form === 'Ultra' && g.rank > 1)) ? 1 : 0);
    g.dp = w ? w.dp || 0 : f.dp || 0; g.hit = ch.raw ? 0 : c.hit || 0; g.toHit = c.toHit || ['Agility']; g.off = w && a.dual && !ch.shield && ['Fast', 'Mid', 'Keen'].indexOf(form) >= 0 ? (form === 'Keen' ? 'Wakizashi' : w.n) : '';      // the second blade of a Keen pair is the short one
    g.long = g.reach >= 10 || /\bat 10 ft/.test(g.trick); g.cramped = !shaped && !!f.cramped && !(form === 'Strong' && g.rank > 0); g.noShield = BOTH_HANDS.indexOf(form) >= 0; g.silent = !!f.silent || g.size === 'small' || (form === 'Mid' && g.rank > 0); return (box[key] = g);
  }
  // the four kinds of blow (rulebook 1.3): what a beast wears by its kind, what people wear, and the kind that bites best on it
  const SKIN = { Prowler: 'fur', Scavenger: 'fur', Charger: 'hide', Herbivore: 'hide', Juggernaut: 'shell', Ambusher: 'shell' }, SKINS = { fur: '', hide: 'Medium', shell: 'Heavy' }, WORN = { '': 'cloth', Light: 'cloth', Medium: 'mail', Heavy: 'plate' }, COMES = { Charger: 1, Prowler: 1, Herbivore: 1, Scavenger: 1 };      // the last: they run in and out, so they come at you every round
  const skinOf = b => { if (b.person) return { wear: b.armour || '', word: b.worn || WORN[b.armour || ''] }; const k = SKINS[b.skin] != null ? b.skin : SKIN[b.kind] || 'fur'; return { wear: SKINS[k], word: k }; };
  function biteOf(g, m) {                         // m: { wear, word, open, ran, tired, only }; gives { k: the kind, n: the steps, on: what it bites }
    let best = null; for (const k of m.only && g.kinds.indexOf(m.only) >= 0 ? [m.only] : g.kinds) {
      const K = AR.kinds[k]; let n = 0, on = m.word;
      if (k === 'Pierce') { if (m.open || (g.n === 'Great Lance' && m.ran) || (g.n === 'Jian' && m.tired)) { n = K.steps; on = 'an opening'; } } else if (K.armour.indexOf(m.wear) >= 0) n = k === 'Slash' && g.n === 'Sabre' && m.ran ? 2 : K.steps; else if (k === 'Slash' && g.n === 'Broadsword' && m.wear === 'Medium') n = 1;
      if (g.bare) n = 0; else if (g.form === 'Fast' || g.size === 'small') n = Math.min(n, g.n === 'Dagger' && k === 'Pierce' ? 2 : 1);      // a Fast weapon or a small thrown one climbs one step at most, an empty hand none
      if (!best || n > best.n) best = { k: k, n: n, on: on };
    } return best;
  }
  const flowOf = (g, n) => (g.form === 'Flowing' ? Math.min(3, Math.max(n || 0, g.n === 'Nunchaku' ? 1 : 0)) : 0);      // momentum: the hits in a row, three steps at most
  function meetsQuick(st) { const b = beastOf(zone(st)), f = st.fight || {}, k = skinOf(b || {}); return { wear: k.wear, word: k.word, open: !!f.round && (f.round === 1 || !!COMES[(b || {}).kind]), ran: false, tired: false, up: flowOf(gear(st.char), f.flow) }; }
  function blowNow(st, met) {                     // what your blow does, against whoever stands before you: the die with every step, the level die, what is added
    const ch = st.char, f = st.fight || {}, k = mods(st, 'blow'), a = auto(ch), asp = ch.aspects || {}, force = !!(k.mid || k.aw), g = force ? gear(ch, { cls: 'Mid', n: 'Longsword' }) : gear(ch), rage = f.rage || 0, m = met || (f.full ? FF.meets(st, f.tgt) : meetsQuick(st)), many = d => timesDice(d, lvDice(ch.level));
    const b = biteOf(g, m), up = g.step + (k.dp || 0) + (rage > 2 ? 1 : 0) + (m.up || 0), step = up + b.n, over = Math.max(0, step - rungs.length), die = rung(step, ch.big), xd = (k.xd || 0) + (a.xd || 0) + (m.xd || 0), o = g.off ? { n: g.off, form: g.form, size: g.size, kinds: armRow(g.off).kinds } : null; let add = g.add;
    if (k.aw) add += asp.Mind || 0; if (k.xsSpirit) add = Math.max(add, asp.Spirit || 0); if (a.cause) add += ch.scores.Conviction || 0; if (a.will) add += ch.scores.Resilience || 0; if (rage) add += 2 * Math.floor((st.hpMax - st.hp) / (rage > 1 ? 5 : 10)); const plain = g.add + over - g.less + (force || g.bare || st.duel ? 0 : fineWork(ch)); add += plain - g.add;
    return { die: many(die), add: add, plain: plain, more: xd ? xd + oneDie(die) : '', two: o ? many(rung(up + biteOf(o, m).n, ch.big)) : '', always: !!a.pair, best: !!k.best, crit: !!k.crit, bite: b, was: many(rung(up, ch.big)), over: over, least: !force && g.n === 'Mace', g: g, force: force };
  }
  const biteSay = w => (w.bite && w.bite.n ? w.bite.k + ' on ' + w.bite.on + ': ' + w.was + ' becomes ' + w.die + (w.over ? ' and ' + w.over + ' more' : '') : ''), shownMany = d => (d.length > 8 ? ' (' + d.length + ' dice)' : shown(d));
  function rollArm(st, rng, expr, least) {        // least: each die counts for no less than half its size
    const x = rollExpr(st, rng, expr); if (!least) return x; let i = 0, t = x.total; for (const p of String(expr).split('+')) { const m = /(\d*)d(\d+)/.exec(p); for (let n = m ? Number(m[1]) || 1 : 0; n > 0; n--, i++) t += Math.max(0, Math.ceil(m[2] / 2) - x.dice[i]); } return { dice: x.dice, total: t };
  }
  // what the hero may hold: the named weapons of every class he is trained in; an Arcane or a Divine weapon takes the shape of one whose class he could learn
  function mayHold(ch, cls) { const w = C.weapons.classes.find(x => x.class === cls); if (!w) return false; const v = k => (ASPECTS.indexOf(k) >= 0 ? (ch.aspects || {})[k] : BUILDS[k] ? (ch.buildTypes || {})[k] : ch.scores[k]) || 0, ok = o => Object.entries(o || {}).every(([k, x]) => (/^any_of/.test(k) ? x.some(ok) : v(k) >= x)); return ok(w.needs); }
  function gearSay(ch) {                          // the numbers of the weapon in a few words: "d8 +4, Slash or Pierce. Deflects at 4, Absorb +1"
    const g = gear(ch), k = g.bare ? g.kinds : armRow(g.n).kinds, fine = g.bare ? 0 : fineWork(ch), add = g.add - g.less + fine, l = [g.dp ? 'Deflects at ' + g.dp : 'No Deflect', g.ap ? 'Absorb ' + plus(g.ap) : '', g.ep ? 'Evade ' + plus(g.ep) : ''].filter(Boolean);
    return timesDice(rung(g.step, ch.big), lvDice(ch.level)) + (add ? ' ' + plus(add) : '') + (fine ? ' (better work ' + plus(fine) + ')' : '') + ', ' + (k.length > 1 ? k.slice(0, -1).join(', ') + ' or ' + k[k.length - 1] : k[0]) + '. ' + l.join(', ');
  }
  function armsOf(ch, st) {                       // [{ n, cls, now, says, trick, choice }]: for the page, before a game and between two scenes. st: the scene ahead, whose beast wears something: bites = the kind that bites on it, worth = the damage of a blow on the average
    if (!AR || !ch || !ch.pw || !ch.wname) return []; const b0 = st && !st.duel && st.at < camp(st).chain.length ? beastOf(zone(st)) : null, here = b0 ? { wear: skinOf(b0).wear, word: skinOf(b0).word, open: !!COMES[b0.kind], ran: true, tired: false, up: 0 } : null, out = [], put1 = (n, cls) => { const c1 = nameArm(Object.assign({}, ch), n), g = gear(c1); if (c1.wname !== n || (cls && c1.weapon !== cls)) return; out.push({ n: n, cls: c1.weapon, group: (AR.classes[c1.weapon || 'Unarmed'] || {}).name || '', now: n === ch.wname && c1.weapon === ch.weapon, says: gearSay(c1), trick: g.trick, choice: [0, 1, 2, 3].some(x => (rungs[Math.min(rungs.length, g.step + x) - 1] || []).length > 1) }); if (here) { const w = blowNow(Object.assign({}, st, { char: c1, fight: null }), Object.assign({}, here, { up: flowOf(g, 0) })), o = out[out.length - 1]; o.bites = biteSay(w); o.worth = (average(w.die) + w.add + (w.two ? average(w.two) / 2 : 0)) * (g.shot ? 0.6 : 1); } };
    const l = trainedIn(ch); for (const cls of l) if (cls === 'Unarmed') put1(EMPTY_HAND, cls); else for (const w of allArms) if (SHAPED.indexOf(cls) >= 0 ? w.cls !== 'Mechanical' && cls === ch.weapon && (w.n === PLAINEST[cls] || w.n === ch.wname || mayHold(ch, w.cls)) : w.cls === cls) put1(w.n, cls);
    if (!l.length) put1(EMPTY_HAND); return out;
  }
  function armHint(st) {                          // for the Guide: a weapon at hand that bites clearly better on the beast ahead
    if (lawOf(st) < 3 || !st.guide || st.fight || st.phase !== 'choose') return ''; const l = armsOf(st.char, st), now = l.find(x => x.now), best = l.filter(x => x.bites).sort((x, y) => y.worth - x.worth)[0]; return now && best && !best.now && best.worth > now.worth * 1.15 ? best.n + ' would bite better here: ' + best.bites.split(':')[0] : '';
  }
  function wield(st, n, big) {                    // another weapon for the next scene: a step of the game without dice
    if (lawOf(st) < 3 || !st.powers) throw new Error('a game begun before weapons had names keeps its weapon'); if (st.fight || ['choose', 'rest', 'door'].indexOf(st.phase) < 0) throw new Error('not in the middle of a fight');
    const row = armsOf(st.char).find(x => x.n === n); if (!row) throw new Error('no such weapon is at hand'); if (row.now && !!big === !!st.char.big) return st; const ch = Object.assign({}, st.char); if (big) ch.big = 1; else delete ch.big; nameArm(ch, n);
    if (!st.char0) st.char0 = st.char; st.char = ch; st.steps.push(Object.assign({ c: 'wield', n: n }, big ? { b: 1 } : {}, { d: [] })); put(st, 'num', 'In your hand now: ' + n + '. ' + gearSay(ch) + '.' + (row.trick ? ' ' + row.trick + '.' : ''), { part: 'weapon' }); return st;
  }
  function profFor(ch) {                          // what the weapon in the hand gives: to hit, Absorb, Evade, and the score that swings it
    const g = gear(ch); if (g) return { hit: g.hit, ap: g.ap, ep: g.ep, mind: g.toHit.indexOf('Mind') >= 0, by: g.toHit[0] }; const p = profOf(ch.weapon), m = rankOf(ch, ch.weapon).n; return { hit: p.hit, ap: p.ap, ep: p.ep + ((ch.weapon === 'Strong' && m > 0) || (ch.weapon === 'Ultra' && m > 1) ? 1 : 0), mind: p.mind, by: ch.weapon === 'Ultra' ? 'Strength' : 'Agility' };
  }
  function fill(s, v) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] != null ? String(v[k]) : '')); }
  function pickOf(st, name, list, k) {
    if (!list || !list.length) return '';
    if (st.duel) return list[(S.draw(st.seed, 'tell ' + name, list.length) + (k || 0)) % list.length];      // a fight that stands alone has no campaign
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
    if (st.duel) return st.duel.sc;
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
    if (st.duel) return Object.assign({}, st.duel.sc);
    const v = Object.assign({}, world(st));
    if (st.at < camp(st).chain.length) { Object.assign(v, scene(st)); v.ticks = st.clocks[zoneIx(st)]; v.max = ticksMax(zone(st)); }
    return v;
  }
  function put(st, k, t, x) { const e = { k: k, t: t }; if (x) Object.assign(e, x); st.log.push(e); return e; }

  // ---------- the character
  function weaponDice(cls, strict) {              // the die of a weapon class with its Proficiency, from the weapon table
    const hasDie = s => /d\d/.test(String(s || ''));
    const mt = (W1.mastery && W1.mastery.table) || [];
    if (cls && cls !== 'Unarmed') {
      const row = mt.find(x => x.class === cls) || mt.find(x => String(x.class).indexOf(cls + '-Range, one hand') === 0);
      if (row && hasDie(row.with_proficiency)) return String(row.with_proficiency).split(' or ')[0];
      if (strict) return '';
      if (!row && AR && AR.classes[cls] && !W1.classes.some(x => x.class === cls)) return rung(Object.values(AR.classes[cls].steps)[0][0]);      // a class that came later
    }
    const u = W1.classes.find(x => x.class === 'Unarmed');
    const m = u && /\d*d\d+(?:\s*[-+\u2212]\s*\d+)?/.exec(u.proficiency_gives || '');
    return m ? m[0] : (strict ? '' : '0');
  }
  function weaponFor(scores) {                    // the strongest class of the weapon table these scores can hold
    const val = k => Number(scores[k]) || 0;
    const ok = needs => Object.entries(needs || {}).every(([k, v]) => /^any_of/.test(k) ? v.some(ok) : val(k) >= v);
    let best = null;
    for (const w of W1.classes) if (weaponDice(w.class, true) && ok(w.needs)) best = w.class;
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
  function character(input, plain) {              // plain: without the parts that only a game with abilities plays
    let c = input && typeof input === 'object' ? input : {};
    if (c.character && typeof c.character === 'object') c = c.character;          // the file the creator downloads
    const level = lvClamp(c.level);
    const out = { name: txt(c.name) || (c.scores && typeof c.scores === 'object' ? 'Your character' : 'The traveller'), level: level, scores: {}, weapon: null, absorb: 0, agi: 0, evade: 0, from: 'default' };
    if (c.scores && typeof c.scores === 'object') {
      out.from = c.from === 'quick' || c.from === 'default' ? c.from : 'table';
      for (const s of SCORES) out.scores[s] = Math.min(SCORE_CAP, Math.max(-2, Math.round(Number(c.scores[s])) || 0));
      const as = c.aspects && typeof c.aspects === 'object' ? c.aspects : null;                  // the Aspects, when the data holds all of them
      if (as && ASPECTS.length && ASPECTS.every(a => as[a] != null && as[a] !== '' && isFinite(Number(as[a])))) { out.aspects = {}; for (const a of ASPECTS) out.aspects[a] = Math.min(30, Math.max(0, Math.round(Number(as[a])))); }
      const named = !plain && AR ? [c.wname, c.weaponName, c.weapon_name, c.named, c.weapon].map(armRow).find(Boolean) : null, w = C.weapons.classes.find(x => x.class === c.weapon) || (!plain && AR && AR.classes[c.weapon] ? { class: c.weapon } : null); out.weapon = w ? w.class : named ? named.cls : null; if (named) out.wname = named.n; else if (c.wname === EMPTY_HAND) out.wname = EMPTY_HAND;      // the sheet may name the weapon itself
      let g = null;
      if (typeof c.absorb === 'number') g = { absorb: { body: c.absorb }, agility: c.agi, evade: c.evade };
      else if (c.armour && typeof c.armour === 'object' && c.armour.absorb) g = c.armour;       // the sheet's data
      else if (typeof c.armour === 'string' && EN) { try { g = EN.armourInfo(Object.assign(EN.blank(), PW && !plain ? c : {}, { level: level, armour: c.armour, shield: c.shield || null })); } catch (e) { g = null; } }
      if (g) {
        out.absorb = Math.min(30, Math.max(0, Math.round(Number(g.absorb && g.absorb.body)) || 0));
        out.agi = Math.min(0, Math.max(-10, Math.round(Number(g.agility)) || 0));
        out.evade = Math.min(10, Math.max(0, Math.round(Number(g.evade)) || 0));
        if (!plain && PW) {                       // for a full fight: an Absorb that is alive and tires, armour that is heard, and the armour price of one curse
          if (c.selfAbs || (g.tires && g.tires.body)) out.selfAbs = 1; if (c.noisy || g.stealthDisadvantage) out.noisy = 1;
          if (typeof c.absorb !== 'number' && Number(c.curseId) === 34) out.agi = Math.max(-10, out.agi - ({ Medium: 1, Heavy: 2 }[g.armour] || 0));
        }
        if (g.self != null || c.fleshIn) out.fleshIn = 1;                                          // the armour of the self is already in that number
      }
      const pe = txt(c.people, 120), er = txt(c.era); if (pe) out.people = pe; if (er) out.era = er;      // who the character is, for the first look of a place
      const o = outfitOf(c, level); if (o.adds) out.outfit = o.adds; if (o.helm) out.helm = true;
      const cr = c.curse === true ? 1 : Math.min(3, Math.max(0, Math.trunc(Number(c.curse)) || 0)); if (cr) out.curse = cr;
      if (cr && !plain && CUT) { const q = dep.curses.byNumber(Math.round(Number(c.curseId)) || 0); if (q && q.rank === cr) out.curseId = q.n; }      // one of the sixty-four, by its number
      if (Array.isArray(c.best)) out.best = pickBest(c.best);
      if (PW && !plain) wholeOf(c, out);
      if (PW && !plain && AR) { const wear = c.armour && typeof c.armour === 'object' ? c.armour.armour : typeof c.wears === 'string' ? c.wears : c.armour; if (typeof wear === 'string' && WORN[wear] && !out.selfAbs) out.wears = wear; if (typeof c.first === 'string' && AR.classes[c.first]) out.first = c.first; if (c.big) out.big = 1; }
    } else {
      const best = pickBest(c.best);
      out.from = Array.isArray(c.best) || txt(c.name) || c.level != null ? 'quick' : 'default';
      out.best = best; out.scores = quickScores(level, best); out.weapon = weaponFor(out.scores);
    }
    if (PW && !plain && (c.untrained === true || c.bare || wornBare(c, level))) out.bare = 1;
    if (PW && !plain) out.pw = 1;
    if (PW && !plain && AR) nameArm(out, out.wname);
    return out;
  }
  // armour worn without its Proficiency (rulebook 2.3.2): it still protects, and it takes 5 from attacks, Evade and stealth, once, however many pieces. An older character may wear it so
  function wornBare(c, level) {
    const a = c.armour && typeof c.armour === 'object' ? c.armour.armour : c.armour; if (typeof a !== 'string' || typeof c.absorb === 'number' || !EN || !EN.untrained) return false;
    try { return EN.untrained(Object.assign(EN.blank(), { level: level, armour: a, arms: Array.isArray(c.arms) ? c.arms : [] })).some(u => u.slot === 'armour'); } catch (e) { return false; }
  }
  const BARE = 5, bareWords = ', untrained armour −' + BARE, unsuited = (st, s) => { if (st.char.bare) { s.plus = (s.plus || 0) - BARE; if (!s.plus) delete s.plus; s.bare = 1; } return s; };      // one side of a roll that such armour hinders
  const nameless = ch => { if (ch.first) ch.weapon = ch.first; for (const k of ['wname', 'wears', 'first', 'big']) delete ch[k]; HELD.delete(ch); AUTOS.delete(ch); GEAR.delete(ch); return ch; };      // a character for a game that knows no names of weapons
  function wholeOf(c, out) {                      // the main Aspect, the build types and every ability: from the creator's character, the sheet's data, or the character as this page keeps it
    const names = (l, ok) => (Array.isArray(l) ? l : []).filter(n => typeof n === 'string' && ok(n)).slice(0, 80);
    if (ASPECTS.indexOf(c.main) >= 0) out.main = c.main;
    const bt = c.buildTypes && typeof c.buildTypes === 'object' ? c.buildTypes : {}; out.buildTypes = {};
    for (const b of Object.keys(BUILDS)) { const n = Math.min(10, Math.max(0, Math.round(Number(bt[b])) || 0)); if (n) out.buildTypes[b] = n; }
    out.magic = names(c.magic, n => !!LIST.magic[n]); out.arms = names(c.arms, n => !!LIST.arms[noClass(n)]);
    const rows = Array.isArray(c.abilities) ? c.abilities.filter(a => a && typeof a.name === 'string') : [], cl = Array.isArray(c.classAbilities) ? c.classAbilities.filter(a => a && typeof a === 'object') : rows.map(a => ({ cls: String(a.what || '').split(' \u00b7 ')[0], name: a.name }));
    out.classAbilities = cl.filter(a => CLASS[a.cls] && CLASS[a.cls].abilities.some(b => b.name === a.name)).slice(0, 80).map(a => ({ cls: a.cls, name: a.name }));
    out.perks = names(Array.isArray(c.perks) ? c.perks : rows.filter(a => LIST.perks[a.name] && a.what === LIST.perks[a.name].text).map(a => a.name), n => !!LIST.perks[n]);
    const sh = c.armour && typeof c.armour === 'object' ? c.armour.shield : c.shield; if (sh) out.shield = txt(sh);
  }
  // what the outfit adds to Allure: worked out from the armour, or read from the sheet; a closed helm is taken off at the door. Nothing known: 0
  function outfitOf(c, level) {
    const hold = v => Math.min(AL.outfit, Math.max(-AL.outfit, Math.round(Number(v)) || 0));
    if (typeof c.absorb === 'number') return { adds: hold(c.outfit), helm: c.helm === true };                          // the character as this page keeps it
    try {
      if (c.allure && typeof c.allure === 'object') {                                                                  // the sheet's data
        const a = c.allure; if (!a.helm) return { adds: hold(a.outfit), helm: false };
        const r = AL.ranks && c.armour && AL.ranks[c.armour.armour], head = r ? r.head : -1;
        return { adds: hold((Number(a.pieces) || 0) - head + (Number(a.shield) || 0) + (Number(a.material) || 0)), helm: true };
      }
      if (EN && EN.allureOf && !(c.armour && typeof c.armour === 'object') && (c.armour || c.shield)) {               // the character of the creator
        const b = Object.assign(EN.blank(), { level: level, armour: c.armour || 'None', shield: c.shield || null }), a = EN.allureOf(b);
        return { adds: hold((a.helm ? EN.allureOf(b, true) : a).outfit), helm: !!a.helm };
      }
    } catch (e) {}
    return { adds: 0, helm: false };
  }
  // which character the page starts with: the one chosen on the play page, else the one the table keeps in the browser, else the plain default.
  // pageText and tableText are what the browser keeps under the two keys (text, or nothing). Bad text counts as nothing.
  function pickCharacter(pageText, tableText) {
    const read = s => { if (typeof s !== 'string' || !s) return null; try { const d = JSON.parse(s); return d && typeof d === 'object' && !Array.isArray(d) ? d : null; } catch (e) { return null; } };
    const made = d => { const c = d && d.character && typeof d.character === 'object' ? d.character : d; return !!(c && typeof c === 'object' && c.scores && typeof c.scores === 'object' && !Array.isArray(c.scores)); };
    let page = read(pageText); const table = read(tableText), tableOk = made(table);
    if (PW && page && tableOk && made(page)) {     // kept by an earlier version of this page, without its abilities: the table's own file has them
      const kept = page.character && typeof page.character === 'object' ? page.character : page, a = character(page), b = character(table);
      if (a.from === 'table' && kept.main === undefined && b.main && a.name === b.name && a.level === b.level && SCORES.every(s => a.scores[s] === b.scores[s])) page = b;
    }
    if (page && tableOk && made(page)) { const as = aspectsFor(character(page), tableText); if (as) page = Object.assign({}, page.character && typeof page.character === 'object' ? page.character : page, { aspects: as }); }
    if (page) return { input: page, source: 'page', table: tableOk };
    if (tableOk) return { input: table, source: 'table', table: true };
    return { input: null, source: 'none', table: false };
  }
  // a character kept without its Aspects (by an earlier version of this page): they are read from the table's own file, if it holds the same character
  function aspectsFor(ch, tableText) {
    if (!ch || ch.aspects || ch.from !== 'table') return null;
    try {
      const d = JSON.parse(tableText), t = d && typeof d === 'object' ? character(d) : null;
      return t && t.aspects && t.name === ch.name && t.level === ch.level && SCORES.every(s => t.scores[s] === (ch.scores[s] || 0)) ? t.aspects : null;
    } catch (e) { return null; }
  }
  const hpMaxOf = ch => Math.max(1, (10 + (ch.scores.Stamina || 0) - (ch.curseId === 32 ? 1 : 0)) * ch.level);   // the rule: (10 + Stamina) for each level
  function scoreFor(ch, way, act, still) {
    if (ch.pw) {                                  // with everything the character is; act = the words of the deed, for a build type; still = by force, with nothing to fight: Strength or Agility, whichever is higher
      if (way === 'force' && !still) { const a = attackOf(ch); a.bonus = Math.min(a.value, ceilingOf(ch)); return a; }
      let best = null; for (const s of WAY_SCORES[way]) { const b = buildOf(ch, s, act), v = valueOf(ch, s) + (b ? b.n : 0); if (!best || v > best.value) best = { name: s, value: v, build: b, parts: partsOf(ch, s).concat(b ? [b.name + ' ' + plus(b.n)] : []) }; }
      best.bonus = Math.min(best.value, ceilingOf(ch)); return best;
    }
    let name = WAY_SCORES[way][0];
    for (const s of WAY_SCORES[way]) if ((ch.scores[s] || 0) > (ch.scores[name] || 0)) name = s;
    const value = ch.scores[name] || 0;
    return { name: name, value: value, bonus: Math.min(value, ceilingOf(ch)) };
  }
  // the numbers an own move can be made with: the nine scores, then the Aspects if the character has them
  function ownList(ch, words) {                   // words: the text of the move, for a build type
    const cap = ceilingOf(ch), one = (name, value, kind) => { const b = kind === 'score' ? buildOf(ch, name, words) : null, v = value + (b ? b.n : 0), o = { name: name, kind: kind, value: v, bonus: Math.min(v, cap), way: famOf(name) }; if (b) o.build = b; return o; };
    return SCORES.map(s => one(s, valueOf(ch, s), 'score')).concat(ch.aspects ? ASPECTS.map(a => one(a, ch.aspects[a] || 0, 'aspect')) : []);
  }
  const inFull = st => !!(FF && st.fight && st.fight.full), wantFull = st => !!(FF && st.powers && st.fights === 'full');      // a full fight is on; this game plays its fights in full
  const foeOf = st => (st.fight && st.fight.full ? st.fight.foes[st.fight.tgt].b : beastOf(zone(st))), shownFoe = st => (wantFull(st) ? FF.sizedOf(st) : beastOf(zone(st)));
  const usesOf = (st, name) => (st.usedBy && st.usedBy[name]) || 0;                               // how often a score was used in this encounter
  const useScore = (st, name) => { if (!st.usedBy) st.usedBy = {}; return (st.usedBy[name] = usesOf(st, name) + 1); };
  const fightUse = st => (st.fight && st.fight.n) || st.used.force;                                // the use a fight counts as, set when it begins
  const spend = st => { const e = !!st.edge; st.edge = false; return e; };                         // the advantage die of a look around, used by the next roll
  function answerList(ch, st) {                   // the answers of a character of a game with abilities: Evade, Absorb, and a pane of force when one is held
    // with the main Aspect, Reflex, the Proficiency and what is in force in the fight
    const p = profFor(ch), k = mods(st), g = gear(ch), off = g && g.noShield ? ch.shield : '', ep = p.ep - (SHIELD_EP[off] || 0);      // a weapon for both hands leaves the shield on the back
    const o = [{ name: 'Evade', number: valueOf(ch, 'Agility') + (ch.agi || 0) + (ch.evade || 0) + ep + ((ch.buildTypes || {}).Reflex || 0) - (k.grow ? 1 : 0) },
        { name: 'Absorb', number: Math.max((ch.absorb || 0) - (SHIELD_AP[off] || 0), k.arm ? suitOf(spellLevel(ch)) : 0) + p.ap + (auto(ch).absR && !ch.fleshIn ? Math.ceil((ch.scores.Resilience || 0) / 2) : 0) + (k.grow ? 2 : 0) }];
    if (k.ac) o.push({ name: 'Arcane Construct', number: valueOf(ch, 'Awareness') });
    return o;
  }
  function answerOf(ch, st) {
    if (ch.pw) {
      const o = answerList(ch, st), k = mods(st), cap = ceilingOf(ch);
      const net = y => Math.min(y.number, cap) - (y.name === 'Evade' ? BARE : 0), x = o.reduce((q, y) => ((ch.bare ? net(y) > net(q) : y.number > q.number) ? y : q)); if (k.topa) x.number = cap;
      x.bonus = Math.min(x.number, cap) - (ch.bare && x.name === 'Evade' ? BARE : 0); return x;
    }
    const ev = (ch.scores.Agility || 0) + (ch.agi || 0) + (ch.evade || 0), ab = ch.absorb || 0;
    const a = ab > ev ? { name: 'Absorb', number: ab } : { name: 'Evade', number: ev };
    a.bonus = Math.min(a.number, ceilingOf(ch)); return a;
  }
  function beastAnswer(b) {
    const ab = num(b.Absorb), ev = num(b.Evade);
    return ev != null && (ab == null || ev > ab) ? { name: 'Evade', number: ev } : { name: 'Absorb', number: ab == null ? 0 : ab };
  }
  function sheetLine(ch) {
    const f = scoreFor(ch, 'force'), w = scoreFor(ch, 'wits'), s = scoreFor(ch, 'words'), a = answerOf(ch);
    return 'You play ' + ch.name + ', level ' + ch.level + ': ' + hpMaxOf(ch) + ' Health Points, ceiling ' + plus(ceilingOf(ch)) +
      '. By force: ' + f.name + ' ' + plus(f.bonus) + '. By wits: ' + w.name + ' ' + plus(w.bonus) + '. By words: ' + s.name + ' ' + plus(s.bonus) +
      '. Weapon: ' + (gear(ch) ? (ch.wname === EMPTY_HAND ? 'your empty hand' : (SHAPED.indexOf(ch.weapon) >= 0 ? ch.weapon + ' ' : '') + ch.wname) + ' (' + gearSay(ch).split('. ')[0].replace(/ \(better work [^)]*\)/, '') : (ch.weapon ? ch.weapon : 'none, unarmed') + ' (' + (ch.pw ? weaponDie(ch, ch.weapon) : weaponDice(ch.weapon))) + '). You answer a blow with ' + a.name + ' ' + plus(a.bonus) + '.' + (held(ch).length ? ' Abilities that play here: ' + held(ch).filter(h => h.x.e !== 'f').length + ' of ' + held(ch).length + '.' : '') + (ch.bare ? ' Your armour is worn without its Proficiency: in a fight 5 less on your attacks, your Evade and your hiding.' : '');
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
    const hand = o => (o.fixed ? fixedDie(o.fixed) : { get length() { return 1; }, pop: () => die(st, rng, 20) });
    return duel(Object.assign({}, a, { deck: hand(a) }), Object.assign({}, d, { deck: hand(d) }));
  }
  // the roll helper has no step of 5 from an ability: it is added here, after the ceiling, and the same rules are read again (naturals, ties, the most a total can read). by: a blow that lands only by that much
  function duel(a, d) {
    const r = X.rollOff(a, d, 'cards'); if (a.bare) r.attack.bare = 1; if (d.bare) r.answer.bare = 1; if (!a.plus && !d.plus && !a.by) return r;
    const A = r.attack, D = r.answer; A.step += a.plus || 0; D.step += d.plus || 0; A.total = Math.min(TOTAL, A.die + A.num + A.step); D.total = Math.min(TOTAL, D.die + D.num + D.step);
    if (A.die === 20 && D.die !== 20) { r.win = 'attack'; r.why = 'a natural 20'; } else if (A.die === 1) { r.win = 'answer'; r.why = 'a natural 1 always fails'; } else if (D.die === 20) { r.win = 'answer'; r.why = 'a natural 20 answers it'; }
    else if (A.total > D.total) { r.win = 'attack'; r.why = A.total + ' beats ' + D.total; } else { r.win = 'answer'; r.why = A.total === D.total ? 'a tie goes to the answer' : D.total + ' beats ' + A.total; }
    if (a.by && r.win === 'attack' && A.total - D.total < a.by) { r.win = 'answer'; r.why = 'it had to win by ' + a.by; }
    r.margin = Math.abs(A.total - D.total); return r;
  }
  // the numbers of each roll, built in one place: for the roll itself and for the Guide
  function groundSpec(st, value, n, full, adv) { const z = zone(st); return [{ level: st.char.level, raised: st.char.curse || 0, number: value, attackNo: n, dis: !!full, adv: !!adv }, { level: z.level, number: ceiling(z.level), answer: 'Absorb' }]; }
  // outside a fight: what a curse adds to a roll, or takes from it (its numbers go under the ceiling, a weariness is a step after it)
  const PERSUADES = /\b(?:persuade|convince|talk|ask|beg|plead|bargain|offer|rally|rouse|call to|promise|reason with|get the people)\b/i;
  function cursed(st, spec, name, words) {
    const n = st.char.curseId, a = spec[0]; if (!n || !st.powers) return spec; const last = st.tries >= TRIES - (spec.after ? 0 : 1);
    if (st.winded) a.plus = (a.plus || 0) - 5; if (n === 31 && name === 'Charisma' && PERSUADES.test(words || '')) a.number += 3; if (n === 35 && st.morning) a.number += 2; if (n === 46 && /\b(?:climb|clamber|scale)\b/i.test(words || '')) a.number += 2;
    if (n === 46 && /\b(?:climb down|descend|dig|dive|go down)\b/i.test(words || '')) a.dis = true; if (n === 34 && name === 'Strength' && /\b(?:break|smash|shatter|force open|batter)\b/i.test(words || '')) a.number += 4; if (last && n === 63) a.number += 2; if (last && n === 64) a.dis = true; return spec;
  }
  const wayScore = (st, way) => st.duel ? scoreFor(st.char, way, '', false) : scoreFor(st.char, way, st.char.pw ? scene(st).acts[way] : '', !beastOf(zone(st)));     // the number of a way, here: its act is known
  const waySpec = (st, way, n, full, adv, after) => { const w = wayScore(st, way), s = groundSpec(st, w.value, n, full, adv); if (!st.char.curseId) return s; if (after) s.after = 1; return cursed(st, s, w.name, scene(st).acts[way]); };
  const blowSpec = (st, n, full, adv) => strikeSpec(st, scoreFor(st.char, 'force').value, n, full, adv);
  const strikeSpec = (st, value, n, full, adv) => (st.powers ? blowRoll : plainRoll)(st, value, n, full, adv);
  function plainRoll(st, value, n, full, adv) { const b = beastOf(zone(st)), ans = beastAnswer(b); return [{ level: st.char.level, raised: st.char.curse || 0, number: value, attackNo: n, dis: !!full, adv: !!adv }, { level: b.level, number: ans.number, answer: 'Absorb' }]; }
  function foeSpec(st, guard, full, adv) { if (st.powers) return foeRoll(st, guard, full, adv); const b = beastOf(zone(st)), mine = answerOf(st.char); return [{ level: b.level, number: num(b.Attack) || 0, dis: !!guard }, { level: st.char.level, raised: st.char.curse || 0, number: mine.number, answer: 'Absorb', dis: !!full, adv: !!adv }]; }
  // ---------- abilities in play. What is in force in a fight stands in st.fight.mods: { id, nm, span, k }; a mark of the span "next" is used up by the roll it serves
  const ATT = ['ha', 'h5', 'hd', 'ab', 'na', 'wa', 'an', 'dp', 'xd', 'best', 'crit', 'top', 'mid', 'aw', 'sd', 'burn', 'xsSpirit'], DEF = ['g5', 'ga', 'ac', 'topa', 'arm', 'fd', 'fm', 'fa', 'skip', 'half', 'back', 'no1', 'w10', 'self', 'fs'], FOR_SPELL = ['ha', 'sd', 'ab'];
  const serves = (m, key, kind) => kind === 'def' ? DEF.indexOf(key) >= 0 : ATT.indexOf(key) >= 0 && (kind === 'blow' ? !m.k.spell && key !== 'sd' && key !== 'burn' : !!m.k.spell || FOR_SPELL.indexOf(key) >= 0);
  function mods(st, kind) { const k = {}; if (st && st.fight && st.fight.mods) for (const m of st.fight.mods) for (const x of Object.keys(m.k)) if (!kind || serves(m, x, kind)) k[x] = (k[x] || 0) + m.k[x]; return k; }
  function used(st, kind) {
    const f = st.fight; if (!f || !f.mods) return;
    for (const m of f.mods) if (m.span === 'next') for (const x of Object.keys(m.k)) if (serves(m, x, kind)) { if (x === 'skip' && m.n > 1) m.n--; else delete m.k[x]; }
    f.mods = f.mods.filter(m => m.span !== 'next' || Object.keys(m.k).some(x => ATT.indexOf(x) >= 0 || DEF.indexOf(x) >= 0));
  }
  const rageDis = (st, name) => !!(st.fight && st.fight.rage && (ASPECT_OF[name] || name) === 'Mind');      // the price of a rage: Mind scores roll with a disadvantage die
  // an edge: one advantage die that waits for the first roll with a score it fits. If that roll has its better die already, the edge goes on waiting
  const lendFits = (st, name) => (st.lend && !st.edge && (st.lend.sc === '*' || st.lend.sc.split('').some(l => LETTER[l] === name)) ? st.lend : null);
  function useLend(st, name) { const l = lendFits(st, name); if (l) st.lend = null; return l ? l.nm : null; }
  function foeAnswer(b, k) {                      // the better answer of the beast that is left to it
    const abs = { name: 'Absorb', number: num(b.Absorb) || 0 }, ev = { name: 'Evade', number: num(b.Evade) || 0 }, best = beastAnswer(b), will = { name: 'Nerve', number: num(b.Nerve) || 0 };
    const a = k.na ? ev : k.ab ? abs : k.wa ? (best.name === 'Evade' ? abs : ev) : best; return k.an && will.number < a.number ? will : a;
  }
  function foeNumber(b, vs, k) { return vs === 'body' ? foeAnswer(b, k) : vs === 'mind' ? ((num(b.Sense) || 0) > (num(b.Nerve) || 0) ? { name: 'Sense', number: num(b.Sense) } : { name: 'Nerve', number: num(b.Nerve) || 0 }) : { name: vs, number: vs === 'Evade' && k.ab ? 0 : num(b[vs]) || 0 }; }
  const strikeAdv = st => !!(st.edge || (st.fight && st.fight.adv) || lendFits(st, wayScore(st, 'force').name));
  function blowRoll(st, value, n, full, adv) {
    const b = beastOf(zone(st)), k = mods(st, 'blow'), ans = foeAnswer(b, k), a = { level: st.char.level, raised: st.char.curse || 0, number: k.top ? 99 : value, attackNo: n, dis: !!full, adv: !!adv || !!k.ha }, d = { level: b.level, number: ans.number, answer: 'Absorb' };
    if (k.h5) a.plus = 5; if (k.hd) d.dis = true; return [unsuited(st, a), d];
  }
  function foeRoll(st, guard, full, adv) {
    const b = beastOf(zone(st)), k = mods(st, 'def'), mine = answerOf(st.char, st), a = { level: b.level, number: num(b.Attack) || 0, dis: !!guard || !!k.fd }, d = { level: st.char.level, raised: st.char.curse || 0, number: mine.number, answer: 'Absorb', dis: !!full, adv: !!adv || !!k.ga };
    if (k.fa) a.adv = true; if (k.fm) a.plus = -5; if (k.w10) a.by = OPEN; if (k.g5) d.plus = 5; return [a, mine.name === 'Evade' ? unsuited(st, d) : d];
  }
  const isBlow = h => h.x.e === 'a' && ['strike', 'kill', 'lay'].indexOf(h.x.arg) >= 0, isCast = h => h.x.cost.some(c => c.p === 'cast');
  // a bolt: a point spell that strikes the body (rulebook 2.2)
  const isBolt = h => h.x.e === 'a' && isCast(h) && (h.x.arg === 'point' || h.x.arg === 'nova') && h.x.vs === 'body';
  function powerRoll(st, h) {                     // the roll of an ability: { name, vs, spec }
    const x = h.x, b = foeOf(st), ch = st.char, blow = isBlow(h), at = blow ? wayScore(st, 'force') : null, name = blow ? at.name : LETTER[x.roll ? x.roll[0] : x.arg === 'word' ? 'V' : 'W'], k = mods(st, blow ? 'blow' : 'spell'), ans = foeNumber(b, x.e === 'c' ? x.roll[1] : lawOf(st) > 1 && isBolt(h) ? 'Evade' : x.vs, k);
    const a = { level: ch.level, raised: ch.curse || 0, number: !blow ? valueOf(ch, name) : k.top ? 99 : at.value, attackNo: 1, dis: clockFull(st) || rageDis(st, name), adv: !!(st.edge || lendFits(st, name) || k.ha || (blow && st.fight && st.fight.adv)) }, d = { level: b.level, number: ans.number, answer: 'Absorb' };
    if (k.h5 || (auto(ch).cast5 && isCast(h))) a.plus = 5; if (k.hd) d.dis = true; if (x.e === 'a') unsuited(st, a);
    return { name: name, vs: ans.name, spec: [a, d] };
  }
  // the dice of a strike or a spell (rulebook 2.2): a point is 1d10 for each Spell Level, extreme energy d20, both hands on the cast; Mind is added once
  const SHAPE = { point: 'd10', best: 'd10', half: 'd10', nova: 'd20', '2d4': '2d4' };
  function powerDice(st, h, up, lv0) {            // lv0: a Quick Cast, at Spell Level 1
    const ch = st.char, x = h.x, lv = lv0 || spellLevel(ch), k = mods(st, isBlow(h) ? 'blow' : 'spell'), sd = (k.sd || 0) + (up || 0);
    if (x.arg === 'word') return { expr: mirOf(st, h).n + 'd6', add: 0 };
    if (x.arg === 'mid') return { expr: gear(ch) ? timesDice(rung(AR.classes.Mid.steps.one[0]), lvDice(ch.level)) : weaponDice('Mid'), add: 0 };
    if (x.arg === 'strike' && gear(ch)) { const w = blowNow(st), more = manyDice(stepUp('d10', sd - 1), Math.min(2, lv)); return { expr: w.die + ' + ' + more, add: w.plain, extra: more }; }
    if (x.arg === 'strike') return { expr: weaponDie(ch, ch.weapon, k.dp || 0) + ' + ' + manyDice(stepUp('d10', sd - 1), Math.min(2, lv)), add: blowScore(ch, ch.weapon) };
    if (!SHAPE[x.arg]) return { expr: '0', add: 0 };
    return { expr: (x.arg === '2d4' ? manyDice(stepUp('d4', sd), 2 * lv) : manyDice(stepUp(SHAPE[x.arg], sd), lv)) + (k.burn ? ' + ' + lv + 'd6' : ''), add: (ch.aspects || {}).Mind || 0 };
  }
  function average(expr) { let v = 0, m; const re = /([+-]?)(?:(\d*)d(\d+)|(\d+))/g, s = minus(expr).replace(/\s+/g, ''); while ((m = re.exec(s))) v += (m[1] === '-' ? -1 : 1) * (m[3] ? (Number(m[2]) || 1) * (Number(m[3]) + 1) / 2 : Number(m[4])); return v; }
  function blowDice(st, met) {                    // what your blow does now: the die, what is added, the extra dice, a second blade
    if (gear(st.char)) return blowNow(st, met);
    const ch = st.char, f = st.fight || {}, k = mods(st, 'blow'), a = auto(ch), asp = ch.aspects || {}, bare = !ch.weapon || ch.weapon === 'Unarmed', cls = k.mid || k.aw ? 'Mid' : ch.weapon, rage = f.rage || 0, die = weaponDie(ch, cls, (k.dp || 0) + (rage > 2 ? 1 : 0));
    let add = blowScore(ch, cls === ch.weapon && bare && a.fist ? 'Strong' : cls); if (k.aw) add += asp.Mind || 0; if (k.xsSpirit) add = Math.max(add, asp.Spirit || 0); if (a.cause) add += ch.scores.Conviction || 0; if (a.will) add += ch.scores.Resilience || 0;
    if (rage) add += 2 * Math.floor((st.hpMax - st.hp) / (rage > 1 ? 5 : 10));
    const more = (k.xd || 0) + (a.xd || 0); return { die: die, add: add, more: more ? more + oneDie(die) : '', two: a.dual && !ch.shield && (cls === 'Fast' || cls === 'Mid') ? die : '', always: !!a.pair, best: !!k.best, crit: !!k.crit };
  }
  const blowText = st => { const w = blowDice(st); return w.die + (w.more ? ' + ' + w.more : '') + (w.add ? ' ' + plus(w.add) : '') + (w.bite && w.bite.n ? ', ' + w.bite.k + ' on ' + w.bite.on : ''); };
  // ---------- the pools and what an ability costs
  function poolMax(ch, p) {
    const s = ch.scores, a = auto(ch); if (p === 'cast') return Math.max(0, s.Awareness || 0); if (p === 'mir') return 3 * Math.max(0, s.Conviction || 0) * (a.deep ? 2 : 1); if (p === 'lay') return Math.max(0, s.Conviction || 0) * ch.level;
    if (p === 'luck') return ((ch.buildTypes || {}).Luck || 0) + (a.onedie ? 1 : 0);
    const d = PW.POOLS[p]; if (!d || !held(ch).some(h => h.name === (d[3] || p) && (!d[2] || h.cls === d[2]))) return 0;
    return BUILDS[d[0]] ? (ch.buildTypes || {})[d[0]] || 0 : d[0].split('').reduce((n, l) => n + Math.max(0, s[LETTER[l]] || 0), 0);
  }
  const ONCE = ['day', 'fight', 'game', 'enc'], NOT_POOL = ONCE.concat(['hp', 'burn']), poolOf = c => (c.p === 'mv' || c.p === 'm' ? 'mir' : c.p === 'luckall' ? 'luck' : c.p);
  const POOL_NAME = { cast: 'Casts', mir: 'Miracle levels', luck: 'Fortune Dice', lay: 'Lay on Hands', Danger: 'Danger Sense' };
  function usesPools(ch) { const o = [], add = p => { if (o.indexOf(p) < 0) o.push(p); }; for (const h of held(ch)) { for (const c of h.x.cost) if (NOT_POOL.indexOf(c.p) < 0) add(poolOf(c)); if (h.x.arg === 'lay') add('lay'); } if (poolMax(ch, 'luck') > 0) add('luck'); return o; }
  const poolsFor = st => { const o = usesPools(st.char); if (st.fights === 'full' && o.indexOf('mir') < 0 && held(st.char).some(h => h.name === 'Destiny: Major miracle')) o.push('mir'); return o; };
  function fillPools(st, which) { for (const p of poolsFor(st)) if (which === 'all' || (p !== 'luck' && (PW.POOLS[p] ? PW.POOLS[p][1] : 'day') === which)) st.pool[p] = poolMax(st.char, p); }
  const pools = st => (st.powers ? Object.keys(st.pool).filter(p => poolMax(st.char, p) > 0).map(p => ({ id: p, name: POOL_NAME[p] || p, left: st.pool[p], max: poolMax(st.char, p), note: p === 'cast' ? 'Spell Level ' + spellLevel(st.char) : '' })) : []);
  function mirOf(st, h) {                         // the levels a miracle spends: { need, n, how }
    const c = h.x.cost.find(y => y.p === 'mv' || y.p === 'm'); if (!c) return null; const a = auto(st.char), v = Math.max(0, st.char.scores.Conviction || 0), any = c.p === 'mv', need = any ? 1 : c.n; let n = any ? Math.max(1, Math.min(v, st.pool.mir || 0)) : c.n, how = '';
    if (a.less && h.sub && !any) { n--; how = 'less'; }                                               // One God: a level less for the miracles of the domain
    if (n && !any && c.n === 1 && a.grace && !st.here.grace) { n = 0; how = 'grace'; } else if (!any && c.n > 1 && c.n <= 5 && a.ear && !st.uses.ear) { n = 0; how = 'ear'; }
    return { need: need, n: n, how: how };
  }
  function limitOf(ch, h, c) {                    // how often: once, or as often as another ability allows
    const a = auto(ch); if (c.p === 'day' && a.pulse2 && h.name === 'Entropic Pulse') return 2; if (c.p === 'day' && a.voice && h.name === 'Speak With Its Voice') return 3; if (c.p === 'fight' && a.wind2 && h.name === 'Second Wind') return 2; return c.n;
  }
  const countOf = (st, h, p) => ((p === 'day' ? st.uses : p === 'game' ? st.ever : p === 'fight' ? (st.fight && st.fight.did) || {} : st.here)[h.id] || 0);
  function lacks(st, h) {                         // why its cost cannot be paid now, or ''
    const ch = st.char, m = mirOf(st, h), free = isCast(h) && auto(ch).freecast && !st.here.freecast;
    if (isCast(h) || h.x.arg === 'best') { const lv = spellLevel(ch), least = Math.max(1, h.least); if (lv < least) return 'it needs Spell Level ' + least + ', and yours is ' + lv; }
    if (m) { if ((ch.scores.Conviction || 0) < m.need) return 'it needs Conviction ' + m.need; if (st.pool.mir < m.n) return 'not enough miracle levels left today'; }
    for (const c of h.x.cost) {
      if (ONCE.indexOf(c.p) >= 0) { if (countOf(st, h, c.p) >= limitOf(ch, h, c)) return { day: 'used today: a night brings it back', fight: 'used in this fight', game: 'used: once in a game', enc: 'used in this encounter' }[c.p]; }
      else if (c.p === 'hp' || c.p === 'burn') { const n = c.p === 'hp' ? c.n : 2 * spellLevel(ch); if (st.hp <= n) return 'it costs ' + n + ' Health Points'; }
      else if (c.p === 'cast') { if (!free && !(st.pool.cast > 0)) return poolMax(ch, 'cast') ? 'no casts left today' : 'you hold no casts: they come from Awareness'; }
      else if (poolOf(c) !== 'mir') { const p = poolOf(c); if (h.x.k.vision && auto(ch).sight) continue; if (!((st.pool[p] || 0) >= c.n)) return poolMax(ch, p) ? 'nothing left of ' + (POOL_NAME[p] || p) : p === 'luck' ? 'you hold no Fortune Dice' : 'you do not hold its pool, ' + (POOL_NAME[p] || p); }
    }
    return h.x.arg === 'lay' && !(st.pool.lay > 0) ? 'nothing left of Lay on Hands' : '';
  }
  function pay(st, h) {
    const ch = st.char, m = mirOf(st, h), count = (o, k) => { o[k] = (o[k] || 0) + 1; };
    if (m) { st.pool.mir -= m.n; if (m.how === 'grace') st.here.grace = 1; if (m.how === 'ear') st.uses.ear = 1; }
    for (const c of h.x.cost) {
      if (c.p === 'day') count(st.uses, h.id); else if (c.p === 'game') count(st.ever, h.id); else if (c.p === 'enc') count(st.here, h.id); else if (c.p === 'fight') count(st.fight.did, h.id);
      else if (c.p === 'hp') { st.hp -= c.n; st.tithed += c.n; } else if (c.p === 'burn') st.hp -= 2 * spellLevel(ch);
      else if (c.p === 'cast') { if (auto(ch).freecast && !st.here.freecast) st.here.freecast = 1; else st.pool.cast--; } else if (c.p === 'luckall') st.pool.luck = 0;
      else if (poolOf(c) !== 'mir' && !(h.x.k.vision && auto(ch).sight)) st.pool[poolOf(c)] -= c.n;
    }
  }
  const listed = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
  function costText(st, h) {
    const ch = st.char, m = mirOf(st, h), o = []; if (m) o.push(m.n ? m.n + (m.n === 1 ? ' miracle level' : ' miracle levels') : 'no miracle levels this time');
    for (const c of h.x.cost) {
      const n = limitOf(ch, h, c);
      if (ONCE.indexOf(c.p) >= 0) o.push(times(n) + { day: ' a day', fight: ' a fight', game: ' a game', enc: ' an encounter' }[c.p]);
      else if (c.p === 'cast') o.push(auto(ch).freecast && !st.here.freecast ? 'no cast this time' : 'one cast'); else if (c.p === 'hp') o.push(c.n + ' Health Points'); else if (c.p === 'burn') o.push(2 * spellLevel(ch) + ' Health Points');
      else if (c.p === 'luckall') o.push('every Fortune Die left'); else if (c.p === 'luck') o.push('a Fortune Die'); else if (poolOf(c) !== 'mir') o.push(h.x.k.vision && auto(ch).sight ? 'no Vision' : c.n + ' of ' + (POOL_NAME[c.p] || c.p));
    }
    if ((h.x.e === 'd' || h.x.e === 'e') && !h.x.cost.some(c => c.p === 'day' || c.p === 'game')) o.push('once an encounter');
    return upperFirst(o.join(', '));
  }
  // what a mark does, in plain words
  const SAYS = { ha: 'your next blow or spell rolls two dice and keeps the higher', h5: 'your roll to hit takes a step of +5', hd: 'its answer to your blow is the lower of two dice', ab: 'it cannot Evade', na: 'it cannot Absorb', wa: 'it must use its weaker answer', an: 'it answers your blows with its Nerve, when that is lower', dp: 'your blow does {n} more of Die Power', xd: 'your blow rolls one more damage die',
    best: 'its damage dice are rolled twice, the higher kept', crit: 'your damage dice are rolled twice and added', top: 'your blow rolls at your ceiling', mid: 'you strike with a Mid weapon', aw: 'you strike with a Mid weapon of force that adds Mind', sd: 'your next spell rolls bigger dice', burn: 'if your next spell lands, it does 1d6 more for each Spell Level', xsSpirit: 'your blows may add Spirit to the damage',
    g5: 'your answers take a step of +5', ga: 'your answers roll two dice and keep the higher', ac: 'you answer its blow with your casting number', topa: 'your answers roll at your ceiling', arm: 'you wear armour of force', fd: 'its blow is the lower of two dice', fm: 'its blow is 5 lower', fa: 'its next blow is the higher of two dice', skip: 'its next blow does not come', half: 'its blows do half damage', back: 'it takes the other half itself', no1: 'nothing takes you below 1 Health Point', w10: 'its blow lands only if it wins by 10', self: 'its next blow strikes itself',
    fs: 'its damage dice are one step smaller', grow: 'you Absorb 2 more and Evade 1 less', rage: 'a rage: +2 damage for every 10 Health Points you miss (every 5 at the second tier), and your Mind scores roll the lower of two dice' };
  const AUTO_SAYS = { addV: 'Conviction is added to your Insight rolls', xd: 'your blows roll one more damage die', prof: 'counted in your blow and in your answers', worn: 'counted in your answers when you wear it', flesh: 'counted in your Absorb, when it is better than what you wear', dual: 'a second blade: it lands too if the same roll would still win at 5 less', pair: 'the second blade lands without the 5', mast: 'counted in the die of your weapon', wind2: 'Second Wind works twice a fight', cast5: 'your spells of one cast take a step of +5', openspell: 'a spell that wins by 10 gives your next spell two dice',
    dread: 'if your Menace wins by 10, it flees', onlyif: 'a Fortune Die that does not help is not spent', onedie: 'one more Fortune Die', save: 'when a blow would drop you, you stand at 1 Health Point', regen: 'below half your Health Points, each round gives back your Stamina', even: 'when the die of a spell shows an even number, its dice are one step bigger', freecast: 'one cast an encounter costs nothing', level1: 'your Spell Level is one higher, never above 10',
    grace: 'one Minor miracle an encounter costs nothing', less: 'the miracles of a domain cost one level less', deep: 'your daily pool of miracles is twice as deep', edge5: 'a blow that wins by 5 gives your next one two dice', cause: 'your blows add Conviction to the damage', fist: 'unarmed, you strike like a Strong weapon with one rank of Mastery', absR: 'half your Resilience is added to Absorb', will: 'your blows add Resilience to the damage', real: 'your half-real illusions do full damage', collect: 'once an encounter, a spent Fortune Die comes back',
    borne: 'a Fortune Die that saves a roll gives back your Stamina in Health Points', harvest: 'a beast dropped in a rage gives back your Stamina in Health Points', breath: 'one Breath comes back each round', pulse2: 'Entropic Pulse works twice a day', mirrors: 'Mirror Step turns three blows', sight: 'I Saw This costs no Vision', ear: 'once a day, a miracle up to Major costs nothing', voice: 'Speak With Its Voice works three times a day', fall: 'a natural 1 of yours gives back a spent Fortune Die' };
  const saysOf = (k, table) => Object.keys(k).map(y => (table[y] ? table[y].replace('{n}', k[y] === 1 ? 'one step' : k[y] + ' steps') : '')).filter(Boolean).join('; ');
  function doesOf(st, h) {                        // what an ability does in this game, in one or two plain sentences
    const x = h.x, ch = st.char, k = x.k, any = x.arg === '*';
    if (x.e === 'f') return 'Not played here: ' + x.why + '.';
    if (x.t === 'auto') return 'Always on: ' + ((k.prof || k.mast) && (LIST.arms[h.name] || {}).cls !== ch.weapon ? 'counted only with its own weapon in hand, and yours is another' : saysOf(k, AUTO_SAYS)) + '.';
    if (x.e === 'd') return 'A sure thing' + (any ? '' : ' at ' + listed(x.arg.split('').map(l => TASK[l]))) + ': the task is held without a roll.';
    if (x.e === 'e') return 'An edge: two dice, the higher kept, on your next roll' + (any ? '' : ' with ' + listed(x.arg.split('').map(l => LETTER[l]))) + '.';
    if (x.e === 'b') { const p = x.arg.split('*'), m = mirOf(st, h); return 'Gives you back ' + (x.arg === 'wind' ? 10 + (ch.scores.Stamina || 0) : x.arg === 'lay' ? 'what you need, from a pool of ' + st.pool.lay : x.arg === 'half' ? 'up to a quarter of your full' : manyDice(p[0], Math.max(1, p[1] === 'SL' ? spellLevel(ch) : m.n))) + ' Health Points.' + (x.t === 'round' ? ' In a fight it is your round.' : ' In a fight it goes with your round.'); }
    const roll = (x.e === 'a' || x.roll) && beastOf(zone(st)) ? powerRoll(st, h) : null, first = roll ? 'Rolls ' + roll.name + ' ' + plus(Math.min(roll.spec[0].number, ceilingOf(ch))) + (roll.spec[0].plus ? ' ' + plus(roll.spec[0].plus) : '') + ' against its ' + roll.vs + '. ' : '';
    if (x.e === 'a') { const d = powerDice(st, h); return first + (x.arg === 'kill' ? 'If it lands, the beast falls.' : x.arg === 'lay' ? 'If it lands, it does what is left in Lay on Hands: ' + st.pool.lay + '.' : 'Damage: ' + d.expr + (d.add ? ' ' + plus(d.add) : '') + (x.arg === 'half' && !auto(ch).real ? ', halved' : x.arg === 'best' ? ', rolled twice, the higher kept' : '') + '.') + (k.drain ? ' What it takes comes back to you, up to what you tithed.' : '') + (st.phase === 'fight' ? '' : ' It begins the fight.'); }
    const s = saysOf(k, SAYS); return first + (roll ? 'If it works, ' + s : upperFirst(s)) + (x.span === 'fight' ? ', for the whole fight' : x.span === 'hit' ? ', until it hits you' : '') + '.' + (x.t === 'round' ? ' It is your round.' : ' It goes with your round.');
  }
  const shortText = s => { s = String(s || ''); if (s.length <= 170) return upperFirst(s); const c = s.slice(0, 170), i = c.lastIndexOf('. '); return upperFirst(i > 70 ? s.slice(0, i + 1) : c.slice(0, c.lastIndexOf(' ')) + '\u2026'); };
  function whyNot(st, h) {                        // '' when it can be used here and now
    if (inFull(st)) return FF.whyNot(st, h, 0); if (wantFull(st) && h.x.e === 'a' && st.phase === 'choose') return 'only in a fight: choose force first'; if (wantFull(st) && fullOf(h)) return fullOf(h).how === 'auto' ? 'it is always on' : 'only in a fight';
    const x = h.x, f = st.fight, ph = st.phase; if (x.e === 'f') return x.why; if (x.t === 'auto') return 'it is always on';
    if (ph === 'rest' && x.e !== 'b') return 'on the road only healing is of use'; if (ph !== 'choose' && ph !== 'fight' && ph !== 'rest') return 'not now';
    if (x.e === 'b' && st.hp >= st.hpMax) return 'you are not hurt'; if (x.arg === 'wind' && ph !== 'fight') return 'only in a fight';
    if ((x.e === 'a' || x.e === 'c') && !(beastOf(zone(st)) && st.beast)) return 'nothing to fight here'; if (x.e === 'c' && ph !== 'fight') return 'only in a fight: choose force first';
    if (x.e === 'd') { if (ph === 'fight') return 'not in the middle of a fight'; const o = scene(st).objective; if (x.arg !== '*' && !x.arg.split('').some(l => TASK[l] === o)) return 'it fits ' + listed(x.arg.split('').map(l => TASK[l])) + ', not ' + o; }
    if (x.e === 'e' && st.edged) return st.lend ? 'an edge is already waiting for your next roll' : 'one edge an encounter, and it is used';
    if (ph === 'fight' && x.t === 'free' && x.e !== 'e' && x.e !== 'a') { if (f.helped === f.round) return 'one helping ability a round'; if (x.k.rage && f.rage) return 'you already rage'; }
    if (ph === 'fight' && f.mods.some(m => m.id === h.id)) return 'it is in force';
    return lacks(st, h);
  }
  const fullOf = h => (PW.FULL && h.x.e === 'f' ? PW.FULL[noClass(h.name)] : null);
  const chanceOf = (st, h) => ((h.x.e === 'a' || h.x.roll) && beastOf(zone(st)) ? odds(powerRoll(st, h).spec) : null);
  function fullItem(st, h) {                      // one line of the list in a game that plays its fights in full
    const f = inFull(st), x = h.x, fu0 = fullOf(h), q = f ? FF.item(st, h) : { why: whyNot(st, h), act: '' }, fu = q.man ? PW.FULL_MAN[noClass(h.name)] : fu0, why = q.why, always = x.t === 'auto' || !!(fu && fu.how === 'auto'), cost = always || (x.e === 'f' && !fu) ? '' : x.e === 'f' ? (fu.once ? upperFirst('once a ' + fu.once) : '') : costText(st, h), o = f && st.guide && !why ? q.chance : null;
    const act = f ? q.act : '', does = fu ? (fu.how === 'auto' ? 'Always on in a full fight: ' : 'In a full fight: ') + fu.says + '.' : doesOf(st, h).replace(/ It is your round\.$/, '').replace(/ It goes with your round\.$/, '').replace(/ In a fight it is your round\.$/, '').replace(/ In a fight it goes with your round\.$/, '').replace(' It begins the fight.', '');
    return { id: h.id, g: h.g, name: h.name + (h.n > 1 ? ' \u00d7' + h.n : ''), effect: fu ? 'c' : x.e, text: shortText(h.text), does: does, cost: [act ? upperFirst(act) : '', act && cost ? lowerFirst(cost) : cost].filter(Boolean).join(', '), ok: !why, always: always, played: x.e !== 'f' || !!fu, why: why, quick: f ? q.quick || null : null, chance: q.chance || null, guide: o ? 'Guide: ' + pct(o.win, o.of) + ' to work.' : null };
  }
  function curseItems(st) {                       // a curse chosen from the sixty-four: its boon and its bane, played or not
    const n = st.char.curseId; if (!n || !CUT) return []; const c = dep.curses.byNumber(n), p = CUT[n] || {}, no = p.no || 'its text gives no number and no die that this game rolls', full = wantFull(st);
    const say = (w, t) => (!t ? 'Not played here: ' + no + '.' : !full && /full fight/.test(t) && !/;/.test(t) ? 'Only in a full fight: ' + t.replace(/,? ?in (?:a|the first round of a) full fight,? ?/, ' ').trim() + '.' : upperFirst(t) + '.');
    return ['boon', 'bane'].map(w => ({ id: 'curse:' + w, g: 'curse', name: c.title + ': ' + w, effect: p[w] ? 'c' : 'f', text: shortText(c[w]), does: say(w, p[w]), cost: '', ok: false, always: !!p[w], played: !!p[w], why: p[w] ? 'it is always on' : no, guide: null }));
  }
  function powers(st) {                           // the list behind "Use an ability": every ability of the character, in its group
    if (!st.powers || ['choose', 'fight', 'rest'].indexOf(st.phase) < 0) return null;
    const full = wantFull(st), items = held(st.char).map(h => { if (full) return fullItem(st, h); const why = whyNot(st, h), o = st.guide && !why ? chanceOf(st, h) : null; return { id: h.id, g: h.g, name: h.name + (h.n > 1 ? ' \u00d7' + h.n : ''), effect: h.x.e, text: shortText(h.text), does: doesOf(st, h), cost: h.x.e === 'f' || h.x.t === 'auto' ? '' : costText(st, h), ok: !why, always: h.x.t === 'auto', played: h.x.e !== 'f', why: why, guide: o ? 'Guide: ' + pct(o.win, o.of) + ' to work.' : null }; });
    for (const c of curseItems(st)) items.push(c);
    const rank = i => (i.ok ? 0 : i.always ? 2 : i.played ? 1 : 3);
    return { items: items, ready: items.filter(i => i.ok).length, groups: Object.keys(GROUPS).map(g => ({ id: g, name: GROUPS[g], items: items.filter(i => i.g === g).map((i, n) => [rank(i), n, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(a => a[2]) })).filter(g => g.items.length).map((g, n) => [g.items[0].ok ? 0 : 1, n, g]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(a => a[2]) };      // a group with something ready comes first
  }
  // how many abilities of the rulebook have each effect, for the page
  function powerCount(full) { const n = { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, all: 0 }; if (!PW) return n; for (const m of [PW.magic, PW.arms, PW.perks].concat(Object.values(PW.classes))) for (const q of Object.values(m)) { n[q.code.charAt(0)]++; n.all++; } if (full && PW.FULL) { const seen = (t, k) => { if (t.code.charAt(0) === 'f' && PW.FULL[noClass(k)]) { n.f--; n.c++; } }; for (const m of [PW.magic, PW.arms, PW.perks].concat(Object.values(PW.classes))) for (const k of Object.keys(m)) seen(m[k], k); } return n; }
  const tale = (st, h, x) => Object.assign({}, scene(st, st.phase === 'rest' ? st.at - 1 : st.at), { ability: h.say, Ability: upperFirst(h.say) }, x);
  const sayUse = (st, kind, h, x) => fill(pickOf(st, 'use ' + kind, T.use[kind], st.steps.length), tale(st, h, x));
  const lentLine = (st, lent, win) => { if (lent) put(st, 'text', sayUse(st, win ? 'e_win' : 'e_loss', { say: lent }), { part: 'edge', win: win, nm: lent }); };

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
  function sideView(p, name, what) { return { name: name, what: what + (p.bare ? bareWords : ''), dice: p.dice.slice(), die: p.die, num: p.num, step: p.step, adv: p.adv, total: p.total }; }
  function sideText(s) {
    return s.name + ' (' + s.what + '): ' + (s.dice.length > 1 ? s.dice.join(' and ') + ', keep ' + s.die : s.die) + ' ' + (s.num < 0 ? '\u2212' : '+') + ' ' + Math.abs(s.num) +
      (s.step ? ' ' + (s.step < 0 ? '\u2212' : '+') + ' ' + Math.abs(s.step) : '') + ' = ' + s.total;
  }
  function putRoll(st, r, aName, aWhat, bName, bWhat) {      // mini: in a full fight the page shows the dice on one small line
    const a = sideView(r.attack, aName, aWhat), b = sideView(r.answer, bName, bWhat);
    put(st, 'roll', sideText(a) + '. ' + sideText(b) + '. ' + upperFirst(r.why) + '.', Object.assign({ a: a, b: b, win: r.win === 'attack' ? 'a' : 'b', why: r.why }, st.fight && st.fight.full ? { mini: 1 } : {}));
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
      const r = duel(Object.assign({}, spec[0], { deck: fixedDie(spec[0].fixed || k) }), Object.assign({}, spec[1], { deck: fixedDie(spec[1].fixed || j) }));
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
      const r = duel(Object.assign({}, spec[0], { deck: fixedDie(youAct ? k : otherDie) }), Object.assign({}, spec[1], { deck: fixedDie(youAct ? otherDie : k) }));
      if ((r.win === 'attack') === youAct) return k;
    }
    return null;
  }
  function diceMax(expr) {                        // the most a damage expression can give
    let t = 0, m; const s = String(expr).replace(/\s+/g, '').replace(/\u2212/g, '-'), re = /([+-]?)(?:(\d*)d(\d+)|(\d+))/g;
    while ((m = re.exec(s))) { const sg = m[1] === '-' ? -1 : 1, k = m[2] ? Number(m[2]) : 1; if (m[3]) t += sg > 0 ? k * Number(m[3]) : -k; else t += sg * Number(m[4]); }
    return Math.max(0, t);
  }
  function gsay(st, kind, v) { const list = G[kind]; if (!list || !list.length) return ''; const t = fill(list[S.draw(st.seed, 'guide ' + kind + ' ' + st.steps.length, list.length)], v); return st.duel ? fightWords(t) : t; }
  const fightWords = t => String(t).replace(/\ban encounter\b/g, 'a fight').replace(/\bAn encounter\b/g, 'A fight').replace(/\bencounter/g, 'fight').replace(/\bEncounter/g, 'Fight');      // a fight that stands alone knows no encounters
  function gput(st, kind, v, x) { if (!st.guide) return; const t = gsay(st, kind, v); if (t) put(st, 'guide', t, Object.assign({ g: kind }, x)); }
  function gfirst(st, key, v) {                   // a rule, the first time it shows: once a game
    if (!st.guide || (st.seen && st.seen[key])) return;
    const t = gsay(st, 'first_' + key, Object.assign({ open: OPEN, rounds: ROUNDS }, v)); if (!t) return;
    if (!st.seen) st.seen = {}; st.seen[key] = 1; put(st, 'guide', t, { g: 'first_' + key });
  }
  function gwhy(st, r, spec, youAct, who) {            // after a roll: what you needed on the die
    if (!st.guide) return;
    const me = youAct ? r.attack : r.answer, other = youAct ? r.answer : r.attack, need = needDie(spec, other.die, youAct), b = who ? { kind: who } : beastOf(zone(st));
    const v = { need: need, beast: b ? b.kind : 'beast', die: me.die + (me.dice.length > 1 ? (me.adv < 0 ? ', the lower of your two dice' : ', the higher of your two dice') : '') };
    let kind;
    if (youAct) kind = need == null ? 'why_foe20' : need >= 20 ? 'why_only20' : need <= 2 ? 'why_any' : 'why_need';
    else kind = need === 1 ? (other.die === 1 ? 'hold_any' : 'hold_easy') : need >= 20 ? 'hold_only20' : 'hold_need';
    gput(st, kind, v, { need: need, you: youAct ? 'act' : 'answer' });
    if (r.attack.die === 1) gfirst(st, 'nat1', v);
    if (r.attack.die === 20 || r.answer.die === 20) gfirst(st, 'nat20', v);
  }
  // ---------- Allure: how a place takes the character on sight, before a word; once for each zone
  function door(st) {                             // every number of that roll, built in one place: for the roll and for the Guide
    const c = camp(st), z = zone(st), b = beastOf(z), ch = st.char, cap = ceilingOf(ch), top = ceiling(z.level), sharp = b ? Math.min(AL.tenant, Math.max(0, num(b.Sense) || 0)) : 0;
    const era = DATA.peoples && DATA.peoples[c.era] && DATA.peoples[c.era].peoples, d = { cap: top, sharp: sharp, place: top + sharp, nerve: b ? num(b.Nerve) || 0 : 0, outfit: ch.outfit || 0 };
    d.home = !!(ch.people && c.people && c.people.people === ch.people);
    d.wonder = !!(ch.people && !d.home && era && era.length < MOST && !era.some(p => p.people === ch.people));   // where every people lives, nobody is a wonder
    for (const s of FIRST) d[s] = Math.min(valueOf(ch, s), cap);
    return d;
  }
  function judge(d, score, mine, its) {           // one pair of dice: the totals, and how the place takes it ('wary': a wonder that lost, before the nerve test)
    const a = Math.min(TOTAL, mine + d[score] + d.outfit), p = Math.min(AL.top, its + d.place), by = a - p, win = mine === 20 || by > 0;
    return { a: a, p: p, by: by, win: win, kind: win ? (d.wonder || mine === 20 || by >= OPEN ? 'admired' : 'welcome') : d.wonder ? 'wary' : by <= -OPEN ? 'affront' : 'stranger' };
  }
  const nerveOf = (d, mine, its) => { const a = Math.min(TOTAL, mine + d.Charisma), p = Math.min(TOTAL, its + d.nerve); return { a: a, p: p, win: a > p }; };
  function allureOdds(st, score) {                // every pair of dice: exact counts. For a wonder each lost pair meets every pair of the nerve test
    const d = door(st), n = { welcome: 0, admired: 0, stranger: 0, affront: 0, wary: 0 }; let of = 0, bad = 0;
    for (let k = 1; k <= 20; k++) for (let j = 1; j <= 20; j++) { const w = weight(k, d.home ? 1 : 0); of += w; n[judge(d, score, k, j).kind] += w; if (!nerveOf(d, k, j).win) bad++; }
    if (d.wonder) { for (const x of Object.keys(n)) n[x] *= 400; n.affront = n.wary / 400 * bad; of *= 400; }
    return { win: n.welcome + n.admired, admired: n.admired, affront: n.affront, of: of, wonder: d.wonder, home: d.home };
  }
  function doorWays(st) {                         // the two big buttons and the quiet one
    const d = door(st), dice = d.home ? ', two dice, the higher kept' : '';
    return FIRST.map(s => {
      const n = d[s] + d.outfit, o = st.guide ? allureOdds(st, s) : null;
      return { id: 'allure-' + s.toLowerCase(), go: { c: 'allure', s: s }, name: 'With ' + s, score: s, bonus: n, act: 'With ' + s + ' ' + plus(n), label: (s === 'Charisma' ? 'Let them like you' : 'Let them believe you') + dice, warn: '',
        detail: 'd20 ' + plus(d[s]) + ', outfit ' + plus(d.outfit) + ', against d20 ' + plus(d.place) + ' for the place, never above ' + AL.top + '.',
        guide: o && 'Guide: ' + (d.wonder ? pct(o.admired, o.of) + ' to be welcome, and then you are admired' : pct(o.win, o.of) + ' to be welcome or better, ' + pct(o.admired, o.of) + ' to be admired') + '; ' + pct(o.affront, o.of) + ' to give an affront.' };
    }).concat([{ id: 'allure-none', go: { c: 'allure', s: '' }, name: 'Slip in unseen', score: '', bonus: 0, quiet: true, act: 'Slip in unseen', label: 'No roll, and nothing comes of it', warn: '', detail: 'The place does not make up its mind about you.', guide: null }]);
  }
  function doorAdvice(st) {                       // the better chance to be welcome, then the smaller chance of an affront; or the back way
    const a = allureOdds(st, FIRST[0]), b = allureOdds(st, FIRST[1]), v = vars(st), i = b.win > a.win || (b.win === a.win && b.affront < a.affront) ? 1 : 0, o = i ? b : a;
    v.score = FIRST[i]; v.pct = pct(o.win, o.of); v.bad = pct(o.affront, o.of);
    return gsay(st, o.affront > o.win ? 'adv_door_slip' : a.win === b.win && a.affront === b.affront ? 'adv_door_tie' : 'adv_door_best', v);
  }
  function doorScene(st) {
    const sn = scene(st), d = door(st), k = st.at, say = kind => fill(pickOf(st, 'allure ' + kind, T.allure[kind], k), sn), v = vars(st);
    st.phase = 'door';
    put(st, 'sub', T.allure.title);
    put(st, 'text', [say('scene'), d.home ? say('home') : d.wonder ? say('strange') : '', st.char.helm ? say('helm') : ''].filter(Boolean).join(' '), { part: 'door' });
    put(st, 'ask', say('ask'));
    put(st, 'num', 'The place rolls d20 ' + plus(d.place) + ', never above ' + AL.top + ': ceiling ' + plus(d.cap) + ', Sense of the ' + sn.beast + ' ' + plus(d.sharp) + '. You add ' + FIRST.map(s => s + ' ' + plus(d[s])).join(' or ') + ', and ' + plus(d.outfit) + ' for your outfit.' + (d.wonder ? ' Nerve of the ' + sn.beast + ': ' + plus(d.nerve) + '.' : ''));
    gfirst(st, 'door', v); if (d.wonder) gfirst(st, 'wonder', v);
  }
  function firstLook(st, score, rng) {
    if (st.phase !== 'door') throw new Error('no place is making up its mind about you now');
    if (score !== '' && FIRST.indexOf(score) < 0) throw new Error('Charisma, Conviction, or nothing at all');
    rng = rng || RNGS.get(st) || Math.random;
    const z = zone(st), sn = scene(st), d = door(st), k = st.at, b = beastOf(z), say = kind => fill(pickOf(st, 'allure ' + kind, T.allure[kind], k), sn);
    st.steps.push({ c: 'allure', s: score, d: [] });
    const seen = kind => st.looks.push({ zone: zoneIx(st), s: score, kind: kind, wonder: d.wonder });
    if (!score) { put(st, 'you', 'Slip in unseen.'); put(st, 'text', say('slip'), { part: 'allure', look: 'unseen' }); seen('unseen'); return meet(st); }
    put(st, 'you', 'Let them see you, with ' + score + '.');
    const mine = d.home ? [die(st, rng, 20), die(st, rng, 20)] : [die(st, rng, 20)], m = Math.max.apply(null, mine), its = die(st, rng, 20), r = judge(d, score, m, its);
    const cut = (sum, total) => (sum > total ? ', never above ' + total : ''), who = { stranger: 'a stranger', affront: 'an affront', welcome: 'welcome', admired: 'admired', wary: 'no welcome' };
    showRoll(st, { name: 'You', what: score + (d.outfit ? ' and outfit' : '') + cut(m + d[score] + d.outfit, r.a), dice: mine, die: m, num: d[score], step: d.outfit, adv: d.home ? 1 : 0, total: r.a },
      { name: 'The place', what: 'level ' + z.level + (d.sharp ? ' and Sense' : '') + cut(its + d.place, r.p), dice: [its], die: its, num: d.cap, step: d.sharp, adv: 0, total: r.p }, r.win,
      (m === 20 && r.by < OPEN ? 'a natural 20' : r.by === 0 ? 'a tie goes to the place' : r.win ? r.a + ' beats ' + r.p : r.p + ' beats ' + r.a) + ': ' + who[r.kind]);
    whyLook(st, k2 => judge(d, score, k2, its).win, m, 'door');
    let kind = r.kind;
    if (kind === 'wary') {                        // a wonder: the nerve test comes before the affront
      put(st, 'text', say('nerve'), { part: 'nerve' });
      const m2 = die(st, rng, 20), i2 = die(st, rng, 20), n = nerveOf(d, m2, i2);
      showRoll(st, { name: 'You', what: 'Charisma' + cut(m2 + d.Charisma, n.a), dice: [m2], die: m2, num: d.Charisma, step: 0, adv: 0, total: n.a },
        { name: 'The ' + sn.beast, what: 'Nerve' + cut(i2 + d.nerve, n.p), dice: [i2], die: i2, num: d.nerve, step: 0, adv: 0, total: n.p }, n.win, n.win ? n.a + ' beats ' + n.p : n.a === n.p ? 'a tie goes to the ' + sn.beast : n.p + ' beats ' + n.a);
      whyLook(st, k2 => nerveOf(d, k2, i2).win, m2, 'nerve');
      kind = n.win ? 'cowed' : 'affront';
    }
    const line = say(d.wonder && kind !== 'cowed' ? 'wonder_' + kind : kind), x = { part: 'allure', look: kind };
    if (d.wonder) x.wonder = true;
    if (kind === 'admired') { st.edge = true; st.helper = true; put(st, 'text', line + ' ' + say('helper'), x); }
    else if (kind === 'stranger') put(st, 'text', line + ' ' + say('talk'), x);
    else if (kind === 'cowed') put(st, 'text', line + ' ' + say('calm'), x);
    else if (kind === 'affront') { put(st, 'text', line + ' ' + fill(pickOf(st, 'allure rude ' + sn.beast, T.allure.rude[sn.beast] || T.allure.rude_other, k), sn), x); tick(st, 'affront'); }
    else put(st, 'text', line, x);
    if (r.win) {                                  // one true thing: the rumour of the zone is wrong
      if (st.rumourZone === zoneIx(st) && st.rumourShown === false) rumourCheck(st);
      else if (sn.rumour && st.rumourZone !== zoneIx(st)) put(st, 'text', say('rumour') + ' ' + fill(pickOf(st, 'rumour wrong', T.rumour.wrong, k), sn), { part: 'truth' });
    }
    seen(kind);
    return meet(st);
  }
  function showRoll(st, a, b, win, why) { put(st, 'roll', sideText(a) + '. ' + sideText(b) + '. ' + upperFirst(why) + '.', { a: a, b: b, win: win ? 'a' : 'b', why: why }); }
  function whyLook(st, wins, rolled, what) {      // what you needed on the die
    if (!st.guide) return;
    let need = null; for (let k = 1; k <= 20 && need == null; k++) if (wins(k)) need = k;
    gput(st, 'why_' + what + (need == null ? '_none' : need === 1 ? '_any' : ''), Object.assign(vars(st), { need: need, die: rolled }), { need: need, you: 'act' });
  }
  const better = (a, b) => a.win * b.of - b.win * a.of;        // above 0: a is the better chance
  function advice(st) {                           // one line, by the stated rules of the Guide
    if (st.duel) return !st.guide || st.phase === 'end' ? '' : st.phase === 'fate' ? roadAdvice(st) : FF.advice(st);
    if (!st.guide || st.phase === 'end' || st.at >= camp(st).chain.length) return '';
    if (st.phase === 'door') return doorAdvice(st);
    if (st.phase === 'fate' || st.phase === 'rest') return roadAdvice(st);
    if (inFull(st)) return FF.advice(st);
    const z = zone(st), b = beastOf(z), v = vars(st), full = clockFull(st);
    if (st.phase === 'fight') {
      if (!st.fight || !st.beast || !b) return '';
      const f = st.fight, hit = odds(blowSpec(st, fightUse(st), full, strikeAdv(st))), foe = odds(foeSpec(st, false, full));
      v.maxdmg = diceMax(foeHurts(st, b)); v.hp = st.hp; v.hit = pct(hit.win, hit.of); v.foe = pct(foe.win, foe.of);
      if (v.maxdmg >= st.hp) return gsay(st, 'adv_fight_flee', v);
      const ahead = (f.foe0 - st.beast.hp) * st.hpMax > (f.hp0 - st.hp) * st.beast.max;
      if (st.powers && !(f.round >= ROUNDS && ahead)) {      // a spell or a strike that does more than your blow, on the average, with the misses counted
        const w = blowDice(st), blow = hit.win / hit.of * Math.min(st.beast.hp, average(w.die) + average(w.more || '0') + w.add); let best = null;
        for (const h of held(st.char)) if (h.x.e === 'a' && !whyNot(st, h)) { const o = chanceOf(st, h), d = powerDice(st, h), full1 = h.x.arg === 'kill' ? st.beast.hp : h.x.arg === 'lay' ? st.pool.lay : (average(d.expr) + d.add) * (h.x.arg === 'half' && !auto(st.char).real ? 0.5 : 1), m = o.win / o.of * Math.min(full1, st.beast.hp); if (!best || m > best.m) best = { m: m, o: o, h: h }; }
        if (best && best.m > blow) return gsay(st, 'adv_spell', { ability: best.h.name, Ability: best.h.name, dmg: Math.round(best.m), blow: Math.round(blow), pct: pct(best.o.win, best.o.of) });
      }
      return gsay(st, f.round >= ROUNDS && ahead ? 'adv_fight_guard' : 'adv_fight_attack', v);
    }
    const nw = wayScore(st, 'wits').name, nd = wayScore(st, 'words').name, uw = usesOf(st, nw), ud = usesOf(st, nd);
    const ow = odds(waySpec(st, 'wits', uw + 1, full, st.edge || !!lendFits(st, nw))), od = odds(waySpec(st, 'words', ud + 1, full, st.edge || !!lendFits(st, nd))), cmp = better(ow, od), out = [];
    if (st.powers) {                              // a sure thing that fits, and healing below half
      const can = held(st.char).filter(h => (h.x.e === 'd' || h.x.e === 'b') && !whyNot(st, h)), sure = can.find(h => h.x.e === 'd'), heal = can.find(h => h.x.e === 'b');
      if (sure) out.push(gsay(st, 'adv_sure', { ability: sure.name, Ability: sure.name })); if (heal && st.hp * 2 < st.hpMax) out.push(gsay(st, 'adv_heal', { ability: heal.name, Ability: heal.name, hp: st.hp, hpmax: st.hpMax }));
    }
    if (cmp === 0 && uw === ud) { v.pct = pct(ow.win, ow.of); out.push(gsay(st, 'adv_tie', v)); }
    else {
      const best = cmp > 0 || (cmp === 0 && uw < ud) ? 'wits' : 'words', o = best === 'wits' ? ow : od;
      v.way = best; v.pct = pct(o.win, o.of); out.push(gsay(st, 'adv_best', v));
      if ((best === 'wits' ? uw : ud) > 0) out.push(gsay(st, 'adv_used', v));
    }
    if (b && st.beast) {
      v.maxdmg = diceMax(foeHurts(st, shownFoe(st))); v.hp = st.hp;
      if (v.maxdmg >= st.hp) out.push(gsay(st, 'adv_force_deadly', v));
      if (st.clocks[zoneIx(st)] >= WARN_AT) out.push(gsay(st, 'adv_force_tick', v));
    }
    return out.filter(Boolean).join(' ');
  }
  // the number a move of the player's own rolls with, here and now: for the list on the page, for the Guide and for the roll
  function ownSpec(st, value, n, name, words, after) { const s = (st.phase === 'fight' ? plainRoll : groundSpec)(st, value, n, clockFull(st) || rageDis(st, name), st.edge || !!lendFits(st, name)); if (!st.char.curseId || st.phase === 'fight') return s; if (after) s.after = 1; return cursed(st, s, name, words); }
  // the box "Your own move": the list with its bonuses, what the roll is against, and with the Guide on the exact chance of each score
  function own(st, words) {                       // words: what is written in the box so far, for a build type
    if (inFull(st)) return FF.own(st, words, ownList(st.char, words));
    if (st.phase !== 'choose' && st.phase !== 'fight') return null;
    const z = zone(st), b = beastOf(z), full = clockFull(st), fight = st.phase === 'fight', ans = fight ? beastAnswer(b) : null, foe = st.guide && fight ? odds(foeSpec(st, false, full)) : null;
    let best = null;
    const list = ownList(st.char, words).map(o => {
      const n = usesOf(st, o.name) + 1, rep = X.repeat(n, false, false), x = { name: o.name, kind: o.kind, bonus: o.bonus, way: o.way, use: n, step: rep.step, dis: full || rep.dis || rageDis(st, o.name), adv: !!st.edge || !!lendFits(st, o.name), guide: null };
      if (o.build) x.build = o.build.name;
      x.label = o.name + ' ' + plus(o.bonus) + (o.build ? ' with ' + o.build.name : '') + (rep.step ? ', ' + plus(rep.step) + ' (used here)' : '');
      x.dice = diceWords(x.dis, x.adv);
      if (st.guide) {
        const c = odds(ownSpec(st, o.value, n, o.name, words)); if (!best || better(c, best.c) > 0) best = { c: c, name: o.name };
        x.guide = 'Guide: ' + o.name + ' has ' + pct(c.win, c.of) + ' to win' + (fight ? '; if it fails, the blow of the ' + b.kind + ' lands ' + pct(foe.win, foe.of) + '.' : ', ' + pct(c.clean, c.of) + ' to win clean.');
      }
      return x;
    });
    return { list: list, max: OWN_MAX, fight: fight, best: list.reduce((a, x) => (x.bonus > a.bonus ? x : a), list[0]).name,
      about: fight ? 'Your score against the ' + b.kind + '. Win: it does not strike this round, and your next blow rolls two dice and keeps the higher. Lose: it strikes.'
        : 'Your score against the ground. It is one of your tries. A clean win calms the clock, a loss stirs it.',
      detail: 'Against ' + (fight ? 'the ' + ans.name + ' of the ' + b.kind + ': d20 ' + plus(Math.min(ans.number, ceiling(b.level))) : 'the ground: d20 ' + plus(ceiling(z.level))) + '. A win by ' + OPEN + ' is clean. The same score again here: 5 less.',
      advice: best ? gsay(st, 'adv_own', { score: best.name, pct: pct(best.c.win, best.c.of) }) : '' };
  }
  // the button "Look around first": once an encounter, outside a fight
  function look(st) {
    if (st.phase !== 'choose' || st.looked) return null;
    const z = zone(st), v = valueOf(st.char, 'Awareness'), full = clockFull(st), lent = !!lendFits(st, 'Awareness'), o = st.guide ? odds(groundSpec(st, v, 1, full, lent)) : null;
    return { id: 'look', act: 'Look around first.', bonus: Math.min(v, ceilingOf(st.char)), label: 'Awareness ' + plus(Math.min(v, ceilingOf(st.char))) + diceWords(full, lent) + (st.edge ? '. Win: one true thing; your helper already gives you the die. Lose: one tick.' : '. Win: your next roll here keeps the higher of two dice. Lose: one tick.'),
      detail: 'Against d20 ' + plus(ceiling(z.level)) + '. Once an encounter, not a try.', guide: o ? 'Guide: ' + pct(o.win, o.of) + ' to win.' : null };
  }
  const diceWords = (dis, adv) => dis && adv ? ', one die (the better and the worse cancel)' : dis ? ', two dice, the lower kept' : adv ? ', two dice, the higher kept' : '';
  function setGuide(st, on) { st.guide = !!on; if (!st.seen) st.seen = {}; return st; }

  // ---------- the clock of a zone
  function tick(st, kind) {
    if (st.duel) return;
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
  const clockFull = st => !st.duel && st.clocks[zoneIx(st)] >= ticksMax(zone(st));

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
  function beastLine(st, b) {
    return b.kind + ', level ' + b.level + ': Attack ' + b.Attack + ', damage ' + foeHurts(st, b) + ', Absorb ' + b.Absorb + ', Evade ' + b.Evade + ', ' + b.HP + ' Health Points, move ' + b.move + '.' + (lawOf(st) > 2 ? ' It wears ' + skinOf(b).word + '.' : '');
  }
  function thread(st) {                           // what the last encounter left: told first in the next one
    const c = camp(st), last = st.results[st.results.length - 1], pz = c.zones[last.zone], pb = beastOf(pz), k = st.at;
    const v = { prev: pz && pz.name ? pz.name.name : 'the last place', pbeast: pb ? pb.kind : 'beast' }, key = last.pow && last.won ? 'pow_won' : last.own ? (last.won ? 'own_won' : 'own_lost') + (fits(last.own.t) ? '' : '_plain') : last.won ? last.way : 'lost';
    if (last.own) v.own = quoted(last.own.t, true);
    if (last.pow) { v.ability = last.pow; v.way = last.way; }
    const words = last.own && fits(last.own.t) ? { own: last.own.t } : null, out = [fill(pickOf(st, 'thread ' + key, T.thread[key], k), v)];
    if (last.help) out.push(pickOf(st, 'thread own fight', T.thread.own_fight, k));
    if (!last.won && last.fled) out.push(fill(pickOf(st, 'thread fled', T.thread.fled, k), v));
    if (st.hp * 2 < st.hpMax) out.push(fill(pickOf(st, 'thread badly', T.thread.badly, k), v));
    else if (last.hurt && !(st.powers && st.hp >= st.hpMax)) out.push(fill(pickOf(st, 'thread hurt', T.thread.hurt, k), v));
    if (st.clocks[last.zone] >= WARN_AT) out.push(fill(pickOf(st, 'thread awake', T.thread.awake, k), v));
    return { text: out.join(' '), words: words, ref: { zone: v.prev, won: !!last.won, way: last.won ? last.way : null } };
  }
  function arrive(st) {
    const c = camp(st), z = zone(st), zi = zoneIx(st), b = beastOf(z), sc = scene(st), w = world(st), k = st.at;
    st.phase = 'choose'; st.tries = 0; st.used = { force: 0, wits: 0, words: 0 }; st.fight = null; st.fledHere = 0; st.hpIn = st.hp; st.safeTold = false; st.lastWay = null;
    st.usedBy = {}; st.edge = false; st.looked = false; st.lastOwn = null; st.fightOwn = null;
    if (st.powers) { st.here = {}; st.lend = null; st.edged = false; st.lastPow = null; fillPools(st, 'fight'); }
    st.beast = b ? { hp: Math.max(1, num(b.HP) || 1), max: Math.max(1, num(b.HP) || 1) } : null;
    put(st, 'head', 'Encounter ' + sc.n + ' of ' + sc.of + ': ' + sc.zone);
    if (st.at > 0 && st.results.length) { const th = thread(st); put(st, 'text', th.text, Object.assign({ part: 'thread', thread: th.ref }, th.words)); }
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
    if (st.allure) { st.helper = false; if (!st.looks.some(l => l.zone === zi)) return doorScene(st); }      // the first time here, in a game that plays Allure
    meet(st);
  }
  function meet(st) {                             // the task, the three ways, the saying and the numbers of the zone
    const z = zone(st), zi = zoneIx(st), b = beastOf(z), sc = scene(st), k = st.at;
    st.phase = 'choose';
    put(st, 'text', sc.want + ' ' + sc.block, { part: 'want' });
    put(st, 'ask', pickOf(st, 'ways', T.ways, k) + ' By force: ' + lowerFirst(sc.acts.force) + '. By wits: ' + lowerFirst(sc.acts.wits) + '. By words: ' + lowerFirst(sc.acts.words) + '. ' + pickOf(st, 'ways own', T.ways_own, k), { part: 'ways' });
    if (sc.saying) put(st, 'saying', sc.saying, { of: sc.sayingOf });
    if (b) put(st, 'num', wantFull(st) ? FF.foeLine(st, FF.sizedOf(st)) : beastLine(st, b));
    put(st, 'num', 'Zone card: level ' + z.level + ', clock ' + st.clocks[zi] + ' of ' + ticksMax(z) + ', second tenant: ' + lowerFirst(z.second_tenant) + '. The ground rolls d20 ' + plus(ceiling(z.level)) + '.' +
      (clockFull(st) ? ' The clock is full here: your rolls use a disadvantage die.' : ''));
    gfirst(st, 'ways', vars(st));
    return st;
  }
  function advance(st) {
    st.at++; st.fight = null; st.beast = null;
    if (st.at >= camp(st).chain.length) finish(st); else if (st.powers) road(st); else arrive(st);
  }
  // ---------- between two encounters: go on, ten minutes, or a night (rulebook 1.3); the night costs a tick on the clock of the zone ahead (rulebook 1.2)
  function road(st) { st.phase = 'rest'; st.lend = null; put(st, 'sub', T.rest.title); put(st, 'ask', fill(pickOf(st, 'rest ask', T.rest.ask, st.at), scene(st))); gfirst(st, 'rest', vars(st)); return st; }
  const breath = st => (st.rested ? 0 : 10 + (st.char.scores.Stamina || 0)), night = st => (st.char.curseId === 13 ? 0 : st.char.curseId === 5 ? st.hpMax : Math.ceil(st.hpMax / 2));
  function roadWays(st) {
    const back = Math.min(st.hpMax - st.hp, breath(st)), sleep = Math.min(st.hpMax - st.hp, night(st)), zi = zoneIx(st);
    return [['go', 'Go on at once', 'No rest, and no tick', 'You go into ' + scene(st).zone + ' with ' + st.hp + ' of ' + st.hpMax + ' Health Points.'],
      ['breather', 'A short breather', 'Ten minutes: ' + (st.rested ? 'no Health Points this time' : back + ' Health Points back') + ', no tick', 'It gives back 10 + Stamina, once between two nights.'],
      ['night', 'Rest for the night', st.char.curseId === 13 ? 'Your curse: a night alone gives you nothing. One tick' : sleep + ' Health Points back, every pool full, one tick', 'Half your full Health Points, rounded up. The clock of ' + scene(st).zone + ' stands at ' + st.clocks[zi] + ' of ' + ticksMax(zone(st)) + '.']]
      .map(w => ({ id: 'rest-' + w[0], go: { c: 'rest', r: w[0] }, name: w[1], score: '', bonus: 0, quiet: true, act: w[1], label: w[2], warn: '', detail: w[3], guide: null }));
  }
  function dawn(st) { st.winded = false; st.morning = st.char.curseId === 35; st.idle = !st.fought; st.fought = false; }      // what a new day changes for a curse
  function restAct(st, r, rng) {
    if (st.phase !== 'rest') throw new Error('there is no time to rest now'); if (['go', 'breather', 'night'].indexOf(r) < 0) throw new Error('unknown rest: ' + r);
    rng = rng || RNGS.get(st) || Math.random; const had = st.hp, sn = scene(st), line = x => fill(pickOf(st, 'rest ' + x, T.rest[x], st.at), sn);
    st.steps.push({ c: 'rest', r: r, d: [] }); put(st, 'you', { go: 'Go on at once.', breather: 'Take a short breather.', night: 'Rest for the night.' }[r]);
    if (r === 'go') put(st, 'text', line('go'), { part: 'rest' });
    else if (r === 'breather') { const b = breath(st); put(st, 'text', line(b ? 'breather' : 'again'), { part: 'rest' }); st.hp = Math.min(st.hpMax, st.hp + b); st.rested = true; if (st.winded) st.winded = false; put(st, 'num', 'Health Points back: ' + (st.hp - had) + '. You: ' + st.hp + ' of ' + st.hpMax + '.'); }
    else {
      put(st, 'text', line('night'), { part: 'rest' }); st.hp = Math.min(st.hpMax, st.hp + night(st)); if (st.char.curseId) dawn(st); if (st.char.curseId === 13) { put(st, 'num', 'The Common Fire: no ally is near, so the night gives you nothing.'); tick(st, 'rest'); arrive(st); return st; }
      st.rested = false; st.uses = {}; st.tithed = 0; fillPools(st, 'day'); fillPools(st, 'long');
      let coins = 0, back = 0; const most = poolMax(st.char, 'luck'); while (coins < 8 && (st.pool.luck || 0) < most) { coins++; if (die(st, rng, 2) === 2) { st.pool.luck++; back++; } }      // each hour a coin: on heads one spent die comes back
      put(st, 'num', 'Health Points back: ' + (st.hp - had) + '. You: ' + st.hp + ' of ' + st.hpMax + '. Every pool is full again.' + (coins ? ' Fortune Dice back: ' + back + ' (' + coins + (coins === 1 ? ' coin' : ' coins') + ', one an hour).' : ''));
      tick(st, 'rest');
    }
    arrive(st); return st;
  }
  // ---------- a Fortune Die: after a lost roll of yours, before the tale tells what came of it (rulebook 1.1.1 and 2.1)
  const small = r => ({ win: r.win === 'attack', an: r.attack.num, at: r.attack.total, dt: r.answer.total, ad: r.attack.die, dd: r.answer.die });
  function settle(st, rng, c, r, spec) {          // c: what is being settled, as plain data; your answer to a blow is the only roll of yours where the other side acts
    const mine = c.k === 'answer', lost = mine ? r.win === 'attack' : r.win !== 'attack', most = st.powers ? poolMax(st.char, 'luck') : 0;
    if (most && (mine ? r.answer.die : r.attack.die) === 1 && auto(st.char).fall && st.pool.luck < most) { st.pool.luck++; put(st, 'num', 'Your natural 1 gives back a Fortune Die: ' + st.pool.luck + ' of ' + most + '.'); }
    if (lost && ((most && st.pool.luck > 0) || again(st) > 0)) {
      st.fate = { c: c, r: small(r), spec: spec, was: st.phase }; st.phase = 'fate'; put(st, 'ask', pickOf(st, 'luck ask', T.luck.ask, st.steps.length), { part: 'luck' }); gfirst(st, 'luck', vars(st)); return st;
    }
    return resolve(st, rng, c, small(r));
  }
  const again = st => (st.char.curseId === 4 && st.powers ? Math.max(0, 2 - ((st.uses || {}).again || 0)) : 0);      // The Unlearned Lesson: twice a day, a lost roll is rolled again
  function luckSpec(st, plain) { const q = st.fate, i = q.c.k === 'answer' ? 1 : 0, s = q.spec.map(x => Object.assign({}, x)), o = s[1 - i]; if (!plain) s[i].adv = true; o.fixed = i ? q.r.ad : q.r.dd; o.adv = o.dis = false; return s; }      // your d20 again, with an advantage die; the other side keeps its die
  function luckOdds(st, plain) { const o = odds(luckSpec(st, plain)); return { win: st.fate.c.k === 'answer' ? o.of - o.win : o.win, of: o.of }; }
  function luckWays(st) {
    const mine = st.fate.c.k === 'answer', s = luckSpec(st), one = mine ? s[1].dis : s[0].dis || s[0].attackNo > 2, o = st.guide ? luckOdds(st) : null, p = again(st) && st.guide ? luckOdds(st, true) : null;
    return (again(st) ? [{ id: 'luck-again', go: { c: 'luck', u: 2 }, name: 'Roll it again', score: '', bonus: 0, quiet: true, act: 'Roll it again', label: 'The Unlearned Lesson: ' + again(st) + ' left today', warn: '', detail: 'The other side keeps its ' + (mine ? st.fate.r.ad : st.fate.r.dd) + '.', guide: p ? 'Guide: ' + pct(p.win, p.of) + ' to turn it.' : null }] : []).concat(!(st.pool.luck > 0) ? [] : [{ id: 'luck-yes', go: { c: 'luck', u: 1 }, name: 'Spend a Fortune Die', score: 'Fortune', bonus: 0, quiet: true, act: 'Spend a Fortune Die', label: st.pool.luck + ' left. You roll your d20 again' + (one ? ', one die (the better and the worse cancel)' : ', two dice, the higher kept'), warn: '', detail: 'The other side keeps its ' + (mine ? st.fate.r.ad : st.fate.r.dd) + '. One Fortune Die a roll.', guide: o ? 'Guide: ' + pct(o.win, o.of) + ' to turn it.' : null }], [{ id: 'luck-no', go: { c: 'luck', u: 0 }, name: 'Let it stand', score: '', bonus: 0, quiet: true, act: 'Let it stand', label: 'The roll stays lost', warn: '', detail: 'You keep your Fortune Dice.', guide: null }]);
  }
  function luckAct(st, u, rng) {
    if (st.phase !== 'fate' || !st.fate) throw new Error('there is no lost roll to turn now');
    rng = rng || RNGS.get(st) || Math.random; u = Number(u) || 0; if ((u === 1 && !(st.pool.luck > 0)) || (u === 2 && !again(st)) || u < 0 || u > 2) throw new Error('nothing is left to turn that roll');
    const q = st.fate, mine = q.c.k === 'answer', spec = luckSpec(st, u === 2), a = auto(st.char), k = st.steps.length, most = poolMax(st.char, 'luck');
    st.steps.push({ c: 'luck', u: u, d: [] }); st.phase = q.was; st.fate = null;
    if (!u) { put(st, 'you', 'Let it stand.'); put(st, 'text', pickOf(st, 'luck no', T.luck.no, k), { part: 'luck' }); return resolve(st, rng, q.c, q.r); }
    if (u === 2) { put(st, 'you', 'Roll it again.'); st.uses.again = (st.uses.again || 0) + 1; } else { put(st, 'you', 'Spend a Fortune Die.'); st.pool.luck--; }
    const r = rollOff(st, rng, spec[0], spec[1]), good = mine ? r.win !== 'attack' : r.win === 'attack', b = q.c.beast ? { kind: q.c.beast } : beastOf(zone(st)), me = u === 2 ? 'rolled again' : 'Fortune Die', foe = q.c.k === 'way' || q.c.k === 'own' || q.c.k === 'look' ? 'The ground' : st.duel ? upperFirst(b.kind) : 'The ' + b.kind;
    if (mine) putRoll(st, r, foe, 'the same die', 'You', me); else putRoll(st, r, 'You', me, foe, 'the same die');
    gwhy(st, r, spec, !mine, q.c.beast);
    put(st, 'text', fill(pickOf(st, 'luck ' + (good ? 'win' : 'loss'), T.luck[good ? 'win' : 'loss'], k), Object.assign({}, scene(st), q.c.beast ? { beast: q.c.beast } : {})).replace(/\b([Tt])he (?=the |[A-Z])/g, (m, t) => (st.duel ? (t === 'T' ? '\u0001' : '') : m)).replace(/\u0001(.)/g, (m, x) => x.toUpperCase()), { part: 'luck', win: good });
    if (u === 2) return resolve(st, rng, q.c, small(r));
    if (!good && a.onlyif) st.pool.luck++; else if (a.collect && !st.here.collect) { st.here.collect = 1; st.pool.luck++; }
    if (good && a.borne) st.hp = Math.min(st.hpMax, st.hp + Math.max(0, st.char.scores.Stamina || 0));
    put(st, 'num', 'Fortune Dice: ' + st.pool.luck + ' of ' + most + '.');
    return resolve(st, rng, q.c, small(r));
  }
  function roadAdvice(st) {
    const v = Object.assign(vars(st), { hp: st.hp, hpmax: st.hpMax });
    if (st.phase === 'fate') { const o = luckOdds(st); v.pct = pct(o.win, o.of); return gsay(st, 'adv_luck', v); }
    return gsay(st, st.hp * 2 < st.hpMax ? 'adv_rest_night' : st.hp < st.hpMax && !st.rested ? 'adv_rest_breather' : 'adv_rest_go', v);
  }
  function result(st, won, way, clean, fell) {
    const own = st.lastPow && won ? { pow: st.lastPow } : st.lastOwn ? { own: st.lastOwn } : won && st.fightOwn ? { help: st.fightOwn } : {};      // the encounter was settled by an own move, or one helped in its fight
    st.results.push(Object.assign({ won: !!won, way: won ? way : null, clean: !!(won && clean), tries: st.tries, fled: st.fledHere || 0, fell: !!fell, zone: zoneIx(st), objective: camp(st).chain[st.at].objective,
      last: st.lastWay || way || null, hurt: st.hpIn != null && st.hp < st.hpIn }, own));
  }
  function won(st, way, clean) {
    result(st, true, way, clean, false);
    if (st.streak.way === way) st.streak.n++; else st.streak = { way: way, n: 1 };
    if (!st.twist && st.streak.n >= 2) st.twistDue = true;      // the same way has won twice running: the catalyst is due in the next scene
    advance(st);
  }
  function lostTry(st) {
    const sc = scene(st), k = st.at + st.tries;
    if (st.tries >= TRIES && st.char.curseId === 64 && st.powers && (st.uses.wet || 0) < 2 && !st.fledHere) { st.uses.wet = (st.uses.wet || 0) + 1; put(st, 'num', 'The Wet Tail: your last try failed, and it succeeds instead.'); put(st, 'text', heldLine(st), { part: 'win' }); return won(st, st.lastWay || 'wits', false); }
    if (st.tries >= TRIES) { result(st, false, null, false, false); st.streak = { way: null, n: 0 }; put(st, 'text', fill(pickOf(st, 'lost', T.lost, st.at), sc)); advance(st); }
    else { st.phase = 'choose'; put(st, 'ask', fill(pickOf(st, 'again', T.again, k), sc) + ' ' + T.tries[Math.max(0, Math.min(T.tries.length, TRIES - st.tries) - 1)]); }
  }
  function rumourCheck(st) {                      // (a fight that stands alone knows no rumour)
    if (st.duel) return;
    // the one rumour of the game is shown false after the first roll in its zone
    if (st.rumourZone === zoneIx(st) && st.rumourShown === false) { st.rumourShown = true; put(st, 'text', fill(pickOf(st, 'rumour wrong', T.rumour.wrong, st.at), scene(st)), { part: 'rumour' }); }
  }
  const roundLine = st => fill(T.fight.round[0], { round: st.fight.round, rounds: ROUNDS }) + ' You can strike, guard or run, or make your own move.';

  // ---------- the three ways, each named as an act in the scene (and, when a place first sees you, the two scores and the back way)
  function ways(st) {
    if (st.phase === 'door') return doorWays(st);
    if (st.phase === 'fate') return luckWays(st);
    if (inFull(st)) return FF.ways(st);
    if (st.phase === 'rest') return roadWays(st);
    if (st.phase === 'choose') {
      const z = zone(st), b = beastOf(z), full = clockFull(st), sn = scene(st), whole = wantFull(st), sb = b ? shownFoe(st) : null, hpOf = () => { const m = Math.max(1, num(sb.HP) || 1); return whole ? (st.beast.full ? st.beast.hp : m) + ' of ' + m : st.beast.hp + ' of ' + st.beast.max; };
      return WAYS.map(w => {
        const sc = wayScore(st, w), n = usesOf(st, sc.name) + 1, rep = X.repeat(n, false, false), fight = w === 'force' && !!b && !!st.beast, lent = lendFits(st, sc.name), edge = st.edge || !!lent;
        const bits = [];
        if (fight) bits.push('a fight with the ' + b.kind + ': it has ' + hpOf() + ' Health Points and strikes for ' + foeHurts(st, sb) + ', you have ' + st.hp + '; one tick for the noise');
        else bits.push('against the ground: d20 ' + plus(ceiling(z.level)) + (w === 'force' ? ', one tick for the noise' : ''));
        if (rep.step) bits.push('used before here: ' + plus(rep.step) + (rep.dis ? ' and a disadvantage die' : ''));
        if (full) bits.push('the clock is full: a disadvantage die');
        if (st.edge) bits.push((st.helper ? 'your helper' : 'you looked around') + ': an advantage die on your next roll'); else if (lent) bits.push('with ' + lent.nm + ': an advantage die on this roll');
        if (sc.parts && sc.parts.length > 1) bits.push('your number: ' + sc.parts.join(', ') + ', never above your ceiling ' + plus(ceilingOf(st.char)));
        if (fight && st.powers) bits.push('your blow does ' + blowText(st));
        let g = null;
        if (st.guide) {
          const after = full || (w === 'force' && st.clocks[zoneIx(st)] + 1 >= ticksMax(z));      // force adds its tick before the first roll
          if (fight && whole) { const h = odds(blowSpec(st, 1, after, false)); g = 'Guide: a full fight, turn by turn. A first blow of yours lands about ' + pct(h.win, h.of) + '. You may still talk, frighten it or flee.'; }
          else if (fight) { const h = odds(blowSpec(st, n, after, false)), f = odds(foeSpec(st, false, after)), h1 = edge ? odds(blowSpec(st, n, after, true)) : null; g = 'Guide: a fight is several rolls. Each blow of yours lands ' + pct(h.win, h.of) + (h1 ? ' (the first ' + pct(h1.win, h1.of) + ')' : '') + '; each blow of the ' + b.kind + ' lands ' + pct(f.win, f.of) + '.'; }
          else { const o = odds(waySpec(st, w, n, after, edge)); g = 'Guide: ' + pct(o.win, o.of) + ' to win, ' + pct(o.clean, o.of) + ' to win clean.'; }
        }
        const mods = (rep.step ? ', ' + plus(rep.step) + ' (used before here)' : '') + diceWords(full || rep.dis, edge);
        return { id: w, name: WAY_NAME[w], score: sc.name, bonus: sc.bonus, use: n, step: rep.step, dis: full || rep.dis, fight: fight, act: sn.acts[w] + '.',
          label: WAY_NAME[w] + ': ' + sc.name + ' ' + plus(sc.bonus) + (sc.build ? ' with ' + sc.build.name : '') + mods, warn: fight && diceMax(foeHurts(st, sb)) >= st.hp ? 'One good blow from the ' + b.kind + ' could finish you.' : '',
          detail: upperFirst(bits.join('; ')) + '.', guide: g };
      });
    }
    if (st.phase === 'fight') {
      const b = beastOf(zone(st)), sc = wayScore(st, 'force'), a = answerOf(st.char, st), rep = X.repeat(fightUse(st), false, false), full = clockFull(st), adv = strikeAdv(st), k = mods(st, 'blow'), kd = mods(st, 'def'), now = st.fight.mods && st.fight.mods.length ? ' In force: ' + st.fight.mods.map(m => m.nm).join(', ') + '.' : '';
      let g = [null, null, null];
      if (st.guide) {
        const h = odds(blowSpec(st, fightUse(st), full, adv)), f0 = odds(foeSpec(st, false, full)), f1 = odds(foeSpec(st, true, full, st.edge));
        g = ['Guide: your blow lands ' + pct(h.win, h.of) + '; then its blow lands ' + pct(f0.win, f0.of) + '.', 'Guide: its blow lands ' + pct(f1.win, f1.of) + ' instead of ' + pct(f0.win, f0.of) + '.', 'Guide: it always works. One tick, and this try is spent.'];
      }
      const extra = (rep.step ? ', ' + plus(rep.step) + ' (used before here)' : '') + (st.char.bare ? bareWords : '') + (k.h5 ? ', a step of +5' : '') + diceWords(full || rep.dis, adv || !!k.ha);
      return [
        { id: 'attack', name: 'Attack', score: sc.name, bonus: sc.bonus, act: 'Strike the ' + b.kind + '.', label: 'Attack: ' + sc.name + ' ' + plus(k.top ? ceilingOf(st.char) : sc.bonus) + extra, warn: '',
          detail: 'Your blow (' + (st.powers ? blowText(st) : weaponDice(st.char.weapon) + ' ' + plus(sc.bonus)) + '), then the blow of the ' + b.kind + '.' + now, guide: g[0] },
        { id: 'guard', name: 'Guard', score: a.name, bonus: a.bonus, act: 'Guard against the ' + b.kind + '.', label: 'Guard: ' + a.name + ' ' + plus(a.bonus) + (st.char.bare && a.name === 'Evade' ? ' (untrained armour −5 counted)' : '') + (kd.g5 ? ', a step of +5' : '') + diceWords(full, st.edge || !!kd.ga), warn: '',
          detail: 'No blow from you. The blow of the ' + b.kind + ' rolls with a disadvantage die.', guide: g[1] },
        { id: 'flee', name: 'Flee', score: '', bonus: 0, act: 'Run from the fight.', label: 'Flee: it always works', warn: '', detail: 'It costs a tick and this try.', guide: g[2] }
      ];
    }
    return [];
  }
  function calm(st) {                             // a clean win takes one tick off the clock
    const zi = zoneIx(st); if (st.clocks[zi] <= 0) return;
    st.clocks[zi]--; put(st, 'text', fill(pickOf(st, 'clock calm', T.clock.calm, st.at), scene(st))); put(st, 'num', 'Clock: ' + st.clocks[zi] + ' of ' + ticksMax(zone(st)) + '.');
  }
  function choose(st, way, rng) {
    if (st.phase !== 'choose') throw new Error('there is no obstacle to choose a way past');
    if (WAYS.indexOf(way) < 0) throw new Error('unknown way: ' + way);
    rng = rng || RNGS.get(st) || Math.random;
    const z = zone(st), b = beastOf(z), sc = wayScore(st, way), sn = scene(st), act = sn.acts[way];
    st.steps.push({ c: way, d: [] });
    st.used[way]++; st.tries++; st.lastWay = way; st.lastOwn = null; st.fightOwn = null; if (st.powers) st.lastPow = null;
    const use = useScore(st, sc.name);
    const v = vars(st); v.score = sc.name;
    put(st, 'you', WAY_NAME[way] + (st.used[way] > 1 ? ', again' : '') + ': ' + lowerFirst(act) + '.');
    if (use > 1) gfirst(st, 'again', v);
    if (way === 'force' && b && st.beast && wantFull(st)) return FF.begin(st, rng, use);
    if (way === 'force' && b && st.beast) { beginFight(st, use); put(st, 'ask', roundLine(st)); return st; }
    if (way === 'force') tick(st, 'loud');
    const lent = useLend(st, sc.name), spec = waySpec(st, way, use, clockFull(st), spend(st) || !!lent, true); if (st.morning) st.morning = false;
    const r = rollOff(st, rng, spec[0], spec[1]);
    putRoll(st, r, 'You', sc.name + (sc.build ? ' and ' + sc.build.name : '') + (lent ? ', with ' + lent : ''), 'The ground', 'ceiling of level ' + z.level);
    gwhy(st, r, spec, true);
    return settle(st, rng, { k: 'way', way: way, lent: lent }, r, spec);
  }
  function beginFight(st, use) {
    if (st.beast.full) { const m = Math.max(1, num(beastOf(zone(st)).HP) || 1); st.beast = { hp: Math.max(1, Math.round(st.beast.hp * m / st.beast.max)), max: m }; }      // begun in full before the switch
    st.phase = 'fight'; st.fight = { round: 1, hp0: st.hp, foe0: st.beast.hp, n: use, adv: false };
    if (st.powers) { Object.assign(st.fight, { mods: [], did: {}, helped: 0, rage: 0 }); fillPools(st, 'fight'); }
    put(st, 'text', fill(pickOf(st, 'fight start', T.fight.start, st.at + st.tries), scene(st))); if (st.char.bare) put(st, 'text', T.bare, { part: 'armour' });
    tick(st, 'loud');
    gfirst(st, 'fight', Object.assign(vars(st), { score: wayScore(st, 'force').name }));
  }
  function wayDone(st, rng, c, r) {
    const way = c.way, sn = scene(st), act = sn.acts[way], obj = sn.objective, win = r.win, clean = win && r.at - r.dt >= OPEN;
    if (win) {
      put(st, 'text', 'You ' + lowerFirst(act) + '. ' + pickOf(st, 'done ' + obj, T.done[obj] || T.done_other, st.at) + (clean ? ' ' + fill(pickOf(st, 'clean ' + way, T.clean[way], st.at), sn) : ''), { part: 'win' });
      lentLine(st, c.lent, true);
      if (clean) gfirst(st, 'clean', vars(st));
      if (clean && way !== 'force') calm(st);
      rumourCheck(st);
      won(st, way, clean);
    } else {
      put(st, 'text', 'You try to ' + lowerFirst(act) + '. ' + pickOf(st, 'fail ' + way, T.fail[way], st.at + st.tries), { part: 'loss' });
      lentLine(st, c.lent, false);
      tick(st, 'tick');
      rumourCheck(st);
      lostTry(st);
    }
    return st;
  }

  // ---------- a move of the player's own: the words are kept and told back, the score decides
  function readOwn(st, m) {                       // checked before anything changes
    const t = ownText(m && m.t), sc = ownList(st.char, t).find(o => o.name === (m && m.s));
    if (!t) throw new Error(EMPTY);
    if (Array.from(t).length > OWN_MAX) throw new Error('Keep it to ' + OWN_MAX + ' characters.');
    if (!sc) throw new Error('Choose a score of the list.');
    return { t: t, sc: sc };
  }
  function beginOwn(st, o) {                      // the step, the use of the score, and the words as they were written
    st.steps.push({ c: 'own', t: o.t, s: o.sc.name, d: [] });
    const n = useScore(st, o.sc.name);
    put(st, 'you', 'Your own move, with ' + o.sc.name + (n > 1 ? ', again' : '') + ': ' + quoted(o.t), { own: o.t });
    gfirst(st, 'own', vars(st)); if (n > 1) gfirst(st, 'again', vars(st));
    return n;
  }
  function ownMove(st, m, rng) {
    if (st.phase === 'fight') return fightAct(st, m, rng);
    if (st.phase !== 'choose') throw new Error('there is no obstacle to choose a way past');
    const o = readOwn(st, m), z = zone(st), way = o.sc.way;
    rng = rng || RNGS.get(st) || Math.random;
    const n = beginOwn(st, o);
    st.tries++; st.lastWay = way; st.lastOwn = { t: o.t, s: o.sc.name }; st.fightOwn = null; if (st.powers) st.lastPow = null;
    const spec = ownSpec(st, o.sc.value, n, o.sc.name, o.t, true), lent = useLend(st, o.sc.name); spend(st); if (st.morning) st.morning = false;
    const r = rollOff(st, rng, spec[0], spec[1]);
    putRoll(st, r, 'You', o.sc.name + (o.sc.build ? ' and ' + o.sc.build.name : '') + (lent ? ', with ' + lent : ''), 'The ground', 'ceiling of level ' + z.level);
    gwhy(st, r, spec, true);
    return settle(st, rng, { k: 'own', way: way, lent: lent }, r, spec);
  }
  function ownDone(st, rng, c, r) {
    const sn = scene(st), obj = sn.objective, win = r.win, clean = win && r.at - r.dt >= OPEN, kind = clean ? 'clean' : win ? 'win' : 'loss';
    put(st, 'text', fill(pickOf(st, 'own ' + kind, T.own[kind], st.at + st.tries - 1), sn) + (win ? ' ' + pickOf(st, 'done ' + obj, T.done[obj] || T.done_other, st.at) : ''), { part: win ? 'win' : 'loss' });
    lentLine(st, c.lent, win);
    if (clean) { gfirst(st, 'clean', vars(st)); calm(st); }
    if (!win) tick(st, 'tick');
    rumourCheck(st);
    if (win) won(st, c.way, clean); else lostTry(st);
    return st;
  }

  // ---------- a look around, once an encounter: no try, and no use of the score
  function lookAround(st, rng) {
    if (st.phase !== 'choose') throw new Error('there is no time to look around now');
    if (st.looked) throw new Error('you already looked around here');
    rng = rng || RNGS.get(st) || Math.random;
    const z = zone(st), lent = useLend(st, 'Awareness'), spec = groundSpec(st, valueOf(st.char, 'Awareness'), 1, clockFull(st), !!lent);
    st.steps.push({ c: 'look', d: [] }); st.looked = true;
    put(st, 'you', 'Look around first.');
    const r = rollOff(st, rng, spec[0], spec[1]);
    putRoll(st, r, 'You', 'Awareness' + (lent ? ', with ' + lent : ''), 'The ground', 'ceiling of level ' + z.level);
    gwhy(st, r, spec, true); gfirst(st, 'look', vars(st));
    return settle(st, rng, { k: 'look', lent: lent }, r, spec);
  }
  function lookDone(st, rng, c, r) {
    const sn = scene(st), k = st.at;
    if (r.win) {
      st.edge = true;
      if (st.rumourZone === zoneIx(st) && st.rumourShown === false) rumourCheck(st);
      else {
        const safe = !st.safeTold && S.draw(st.seed, 'tell look ' + (k + 1), 2) === 0; if (safe) st.safeTold = true;
        put(st, 'text', fill(safe ? pickOf(st, 'look safe', T.scout.safe, k) : pickOf(st, 'look sign ' + sn.beast, T.scout.sign[sn.beast] || T.scout.sign_other, k), sn), { part: 'look' });
      }
      put(st, 'text', pickOf(st, 'look edge', T.scout.edge, k), { part: 'edge' }); lentLine(st, c.lent, true);
    } else { put(st, 'text', fill(pickOf(st, 'look loss', T.scout.loss, k), sn), { part: 'look' }); lentLine(st, c.lent, false); tick(st, 'tick'); }
    return st;
  }

  // ---------- a fight, in a plain first form
  function fightAct(st, act, rng) {
    if (st.phase !== 'fight' || !st.fight || !st.beast) throw new Error('no fight is on');
    const o = act && act.c === 'own' ? readOwn(st, act) : null;       // a move of the player's own, or the name of an act
    if (!o && ACTS.indexOf(act) < 0) throw new Error('unknown act: ' + act);
    rng = rng || RNGS.get(st) || Math.random;
    const b = beastOf(zone(st)), f = st.fight, sc = wayScore(st, 'force');
    if (o) {
      const n = beginOwn(st, o), spec = ownSpec(st, o.sc.value, n, o.sc.name), lent = useLend(st, o.sc.name); spend(st);
      const r = rollOff(st, rng, spec[0], spec[1]);
      putRoll(st, r, 'You', o.sc.name + (o.sc.build ? ' and ' + o.sc.build.name : '') + (lent ? ', with ' + lent : ''), 'The ' + b.kind, beastAnswer(b).name);
      gwhy(st, r, spec, true);
      return settle(st, rng, { k: 'ownf', t: o.t, s: o.sc.name, lent: lent }, r, spec);
    }
    st.steps.push({ c: act, d: [] });
    put(st, 'you', { attack: 'Strike the ' + b.kind + '.', guard: 'Guard against the ' + b.kind + '.', flee: 'Run from the fight.' }[act]);
    if (act === 'flee') {
      st.fled++; st.fledHere++;
      put(st, 'text', fightLine(st, 'flee'));
      tick(st, 'tick'); st.fight = null; rumourCheck(st); lostTry(st);
      return st;
    }
    if (act === 'attack') {
      const ans = st.powers ? foeAnswer(b, mods(st, 'blow')) : beastAnswer(b), lent = f.adv ? null : useLend(st, sc.name), spec = blowSpec(st, fightUse(st), clockFull(st), spend(st) || f.adv || !!lent); f.adv = false;
      const r = rollOff(st, rng, spec[0], spec[1]);
      putRoll(st, r, 'You', sc.name + (lent ? ', with ' + lent : ''), 'The ' + b.kind, ans.name);
      gwhy(st, r, spec, true);
      return settle(st, rng, { k: 'blow', lent: lent }, r, spec);
    }
    put(st, 'text', fightLine(st, 'guard'));
    return foeBlow(st, rng, true);
  }
  const fightTurn = st => st.at + st.tries + (st.fight ? st.fight.round : 0), fightLine = (st, kind, x) => fill(pickOf(st, 'fight ' + kind, T.fight[kind], fightTurn(st)), Object.assign({}, scene(st), x));
  const heldLine = st => { const o = scene(st).objective; return pickOf(st, 'done ' + o, T.done[o] || T.done_other, st.at); };
  function ownFightDone(st, rng, c, r) {
    const f = st.fight, win = r.win, clean = win && r.at - r.dt >= OPEN;
    put(st, 'text', fightLine(st, clean ? 'own_clean' : win ? 'own_win' : 'own_loss') + (win && f.round < ROUNDS ? ' ' + fightLine(st, 'own_open') : ''), { part: win ? 'own win' : 'own loss' });
    lentLine(st, c.lent, win);
    if (win) { f.adv = true; st.fightOwn = { t: c.t, s: c.s }; return endRound(st); }
    return foeBlow(st, rng, false);
  }
  function foeDown(st, clean) {                   // the beast is at 0 Health Points
    const f = st.fight, a = auto(st.char);
    put(st, 'text', fightLine(st, 'foe_down') + ' ' + heldLine(st), { part: 'win' });
    if (clean) gfirst(st, 'clean', vars(st));
    if (st.powers) { if (f.rage && a.harvest) st.hp = Math.min(st.hpMax, st.hp + Math.max(0, st.char.scores.Stamina || 0)); if (f.mods.some(m => m.k.brand)) st.pool.Favours = Math.min(poolMax(st.char, 'Favours'), st.pool.Favours + 1); }
    st.fight = null; rumourCheck(st); won(st, 'force', clean);
    return st;
  }
  const foeHp = (st, b) => ' The ' + b.kind + ': ' + st.beast.hp + ' of ' + st.beast.max + ' Health Points.', shown = d => (d.length ? ' (dice: ' + d.join(', ') + ')' : '');
  function blowDone(st, rng, c, r) {
    const b = beastOf(zone(st)), f = st.fight, clean = r.at - r.dt >= OPEN;
    if (r.win) {
      let dmg, line, dice;
      if (st.powers) {                            // the dice of the weapon, twice for some abilities; then the extra dice, the second blade, and the number the weapon adds
        const w = blowDice(st), one = rollArm(st, rng, w.die, w.least), two = w.best || w.crit ? rollArm(st, rng, w.die, w.least) : null, more = w.more ? rollExpr(st, rng, w.more) : null, off = w.two && (w.always || r.ad === 20 || r.at - 5 > r.dt) ? rollExpr(st, rng, w.two) : null;
        const main = w.crit ? Math.max(one.total + two.total, Math.ceil(diceMax(w.die) / 2)) : w.best ? Math.max(one.total, two.total) : one.total; dice = one.dice.concat(two ? two.dice : [], more ? more.dice : [], off ? off.dice : []);
        dmg = Math.max(0, main + (more ? more.total : 0) + (off ? off.total : 0) + w.add); line = w.die + (w.crit ? ' twice' : w.best ? ' twice, the higher kept' : '') + (more ? ' + ' + w.more : '') + (off ? ' + ' + w.two + ' for the second blade' : '') + (w.add ? ' ' + plus(w.add) : ''); if (w.g) { if (w.bite.n) f.bit = f.bit === w.bite.k + w.bite.on ? f.bit : (put(st, 'num', biteSay(w) + '.', { part: 'bite' }), w.bite.k + w.bite.on); if (w.g.form === 'Flowing') f.flow = Math.min(3, (f.flow || flowOf(w.g, 0)) + 1); }
        if (auto(st.char).edge5 && r.at - r.dt >= 5) f.adv = true;
      } else { const d = rollExpr(st, rng, weaponDice(st.char.weapon)); dice = d.dice; dmg = Math.max(0, d.total + r.an); line = weaponDice(st.char.weapon) + ' ' + plus(r.an); }
      st.beast.hp = Math.max(0, st.beast.hp - dmg);
      put(st, 'text', fightLine(st, 'hit', { dmg: dmg }));
      put(st, 'num', 'Damage: ' + line + ' = ' + dmg + shown(dice) + '.' + foeHp(st, b));
      lentLine(st, c.lent, true); used(st, 'blow');
      if (st.beast.hp <= 0) return foeDown(st, clean);
    } else { put(st, 'text', fightLine(st, 'miss')); lentLine(st, c.lent, false); used(st, 'blow'); if (f.flow) f.flow = gear(st.char) && gear(st.char).rank > 0 ? f.flow - 1 : 0; }
    return foeBlow(st, rng, false);
  }
  function foeBlow(st, rng, guard) {              // the blow of the beast
    const b = beastOf(zone(st)), k = mods(st, 'def'), by = key => ({ say: st.fight.mods.find(x => x.k[key]).nm });
    if (k.skip) { put(st, 'text', sayUse(st, 'skip', by('skip')), { part: 'held back' }); used(st, 'def'); return endRound(st); }
    if (k.self) {
      const d = rollExpr(st, rng, foeHurts(st, b)), dmg = Math.max(0, d.total); st.beast.hp = Math.max(0, st.beast.hp - dmg); put(st, 'text', sayUse(st, 'self', by('self'), { dmg: dmg }), { part: 'held back' });
      put(st, 'num', 'Damage: ' + foeHurts(st, b) + ' = ' + dmg + shown(d.dice) + '.' + foeHp(st, b)); used(st, 'def'); return st.beast.hp <= 0 ? foeDown(st, false) : endRound(st);
    }
    const mine = answerOf(st.char, st), spec = foeSpec(st, guard, clockFull(st), spend(st));
    const r = rollOff(st, rng, spec[0], spec[1]);
    putRoll(st, r, 'The ' + b.kind, 'Attack', 'You', mine.name);
    gwhy(st, r, spec, false);
    return settle(st, rng, { k: 'answer' }, r, spec);
  }
  function blowTaken(st, rng, c, r) {
    const b = beastOf(zone(st)), k = mods(st, 'def');
    if (r.win) {
      const expr = lawOf(st) > 2 ? levelled(k.fs ? String(b.damage).replace(/\d*d\d+/, m => stepUp(m, -1)) : b.damage, b.level) : k.fs ? String(b.damage).replace(/\d*d\d+/, m => stepUp(m, -1)) : b.damage, d = rollExpr(st, rng, expr), full = Math.max(0, d.total), dmg = k.half ? Math.floor(full / 2) : full;
      st.hp = Math.max(0, st.hp - dmg);
      put(st, 'text', fightLine(st, 'foe_hit', { dmg: dmg }));
      put(st, 'num', 'Damage: ' + expr + ' = ' + full + shown(d.dice) + (k.half ? ', halved: ' + dmg : '') + '. You: ' + st.hp + ' of ' + st.hpMax + ' Health Points.');
      if (st.powers) {
        if (k.back && full > dmg) { const n = full - dmg; st.beast.hp = Math.max(0, st.beast.hp - n); put(st, 'text', sayUse(st, 'back', { say: st.fight.mods.find(m => m.k.back).nm }, { dmg: n }), { part: 'back' }); put(st, 'num', upperFirst(foeHp(st, b).trim())); }
        if (st.hp <= 0) {                         // an ability that keeps you standing at 1 Health Point
          const m = st.fight.mods.find(x => x.k.no1), h = m ? { say: m.nm } : held(st.char).find(x => x.x.k.save && !lacks(st, x));
          if (h) { if (!m) pay(st, h); st.hp = 1; put(st, 'text', sayUse(st, 'save', h), { part: 'save' }); put(st, 'num', 'You: 1 of ' + st.hpMax + ' Health Points.'); }
        }
        st.fight.mods = st.fight.mods.filter(m => m.span !== 'hit');
      }
    } else put(st, 'text', fightLine(st, 'foe_miss'));
    used(st, 'def');
    if (st.hp <= 0) {
      put(st, 'text', fightLine(st, 'down'));
      result(st, false, null, false, true); st.fight = null; finish(st);
      return st;
    }
    return st.beast.hp <= 0 ? foeDown(st, false) : endRound(st);
  }
  function endRound(st) {
    const f = st.fight, b = beastOf(zone(st)), a = auto(st.char);
    if (st.powers) {
      const n = Math.max(0, st.char.scores.Stamina || 0) * (a.regen || 0); if (n && st.hp * 2 < st.hpMax) { st.hp = Math.min(st.hpMax, st.hp + n); put(st, 'num', 'Final Stand gives back ' + n + ' Health Points. You: ' + st.hp + ' of ' + st.hpMax + '.'); }
      if (a.breath && st.pool.Breath != null) st.pool.Breath = Math.min(poolMax(st.char, 'Breath'), st.pool.Breath + 1);
    }
    if (f.round >= ROUNDS) {
      const foeLost = f.foe0 - st.beast.hp, meLost = f.hp0 - st.hp;
      const yields = foeLost * st.hpMax > meLost * st.beast.max;   // the larger share of its own Health Points
      put(st, 'text', fightLine(st, yields ? 'foe_yields' : 'you_yield') + (yields ? ' ' + heldLine(st) : ''), { part: yields ? 'win' : 'loss' });
      put(st, 'num', 'After ' + ROUNDS + ' rounds: the ' + b.kind + ' lost ' + foeLost + ' of ' + st.beast.max + ' Health Points, you lost ' + meLost + ' of ' + st.hpMax + '.');
      st.fight = null; rumourCheck(st);
      if (yields) won(st, 'force', false); else { tick(st, 'tick'); lostTry(st); }
      return st;
    }
    f.round++;
    rumourCheck(st);
    put(st, 'ask', roundLine(st));
    return st;
  }
  // a roll is settled: what it means is told here, for every kind of roll
  function resolve(st, rng, c, r) { if (c.f) return FF.resolve(st, rng, c, r); return { way: wayDone, own: ownDone, look: lookDone, ownf: ownFightDone, blow: blowDone, answer: blowTaken, strike: strikeDone, trick: trickDone }[c.k](st, rng, c, r); }

  // ---------- an ability is used
  function usePower(st, id, rng) {
    const h = st.powers ? held(st.char).find(x => x.id === id) : null; if (!h) throw new Error('your character does not hold that ability'); const no = whyNot(st, h); if (no) throw new Error(no);
    rng = rng || RNGS.get(st) || Math.random; const x = h.x, sn = scene(st), ch = st.char, tag = (e, win) => Object.assign({ part: 'power', eff: e, nm: h.say }, win == null ? {} : { win: win });
    st.steps.push({ c: 'use', a: id, d: [] }); put(st, 'you', 'Use an ability: ' + h.name + '.', { nm: h.say, eff: x.e }); gfirst(st, 'power', vars(st));
    if (x.e === 'd') {                            // a sure thing: the task is held
      pay(st, h); st.tries++; st.lastWay = h.way; st.lastOwn = null; st.fightOwn = null; st.lastPow = h.say; put(st, 'text', sayUse(st, 'd', h) + ' ' + heldLine(st), Object.assign(tag('d', true), { part: 'win' })); rumourCheck(st); won(st, h.way, false); return st;
    }
    if (x.e === 'e') { pay(st, h); st.edged = true; st.lend = { id: id, nm: h.say, sc: x.arg }; put(st, 'text', sayUse(st, 'e_call', h), tag('e')); gfirst(st, 'edge', vars(st)); return st; }
    if (x.e === 'b') {
      let expr = '', n, d = null; const p = x.arg.split('*'), miss = st.hpMax - st.hp, m = mirOf(st, h), had = st.hp;
      if (x.arg === 'lay') { n = Math.min(miss, st.pool.lay); st.pool.lay -= n; } else if (x.arg === 'wind') n = 10 + (ch.scores.Stamina || 0); else if (x.arg === 'half') { const g = Math.min(miss, Math.floor(st.hpMax / 2)); n = g - Math.floor(g / 2); }
      else { expr = manyDice(p[0], p[1] === 'SL' ? spellLevel(ch) : Math.max(1, m.n)); d = rollExpr(st, rng, expr); n = d.total; }
      pay(st, h); st.hp = Math.min(st.hpMax, st.hp + n);
      put(st, 'text', sayUse(st, 'b', h), tag('b')); put(st, 'num', 'Health Points back: ' + (d ? expr + ' = ' + n + shown(d.dice) : n) + '. You: ' + st.hp + ' of ' + st.hpMax + ' (' + (st.hp - had) + ' more).');
      if (st.phase === 'fight') { if (x.t === 'round') return foeBlow(st, rng, false); st.fight.helped = st.fight.round; }
      return st;
    }
    if (x.e === 'a' && st.phase === 'choose') { st.used.force++; st.tries++; st.lastWay = 'force'; st.lastOwn = null; st.fightOwn = null; st.lastPow = null; beginFight(st, useScore(st, wayScore(st, 'force').name)); }
    if (x.t === 'free' && x.e === 'c') st.fight.helped = st.fight.round;
    if (x.e === 'a' || x.roll) {
      const q = powerRoll(st, h), strike = x.e === 'a', lent = isBlow(h) && st.fight.adv ? null : useLend(st, q.name), dice = strike ? powerDice(st, h) : null; spend(st); if (isBlow(h)) st.fight.adv = false; pay(st, h);
      const r = rollOff(st, rng, q.spec[0], q.spec[1]); putRoll(st, r, 'You', q.name + ', ' + h.say + (lent ? ', with ' + lent : ''), 'The ' + sn.beast, q.vs); gwhy(st, r, q.spec, true);
      return settle(st, rng, { k: strike ? 'strike' : 'trick', id: id, lent: lent, dice: dice }, r, q.spec);
    }
    pay(st, h); return inForce(st, rng, h, 'c_set');
  }
  function inForce(st, rng, h, kind) {            // a shield, a stance or a bonus begins
    const f = st.fight, x = h.x, k = Object.assign({}, x.k);
    put(st, 'text', sayUse(st, kind, h), Object.assign({ part: 'power', eff: 'c', nm: h.say }, kind === 'c_win' ? { win: true } : {}));
    if (k.rage) f.rage = held(st.char).filter(y => y.x.k.rage).length; else { const m = { id: h.id, nm: h.say, span: x.span, k: k }; if (k.mirror && auto(st.char).mirrors) m.n = 3; f.mods.push(m); }
    put(st, 'num', upperFirst(h.say) + ': ' + (k.rage ? 'a rage of tier ' + f.rage + ', for this fight' : saysOf(k, SAYS)) + '.');
    if (x.t === 'round') return foeBlow(st, rng, false);
    put(st, 'ask', roundLine(st)); return st;
  }
  function strikeDone(st, rng, c, r) {
    const h = held(st.char).find(x => x.id === c.id), x = h.x, b = beastOf(zone(st)), a = auto(st.char), f = st.fight, clean = r.at - r.dt >= OPEN, kind = isBlow(h) ? 'blow' : 'spell';
    if (!r.win) { put(st, 'text', sayUse(st, 'a_loss', h), { part: 'power', eff: 'a', win: false, nm: h.say }); lentLine(st, c.lent, false); used(st, kind); return foeBlow(st, rng, false); }
    let dmg, line, dice = [], q = c.dice;
    if (x.arg === 'kill') { dmg = st.beast.hp; line = 'all it has left'; }
    else if (x.arg === 'lay') { dmg = Math.min(st.pool.lay, st.beast.hp); st.pool.lay -= dmg; line = 'from Lay on Hands'; }
    else {
      if (a.even && isCast(h) && r.ad % 2 === 0) q = powerDice(st, h, 1);
      let d = rollExpr(st, rng, q.expr); dice = d.dice; if (x.arg === 'best') { const e = rollExpr(st, rng, q.expr); dice = dice.concat(e.dice); if (e.total > d.total) d = e; }
      const half = x.arg === 'half' && !a.real; dmg = Math.max(0, d.total + q.add); if (half) dmg = Math.floor(dmg / 2);
      line = q.expr + (x.arg === 'best' ? ' twice, the higher kept' : '') + (q.add ? ' ' + plus(q.add) : '') + (half ? ', halved' : '');
    }
    st.beast.hp = Math.max(0, st.beast.hp - dmg);
    put(st, 'text', sayUse(st, 'a_win', h, { dmg: dmg }), { part: 'power', eff: 'a', win: true, nm: h.say });
    put(st, 'num', 'Damage: ' + line + ' = ' + dmg + shown(dice) + '.' + foeHp(st, b));
    lentLine(st, c.lent, true);
    if (x.k.drain) { const n = Math.min(dmg, st.tithed, st.hpMax - st.hp); if (n > 0) { st.tithed -= n; st.hp += n; put(st, 'text', sayUse(st, 'drain', h), { part: 'drain' }); put(st, 'num', 'Health Points back: ' + n + '. You: ' + st.hp + ' of ' + st.hpMax + '.'); } }
    used(st, kind); if (a.openspell && clean && isCast(h)) f.mods.push({ id: 'open', nm: 'an opening', span: 'next', k: { ha: 1, spell: 1 } });
    return st.beast.hp <= 0 ? foeDown(st, clean) : foeBlow(st, rng, false);
  }
  function trickDone(st, rng, c, r) {
    const h = held(st.char).find(x => x.id === c.id); used(st, 'spell');
    if (r.win) {
      lentLine(st, c.lent, true);
      if (h.name === 'Menace' && auto(st.char).dread && r.at - r.dt >= OPEN) { put(st, 'text', sayUse(st, 'yields', h) + ' ' + heldLine(st), { part: 'win' }); st.fight = null; rumourCheck(st); won(st, 'force', false); return st; }
      return inForce(st, rng, h, 'c_win');
    }
    put(st, 'text', sayUse(st, 'c_loss', h), { part: 'power', eff: 'c', win: false, nm: h.say }); lentLine(st, c.lent, false);
    if (h.x.t === 'round') return foeBlow(st, rng, false);
    put(st, 'ask', roundLine(st)); return st;
  }
  // one step: the name of a way or of an act, 'look', an own move as { c: 'own', t: the words, s: the score }, a first look as { c: 'allure', s: the score, '' to slip in },
  // an ability as { c: 'use', a: its id }, another weapon between two scenes as { c: 'wield', n: its name }, a Fortune Die as { c: 'luck', u: 1 or 0 }, or a rest as { c: 'rest', r: 'go', 'breather' or 'night' }.
  // A saved step can be given as it is.
  function act(st, id, rng) {
    const m = id && typeof id === 'object' ? id : { c: id };
    if (m.c === 'fights') return setFights(st, m.m);
    if (m.c === 'wield') return wield(st, m.n, !!m.b);
    if (inFull(st) && st.phase !== 'fate') return FF.act(st, m, rng || RNGS.get(st) || Math.random);
    if (m.c === 'own') return ownMove(st, m, rng);
    if (m.c === 'look') return lookAround(st, rng);
    if (m.c === 'allure') return firstLook(st, m.s, rng);
    if (m.c === 'use') return usePower(st, m.a, rng);
    if (m.c === 'luck') return luckAct(st, m.u, rng);
    if (m.c === 'rest') return restAct(st, m.r, rng);
    if (st.phase === 'fate') throw new Error('a lost roll waits: spend a Fortune Die, or let it stand');
    return st.phase === 'fight' ? fightAct(st, m.c, rng) : choose(st, m.c, rng);
  }

  // how this game plays its fights: 'quick' (one choice a round) or 'full' (turn by turn). It is a step of the game, so an export plays the same
  const fights = st => (wantFull(st) ? 'full' : 'quick');
  function setFights(st, m) {
    if (m !== 'quick' && m !== 'full') throw new Error('unknown kind of fight: ' + m); if (st.fight || ['choose', 'rest', 'door'].indexOf(st.phase) < 0) throw new Error('not in the middle of a fight');
    if (m === 'full' && !(FF && st.powers)) throw new Error('a game begun before abilities were played keeps its quick fights'); if (fights(st) === m) return st;
    st.steps.push({ c: 'fights', m: m, d: [] }); st.fights = m; for (const p of poolsFor(st)) if (st.pool[p] == null) st.pool[p] = poolMax(st.char, p); put(st, 'num', m === 'full' ? 'From now on fights are full: turn by turn, three actions each.' : 'From now on fights are quick: one choice a round.'); return st;
  }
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
      if (r.pow && r.won) return { i: i, zone: sc.zone, text: fill(pickOf(st, 'recall pow_held', T.recall.pow_held, i), { zone: sc.zone, ability: r.pow }) };
      if (r.own) { const short = fits(r.own.t), k2 = (r.won ? 'own_held' : 'own_lost') + (short ? '' : '_plain'); return { i: i, zone: sc.zone, own: short ? r.own.t : null, text: fill(pickOf(st, 'recall ' + k2, T.recall[k2], i), { zone: sc.zone, own: quoted(r.own.t, true) }) }; }
      const text = !way && !r.fell ? 'In ' + sc.zone + (r.won ? ' you held your task.' : ' you failed.') : fill(pickOf(st, 'recall ' + key, T.recall[key], i), { zone: sc.zone, act: way ? lowerFirst(sc.acts[way]) : '', beast: sc.beast });
      return { i: i, zone: sc.zone, text: text };
    };
    let m1 = res.findIndex(r => r.won && r.clean); if (m1 < 0) m1 = res.findIndex(r => r.won); if (m1 < 0) m1 = 0;
    let m2 = res.length - 1; if (m2 === m1) m2 = res.findIndex((r, i) => i !== m1 && !r.won); if (m2 < 0) m2 = res.findIndex((r, i) => i !== m1);
    const moments = (res.length ? [m1].concat(m2 >= 0 && m2 !== m1 ? [m2] : []) : []).sort((x, y) => x - y).map(moment);
    // the first look most worth telling again: the best one, or else the worst
    const looks = st.looks || [], best = looks.find(l => l.kind === 'admired') || looks.find(l => l.kind === 'cowed') || looks.find(l => l.kind === 'affront'), firsts = !best ? [] :
      [fill(pickOf(st, 'recall look ' + best.kind, T.allure.recall[best.kind], best.zone), { zone: c.zones[best.zone].name ? c.zones[best.zone].name.name : 'one place', beast: (beastOf(c.zones[best.zone]) || { kind: 'beast' }).kind })];
    const parts = WAYS.filter(x => by[x]).map(x => WAY_NAME[x].toLowerCase() + ' ' + by[x]);
    const list = res.map((r, i) => (i + 1) + '. ' + r.objective + ' in ' + scene(st, i).zone + ': ' + (r.won ? 'held ' + (r.pow ? 'with ' + r.pow + ' (counted ' + WAY_NAME[r.way].toLowerCase() + ')' : r.own ? 'by your own move with ' + r.own.s + ' (counted ' + WAY_NAME[r.way].toLowerCase() + ')' : WAY_NAME[r.way].toLowerCase()) + (r.clean ? ', clean' : '') : r.fell ? 'you fell' : 'lost') + (r.fled ? ' (fled ' + times(r.fled) + ')' : '') + '.');
    const filled = c.zones.filter((z, i) => st.came[i]).map(z => z.name ? z.name.name : 'a zone');
    const sum = 'You held ' + wonN + ' of the ' + n + ' objectives' + (parts.length ? ' (' + parts.join(', ') + ')' : '') + '. ' + list.join(' ') +
      (st.fled ? ' You fled ' + times(st.fled) + '.' : '') + ' Health Points at the end: ' + st.hp + ' of ' + st.hpMax + '.' +
      (filled.length ? ' A clock filled in ' + filled.join(' and ') + '.' : '');
    st.end = { kind: kind, rule: rule, why: ENDING_RULES[rule - 1] };
    put(st, 'head', 'The ending: ' + kind);
    put(st, 'end', [fill(pickOf(st, 'end ' + kind, T.end[kind], 0), v)].concat(moments.map(m => m.text), firsts, [fill(pickOf(st, 'tally', T.tally, 0), v)]).join(' '), Object.assign({ kind: kind, moments: moments.map(m => m.zone) }, moments.some(m => m.own) ? { own: moments.filter(m => m.own).map(m => m.own) } : {}));
    put(st, 'num', sum);
    put(st, 'num', 'Why this ending (rule ' + rule + ' of ' + ENDING_RULES.length + '): ' + ENDING_RULES[rule - 1]);
    return st;
  }

  // ---------- a game
  const LAW = AR ? 3 : 2, lawOf = st => (st.duel ? (st.duel.opts && st.duel.opts.law) || 1 : st.law || 1);      // the wording of the rules a game began with: 1; 2 with bolts answered by Evade, spells with one hand and the price of Lay on Hands; 3 with weapons by their names, the four kinds of blow and the level die
  function newGame(seed, input, rng, opt) {
    seed = String(seed == null ? '' : seed); if (seed === '') seed = '0';   // the seed is kept as typed, like the campaign page
    const whole = !!(opt && opt.powers && PW), ch = character(input, !whole);
    const st = { v: SAVE_V, seed: seed, char: ch, hpMax: hpMaxOf(ch), hp: hpMaxOf(ch), at: 0, phase: 'choose', tries: 0, used: { force: 0, wits: 0, words: 0 },
      clocks: [], came: [], beast: null, fight: null, fledHere: 0, results: [], fled: 0, streak: { way: null, n: 0 }, twist: false, told: {}, log: [], steps: [], end: null,
      guide: !!(opt && opt.guide), seen: {}, hpIn: null, safeTold: false, lastWay: null, usedBy: {}, edge: false, looked: false, lastOwn: null, fightOwn: null, twistDue: false, rumourZone: null, rumourShown: false };
    if (opt && opt.allure) { st.allure = true; st.looks = []; st.helper = false; }      // the mark of a game that plays Allure; a game begun without it never asks
    if (!(opt && opt.tongues === null)) st.tongues = (opt && opt.tongues && Math.min(TONGUES, opt.tongues)) || TONGUES;      // how many languages the place names were drawn from; null: an export without the number, of an earlier game
    if (whole) { Object.assign(st, { powers: true, pool: {}, uses: {}, ever: {}, here: {}, lend: null, edged: false, rested: false, tithed: 0, fate: null, lastPow: null }); if (FF && opt.fights === 'full') { st.fights = 'full'; st.fights0 = 'full'; } const law = opt.law == null ? LAW : Math.min(LAW, Math.max(1, Math.round(Number(opt.law)) || 1)); if (law > 1) st.law = law; if (law < 3) nameless(ch); else if (opt.weapon || opt.big != null) { if (opt.big) ch.big = 1; else delete ch.big; nameArm(ch, opt.weapon && armsOf(ch).some(x => x.n === opt.weapon) ? opt.weapon : ch.wname); } fillPools(st, 'all'); }      // the mark of a game that plays what the character is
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
      fight: inFull(st) ? FF.strip(st) : null,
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
    if (!st.usedBy || typeof st.usedBy !== 'object') { st.usedBy = {}; for (const w of WAYS) if (st.used && st.used[w]) st.usedBy[scoreFor(st.char, w).name] = st.used[w]; }   // saved before own moves existed
    st.edge = st.edge === true; st.looked = st.looked === true; if (!st.lastOwn) st.lastOwn = null; if (!st.fightOwn) st.fightOwn = null;
    if (st.powers === true) { if (!PW || !st.pool || typeof st.pool !== 'object') throw new Error('this page could not load the abilities of that game'); for (const k of ['uses', 'ever', 'here']) if (!st[k] || typeof st[k] !== 'object') st[k] = {}; }
    if (st.allure === true) { if (!Array.isArray(st.looks)) st.looks = []; st.helper = st.helper === true; }
    if (st.fight && st.fight.full && !FF) throw new Error('this page could not load the full fight of that game');
    if (rng) RNGS.set(st, rng);
    return st;
  }
  // export and import: the seed, the character, the choices and the dice play the same game again
  const exportGame = st => JSON.stringify(Object.assign({ game: '3MC play solo', v: SAVE_V, seed: st.seed, character: st.char0 || st.char, steps: st.steps, guide: !!st.guide }, st.allure ? { allure: true } : {}, st.powers ? { powers: true } : {}, st.fights0 ? { fights: st.fights0 } : {}, st.law > 1 ? { law: st.law } : {}, st.tongues ? { tongues: st.tongues } : {}));
  function replay(saved) {
    const g = typeof saved === 'string' ? JSON.parse(saved) : saved;
    if (!g || !Array.isArray(g.steps) || g.seed == null) throw new Error('this is not an exported game');
    const none = () => { throw new Error('the saved dice run out'); };
    if (g.powers === true && !PW) throw new Error('this page could not load the abilities of that game');
    if (g.fights === 'full' && !FF) throw new Error('this page could not load the full fight of that game');
    const st = newGame(g.seed, g.character, none, { guide: g.guide === true, allure: g.allure === true, powers: g.powers === true, law: g.law || 1, fights: g.fights === 'full' ? 'full' : null, tongues: Number.isInteger(g.tongues) && g.tongues > 0 ? g.tongues : null });
    for (const s of g.steps) {
      if (st.phase === 'end') throw new Error('the export goes on after the ending');
      FEED = (s.d || []).slice().reverse();          // read from the end: the first die rolled comes first
      try { act(st, s, none); if (FEED.length) throw new Error('dice left over in a step'); } finally { FEED = null; }
    }
    RNGS.delete(st);
    return st;
  }
  if (dep.fight && dep.fight.make && PW && PW.FULL && dep.campaign.sized && dep.campaign.beast && T.full && DATA.tables && DATA.tables.beasts) FF = dep.fight.make({ S: S, CG: CG, DATA: DATA, C: C, T: T, X: X, PW: PW, num: num, upperFirst: upperFirst, lowerFirst: lowerFirst, plus: plus, fill: fill, put: put, die: die, rollOff: rollOff, unsuited: unsuited, BARE: BARE, rollExpr: rollExpr, odds: odds, putRoll: putRoll, gfirst: gfirst, gwhy: (st, r) => { if (!st.guide) return; if (r.attack.die === 1) gfirst(st, 'nat1', {}); if (r.attack.die === 20 || r.answer.die === 20) gfirst(st, 'nat20', {}); }, gsay: gsay, settle: settle, small: small,
    zone: zone, zoneIx: zoneIx, camp: camp, clockFull: clockFull, scene: scene, vars: vars, held: held, auto: auto, valueOf: valueOf, ceilingOf: ceilingOf, wayScore: wayScore, tick: tick, won: won, lostTry: lostTry, result: result, finish: finish, rumourCheck: rumourCheck, heldLine: heldLine, lentLine: lentLine, useLend: useLend, lendFits: lendFits, spellLevel: spellLevel, powerRoll: powerRoll, powerDice: powerDice, average: average, diceMax: diceMax,
    pay: pay, lacks: lacks, isBlow: isBlow, isCast: isCast, saysOf: saysOf, SAYS: SAYS, mods: mods, serves: serves, blowDice: blowDice, blowText: blowText, weaponDie: weaponDie, stepUp: stepUp, answerList: answerList, sideText: sideText, OPEN: OPEN, ASPECT_OF: ASPECT_OF, shown: shown, mirOf: mirOf, tale: tale, poolMax: poolMax, fillPools: fillPools, rageDis: rageDis, readOwn: readOwn, quoted: quoted,
    noClass: noClass, manyDice: manyDice, buildN: (ch, b) => (ch.buildTypes || {})[b] || 0, listArms: n => LIST.arms[noClass(n)], beastOf: beastOf, OWN_MAX: OWN_MAX, SAVE_V: SAVE_V, ceiling: ceiling, weaponDice: weaponDice, character: c => character(c), hpMaxOf: hpMaxOf, rankOf: rankOf, gear: gear, armRow: armRow, allArms: allArms, rung: rung, levelled: levelled, skinOf: skinOf, biteOf: biteOf, biteSay: biteSay, shownMany: shownMany, rollArm: rollArm, flowOf: flowOf, nameArm: nameArm, nameless: nameless, WORN: WORN, W1: W1, AR: AR, EMPTY_HAND: EMPTY_HAND, lawOf: lawOf, LAW: LAW, isBolt: isBolt, fightWords: fightWords, hasGuide: k => !!(G[k] && G[k].length), act: act, ways: ways, own: own, powers: powers, pools: pools, advice: advice,
    withDice: (list, fn) => { FEED = (list || []).slice().reverse(); try { const x = fn(); if (FEED.length) throw new Error('dice left over in a step'); return x; } finally { FEED = null; } } });
  return { duel: FF ? FF.duel : null, fightView: st => (FF ? FF.viewOf(st) : null), fights: fights, setFights: setFights, fullFight: FF, playsFull: !!FF, question: st => (inFull(st) ? FF.question(st) : ''), autoStep: st => (inFull(st) ? FF.autoStep(st) : null), plan: st => (inFull(st) && st.phase !== 'fate' ? FF.plan(st) : null), FULL_SIMPLIFIES: FF ? dep.fight.FULL_SIMPLIFIES : [], DUEL_SIMPLIFIES: (FF && dep.fight.DUEL_SIMPLIFIES) || [], newGame: newGame, ways: ways, own: own, look: look, ownMove: ownMove, lookAround: lookAround, firstLook: firstLook, allureOdds: allureOdds, door: door, ownText: ownText, ownList: ownList, aspectsFor: aspectsFor, choose: choose, fightAct: fightAct, act: act, done: done, ending: ending, tell: tell, status: status, save: save, load: load,
    exportGame: exportGame, replay: replay, scene: scene, world: world, setGuide: setGuide, advice: advice, powers: powers, usePower: usePower, pools: pools, poolMax: poolMax, powerCount: powerCount, held: held, restAct: restAct, luckAct: luckAct, luckSpec: luckSpec, powerRoll: powerRoll, valueOf: valueOf, tonguesOf: tonguesOf, TONGUES: TONGUES, playsPowers: !!PW, odds: odds, pct: pct, character: character, pickCharacter: pickCharacter, sheetLine: sheetLine, hpMaxOf: hpMaxOf, campaignOf: camp, weaponDice: weaponDice, arms: x => (x && x.steps && x.char ? armsOf(lawOf(x) > 2 ? x.char : null, x) : armsOf(x)), armHint: armHint, wield: wield, armed: (ch, n, big) => { if (!AR || !ch || !ch.pw) return ch; const o = Object.assign({}, ch); if (big) o.big = 1; else delete o.big; return nameArm(o, n || ch.wname); }, weapon: x => gear(x && x.char ? x.char : x), attackOf: attackOf, namesArms: !!AR,
    WAYS: WAYS, ACTS: ACTS, ENDINGS: ENDINGS, SIMPLIFIES: SIMPLIFIES, ENDING_RULES: ENDING_RULES, GUIDE_RULES: GUIDE_RULES, TRIES: TRIES, ROUNDS: ROUNDS, OPEN: OPEN, SCORES: SCORES, ASPECTS: ASPECTS, OWN_MAX: OWN_MAX, EMPTY: EMPTY, VERSION: 'play solo v6, with full fights' };
}
const api = { make: make, SIMPLIFIES: SIMPLIFIES, ENDING_RULES: ENDING_RULES, GUIDE_RULES: GUIDE_RULES, ENDINGS: ENDINGS };
// in a page, with every part loaded: one ready game master
if (typeof window !== 'undefined' && window.SEED3MC && window.CAMPAIGN3MC && window.CAMPAIGN_DATA && window.RULES3MC && window.Roll3MC && window.PLAYTEXT3MC) {
  Object.assign(api, make({ seed: window.SEED3MC, campaign: window.CAMPAIGN3MC, data: window.CAMPAIGN_DATA, rules: window.RULES3MC, roll: window.Roll3MC, text: window.PLAYTEXT3MC, guide: window.PLAYGUIDE3MC || null, engine: window.Engine3MC || null, powers: window.PLAYPOWERS3MC || null, abilities: window.ABILITIES3MC || null, fight: window.PLAYFIGHT3MC || null, curses: window.CURSES3MC || null, weapons: window.WEAPONS3MC || null }));
}
root.PLAY3MC = api;
if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
