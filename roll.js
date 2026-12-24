/* 3MC roll helper (S7): one roll-off, both dice shown, every limit applied. Plain JavaScript, no server.
   Numbers come from RULES3MC (core v3): ceiling by level, 33 cap, zones, answers that tire, "open" at a win by 10.
   v2 (build 1902): two weapons (RULED 2026-12-22): one blow, one roll; the second blade hits if the same roll still wins at -5;
   a natural 20 lands both unless answered by a natural 20; each weapon tires on its own, so two weapons = two clean Deflects a round.
   v3 (build 1002, 2026-12-23): the Die Power ladder of the manual (tab 1.3, ten steps) is read from RULES3MC.core.die_power;
   a die may be a pair of two different dice ("d6 + d8"): rollDice shows every die, stepDie moves a die along the ladder
   (past either end it keeps the end die). Weapon dice are not changed. */
(function (root) {
'use strict';
function makeRoll(R, rnd) {
  const C = R.core; rnd = rnd || Math.random;
  const CAP33 = C.core_roll.max_total, OPEN = (C.open && C.open.margin) || 10;
  const ZONES = C.zones || { body: { step: 0, disadvantage: false }, limb: { step: -5, disadvantage: false }, head: { step: -5, disadvantage: true } };
  const TIRES = C.answers_tire || { Absorb: false, Deflect: true, Evade: true };
  const TW = C.two_weapons || { second_blade_step: -5 }, STEP2 = TW.second_blade_step;
  const ceiling = lv => C.ceiling_by_level.table[String(Math.min(30, Math.max(1, lv)))];
  const d20 = () => 1 + Math.floor(rnd() * 20);
  // the repeat rule: 1st clean, 2nd −5, 3rd and later −5 with a disadvantage die; Second / Third Strike lift them
  function repeat(n, second, third) {
    if (n <= 1) return { step: 0, dis: false };
    if (n === 2) return second ? { step: 0, dis: false } : { step: -5, dis: false };
    return third ? { step: 0, dis: false } : { step: -5, dis: true };
  }
  function deck() { const d = []; for (let i = 1; i <= 20; i++) d.push(i); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; }
  // one side's die: dice, fixed (10, the button masher) or cards (a deck of 20 a player)
  function draw(side, way, adv) {
    const pick = () => way === 'fixed' ? 10 : way === 'cards' ? (side.deck && side.deck.length ? side.deck : (side.deck = deck())).pop() : d20();
    if (way === 'fixed' || adv === 0) { const v = pick(); return { die: v, dice: [v] }; }
    const a = pick(), b = pick(); return { die: adv > 0 ? Math.max(a, b) : Math.min(a, b), dice: [a, b] };
  }
  // advantage meets disadvantage: they cancel, and several disadvantage dice count as one (TO CONFIRM)
  const net = (adv, dis) => (adv ? 1 : 0) - (dis ? 1 : 0);
  function side(o) {
    const cap = ceiling(o.level || 1) + Math.max(0, o.raised || 0); // raised: what a curse adds to the ceiling, for good
    const num = Math.min(o.number || 0, cap); // no more than the ceiling of his level
    return { num, capped: (o.number || 0) > cap, cap };
  }
  /* a = {level, number, zone, attackNo, second, third, adv, dis, deck, twoWeapons}
     d = {level, number, answer, answerNo, adv, dis, deck, twoWeapons}; way = 'dice' | 'fixed' | 'cards' */
  function rollOff(a, d, way) {
    way = way || 'dice';
    const A = side(a), D = side(d);
    const z = ZONES[a.zone || 'body'] || ZONES.body, rep = repeat(a.attackNo || 1, a.second, a.third);
    const tires = TIRES[d.answer || 'Absorb'];
    // each weapon tires on its own: with two weapons, Deflects alternate between them, so the n-th Deflect is that weapon's ceil(n/2)-th
    const ansNo = (d.twoWeapons && (d.answer === 'Deflect')) ? Math.ceil((d.answerNo || 1) / 2) : (d.answerNo || 1);
    const arep = tires ? repeat(ansNo, false, false) : { step: 0, dis: false };
    const aNet = Math.max(-1, Math.min(1, net(a.adv, a.dis || z.disadvantage || rep.dis)));
    const dNet = Math.max(-1, Math.min(1, net(d.adv, d.dis || arep.dis)));
    const ra = draw(a, way, aNet), rd = draw(d, way, dNet);
    const stepA = z.step + rep.step, stepD = arep.step; // steps of 5 come after the ceiling
    const tA = Math.min(CAP33, ra.die + A.num + stepA), tD = Math.min(CAP33, rd.die + D.num + stepD);
    let win, why;
    if (way !== 'fixed' && ra.die === 20 && rd.die !== 20) { win = 'attack'; why = 'a natural 20'; }
    else if (way !== 'fixed' && ra.die === 1) { win = 'answer'; why = 'a natural 1 always fails'; }
    else if (way !== 'fixed' && rd.die === 20) { win = 'answer'; why = 'a natural 20 answers it'; }
    else if (tA > tD) { win = 'attack'; why = tA + ' beats ' + tD; }
    else { win = 'answer'; why = tA === tD ? 'a tie goes to the answer' : tD + ' beats ' + tA; }
    const margin = Math.abs(tA - tD), open = margin >= OPEN;
    let second = null;
    if (a.twoWeapons) {
      const nat20 = way !== 'fixed' && ra.die === 20 && rd.die !== 20;
      const t2 = Math.min(CAP33, ra.die + A.num + stepA + STEP2);
      const hits = win === 'attack' && (nat20 || t2 > tD);
      second = { total: t2, hits, why: win !== 'attack' ? 'the blow did not land' : nat20 ? 'a natural 20 lands both blades' : hits ? t2 + ' at −5 still beats ' + tD : t2 + ' at −5 does not beat ' + tD };
    }
    return { way, attack: { dice: ra.dice, die: ra.die, num: A.num, capped: A.capped, cap: A.cap, step: stepA, adv: aNet, total: tA },
      answer: { dice: rd.dice, die: rd.die, num: D.num, capped: D.capped, cap: D.cap, step: stepD, adv: dNet, total: tD, tires },
      win, why, margin, open, second, defNo: ansNo, openText: open ? (win === 'attack' ? 'The defender is left open to a follow-up.' : 'The attacker is left open: the defender’s next attack against him has advantage.') : '' };
  }
  // Die Power: the ladder of damage dice, read from the data (never typed here)
  const LADDER = (C.die_power && C.die_power.ladder) || [];
  const norm = s => String(s).replace(/\s+/g, '').replace(/\u2212/g, '-');
  function dieStep(die) { const w = norm(die); const e = LADDER.find(x => x.options.some(o => norm(o) === w)); return e ? e.step : 0; }
  function stepDie(die, n) { const at = dieStep(die); if (!at || !LADDER.length) return die; const to = Math.min(LADDER.length, Math.max(1, at + n)); return LADDER[to - 1].options[0]; }
  function rollDice(expr) {
    const dice = []; let total = 0;
    for (const raw of norm(expr).replace(/-/g, '+-').split('+').filter(Boolean)) {
      const sg = raw[0] === '-' ? -1 : 1, p = sg < 0 ? raw.slice(1) : raw;
      if (p.includes('d')) { const [c, s] = p.split('d'); const k = c ? +c : 1; for (let i = 0; i < k; i++) { const v = 1 + Math.floor(rnd() * +s); dice.push(v); total += sg * v; } }
      else total += sg * +p;
    }
    return { dice, total };
  }
  return { rollOff, repeat, ceiling, ZONES, TIRES, deck, LADDER, dieStep, stepDie, rollDice };
}
root.Roll3MC = { make: makeRoll };
if (typeof module !== 'undefined') module.exports = { make: makeRoll };
})(typeof window !== 'undefined' ? window : globalThis);


