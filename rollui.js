/* 3MC roll helper screen (S7, v2: two weapons). Mounts into #roller. Needs RULES3MC + Roll3MC. */
(function () {
'use strict';
const X = Roll3MC.make(window.RULES3MC);
const host = document.getElementById('roller'); if (!host) return;
const st = { way: 'dice', a: { level: 1, number: 3, zone: 'body', attackNo: 1, second: false, third: false, adv: false, dis: false, deck: null, twoWeapons: false },
  d: { level: 1, number: 3, answer: 'Absorb', answerNo: 1, adv: false, dis: false, deck: null, twoWeapons: false }, log: [] };
const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const seg = (name, list, cur) => '<div class="cr-chips" role="group" aria-label="' + name + '">' + list.map(([v, t]) => '<button class="cr-b' + (cur === v ? ' cr-on' : '') + '" data-set="' + name + '" data-v="' + v + '" aria-pressed="' + (cur === v) + '">' + t + '</button>').join('') + '</div>';
const num = (k, side, label, min, max) => '<div class="cr-row"><div class="cr-name">' + label + '</div><button class="cr-b cr-sq" data-n="' + side + '.' + k + '" data-d="-1"' + (st[side][k] <= min ? ' aria-disabled="true"' : '') + '>−</button><span class="cr-val">' + st[side][k] + '</span><button class="cr-b cr-sq" data-n="' + side + '.' + k + '" data-d="1"' + (st[side][k] >= max ? ' aria-disabled="true"' : '') + '>+</button></div>';
const tog = (side, k, t) => '<button class="cr-b' + (st[side][k] ? ' cr-on' : '') + '" data-t="' + side + '.' + k + '" aria-pressed="' + !!st[side][k] + '">' + t + '</button>';
const ord = n => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
function show(x, who) {
  const p = x[who];
  return '<div class="rl-side' + (x.win === (who === 'attack' ? 'attack' : 'answer') ? ' rl-win' : '') + '"><small>' + (who === 'attack' ? 'Attack' : 'Answer') + '</small>' +
    '<div class="rl-dice">' + p.dice.map((v, i) => '<span class="rl-die' + (p.dice.length > 1 && v !== p.die ? ' rl-drop' : '') + '">' + v + '</span>').join('') + '</div>' +
    '<div>' + p.die + ' + ' + p.num + (p.step ? ' ' + (p.step < 0 ? '−' : '+') + Math.abs(p.step) : '') + ' = <b>' + p.total + '</b></div>' +
    (p.capped ? '<small>number held to the ceiling +' + p.cap + '</small>' : '') + (p.adv > 0 ? '<small>advantage</small>' : p.adv < 0 ? '<small>disadvantage die</small>' : '') + '</div>';
}
function draw() {
  const last = st.log[0];
  host.innerHTML = '<p class="cr-small">One blow: both sides roll at once. The number each side adds is held to the ceiling of its level, no total reads above 33, steps of 5 come after the ceiling. Made-up numbers only while testing.</p>' +
    '<h3>Way to read the die</h3>' + seg('way', [['dice', 'Dice'], ['fixed', 'Fixed (10)'], ['cards', 'Cards (20 a player)']], st.way) +
    '<div class="rl-grid"><section><h3>Attacker</h3>' + num('level', 'a', 'Level', 1, 30) + num('number', 'a', 'Attack number', 0, 20) +
    seg('zone', [['body', 'Body 0'], ['limb', 'Arm or leg −5'], ['head', 'Head −5 dis.']], st.a.zone) +
    num('attackNo', 'a', 'Attack this turn: ' + ord(st.a.attackNo), 1, 3) + '<div class="cr-chips">' + tog('a', 'second', 'Second Strike') + tog('a', 'third', 'Third Strike') + tog('a', 'adv', 'Advantage') + tog('a', 'dis', 'Disadvantage') + tog('a', 'twoWeapons', 'Two weapons') + '</div></section>' +
    '<section><h3>Defender</h3>' + num('level', 'd', 'Level', 1, 30) + num('number', 'd', 'Answer number', 0, 20) +
    seg('answer', [['Absorb', 'Absorb'], ['Deflect', 'Deflect'], ['Evade', 'Evade']], st.d.answer) +
    (X.TIRES[st.d.answer] ? num('answerNo', 'd', st.d.answer + ' this round: ' + ord(st.d.answerNo), 1, st.d.twoWeapons && st.d.answer === 'Deflect' ? 6 : 3) : '<p class="cr-small">Absorb never tires.</p>') +
    '<div class="cr-chips">' + tog('d', 'adv', 'Advantage') + tog('d', 'dis', 'Disadvantage') + tog('d', 'twoWeapons', 'Two weapons') + '</div>' + (st.d.twoWeapons && st.d.answer === 'Deflect' ? '<p class="cr-small">Each weapon tires on its own: two clean Deflects a round.</p>' : '') + '</section></div>' +
    '<div class="cr-chips"><button class="cr-b cr-on rl-go" id="rlGo">Roll</button><button class="cr-b" id="rlNext">Next turn (clear counts)</button></div>' +
    (last ? '<div class="rl-out" aria-live="polite"><div class="rl-pair">' + show(last, 'attack') + show(last, 'answer') + '</div><p><b>' + (last.win === 'attack' ? 'The blow lands.' : 'The answer holds.') + '</b> ' + esc(last.why) + (last.margin ? ', by ' + last.margin : '') + '. ' + (last.second ? '<b>Second blade: ' + (last.second.hits ? 'it hits too' : 'no') + '.</b> ' + esc(last.second.why) + '. ' : '') + esc(last.openText) + '</p></div>' : '') +
    (st.log.length > 1 ? '<details><summary>Earlier rolls (' + (st.log.length - 1) + ')</summary><ol class="cr-small">' + st.log.slice(1, 21).map(x => '<li>' + x.attack.total + ' against ' + x.answer.total + ': ' + (x.win === 'attack' ? 'lands' : 'held') + (x.second && x.second.hits ? ', both blades' : '') + (x.open ? ', open' : '') + '</li>').join('') + '</ol></details>' : '') +
    (st.way === 'cards' ? '<p class="cr-small">Cards left: attacker ' + (st.a.deck ? st.a.deck.length : 20) + ', defender ' + (st.d.deck ? st.d.deck.length : 20) + '. A deck shuffles when it runs out.</p>' : '');
  host.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { const k = b.dataset.set, v = b.dataset.v; if (k === 'way') st.way = v; else if (k === 'zone') st.a.zone = v; else { st.d.answer = v; st.d.answerNo = 1; } draw(); });
  host.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { if (b.getAttribute('aria-disabled') === 'true') return; const [s, k] = b.dataset.n.split('.'); st[s][k] += +b.dataset.d; draw(); });
  host.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const [s, k] = b.dataset.t.split('.'); st[s][k] = !st[s][k]; draw(); });
  host.querySelector('#rlGo').onclick = () => {
    const r = X.rollOff(st.a, st.d, st.way); st.log.unshift(r); if (st.log.length > 50) st.log.pop();
    if (st.a.attackNo < 3) st.a.attackNo++; if (X.TIRES[st.d.answer] && st.d.answerNo < (st.d.twoWeapons && st.d.answer === 'Deflect' ? 6 : 3)) st.d.answerNo++; draw();
  };
  host.querySelector('#rlNext').onclick = () => { st.a.attackNo = 1; st.d.answerNo = 1; draw(); };
}
draw();
})();


