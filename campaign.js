/* 3MC - campaign from a seed, layer 1. Slice 2: THE FIRST DRAW = WHEN (b2).
   campaign(seed, data) -> { seed, era, ... }. data = { eras: [...] } read from data/campaign/eras.json (built from the manual).
   Later slices add where and what (b3), the lexicon (b4), names (b5) and the page (b6). Pure function, no network. */
(function (root) {
  const S = typeof require !== 'undefined' ? require('./seed.js') : root.SEED3MC;
  const NM = typeof require !== 'undefined' ? require('./names.js') : root.NAMES3MC;
  // b3 slice 4: a beast by the manual's formula (strong = ceiling of its level, fair = 2 less, weak = 4 less, none below 0)
  function beast(kind, level, data) {
    const K = data.tables.beasts.kinds.find(k => k.kind === kind); const c = Number(data.ceiling[String(level)]);
    const v = (w) => w === 'Strong' ? c : w === 'Fair' ? Math.max(0, c - 2) : w === 'Weak' ? Math.max(0, c - 4) : 'none';
    const at = v(K.Attack), st = v(K.Stamina);
    return { kind, level, Attack: '+' + at, damage: K.dice + (at ? '+' + at : ''), Absorb: String(v(K.Absorb)), Evade: String(v(K.Evade)),
      Stealth: String(v(K.Stealth)), Sense: String(v(K.Sense)), Nerve: String(v(K.Nerve)), HP: String((10 + st) * level), move: K.move };
  }
  // the size of a beast (one of the five of the rulebook) changes its numbers: steps on the ladder of damage dice, and how often its HP are counted
  function sized(b, size, data) {
    const L = data.tables.beasts.die_ladder, die = b.damage.split('+')[0], at = b.damage.slice(die.length);
    const i = L.findIndex(r => r.options.includes(die)), o = Object.assign({}, b, { size: size.size, size_effect: size.effect });
    if (size.dice_steps && i >= 0) o.damage = L[Math.min(L.length - 1, i + size.dice_steps)].options[0] + at;
    if (size.hp_times !== 1) o.HP = String(Number(b.HP) * size.hp_times);
    return o;
  }
  function kindsIn(text, data) { return data.tables.beasts.kinds.map(k => k.kind).filter(k => text.toLowerCase().includes(k.toLowerCase())); }
  function campaign(seed, data) {
    const eras = data.eras;
    if (!eras || !eras.length) throw new Error('no era in the data');
    const out = { seed: String(seed), era: S.pick(seed, 'era', eras) };
    if (data.peoples && data.peoples[out.era]) out.people = S.pick(seed, 'people', data.peoples[out.era].peoples);   // b3 slice 5: who lives here, from the era's own peoples
    const t = data.tables;                       // slice 3 (b3, first tables): every roll is one NAMED draw, in the chapter's order
    if (t) {
      out.tone = S.pick(seed, 'campaign tone', t.campaign_tone);
      out.start_area = S.pick(seed, 'start area', t.start_area);
      out.plot_hook = S.pick(seed, 'plot hook', t.plot_hook);
      out.chain = t.chain.map((c, i) => ({ component: c.component,
        objective: S.pick(seed, 'chain ' + (i + 1) + ' objective', t.objectives).objective,
        pressure: S.pick(seed, 'chain ' + (i + 1) + ' pressure', t.pressures) }));
      out.catalyst = S.pick(seed, 'catalyst', t.catalysts);
      if (t.history_d20) {                       // b3 slice 2: what history left here (the manual's d20), themes, alignment, ground
        const r = S.dice(seed, 'history d20', 20, 1)[0]; const h = t.history_d20.find(e => r >= e.from && r <= e.to);
        out.history = { roll: r, what: h.what };
        if (h.details) out.history.detail = S.pick(seed, 'history detail', h.details.items);
        out.look = { tone: S.pick(seed, 'theme tone', t.themes.tone), architecture: S.pick(seed, 'architecture', t.themes.architecture) };
        out.alignment = { order: S.pick(seed, 'alignment order', t.alignment.order), heart: S.pick(seed, 'alignment heart', t.alignment.heart) };
        out.ground = { weather: S.pick(seed, 'weather', t.environment.weather), ground: S.pick(seed, 'ground', t.environment.ground) };
      }
    }
    if (t && t.where_they_live) {                // b3 slice 3: three to five zone cards (fields as the manual lists them)
      const lv = data.level || 1, nz = S.draw(seed, 'zone count', 3) + 3; out.zones = [];
      const used = data.names ? [NM.placeName(seed, 'start area name', data.names).name] : [];
      for (let i = 1; i <= nz; i++) {
        const k = 'zone ' + i, rows = t.where_they_live, a = S.draw(seed, k + ' ground', rows.length);
        const rest = rows.filter((_, j) => j !== a), b = S.draw(seed, k + ' second tenant', rest.length);
        const rest2 = rest.filter((_, j) => j !== b), c = S.pick(seed, k + ' rumour', rest2);
        const z = { level: lv, tone: S.pick(seed, k + ' tone', t.themes.tone), ground: rows[a].ground, tenant: rows[a].tenant, signs: rows[a].signs,
          second_tenant: rest[b].tenant, clock: '0 of 4 ticks', safe_square: 'one, never the obvious one',
          rumour_that_is_wrong: 'They say ' + c.tenant.charAt(0).toLowerCase() + c.tenant.slice(1) + (/^An? /.test(c.tenant) ? ' holds' : ' hold') + ' this place.' };
        if (t.beasts && data.ceiling) z.beasts = kindsIn(z.tenant, data).map((kd, j) => { const b = Object.assign(beast(kd, lv, data), { trick: S.pick(seed, k + ' beast ' + (j + 1) + ' trick', t.beasts.tricks).trick });
          return t.beasts.sizes ? sized(b, S.pick(seed, k + ' beast ' + (j + 1) + ' size', t.beasts.sizes), data) : b; });
        if (data.names) { let nm = k + ' name', g = 0; z.name = NM.placeName(seed, nm, data.names);       // names never repeat inside one campaign
          while (used.includes(z.name.name) && g < 20) { g++; z.name = NM.placeName(seed, nm + ' again ' + g, data.names); } used.push(z.name.name); }
        out.zones.push(z);
      }
    }
    if (data.names) out.start_name = NM.placeName(seed, 'start area name', data.names);   // b5
    return out;
  }
  const api = { campaign, beast, sized, VERSION: 'campaign layer 1, slice 3 (era, tone, start area, plot hook, chain, catalyst)' };
  if (typeof module !== 'undefined') module.exports = api; else root.CAMPAIGN3MC = api;
})(typeof window !== 'undefined' ? window : globalThis);
