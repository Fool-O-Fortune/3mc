/* 3MC: a fight that stands alone, drawn into any part of any page.
   FIGHTVIEW.draw(element, d, options) draws d = PLAY3MC.duel(...) and plays it: the strip of both sides, the tale, the choices, the abilities, your own move.
   options (all may be left out): change(d) after every step (keep d.save() there), end(result, d) when the last button is pressed, go: the words on that button,
   scroll: false leaves the page where it is, guide / numbers / answer: true or false instead of the choice kept in this browser.
   It loads nothing, sends nothing, uses no id, and keeps only three switches in this browser. The colours are variables: --fv-gold, --fv-ground, --fv-card, --fv-line, --fv-text, --fv-soft, --fv-red, --fv-green. */
(function (root) {
'use strict';
const KEY = { guide: 'play3mc.guide.v1', numbers: 'play3mc.numbers.v1', answer: 'play3mc.answer.v1' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const get = k => { try { return root.localStorage.getItem(k); } catch (e) { return null; } }, set = (k, v) => { try { root.localStorage.setItem(k, v); } catch (e) { /* a browser that keeps nothing */ } };
const phone = () => { try { return root.matchMedia('(pointer: coarse)').matches || root.innerWidth < 700; } catch (e) { return false; } };
const CSS = `
.fv{--g:var(--fv-gold,#C9A227);--b:var(--fv-ground,#14110d);--c:var(--fv-card,#1d1913);--l:var(--fv-line,#5a4a2a);--t:var(--fv-text,#e9e1d0);--s:var(--fv-soft,#a89c84);--r:var(--fv-red,#e8a08f);--n:var(--fv-green,#b9d3c0);color:var(--t);overflow-wrap:anywhere;line-height:1.4}
.fv *{box-sizing:border-box}
.fv [hidden]{display:none!important}
.fv p{margin:.3em 0;line-height:1.35}
.fv button,.fv input,.fv select,.fv textarea{font:inherit}
.fv button{min-height:48px;padding:10px 14px;background:var(--g);color:var(--b);border:0;border-radius:6px;cursor:pointer}
.fv button.ghost{background:transparent;color:var(--g);border:1px solid var(--l)}
.fv button.ghost[aria-pressed=true]{border-color:var(--g)}
.fv button:focus-visible,.fv summary:focus-visible,.fv input:focus-visible,.fv select:focus-visible,.fv textarea:focus-visible{outline:3px solid var(--t);outline-offset:2px}
.fv .status{position:sticky;top:0;z-index:2;background:var(--b);border-bottom:1px solid var(--l);padding:8px 0;font-size:.95em}
.fv .strip{display:grid;gap:3px;font-size:.92em}
.fv .strip b{color:var(--g);font-weight:normal}
.fv .line{display:flex;flex-wrap:wrap;gap:0 10px;align-items:center}
.fv .marks{letter-spacing:.12em;color:var(--g)}
.fv .bar{display:inline-block;flex:1 1 60px;min-width:50px;max-width:170px;height:9px;border:1px solid var(--l);border-radius:5px;overflow:hidden}
.fv .bar i{display:block;height:100%;background:var(--g)}
.fv .foe.off{opacity:.6}
.fv .cond{color:var(--r)}
.fv .small{color:var(--s);font-size:.88em}
.fv .you{color:var(--g);margin:.8em 0 .1em}
.fv .ask{font-style:italic}
.fv .question{font-style:italic;margin:.6em 0 .2em}
.fv .guide{color:var(--n);border-left:3px solid var(--n);padding-left:10px}
.fv .guide b{font-weight:normal;font-size:.8em;letter-spacing:.06em;text-transform:uppercase;margin-right:.5em;opacity:.8}
.fv .mini{display:flex;flex-wrap:wrap;gap:2px 14px;margin:.35em 0 .1em;font-size:.86em;line-height:1.5;color:var(--s)}
.fv .mini .won{color:var(--t)}
.fv .die{display:inline-block;min-width:1.7em;text-align:center;border:1px solid var(--l);border-radius:6px;padding:0 4px;margin:0 3px 0 0;font-weight:bold;color:var(--t)}
.fv .mini .won .die{border-color:var(--g)}
.fv .die.drop{opacity:.45;text-decoration:line-through}
.fv .ways{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}
.fv .ways.one{grid-template-columns:1fr}
.fv .way{min-height:56px;padding:7px 10px;text-align:left;display:flex;flex-direction:column;justify-content:flex-start;gap:2px;line-height:1.25}
.fv .way .act{font-weight:bold;font-size:.98em}
.fv .way span{font-size:.78em;opacity:.95}
.fv .way.last{grid-column:1/-1;align-items:center;justify-content:center}
.fv .way .g{margin-top:2px;padding-top:2px;border-top:1px solid rgba(128,110,70,.55)}
.fv .card{background:var(--c);border:1px solid var(--l);border-radius:8px;padding:12px 14px;margin:8px 0}
.fv details.card{padding:0 12px}
.fv summary{cursor:pointer;color:var(--g);min-height:48px;padding:12px 0}
.fv h3{color:var(--g);font-size:1em;margin:1em 0 .3em}
.fv form h3{margin:0 0 .2em}
.fv label{display:block;margin:8px 0}
.fv label>span{display:block;color:var(--s);font-size:.88em}
.fv input,.fv select,.fv textarea{width:100%;min-width:0;min-height:48px;padding:10px;background:transparent;color:var(--t);border:1px solid var(--l);border-radius:6px}
.fv select option,.fv select optgroup{background:var(--b);color:var(--t)}
.fv textarea{display:block;min-height:76px}
.fv form button{width:100%}
.fv .big{display:flex;gap:10px;align-items:center;min-height:44px}
.fv .big input{width:24px;height:24px;min-height:0;flex:none}
.fv .big span{display:inline;font-size:1em;color:inherit}
.fv .abi{display:flex;width:100%;min-height:56px;margin:8px 0;padding:10px 12px;flex-direction:column;gap:2px;text-align:left;border-radius:6px}
.fv .abi span{font-size:.82em}
.fv .abi .says{opacity:.85;font-style:italic}
.fv div.abi{border:1px dashed var(--l);color:var(--s)}
.fv div.abi.on{border-style:solid;color:var(--t)}
.fv .quick{display:block;width:100%;min-height:44px;margin:-4px 0 8px;padding:6px 12px;font-size:.88em;text-align:left}
.fv .modes{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.fv .modes button{font-size:.9em}
.fv .err{color:var(--r)}
.fv.noguide .guide,.fv.noguide .g{display:none!important}
.fv.nonum .num{display:none!important}
@media(min-width:700px){.fv .ways{grid-template-columns:1fr 1fr 1fr}.fv .ways.one{grid-template-columns:1fr}}
`;
const SHELL = '<div class="status"><div class="strip" role="status"></div></div><div class="tale"></div><p class="question" hidden></p><p class="guide advice" hidden></p><p class="err" role="alert" hidden></p><div class="ways first"></div>' +
  '<details class="card more" hidden><summary></summary><div class="ways rest"></div></details>' +
  '<form class="card own" hidden><h3>Your own move</h3><p class="small about"></p><label><span>What you do, in your own words (up to 140 characters)</span><textarea maxlength="140" rows="2" autocomplete="off"></textarea></label><label><span>Do it with</span><select></select></label><label class="big" hidden><input type="checkbox"><span>It is a big move: 2 actions</span></label><p class="small dice"></p><p class="guide chance" hidden></p><p class="guide hint" hidden></p><p class="err ownErr" role="alert" hidden></p><button type="submit">Make this move</button></form>' +
  '<details class="card abil" hidden><summary></summary><label class="findRow"><span>Find an ability</span><input class="find" type="search" autocomplete="off" placeholder="a name or a word"></label><p class="small none" hidden>No ability has that word.</p><div class="list"></div></details>' +
  '<div class="modes"><button type="button" class="ghost sGuide"></button><button type="button" class="ghost sNumbers"></button><button type="button" class="ghost sAnswer"></button></div>';
const KEPT = new WeakMap();                       // element -> what stands in it now

const signed = n => (n < 0 ? '\u2212' : '+') + ' ' + Math.abs(n);
function side(s, won) {                           // one side of a roll, on one line
  return '<span class="' + (won ? 'won' : 'lost') + '">' + s.dice.map((v, i) => '<span class="die' + (s.dice.length > 1 && i !== s.dice.indexOf(s.die) ? ' drop' : '') + '">' + v + '</span>').join('') +
    esc(s.name.replace(/^The /, '')) + ', ' + esc(s.what.replace(', its nerve is tested', ' against its nerve').replace(', the nerve is tested', ' against the nerve')) + (s.num ? ' ' + signed(s.num) : '') + (s.step ? ' ' + signed(s.step) : '') + ' = <b>' + s.total + '</b></span>';
}
function entry(doc, e) {
  const el = doc.createElement('p');
  if (e.k === 'roll') { el.className = 'mini'; el.innerHTML = side(e.a, e.win === 'a') + side(e.b, e.win === 'b'); return el; }
  if (e.k === 'guide') { el.className = 'guide'; el.innerHTML = '<b>Guide</b>' + esc(e.t); return el; }
  el.textContent = (e.k === 'you' ? '\u25b8 ' : '') + e.t; el.className = e.k === 'num' || e.k === 'fact' ? 'small num' : e.k === 'you' ? 'you' : e.k === 'ask' ? 'ask' : e.part === 'speech' ? 'speech' : ''; return el;
}
function strip(v) {                               // you first, then whoever stands against you
  const s = v.status, f = s.fight; if (!f) return ''; let marks = ''; for (let j = 0; j < f.max; j++) marks += j < f.act ? '\u25cf' : '\u25cb';
  const pools = v.pools.filter(p => p.max > 0).map(p => '<span><b>' + esc(p.name) + '</b> ' + p.left + '</span>').join(''), foes = f.foes.filter(e => !e.out || f.foes.length < 2);
  return '<div class="line mine"><span><b>You</b> ' + s.hp + ' of ' + s.hpMax + '</span><span class="marks" title="actions left" aria-label="actions left: ' + f.act + '">' + marks + '</span><span class="small">round ' + f.round + '</span>' + (f.me.length ? '<span class="cond">' + esc(f.me.join(', ')) + '</span>' : '') + '</div>' +
    foes.map(e => '<div class="line foe' + (e.tgt ? '' : ' off') + '"><span><b>' + esc(e.kind) + '</b>' + (e.size ? ', ' + esc(e.size.toLowerCase()) : '') + '</span><span class="bar"><i style="width:' + Math.round(100 * e.hp / Math.max(1, e.max)) + '%"></i></span><span>' + e.hp + ' of ' + e.max + '</span><span class="small">' + (e.out ? esc(e.out) : e.near ? 'near' : 'far') + '</span>' + (e.c.length ? '<span class="cond">' + esc(e.c.join(', ')) + '</span>' : '') + '</div>').join('') +
    (f.wait ? '<div class="line small">' + f.wait + ' more behind</div>' : '') + (pools ? '<div class="line small">' + pools + '</div>' : '');
}
function draw(box, d, o) {
  if (!box || !d || typeof d.view !== 'function') throw new Error('FIGHTVIEW.draw wants an element and a fight'); o = o || {};
  const old = KEPT.get(box); if (old && old.d === d) { Object.assign(old.o, o); old.render(false); return old.api; }
  const doc = box.ownerDocument; if (!doc.querySelector('style[data-fightview]')) { const y = doc.createElement('style'); y.setAttribute('data-fightview', ''); y.textContent = CSS; doc.head.appendChild(y); }
  box.innerHTML = ''; const fv = doc.createElement('div'); fv.className = 'fv'; fv.innerHTML = SHELL; box.appendChild(fv); const q = s => fv.querySelector(s), show = (el, t, html) => { el.hidden = !t; if (html) el.innerHTML = t ? '<b>Guide</b>' + esc(t) : ''; else el.textContent = t || ''; };
  let shown = 0, ownOpen = false, view = null, wasOwn = '', done = false;
  const at = { guide: o.guide == null ? (d.view().guide ? get(KEY.guide) !== '0' : false) : !!o.guide, answer: o.answer == null ? (get(KEY.answer) === null ? phone() : get(KEY.answer) === '1') : !!o.answer }; at.numbers = o.numbers == null ? (get(KEY.numbers) === null ? at.guide : get(KEY.numbers) === '1') : !!o.numbers;
  if (d.setGuide) d.setGuide(at.guide);
  const settle = () => { let a, n = 0; while (at.answer && !d.over && n++ < 200 && (a = d.auto())) d.act(a); };      // the blows that are answered for you, each with its own dice
  const changed = () => { if (o.change) o.change(d); };
  function step(id, words) {
    show(q('.err'), ''); const at1 = fv.contains(doc.activeElement) ? doc.activeElement.getAttribute('data-id') || '' : null; try { d.act(id, words); settle(); } catch (e) { show(q('.err'), 'That step did not work (' + e.message + '). Nothing has changed.'); return false; } ownOpen = false; changed(); render(true);
    if (at1 !== null) { const all = [].slice.call(fv.querySelectorAll('.ways.first .way')), b = all.find(x => x.getAttribute('data-id') === at1) || all[0]; if (b) try { b.focus({ preventScroll: true }); } catch (e) { /* an old browser */ } }      // whoever plays by keyboard keeps a place in the choices
    return true;
  }
  function button(x, ghost) {
    const b = doc.createElement('button'); b.type = 'button'; b.className = 'way' + (ghost ? ' ghost' : ''); b.setAttribute('data-id', x.key || x.id);
    b.innerHTML = '<span class="act">' + esc(x.act || x.name) + '</span><span class="lab">' + esc(x.label || '') + '</span>' + (x.warn ? '<span class="warn">' + esc(x.warn) + '</span>' : '') + (view.phase === 'fate' && x.detail ? '<span class="num">' + esc(x.detail) + '</span>' : '') + (x.guide ? '<span class="g">' + esc(x.guide) + '</span>' : ''); return b;
  }
  function choices() {
    const first = q('.ways.first'), rest = q('.ways.rest'), more = q('.more'), list = view.ways; first.innerHTML = rest.innerHTML = ''; first.className = 'ways first' + (view.phase === 'fate' ? ' one' : '');
    list.filter(x => !x.more).forEach(x => { const b = button(x, view.phase === 'fate' && x.quiet); b.onclick = () => step(x.go); first.appendChild(b); });
    let l = view.phase === 'fight' ? list.filter(x => x.more) : []; if (view.own) l = [{ id: 'own', own: 1, act: 'Your own move', label: '1 action, or 2 if it is big. In your words' }].concat(l); if (!l.length) more.open = false; more.hidden = !l.length; more.querySelector('summary').textContent = 'More you can do (' + l.length + ')';
    l.forEach(x => { const b = button(x, true); b.onclick = x.own ? () => { ownOpen = true; own(); try { q('.own').scrollIntoView({ block: 'center' }); } catch (e) { /* an old browser */ } q('textarea').focus(); } : () => step(x.go); rest.appendChild(b); });
    if (view.over) { const b = doc.createElement('button'); b.type = 'button'; b.className = 'way last'; b.setAttribute('data-id', 'end'); b.innerHTML = '<span class="act">' + esc(o.go || 'Go on') + '</span>'; b.onclick = () => { if (!done) { done = true; b.disabled = true; o.end(d.result, d); } }; if (o.end) first.appendChild(b); }
  }
  function own() {                                // your own move: the box keeps a draft until the move is made
    const f = q('.own'), text = q('textarea').value, v = view.phase === 'fight' && !view.over ? (d.own ? d.own(text) : d.view(text).own) : null; f.hidden = !v || !ownOpen; if (!v) return; q('.about').textContent = v.about || ''; q('.big').hidden = !v.big; if (!v.big) q('.big input').checked = false;
    let html = '', kind = ''; for (const x of v.list) { if (x.kind !== kind) { html += (kind ? '</optgroup>' : '') + '<optgroup label="' + (x.kind === 'aspect' ? 'Aspects' : 'Ability Scores') + '">'; kind = x.kind; } html += '<option value="' + esc(x.name) + '">' + esc(x.label) + '</option>'; }
    const sel = q('select'), keep = sel.value; if (html !== wasOwn) { sel.innerHTML = html + '</optgroup>'; wasOwn = html; } sel.value = keep && v.list.some(x => x.name === keep) ? keep : v.best; const x = v.list.find(y => y.name === sel.value); q('.dice').textContent = x ? 'd20 ' + x.label.slice(x.name.length + 1) + (x.dice || '') + '.' : ''; show(q('.chance'), x && x.guide ? x.guide.replace(/^Guide: /, '') : '', true); show(q('.hint'), v.advice || '', true);
  }
  function abilities() {                          // what can be used now comes first, then what is always on, then the rest in grey with the reason
    const l = view.powers, box1 = q('.abil'), list = q('.abil .list'); box1.hidden = !l || !l.items.length; list.innerHTML = ''; if (box1.hidden) return; q('.abil summary').textContent = 'Use an ability (' + (l.ready ? l.ready + ' ready' : 'none ready') + ', ' + l.items.length + ' in all)'; q('.findRow').hidden = l.items.length < 9;
    for (const g of l.groups) {
      const part = doc.createElement('div'); part.className = 'abiGroup'; part.innerHTML = '<h3>' + esc(g.name) + '</h3>';
      for (const i of g.items) {
        const b = doc.createElement(i.ok ? 'button' : 'div'); b.className = 'abi' + (i.ok ? '' : i.always ? ' on' : ' off'); b.setAttribute('data-abi', i.id); if (i.ok) { b.type = 'button'; b.onclick = () => step({ c: 'use', a: i.id }); }
        b.innerHTML = '<b>' + esc(i.name) + '</b><span>' + esc(i.does) + '</span>' + (i.cost ? '<span>' + esc(i.cost) + '.</span>' : '') + (!i.ok && !i.always && i.played ? '<span>Not now: ' + esc(i.why) + '.</span>' : '') + (i.text ? '<span class="says">' + esc(i.text) + '</span>' : '') + (i.guide ? '<span class="g">' + esc(i.guide) + '</span>' : ''); part.appendChild(b);
        if (i.quick) { const k = doc.createElement('button'); k.type = 'button'; k.className = 'quick ghost'; k.textContent = i.name + '. ' + i.quick.label + (i.quick.guide ? '. ' + i.quick.guide : ''); k.onclick = () => step(i.quick.go); part.appendChild(k); }
      } list.appendChild(part);
    } find();
  }
  function find() {
    const w = q('.findRow').hidden ? '' : q('.find').value.trim().toLowerCase(); let any = false; fv.querySelectorAll('.abiGroup').forEach(g => { let n = 0; g.querySelectorAll('.abi,.quick').forEach(b => { const hit = !w || b.textContent.toLowerCase().indexOf(w) >= 0; b.hidden = !hit; if (hit) n++; }); g.hidden = !n; any = any || n > 0; }); q('.none').hidden = any;
  }
  function switches() {
    fv.className = 'fv' + (at.guide ? '' : ' noguide') + (at.numbers ? '' : ' nonum'); for (const [c, t, on] of [['.sGuide', 'Guide: ', at.guide], ['.sNumbers', 'Numbers: ', at.numbers], ['.sAnswer', 'Answer for me: ', at.answer]]) { const b = q(c); b.textContent = t + (on ? 'on' : 'off'); b.setAttribute('aria-pressed', String(on)); } q('.modes').hidden = view.over;
  }
  function render(move) {
    view = d.view(); const tale = q('.tale'); let first = null; if (shown > view.log.length) { tale.innerHTML = ''; shown = 0; } for (; shown < view.log.length; shown++) { const el = entry(doc, view.log[shown]); tale.appendChild(el); if (!first) first = el; }
    q('.strip').innerHTML = strip(view); show(q('.question'), view.question || ''); show(q('.advice'), view.advice || '', true); choices(); own(); abilities(); switches();
    if (move && first && o.scroll !== false) try { first.style.scrollMarginTop = (q('.status').offsetHeight + 6) + 'px'; first.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { /* an old browser */ }
  }
  q('.find').oninput = find; q('textarea').oninput = () => { show(q('.ownErr'), ''); own(); }; q('select').onchange = own;
  q('.own').onsubmit = e => { e.preventDefault(); const t = q('textarea').value; if (!t.trim()) { show(q('.ownErr'), 'Write first what you do.'); q('textarea').focus(); return; } if (step('own', { text: t, score: q('select').value, big: q('.big input').checked })) { q('textarea').value = ''; q('.big input').checked = false; } };
  q('.sGuide').onclick = () => { at.guide = !at.guide; set(KEY.guide, at.guide ? '1' : '0'); if (get(KEY.numbers) === null) at.numbers = at.guide; if (d.setGuide) d.setGuide(at.guide); changed(); render(false); };
  q('.sNumbers').onclick = () => { at.numbers = !at.numbers; set(KEY.numbers, at.numbers ? '1' : '0'); switches(); };
  q('.sAnswer').onclick = () => { at.answer = !at.answer; set(KEY.answer, at.answer ? '1' : '0'); const n = d.view().log.length; settle(); const more = d.view().log.length > n; if (more) changed(); render(more); };
  const api = { act: step, update: () => render(false), close: () => { box.innerHTML = ''; KEPT.delete(box); }, get fight() { return d; } };
  KEPT.set(box, { d: d, o: o, render: render, api: api }); const before = d.view().log.length; settle(); if (d.view().log.length > before) changed(); render(false); return api;
}
root.FIGHTVIEW = { draw: draw };
})(typeof window !== 'undefined' ? window : globalThis);
