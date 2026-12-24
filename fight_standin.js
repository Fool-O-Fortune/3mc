/* 3MC - the open world: A SHORT FIGHT, used until the full fight is there. The same shape as PLAY3MC.duel:
   STANDIN3MC.make({ rules, data, roll, engine }) -> duel(opts) -> d with view(), act(id, words), over, result { won, how, hp, used, foes, lasting, broken }, save().
   One choice is one round: your blow against their answer, then theirs against yours, with the numbers of the rulebook (1.2.1.2 and 1.3).
   What it leaves out: the three actions of a turn, Deflect, distances, conditions but Bleeding, abilities. To keep every level as short, a round of level 4 and more counts for more than one blow in its damage. */
(function (root) {
  'use strict';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TOTAL = 33;
  function make(dep) {
    const R = dep.rules, DATA = dep.data, X = dep.roll.make(R, () => 0.5), GEN = dep.engine || null, ceiling = (lv) => X.ceiling(clamp(lv, 1, 30));
    const KIND = {}; for (const b of DATA.tables.beasts.kinds) KIND[b.kind] = b; const RANK = { Strong: 0, Fair: 2, Weak: 4 };
    const num = (kind, lv, what) => { const b = KIND[kind], r = b && b[what]; return r in RANK ? Math.max(0, ceiling(lv) - RANK[r]) : 0; };
    const SIZE = { 'Miniscule, Tiny': 1, Small: 1, Medium: 1, Large: 1, Colossal: 2, Gargantuan: 2 }, WEAPON = { Fast: 'd6', Mid: 'd8', Strong: 'd6+d8', Ultra: 'd8+d10', Mechanical: 'd8', Arcane: 'd6', Divine: 'd8' };
    const ASPECT = { Agility: 'Body', Strength: 'Body', Stamina: 'Body', Charisma: 'Spirit', Resilience: 'Mind' };
    function duel(o) {
      const rng = o.rng, c = o.char, sc = (s) => Number((c.scores || {})[s]) || 0, val = (s) => sc(s) + (c.main === ASPECT[s] ? Number((c.aspects || {})[c.main]) || 0 : 0), bt = (b) => Number((c.buildTypes || {})[b]) || 0, lv = o.level || c.level || 1, top = ceiling(lv) + (Number(c.curse) || 0);
      const w = o.weapon || { cls: c.weapon || 'Unarmed', trained: true }, die = w.die || WEAPON[w.cls] || 'd4', off = o.untrained ? 5 : 0;
      let ab = 0, ev = 0, ag = 0; try { if (GEN && GEN.armourInfo) { const a = GEN.armourInfo(Object.assign(GEN.blank(), c)); ab = Number(a.absorb && a.absorb.body) || 0; ag = Number(a.agility) || 0; ev = Number(a.evade) || 0; } } catch (e) { ab = 0; }
      const mine = { hit: Math.min(top, val(w.cls === 'Ultra' ? 'Strength' : 'Agility') + (w.cls && w.cls !== 'Unarmed' && w.trained !== false ? 1 : 0)), dmg: w.cls === 'Strong' || w.cls === 'Ultra' ? sc('Strength') : w.cls === 'Mid' ? Math.max(sc('Agility'), sc('Strength')) : sc('Agility'), bonus: Number(w.bonus) || 0, absorb: Math.min(top, ab), evade: Math.min(top, val('Agility') + bt('Reflex') + ag + ev) - off, max: Math.max(1, (10 + sc('Stamina')) * lv), menace: Math.min(top, val('Charisma') + bt('Intimidating')), talk: Math.min(top, val('Charisma') + bt('Persuasive')) };
      const S = o.saved ? JSON.parse(JSON.stringify(o.saved)) : { round: 1, hp: o.hp || mine.max, adv: o.start && (o.start.surprise || o.start.adv) ? 1 : 0, dis: o.start && o.start.dis ? 1 : 0, sneak: !!(o.start && o.start.surprise), guard: 0, over: null, bleed: 0, foes: o.foes.map((f) => {
        const L = clamp(f.level || 1, 1, 30), person = !!f.person, kind = f.kind || (f.fighter ? 'Charger' : 'Scavenger'), one = Math.round((10 + num(kind, L, 'Stamina')) * L * (SIZE[f.size] || 1) * (person && !f.fighter ? 0.8 : 1)), n = Math.max(1, f.n || 1), all = Math.max(1, Math.round((f.hurt ? 0.6 : 1) * one * n));
        return { name: f.name, person, kind, level: L, n, one, hp: f.hp || all, max: all, atk: num(kind, L, 'Attack') || Math.max(0, ceiling(L) - (f.fighter ? 0 : 2)), ans: Math.max(num(kind, L, 'Absorb'), num(kind, L, 'Evade')), nerve: person ? Math.max(0, ceiling(L) - (f.leader ? 0 : 3)) : num(kind, L, 'Nerve'), dice: person ? 'd8' : KIND[kind] ? KIND[kind].dice : 'd6', cornered: !!f.cornered, gone: null, tested: 0 }; }) };
      const d20 = () => 1 + Math.floor(rng() * 20), scale = (L) => Math.max(1, L / 2.4);
      const dice = (e) => { let v = 0; for (const p of String(e).replace(/\s/g, '').split('+')) { const m = /^(\d*)d(\d+)$/.exec(p); if (m) for (let i = 0; i < Number(m[1] || 1); i++) v += 1 + Math.floor(rng() * Number(m[2])); else v += Number(p) || 0; } return v; };
      // one roll-off, by the rule of the book: ties go to the answer, a natural 20 wins unless a 20 answers it, a natural 1 fails
      function off2(a, b, net, step) { const me = [d20()]; if (net) me.push(d20()); const x = net > 0 ? Math.max(...me) : net < 0 ? Math.min(...me) : me[0], y = d20(), t1 = Math.min(TOTAL, x + a + (step || 0)), t2 = Math.min(TOTAL, y + b), win = x === 20 ? y !== 20 : x !== 1 && y !== 20 && t1 > t2; return { me, mine: t1, num: a, them: [y], theirs: t2, tnum: b, win, by: t1 - t2, adv: net, step: step || 0, nat: x === 20 ? 20 : x === 1 ? 1 : null, vs: 'person' }; }
      const outOf = (r) => r.win ? (r.by >= 10 ? 'win10' : 'win') : r.mine === r.theirs ? 'tie' : r.by <= -10 ? 'loss10' : 'loss', live = () => S.foes.filter((f) => !f.gone), alive = (f) => Math.max(1, Math.ceil(f.hp / f.one));
      const end = (won, how) => { S.over = { won, how }; }, winded = () => S.round >= 6 ? -5 : 0;
      function nerve(ev, f, i, force) { if (f.gone) return; const r = off2(mine.menace, f.nerve + (f.cornered ? 5 : 0), f.cornered ? -1 : 0, 0); if (r.win) { f.gone = f.person ? (r.by >= 10 || f.cornered ? 'yields' : 'flees') : 'flees'; ev.push({ who: 'you', whom: i, verb: 'threaten', how: 'nerve', roll: r, out: outOf(r), n: 0, end: f.gone }); } else if (force) ev.push({ who: 'you', whom: i, verb: 'threaten', how: 'nerve', roll: r, out: outOf(r), n: 0 }); }
      function strike(ev, k) {
        const i = S.foes.indexOf(live()[k || 0]), f = S.foes[i]; if (!f) return; return (zone) => { const net = clamp((S.adv ? 1 : 0) - (S.dis || zone === 'head' || w.trained === false ? 1 : 0), -1, 1), r = off2(mine.hit, S.sneak ? Math.min(f.ans, 2) : f.ans, net, (zone === 'head' ? -5 : 0) + winded() - off); S.adv = 0; S.dis = 0; const was = alive(f); let n = 0;
          if (r.win) { n = Math.round((dice(die) + mine.dmg + mine.bonus + (S.sneak ? dice('2d4') : 0) + (r.nat === 20 ? dice(die) : 0)) * scale(lv) * (zone === 'head' ? 2 : 1)); n = Math.max(1, n); f.hp = Math.max(0, f.hp - n); if (r.by >= 10) S.adv = 1; } else if (r.by <= -10) S.open = 1; ev.push({ who: 'you', whom: i, verb: 'strike', how: r.win ? (zone === 'head' ? 'head' : 'hit') : 'miss', roll: r, out: outOf(r), n, left: f.hp, max: f.max, fell: Math.max(0, was - (f.hp ? alive(f) : 0)) }); S.sneak = false;
          if (f.hp <= 0) f.gone = 'falls'; else if ((f.hp <= f.max / 2 && f.tested < 2) || (r.win && !f.tested)) { f.tested = f.hp <= f.max / 2 ? 2 : 1; nerve(ev, f, i); } }; }
      function foesTurn(ev) {
        let blows = 0; for (const f of live()) { const i = S.foes.indexOf(f), m = Math.min(2, alive(f)); for (let k = 0; k < m && blows < 3 && S.hp > 0; k++) { blows++; const ans = Math.max(mine.absorb, mine.evade - (blows > 1 ? 5 : 0)), r = off2(f.atk, ans, clamp((S.open ? 1 : 0) - (S.guard ? 1 : 0), -1, 1), winded()); S.open = 0; S.guard = 0; let n = 0; if (r.win) { n = Math.max(1, Math.round((dice(f.dice) + Math.max(0, f.atk - (f.person ? 1 : 0))) * scale(f.level) * (f.person ? 0.8 : 0.75))); S.hp = Math.max(0, S.hp - n); if (r.nat === 20) S.bleed = 1; } else if (r.by <= -10) S.adv = 1; ev.push({ who: i, whom: 'you', verb: 'strike', how: r.win ? 'hit' : 'miss', roll: r, out: outOf(r), n, hp: S.hp }); } }
        if (S.hp <= 0) end(false, 'lost'); }
      const d = {
        get over() { return !!S.over; },
        get result() { return S.over ? { won: S.over.won, how: S.over.how, hp: S.hp, used: o.used || {}, foes: S.foes.map((f) => ({ name: f.name, hp: f.hp, n: f.hp ? alive(f) : 0, state: f.gone || 'stands' })), lasting: S.bleed ? ['Bleeding'] : [], broken: [] } : null; },
        view() { return { round: S.round, hp: S.hp, hpMax: mine.max, foes: S.foes.map((f, i) => ({ i, name: f.name, n: f.hp ? alive(f) : 0, hp: f.hp, hpMax: f.max, state: f.gone || 'stands' })), moves: S.over ? [] : d.moves(), over: S.over }; },
        moves() { const f = live()[0], ch = (a, b, net, step) => { let v = 0; for (let x = 1; x <= 20; x++) { const k = net === 0 ? 1 / 20 : net > 0 ? (2 * x - 1) / 400 : (41 - 2 * x) / 400; for (let y = 1; y <= 20; y++) if (x === 20 ? y !== 20 : x !== 1 && y !== 20 && x + a + step > y + b) v += k / 20; } return Math.round(v * 100) / 100; }; const net = clamp((S.adv ? 1 : 0) - (S.dis || w.trained === false ? 1 : 0), -1, 1), st = winded() - off;
          return [{ id: 'strike', verb: 'strike', risk: 3, odds: ch(mine.hit, f.ans, net, st) }, { id: 'aim', verb: 'aim', risk: 3, odds: ch(mine.hit, f.ans, clamp(net - 1, -1, 1), st - 5) }, { id: 'guard', verb: 'guard', risk: 2, odds: null }, { id: 'threaten', verb: 'threaten', risk: 2, odds: ch(mine.menace, f.nerve + (f.hp < f.max / 2 ? -3 : 3), f.cornered ? -1 : 0, winded()) }, { id: 'talk', verb: 'talk', risk: 2, odds: ch(mine.talk, f.nerve + 2, f.person ? 0 : -1, winded()) }, { id: 'flee', verb: 'flee', risk: 2, odds: ch(Math.min(top, Math.max(val('Agility'), val('Stamina'))), Math.max(0, f.ans - 1), 0, winded()) }]; },
        act(id, words) {
          const ev = []; if (S.over) return { events: ev }; if (S.bleed) { S.hp = Math.max(1, S.hp - dice('d4')); S.bleed = 0; } const f = live()[0], i = S.foes.indexOf(f);
          switch (id) {
            case 'aim': strike(ev)('head'); break; case 'guard': S.guard = 1; S.adv = 1; ev.push({ who: 'you', verb: 'guard', how: 'guard', n: 0 }); break;
            case 'threaten': { const r = off2(mine.menace, f.nerve + (f.hp < f.max / 2 ? -3 : 3), f.cornered ? -1 : 0, winded()); ev.push({ who: 'you', whom: i, verb: 'threaten', how: 'nerve', roll: r, out: outOf(r), n: 0 }); if (r.win) f.gone = f.person && r.by < 10 && f.hp < f.max / 2 ? 'yields' : 'flees'; break; }
            case 'talk': { const r = off2(mine.talk, f.nerve + 2, f.person ? 0 : -1, winded()); ev.push({ who: 'you', whom: i, verb: 'talk', how: 'talk', roll: r, out: outOf(r), n: 0 }); if (r.win) { if (f.talked || r.by >= 10) f.gone = 'talked'; else { f.talked = 1; S.guard = 1; } } break; }
            case 'flee': { const r = off2(Math.min(top, Math.max(val('Agility'), val('Stamina'))), Math.max(0, f.ans - 1), 0, winded()); ev.push({ who: 'you', whom: i, verb: 'flee', how: 'flee', roll: r, out: outOf(r), n: 0 }); if (r.win) end(false, 'fled'); break; }
            default: strike(ev)('body'); }
          if (!S.over && !live().length) { const how = S.foes.some((x) => x.gone === 'yields') ? 'yielded' : S.foes.every((x) => x.gone === 'talked') ? 'talked' : S.foes.some((x) => x.gone === 'falls') ? 'won' : 'driven'; end(true, how); }
          if (!S.over) foesTurn(ev); if (!S.over && S.round >= 12) end(S.hp / mine.max >= live().reduce((a, x) => a + x.hp, 0) / live().reduce((a, x) => a + x.max, 0), 'broken'); S.round++; return { events: ev }; },
        save() { return JSON.parse(JSON.stringify(S)); }
      }; return d;
    }
    // the chance to come out on top, before the first blow: worked out from the hits that each side needs
    function chance(o) { const d = duel(Object.assign({}, o, { rng: () => 0.5, saved: null })), v = d.view(), m = d.moves(), f = v.foes; const c = o.char, lv = o.level || c.level || 1, hp = o.hp; let need = 0, take = 0; f.forEach((x, i) => { const L = clamp(o.foes[i].level || 1, 1, 30), avg = (/2d6/.test((KIND[o.foes[i].kind] || {}).dice || '') ? 7 : 4.5) + ceiling(L) * 0.8; need += x.hpMax / ((6 + ceiling(lv) * 0.8) * scale(lv)); take += avg * scale(L) * 0.75 * Math.min(2, x.n) * 0.5; }); const mineRounds = need * 0.72 / Math.max(0.15, m[0].odds), theirRounds = hp / Math.max(0.5, take); return clamp(1 / (1 + Math.pow(mineRounds / theirRounds, 2.4)), 0.02, 0.98); }
    duel.chance = chance; return duel;
  }
  const api = { make }; root.STANDIN3MC = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
