/* 3MC - the rulebook to read. The pages are whole without this file; it adds the name of the place on the ledge, the mark that remembers
   where the reader stopped (kept in this browser only), the copied addresses, the filters of the long lists, and the search. Nothing is sent anywhere. */
(function () {
  'use strict';
  const VERSION = ((document.currentScript || {}).src || '').split('?')[1], KEY = '3mc.rulebook.v1', LIGHT = '3mc.rulebook.light', doc = document, root = doc.documentElement;
  const page = decodeURIComponent(location.pathname.split('/').pop()) || 'index.html';
  const $ = (s, e) => (e || doc).querySelector(s), all = (s, e) => Array.from((e || doc).querySelectorAll(s));
  const make = (tag, css, text) => { const e = doc.createElement(tag); if (css) e.className = css; if (text != null) e.textContent = text; return e; };
  const kept = {                                                                 // a browser that keeps nothing is no reason to stop
    get(k, s) { try { return JSON.parse((s || localStorage).getItem(k)); } catch (e) { return null; } },
    set(k, v, s) { try { (s || localStorage).setItem(k, JSON.stringify(v)); } catch (e) { /* no mark, then */ } },
    drop(k, s) { try { (s || localStorage).removeItem(k); } catch (e) { /* nothing to drop */ } }
  };
  // one letter for one letter, so that places in the folded words are places in the words
  const fold = s => s.replace(/[^\x00-\x7f]/g, c => ({ '\u2019': "'", '\u2018': "'", '\u201c': '"', '\u201d': '"', '\u2212': '-', '\u2013': '-', '\u2014': '-', '\u00a0': ' ' }[c] || (c.normalize('NFD')[0] || c))).toLowerCase();
  const leaf = $('.leaf'), ledge = $('.rb-ledge');
  if (!leaf) return;

  /* ---- where the reader is ---- */
  const heads = all('main h1, .leaf h2, .leaf h3, .leaf h4').filter(h => !h.classList.contains('rb-contents') && !h.classList.contains('rb-part'));
  const nameOf = e => { const c = e.cloneNode(true); all('.no, .aside, .sign', c).forEach(x => x.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };
  function above(list, y) {                                                      // the last of the elements that begins above a line of the window
    let a = 0, b = list.length - 1, best = -1;
    while (a <= b) { const m = (a + b) >> 1; if (list[m].getBoundingClientRect().top <= y) { best = m; a = m + 1; } else b = m - 1; }
    return best < 0 ? null : list[best];
  }
  const shown = e => e.getClientRects().length > 0;
  function light(e) { if (!e) return; const y = e.getBoundingClientRect(); if (y.top < 60 || y.bottom > innerHeight - 70) scrollBy(0, y.top - innerHeight * .24); e.classList.remove('rb-lit'); void e.offsetWidth; e.classList.add('rb-lit'); }

  if (ledge) {
    const toc = $('.rb-toc', ledge), bar = $('summary', toc), name = $('.rb-name', ledge), panel = $('.rb-panel', ledge), links = all('.rb-panel a[href^="#"]', ledge);
    const said = make('span', 'rb-voice'); said.setAttribute('role', 'status'); ledge.append(said);
    const hint = make('span', 'rb-voice', 'Sections of this chapter. You are at: '); name.before(hint);
    let now = null, telling = 0, places = all('.leaf [id]').filter(e => !/^find-/.test(e.id)), timer = 0, waiting = false;
    const show = () => { if (!telling) name.textContent = now && now !== heads[0] ? nameOf(now) : 'Sections'; };
    const tell = words => { name.textContent = words; said.textContent = words; clearTimeout(telling); telling = setTimeout(() => { telling = 0; said.textContent = ''; show(); }, 2200); };
    const seen = () => { waiting = false; const open = heads.filter(shown), h = above(open, innerHeight * .3); if (h !== now) { now = h; show(); } };
    const keep = () => {
      if (scrollY < innerHeight * .8) return;                                    // the first screen is no place to come back to
      const h = above(heads.filter(shown), innerHeight * .3), e = above(places.filter(shown), innerHeight * .3) || h; if (!h || !e) return;
      const book = kept.get(KEY) || {}, own = e === h || e.contains(h) ? '' : nameOf($('.name, strong', e) || e).replace(/[.:\u2026\s]+$/, '');
      book.last = page; (book.at = book.at || {})[page] = { id: e.id || h.id, name: nameOf(h), own: own.length < 60 ? own : '', chapter: nameOf(heads[0]), no: (($('.no', heads[0]) || {}).textContent || '').replace(/[^\d.]|\.$/g, '') };
      kept.set(KEY, book);
    };
    addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(seen); } clearTimeout(timer); timer = setTimeout(keep, 500); if (on && scrollY > innerHeight * 1.5) { on.remove(); on = null; } }, { passive: true });
    addEventListener('visibilitychange', () => { if (doc.visibilityState === 'hidden') keep(); });

    // the mark: an offer on the ledge, never a jump the reader did not ask for
    let on = null; const mark = ((kept.get(KEY) || {}).at || {})[page], way = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type;
    if (mark && !location.hash && way !== 'back_forward' && way !== 'reload' && doc.getElementById(mark.id)) {
      on = make('a', 'rb-on'); on.href = '#' + mark.id; on.append(make('i', '', 'Go on: '), mark.own || mark.name); on.onclick = () => { on.remove(); on = null; }; toc.after(on);
    }

    // the list of sections
    toc.addEventListener('toggle', () => {
      if (!toc.open) return; links.forEach(a => a.removeAttribute('aria-current')); if (!now) return;
      const a = links.find(a => a.hash === '#' + now.id); if (!a) return; a.setAttribute('aria-current', 'true'); panel.scrollTop = Math.max(0, a.offsetTop - panel.clientHeight * .4);
    });
    panel.addEventListener('click', e => { if (e.target.closest('a')) toc.open = false; });
    doc.addEventListener('click', e => { if (toc.open && !toc.contains(e.target)) toc.open = false; });
    doc.addEventListener('keydown', e => { if (e.key === 'Escape' && toc.open) { toc.open = false; bar.focus(); } });
    $('.rb-up', ledge).addEventListener('click', e => { e.preventDefault(); scrollTo(0, 0); $('.rb-skip').focus({ preventScroll: true }); $('.rb-skip').blur(); if (location.hash) history.replaceState(null, '', location.pathname + location.search); });

    // the small sign beside a heading copies its address
    leaf.addEventListener('click', e => {
      const a = e.target.closest('.sign'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; const to = a.href;
      if (!navigator.clipboard || !navigator.clipboard.writeText) return;         // then it is a plain link, and the address stands in the browser's own bar
      e.preventDefault(); history.replaceState(null, '', a.hash); navigator.clipboard.writeText(to).then(() => tell('Address copied'), () => tell('The address stands in the address bar'));
    });
    seen();
  }

  /* ---- the front of the book: go on where you stopped ---- */
  const go = $('.rb-go'), book = kept.get(KEY), last = go && book && book.at && book.at[book.last];
  if (last) { const a = make('a', '', (last.own && last.own !== last.name ? last.own + ', ' : '') + last.name + (last.no ? ', ' + last.no : '')); a.href = book.last + '#' + last.id; go.append('Go on where you stopped: ', a); go.hidden = false; }

  /* ---- the long lists ---- */
  all('.rb-pick').forEach(box => {
    const one = box.dataset.one, many = box.dataset.many, items = all('.item, li[data-n]', box), groups = all('.group', box), id = 'q-' + one;
    const data = items.map(e => ({ e, n: e.dataset.n || '', name: fold(e.dataset.name || $('.name', e).textContent), dice: (((e.textContent.match(/\((\d), (\d)\)/)) || []).slice(1)).join(' ') }));
    const form = make('div', 'rb-find'), label = make('label', '', 'Find a ' + one), input = make('input'), said = make('p');
    label.htmlFor = input.id = id; input.type = 'search'; input.autocomplete = 'off'; input.spellcheck = false; input.placeholder = data[0].n ? 'A number or a name' : 'A name'; input.setAttribute('enterkeyhint', 'done'); said.setAttribute('role', 'status');
    form.append(label, input, said); box.prepend(form);
    const start = 'All ' + items.length + ' ' + many + (data[0].dice ? '. Two dice are read as two numbers: 8 8.' : '.');
    function narrow() {
      const q = fold(input.value).trim(), dice = /^([1-8])[\s,;+&-]+([1-8])$/.exec(q); let on = data;
      if (dice && data[0].dice) on = data.filter(d => d.dice === dice[1] + ' ' + dice[2]);
      else if (/^\d+$/.test(q) && data[0].n) on = data.filter(d => d.n === String(+q));
      else if (q) { const w = q.split(/\s+/); on = data.filter(d => w.every(x => d.name.includes(x))); }
      let by = true; if (q && !on.length && q.length > 2 && !/^\d+$/.test(q)) { by = false; const w = q.split(/\s+/); on = data.filter(d => { const t = d.t || (d.t = fold(d.e.textContent)); return w.every(x => t.includes(x)); }); }
      data.forEach(d => { d.e.hidden = !on.includes(d); }); groups.forEach(g => { g.hidden = !on.some(d => g.contains(d.e)); }); box.classList.toggle('narrow', !!q);
      said.textContent = !q ? start : !on.length ? 'No ' + one + ' has this ' + (data[0].n ? 'number or this name.' : 'name.') : by ? on.length + ' ' + (on.length === 1 ? one : many) : 'No ' + one + ' has this name. ' + on.length + ' ' + (on.length === 1 ? 'speaks' : 'speak') + ' of it:';
      if (q) dispatchEvent(new Event('scroll'));                                 // the ledge names what is in sight now
    }
    box.clear = () => { if (input.value) { input.value = ''; narrow(); } };
    input.addEventListener('input', narrow); input.addEventListener('keydown', e => { if (e.key === 'Escape' && input.value) { e.preventDefault(); box.clear(); } });
    box.field = input; narrow();
  });
  function arrive() {                                                            // a place that a filter hides is shown again; a link to a filter puts the cursor in it
    const id = decodeURIComponent(location.hash.slice(1)); if (!id) return; const e = doc.getElementById(id); if (!e) return;
    if (/^find-/.test(id) && e.field) { e.field.focus({ preventScroll: true }); e.firstChild.scrollIntoView({ block: 'start' }); scrollBy(0, -24); return; }
    const box = e.closest('.rb-pick'); if (box && box.clear && !shown(e)) { box.clear(); e.scrollIntoView(); }
  }
  addEventListener('hashchange', arrive); addEventListener('load', () => { if (/^#find-/.test(location.hash)) setTimeout(arrive, 0); }); doc.addEventListener('click', e => { const a = e.target.closest('a[href*="#find-"]'); if (a && a.hash === location.hash && a.pathname === location.pathname) setTimeout(arrive, 0); });
  arrive();
  // tables that scroll in their own box take the keyboard; the others need no stop
  const boxes = all('.tb-wide'); const fit = () => boxes.forEach(b => { if (b.scrollWidth > b.clientWidth + 1) { b.tabIndex = 0; b.setAttribute('role', 'region'); } else { b.removeAttribute('tabindex'); b.removeAttribute('role'); } });
  if (boxes.length) { fit(); addEventListener('resize', fit); if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fit); }

  /* ---- the search ---- */
  const MOST = 60; let box = null, field, said, list, data = null, loading = null, from = null;
  function open(words) {
    if (!box) build(); from = doc.activeElement; if (!box.open) { if (box.showModal) box.showModal(); else box.setAttribute('open', ''); }
    if (words != null) field.value = words; field.focus(); field.select(); if (!data) { said.textContent = 'Opening the index\u2026'; load().then(look, () => { said.textContent = 'The index could not be opened. The contents still lead everywhere.'; }); } else look();
  }
  function shut() { if (box && box.open) { if (box.close) box.close(); else box.removeAttribute('open'); } }
  function load() {
    return loading || (loading = new Promise((ok, no) => { const s = make('script'); s.src = 'rulebook-index.js' + (VERSION ? '?' + VERSION : ''); s.onload = () => { if (!window.RULEBOOK) return no(); data = []; window.RULEBOOK.forEach(read); delete window.RULEBOOK; ok(); }; s.onerror = () => { loading = null; no(); }; doc.head.append(s); }));
  }
  function read(c) {
    const chapter = (c[1] ? c[1] + ' ' : '') + c[2];
    c[3].forEach((s, i) => {
      const at = i ? chapter + ' \u00b7 ' + s[1] : chapter, title = fold(at);
      data.push({ url: c[0] + (i ? '#' + s[0] : ''), where: i ? chapter : 'Chapter', name: s[1], text: s[1], low: fold(s[1]), own: fold(s[1]), at: fold(chapter), no: s[3] || '', a: 0, z: s[1].length, head: i ? 2 : 3 });
      s[2].forEach(b => { const p = b[1].split('\t'), text = p.join(''), a = p.length > 1 ? p[0].length : 0, z = p.length > 1 ? a + p[1].length : 0; data.push({ url: c[0] + '#' + (b[0] || s[0]), id: b[0], page: c[0], where: at, text, low: fold(text), own: fold(p.length > 1 ? p[1] : ''), at: /^(card|curse)-\d+$/.test(b[0]) ? title + ' ' + b[0].replace('-', ' ') : title, a, z, head: 0 }); });
    });
  }
  const safe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ae/g, '(?:ae|\u00e6)');
  function words(q) {
    return fold(q).split(/[\s,;"]+/).filter(w => w && /[a-z0-9]/.test(w)).map(w => {
      const root_ = /[a-z]{4,}/.test(w) ? w.replace(/(?:ing|ed|es|s|e|y)$/, m => w.length - m.length >= 4 || m === 's' || m === 'e' ? '' : m) : w, b = '(?<![a-z0-9])';
      return { w, whole: new RegExp(b + safe(w) + '(?![a-z0-9])', 'g'), near: new RegExp(b + safe(root_) + "[a-z']*", 'g'), in: w.length > 3 ? new RegExp(safe(root_), 'g') : null };
    });
  }
  const count = (rx, s) => { rx.lastIndex = 0; let n = 0; while (n < 9 && rx.exec(s)) n++; return n; };
  const rank = (w, s) => count(w.whole, s) ? 3 : count(w.near, s) ? 2 : w.in && count(w.in, s) ? 1 : 0;
  function weigh(d, ws, q, every) {
    if (d.no && d.no === q) return 300;                                          // the number of a section leads to it
    let sum = 0, here = 0, found = 0;
    for (const w of ws) {
      const n = d.z ? rank(w, d.own) : 0, t = rank(w, d.low), h = rank(w, d.at); if (!n && !t && !h) { if (every) return 0; continue; } found++;
      if (t) { here++; sum += [0, 1, 7, 11][t] + Math.min(5, count(t === 3 ? w.whole : w.near, d.low)); } if (n) sum += [0, 5, 26, 38][n]; if (h) sum += [0, 0, 3, 5][h];
    }
    if (!here) return 0; const own = d.own.replace(/[.:\u2026\s]+$/, '');
    if (d.z && own === q) sum += 90 + d.head * 8; else if (d.z && own.split(/, | or | and | \u00b7 /).includes(q)) sum += 70; else if (d.z && own.startsWith(q)) sum += 22;
    if (ws.length > 1 && d.low.includes(q)) sum += 24; if (d.head) sum += 6; else sum += 5 * (1 - Math.min(1, d.low.length / 700));
    return every ? sum : sum * found / ws.length;
  }
  function look() {
    if (!data) return; const q = fold(field.value).trim().replace(/\s+/g, ' '), ws = words(q); list.textContent = ''; kept.set(KEY + '.q', field.value, sessionStorage);
    if (!ws.length || q.length < 2 && !/\d/.test(q)) { said.textContent = 'A word, the name of an ability, the number of a card or of a section.'; return; }
    let every = true, on = []; const run = e => data.forEach((d, i) => { const s = weigh(d, ws, q, e); if (s) on.push([s, i, d]); }); run(true); if (!on.length && ws.length > 1) { every = false; run(false); }
    on.sort((a, b) => b[0] - a[0] || a[1] - b[1]); const n = on.length, many = n === 1 ? '1 place' : n + ' places';
    said.textContent = !n ? 'Nothing in the book holds \u201c' + field.value.trim() + '\u201d.' : (every ? '' : 'No place holds all of these words. ') + (n > MOST ? many + '. The first ' + MOST + ' are here; one more word narrows them.' : many + (every ? '.' : ' hold some of them.'));
    list.append(...on.slice(0, MOST).map(x => line(x[2], ws))); list.scrollTop = 0;
  }
  function line(d, ws) {
    const li = make('li'), a = make('a'), hits = [];
    ws.forEach(w => { const rx = rank(w, d.low) === 1 ? w.in : w.near; rx.lastIndex = 0; let m; while ((m = rx.exec(d.low)) && m[0]) hits.push([m.index, m.index + m[0].length]); }); hits.sort((x, y) => x[0] - y[0]);
    let a0 = 0, z0 = d.text.length; const first = hits.length ? hits[0][0] : 0, body = hits.find(h => h[0] >= d.z) || hits[0];
    if (z0 > 190) { if (first > 110) a0 = d.text.indexOf(' ', Math.max(0, first - 60)) + 1; else if (body && body[0] > 150 && d.z) a0 = 0; z0 = Math.min(d.text.length, a0 + 180); if (z0 < d.text.length) z0 = d.text.lastIndexOf(' ', z0); }
    a.href = d.url; a.append(make('small', '', d.where)); if (a0) a.append('\u2026 '); let at = a0; const put = (s, e) => { for (const [x, y, t] of [[s, Math.min(e, d.z), 1], [Math.max(s, d.z), e, 0]]) if (y > x) { if (t && x >= d.a) a.append(make('b', '', d.text.slice(x, y))); else a.append(d.text.slice(x, y)); } };
    for (const [x, y] of hits) { if (x < at || y > z0) continue; put(at, x); const m = make('mark', '', d.text.slice(x, y)); if (y <= d.z && x >= d.a) { const b = make('b'); b.append(m); a.append(b); } else a.append(m); at = y; } put(at, z0); if (z0 < d.text.length) a.append(' \u2026');
    a.onclick = e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; const mine = !d.head && !d.id ? { page: d.page, at: d.url.split('#')[1], words: d.text.slice(0, 90) } : null; if (mine && d.page === page) { shut(); setTimeout(() => find(mine), 30); } else if (mine) kept.set(LIGHT, mine, sessionStorage); else if (a.pathname === location.pathname) { shut(); if (a.hash === location.hash) setTimeout(() => { arrive(); const t = doc.getElementById(d.id || a.hash.slice(1)); if (t) { t.scrollIntoView(); light(t); } }, 30); } };
    li.append(a); return li;
  }
  // a paragraph without an address of its own: go to its section, then to the words
  function find(m) {
    const h = doc.getElementById(m.at); if (!h) return; const same = s => s.replace(/[\s\u00b7]+/g, ''), want = same(m.words), b = h.closest('.rb-pick'); if (b && b.clear) b.clear();
    const e = all('.leaf :is(p, li, tr)').find(x => (h.compareDocumentPosition(x) & 4) && same(x.textContent).startsWith(want.slice(0, Math.min(want.length, 60)))); if (e) { e.scrollIntoView({ block: 'center' }); light(e); } else h.scrollIntoView();
  }
  function build() {
    box = make('dialog', 'rb-search'); box.setAttribute('aria-label', 'Search the book'); const form = make('form'), close = make('button', 'ghost rb-close'); form.setAttribute('role', 'search'); field = make('input'); field.type = 'search'; field.autocomplete = 'off'; field.spellcheck = false; field.placeholder = 'A word, a name, a number'; field.setAttribute('aria-label', 'Search the book'); field.setAttribute('enterkeyhint', 'go');
    close.type = 'button'; close.setAttribute('aria-label', 'Close the search'); close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'; said = make('p', 'rb-said'); said.setAttribute('role', 'status'); list = make('ol', 'rb-found');
    form.append(field, close); box.append(form, said, list); doc.body.append(box); field.value = kept.get(KEY + '.q', sessionStorage) || '';
    field.addEventListener('input', look); form.onsubmit = e => { e.preventDefault(); const a = $('a', list); if (a) a.click(); }; close.onclick = shut; box.addEventListener('click', e => { if (e.target === box) shut(); }); box.addEventListener('close', () => { if (from && from.focus && doc.contains(from)) from.focus({ preventScroll: true }); });
    box.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); shut(); return; }
      const a = all('a', list), i = a.indexOf(doc.activeElement); let to = null;
      if (e.key === 'ArrowDown') to = i < 0 ? a[0] : a[i + 1]; else if (e.key === 'ArrowUp') to = i > 0 ? a[i - 1] : i === 0 ? field : null; else if (i >= 0 && e.key === 'Home') to = a[0]; else if (i >= 0 && e.key === 'End') to = a[a.length - 1];
      else if (i >= 0 && e.key.length === 1 && !e.ctrlKey && !e.metaKey && e.key !== ' ') { field.focus(); return; } else return;
      e.preventDefault(); if (to) to.focus();
    });
  }
  all('.rb-ask').forEach(b => { b.hidden = false; b.addEventListener('click', () => open()); });
  doc.addEventListener('keydown', e => { if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName) && !(box && box.open)) { e.preventDefault(); open(); } });
  addEventListener('hashchange', shut);
  const left = kept.get(LIGHT, sessionStorage); if (left) { kept.drop(LIGHT, sessionStorage); if (left.page === page) (doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve()).then(() => find(left)); }
})();
