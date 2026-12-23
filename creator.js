/* 3MC creator (S3): "A character in six steps", one step per screen. Needs RULES3MC + Engine3MC.
   Mounts into #creator. Calls window.onCharacterReady(sheetObject) when the player asks for the sheet.
   v3 (build 2026-12-23 0102): classes from THE MANUAL tab 2.3 rev 50; every class links to its place on classes.html.
   v4 (build 2026-12-23 0802): same code, classes from tab 2.3 rev 70 (89 classes, three ends for every road).
   Also: a class that stands in no tree (no road leads to it) has no quick start, and its greyed chip gives its own door line. */
(function () {
'use strict';
const E = Engine3MC.make(window.RULES3MC);
const host = document.getElementById('creator'); if (!host) return;
let c = E.blank(), step = 0, undo = [];
const STEPS = ['People and background', 'Main Aspect', 'Score points', 'Abilities and weapon', 'The numbers you roll', 'A curse, if you want one'];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const CLASS_PAGE = 'classes.html';
const classLink = (name, label) => '<a class="cr-link" href="' + CLASS_PAGE + (name ? '#c-' + String(name).split('').map(ch => /[\p{L}\p{N}]/u.test(ch) ? ch.toLowerCase() : '-').join('') : '') + '" target="_blank" rel="noopener">' + (label || 'Read the whole class') + '</a>';
const snap = () => { undo.push(JSON.stringify(c)); if (undo.length > 50) undo.shift(); };
const act = f => { snap(); f(); draw(); };
function btn(label, r, on, extra) {
  const dis = !r.ok; const id = 'b' + Math.random().toString(36).slice(2, 8);
  handlers[id] = on;
  return '<button class="cr-b ' + (extra || '') + '" data-h="' + id + '"' + (dis ? ' aria-disabled="true"' : '') + ' title="' + esc(r.why) + '">' + label + '</button>';
}
let handlers = {};
function stepper(label, val, rMinus, rPlus, onMinus, onPlus, sub) {
  return '<div class="cr-row"><div class="cr-name">' + label + (sub ? '<small>' + sub + '</small>' : '') + '</div>' +
    btn('−', rMinus, onMinus, 'cr-sq') + '<span class="cr-val">' + val + '</span>' + btn('+', rPlus, onPlus, 'cr-sq') +
    '<div class="cr-why">' + esc(!rPlus.ok ? rPlus.why : '') + '</div></div>';
}
function budgetLine() {
  const l = E.left(c), b = E.budgets(c.level), n = E.numbers(c);
  const cell = (t, v, of) => '<span class="' + (v < 0 ? 'cr-over' : v === 0 ? 'cr-zero' : '') + '">' + t + ' <b>' + v + '</b>/' + of + '</span>';
  return '<div class="cr-budget" aria-live="polite">' + cell('Aspect', l.aspects, b.aspects) + cell('Scores', l.scores, b.scores) + cell('Ability Pts', l.ap, E.apBudget(c)) + '</div>';
}
function screen() {
  const b = E.budgets(c.level);
  switch (step) {
    case 0: return '<p>Who are you? Your people and background are the World Master’s to describe: write their bonuses on the sheet when he gives them.</p>' +
      field('Name', 'name') + field('Player', 'player') + field('People', 'people', 'your biology') + field('Background', 'background') +
      '<div class="cr-row"><div class="cr-name">Level<small>1 for a new character</small></div>' +
      btn('−', c.level > 1 ? { ok: true } : { ok: false, why: 'level 1 is the lowest' }, () => setLevel(c.level - 1), 'cr-sq') + '<span class="cr-val">' + c.level + '</span>' +
      btn('+', c.level < 30 ? { ok: true } : { ok: false, why: 'level 30 is the highest' }, () => setLevel(c.level + 1), 'cr-sq') +
      '<div class="cr-why">' + b.aspects + ' Aspect · ' + b.scores + ' score · ' + b.ap + ' Ability points</div></div>' +
      '<h3>Quick start</h3><p>Pick a class and every step is filled for you, by the rules. Change anything after.</p>' + presetPicker() +
      '<p class="cr-small">' + classLink('', 'All ' + E.R.classes.length + ' classes and their abilities, one page') + '</p>';
    case 1: return '<p>Mark one main Aspect. Under it a score may reach twice the Aspect. Then place your Aspect points.</p>' +
      '<div class="cr-chips">' + E.ASPECTS.map(a => btn(a + (c.main === a ? ' · main' : ''), { ok: true }, () => act(() => { c.main = a; trimScores(); }), c.main === a ? 'cr-on' : '')).join('') + '</div>' +
      E.ASPECTS.map(a => stepper(a, c.aspects[a], E.canAspect(c, a, -1), c.main ? E.canAspect(c, a, 1) : { ok: false, why: 'mark a main Aspect first' },
        () => act(() => c.aspects[a]--), () => act(() => c.aspects[a]++), E.BY_ASPECT[a].join(' · '))).join('');
    case 2: return '<p>Each score stands on its Aspect. ' + (c.level === 1 ? 'At creation two scores may go below 0, −2 in all, and each point below 0 gives one back.' : '') + '</p>' +
      E.ASPECTS.map(a => '<h3>' + a + ' ' + c.aspects[a] + (c.main === a ? ' (main)' : '') + '</h3>' + E.BY_ASPECT[a].map(s =>
        stepper(s, c.scores[s], E.canScore(c, s, -1), E.canScore(c, s, 1), () => act(() => c.scores[s]--), () => act(() => c.scores[s]++), 'cap ' + E.scoreCap(c, s))).join('')).join('');
    case 3: return abilities();
    case 4: return numbersScreen();
    case 5: return '<p>A curse gives +3 Ability Points at the start (on file). The list of curses is not written yet: the World Master names yours.</p>' +
      '<div class="cr-chips">' + btn(c.curse ? 'Cursed: +3 Ability Points' : 'No curse', { ok: true }, () => act(() => { c.curse = !c.curse; trimAP(); }), c.curse ? 'cr-on' : '') + '</div>' +
      '<p class="cr-small">Turning the curse off takes back the last points bought if they no longer fit.</p>' + finish();
  }
}
function field(label, key, hint) {
  return '<label class="cr-field"><span>' + label + (hint ? ' <small>' + hint + '</small>' : '') + '</span><input data-k="' + key + '" value="' + esc(c[key]) + '" autocomplete="off"></label>';
}
function presetPicker() {
  const by = { base: [], advanced: [], apex: [] };
  for (const k of E.R.classes) by[k.step].push(k);
  return ['base', 'advanced', 'apex'].map(st => '<details' + (st === 'base' ? ' open' : '') + '><summary>' + st[0].toUpperCase() + st.slice(1) + ' (' + by[st].length + ')' +
    (st === 'advanced' ? ' · from about level 9' : st === 'apex' ? ' · its door is met in play' : '') + '</summary><div class="cr-chips">' +
    by[st].map(k => btn(k.name + ' <small>' + k.aspect + '</small>', { ok: true, why: k.needs_text }, () => usePreset(k.name))).join('') + '</div></details>').join('');
}
// a class that stands in no tree: no chain of classes leads to it, so there is no ready-made build; its own line says how it is entered
const outsideTrees = k => !!k && k.step !== 'base' && !E.treeOf(k.name).length;
function usePreset(name) {
  if (outsideTrees(E.CLASS[name])) { note = 'No quick start for ' + name + '. ' + (E.CLASS[name].needs_text || ''); draw(); try { window.scrollTo(0, 0); } catch (e) {} return; }
  const p = E.preset(name, { name: c.name, player: c.player, people: c.people, background: c.background, level: c.level });
  if (!p) { note = 'No level up to 30 fits ' + name + ' by the rules.'; draw(); return; }
  snap(); c = p; note = name + ' filled at level ' + c.level + '. Everything stays editable.'; step = 3; draw();
}
let note = '';
function abilities() {
  let h = '<p>One point, one tick: each build-type point, perk or class ability costs 1 Ability Point.</p>';
  // class
  h += '<h3>Class</h3>';
  for (const st of ['base', 'advanced', 'apex']) {
    const cur = c.classes[st];
    const list = E.R.classes.filter(k => k.step === st);
    h += '<details' + (cur || st === 'base' ? ' open' : '') + '><summary>' + st[0].toUpperCase() + st.slice(1) + (cur ? ': <b>' + esc(cur) + '</b>' + (E.labelEarned(c, cur) ? ' · label earned' : ' · label at 3 abilities') : '') + '</summary>';
    if (st === 'apex') h += '<div class="cr-chips">' + btn(c.apexDoor ? 'Door met (WM)' : 'Door not met yet (WM ticks it)', { ok: true }, () => act(() => c.apexDoor = !c.apexDoor), c.apexDoor ? 'cr-on' : '') + '</div>';
    h += '<div class="cr-chips">' + list.map(k => {
      let r = cur === k.name ? { ok: true, why: 'chosen' } : E.canClass(c, k.name);
      if (!r.ok && outsideTrees(k)) r = { ok: false, why: k.needs_text || r.why };
      return btn(esc(k.name), r, () => act(() => setClass(st, k.name)), cur === k.name ? 'cr-on' : '');
    }).join('') + '</div>';
    if (cur) { const k = E.CLASS[cur];
      h += '<p class="cr-small">' + esc(k.needs_text || '') + ' ' + classLink(cur) + '</p>' + k.abilities.map(ab => {
        const have = c.classAbilities.some(x => x.cls === cur && x.name === ab.name);
        const r = have ? { ok: true } : E.canClassAbility(c, cur, ab);
        return '<div class="cr-ab">' + btn(have ? '✓' : '+', r, () => act(() => toggleAb(cur, ab)), 'cr-sq' + (have ? ' cr-on' : '')) +
          '<div><b>' + esc(ab.name) + '</b> <small>' + esc(ab.kind) + ' · ' + esc(ab.status) + '</small><br>' + (ab.req ? '<i>' + esc(ab.req) + '.</i> ' : '') + esc(ab.effect) + (!r.ok ? '<div class="cr-why">' + esc(r.why) + '</div>' : '') + '</div></div>';
      }).join(''); }
    h += '</details>';
  }
  h += '<h3>Build types</h3>' + E.BT_LIST.map(t => stepper(t, c.buildTypes[t], E.canBT(c, t, -1), E.canBT(c, t, 1), () => act(() => c.buildTypes[t]--), () => act(() => c.buildTypes[t]++), 'under ' + E.BT[t] + ' ' + c.scores[E.BT[t]])).join('');
  h += '<h3>Perks</h3><p class="cr-small">Lines of three. Step II needs 6 Ability Points spent, step III needs 13.</p>';
  for (const a of E.ASPECTS) {
    h += '<details><summary>' + a + ' lines</summary>';
    for (const l of E.LINES.filter(x => x.aspect === a)) h += '<div class="cr-line"><div class="cr-small"><b>' + esc(l.line) + '</b> · counts ' + esc(l.counts) + '</div>' + l.perks.map(p => {
      const have = c.perks.includes(p.name); const r = have ? { ok: true } : E.canPerk(c, p.name);
      return '<div class="cr-ab">' + btn(have ? '✓' : ['I', 'II', 'III'][p.step - 1], r, () => act(() => togglePerk(p.name)), 'cr-sq' + (have ? ' cr-on' : '')) +
        '<div><b>' + esc(p.name) + '</b><br>' + esc(p.effect) + (!r.ok ? '<div class="cr-why">' + esc(r.why) + '</div>' : '') + '</div></div>';
    }).join('') + '</div>';
    h += '</details>';
  }
  h += '<h3>One weapon</h3><p class="cr-small">Your first weapon is your first Proficiency.</p><div class="cr-chips">' + E.WEAPONS.map(w => {
    const r = E.canWeapon(c, w); return btn(esc(w.class), c.weapon === w.class ? { ok: true } : r, () => act(() => c.weapon = c.weapon === w.class ? null : w.class), c.weapon === w.class ? 'cr-on' : '');
  }).join('') + '</div>';
  if (c.weapon) { const w = E.WEAPONS.find(x => x.class === c.weapon); h += '<p class="cr-small">Proficiency gives: ' + esc(w.proficiency_gives) + '</p>'; }
  h += '<h3>Armour</h3><p class="cr-small">Only the zone struck counts. Costs no Ability Point.</p><div class="cr-chips">' + E.ARMOURS.map(a => {
    const on = (c.armour || 'None') === a.class, r = on ? { ok: true } : E.canGear(c, a); return btn(esc(a.class), r, () => act(() => c.armour = a.class), on ? 'cr-on' : '');
  }).join('') + '</div><h3>Shield</h3><div class="cr-chips">' + E.SHIELDS.map(s => {
    const on = c.shield === s.name, r = on ? { ok: true } : E.canGear(c, s); return btn(esc(s.name), r, () => act(() => c.shield = on ? null : s.name), on ? 'cr-on' : '');
  }).join('') + '</div>';
  { const g = E.armourInfo(c); const bits = [];
    if (g.agility) bits.push(g.agility + ' on every Agility roll (Evade, stealth, a Strong weapon’s attack)');
    if (g.stealthDisadvantage) bits.push('loud armour: a sneak rolls with disadvantage');
    if (g.material) bits.push('better material +' + g.material + ' on every zone at your level (in force until ruled)');
    if (bits.length) h += '<p class="cr-small">' + esc(bits.join(' · ')) + '</p>'; }
  return h;
}
function numbersScreen() {
  const n = E.numbers(c);
  return '<div class="cr-nums">' + [['HP', n.hp, '(10 + Stamina) × level'], ['Movement', n.movement + ' ft', '25 + 5 per Stamina'],
    ['Ability Points spent', n.apSpent, n.tier + ' tier'], ['Class label', n.label || '—', 'earned at 3 abilities']].map(x => '<div><small>' + x[0] + '</small><b>' + x[1] + '</b><small>' + x[2] + '</small></div>').join('') + '</div>' +
    armourBox() + finish();
}
function armourBox() {
  const g = E.armourInfo(c), z = g.absorb;
  return '<h3>Absorb from armour and shield</h3><div class="cr-nums">' + [['Head', z.head], ['Body', z.body], ['Arm', z.arm], ['Leg', z.leg]].map(x => '<div><small>' + x[0] + '</small><b>' + x[1] + (x[1] > g.ceiling ? ' → ' + g.ceiling : '') + '</b><small>' + (x[1] > g.ceiling ? 'held to the ceiling' : 'armour + shield') + '</small></div>').join('') +
    (g.evade ? '<div><small>Evade</small><b>+' + g.evade + '</b><small>small shield</small></div>' : '') + '</div>' +
    '<p class="cr-small">Counted here: armour pieces, better material (in force until ruled) and a shield. Not yet counted: a weapon Proficiency and the main Aspect (open questions 2 and 3 in the Protection tab). Strength does not add to Absorb (ruled). Deflect and your weapon’s attack still go on the sheet by hand.</p>';
}
function finish() {
  const v = E.validate(c);
  return '<div class="cr-check ' + (v.length ? 'bad' : 'good') + '">' + (v.length ? '<b>Not finished:</b><ul>' + v.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '<b>Every rule holds.</b>') + '</div>' +
    '<div class="cr-chips">' + btn('See it on the sheet', { ok: true }, () => { if (window.onCharacterReady) window.onCharacterReady(E.toSheet(c)); }) +
    btn('Download my character', { ok: true }, download) + btn('Load a character', { ok: true }, () => host.querySelector('#cr-file').click()) + '</div>';
}
function download() {
  const blob = new Blob([JSON.stringify({ game: '3MC Æviternus Edition', version: 1, character: c }, null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (c.name || 'character').replace(/[^\w\- ]+/g, '') + ' - 3MC.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function load(file) {
  const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); const x = Object.assign(E.blank(), d.character || d); snap(); c = x;
    const v = E.validate(c); note = v.length ? 'Loaded, with ' + v.length + ' rule(s) to fix (step 5 lists them).' : 'Loaded. Every rule holds.'; } catch (e) { note = 'That file is not a 3MC character.'; } draw(); };
  r.readAsText(file);
}
function setLevel(lv) { act(() => { c.level = lv; if (lv !== 1) for (const s of E.SCORES) if (c.scores[s] < 0) c.scores[s] = 0; trimAP(); }); }
function trimScores() { for (const s of E.SCORES) while (c.scores[s] > E.scoreCap(c, s)) c.scores[s]--; for (const t of E.BT_LIST) while (c.buildTypes[t] > c.scores[E.BT[t]]) c.buildTypes[t]--; }
function trimAP() { while (E.left(c).ap < 0) { if (c.perks.length) c.perks.pop(); else if (c.classAbilities.length) c.classAbilities.pop(); else { const t = E.BT_LIST.find(x => c.buildTypes[x] > 0); if (!t) break; c.buildTypes[t]--; } } }
function setClass(st, name) {
  if (c.classes[st] === name) { c.classAbilities = c.classAbilities.filter(x => x.cls !== name); c.classes[st] = null; return; }
  if (c.classes[st]) { const old = c.classes[st]; c.classAbilities = c.classAbilities.filter(x => x.cls !== old); }
  c.classes[st] = name;
}
function toggleAb(cls, ab) { const i = c.classAbilities.findIndex(x => x.cls === cls && x.name === ab.name); if (i >= 0) c.classAbilities.splice(i, 1); else c.classAbilities.push({ cls, name: ab.name, kind: ab.kind }); }
function togglePerk(n) { const i = c.perks.indexOf(n); if (i >= 0) { c.perks.splice(i, 1); for (const p of c.perks.slice()) if (E.PERK[p].needs_perk === n) togglePerk(p); } else c.perks.push(n); }

let lastStep = 0;
function draw() {
  handlers = {};
  if (step !== lastStep) { lastStep = step; try { window.scrollTo(0, 0); } catch (e) {} }
  host.innerHTML = '<div class="cr-top">' + budgetLine() + '<ol class="cr-steps">' + STEPS.map((s, i) => '<li><button class="cr-dot' + (i === step ? ' cr-on' : '') + '" data-step="' + i + '" aria-label="Step ' + (i + 1) + ': ' + s + '"' + (i === step ? ' aria-current="step"' : '') + '>' + (i + 1) + '</button></li>').join('') + '</ol></div>' +
    '<h2>' + (step + 1) + '. ' + STEPS[step] + '</h2>' + (note ? '<p class="cr-note">' + esc(note) + '</p>' : '') + screen() +
    '<div class="cr-nav">' + btn('Back', step > 0 ? { ok: true } : { ok: false, why: 'first step' }, () => { step--; note = ''; draw(); }) +
    btn('Undo', undo.length ? { ok: true } : { ok: false, why: 'nothing to undo' }, () => { c = JSON.parse(undo.pop()); draw(); }) +
    btn('New', { ok: true }, () => act(() => { c = E.blank(); step = 0; })) +
    btn('Next', step < STEPS.length - 1 ? { ok: true } : { ok: false, why: 'last step' }, () => { step++; note = ''; draw(); }, 'cr-on') + '</div>' +
    '<input type="file" id="cr-file" accept=".json,application/json" hidden>';
  host.querySelector('#cr-file').onchange = e => e.target.files[0] && load(e.target.files[0]);
  host.querySelectorAll('input[data-k]').forEach(i => i.oninput = () => { c[i.dataset.k] = i.value; });
  host.querySelectorAll('[data-step]').forEach(b => b.onclick = () => { step = +b.dataset.step; note = ''; draw(); });
  host.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { if (b.getAttribute('aria-disabled') === 'true') { flash(b); return; } const f = handlers[b.dataset.h]; if (f) f(); });
}
function flash(b) { const w = b.title; if (!w) return; note = w; const p = host.querySelector('.cr-note'); if (p) p.textContent = w; else draw(); }
window.Creator3MC = { get: () => c, set: x => { c = x; draw(); }, engine: E };
draw();
})();
