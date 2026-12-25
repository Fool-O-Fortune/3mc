/* 3MC - the open world: A VOICE ON THIS COMPUTER. Optional, off until the player turns it on in the settings.
   A small language model that runs on the player's own computer (the one inside the browser, or a server such as Ollama) may do two things, and nothing else:
     choose(words, moves, opts) -> the number of ONE of the offered moves, or 0. Asked only when the game's own reader is not sure.
     tell(facts, opts)          -> the plain facts of a move in two to four sentences, or null when it did not keep to them.
   It never decides what happens, remembers nothing, adds nothing: a text in which a name or a number of the facts is missing, or a new one
   stands, is thrown away. Two tries, then the game keeps its own words. Only this computer is ever asked: any other address is refused here,
   and a model that would run on somebody else's machine is not offered.
     panel(box, P)              -> the page of the settings that finds a voice, step by step (part 4). */
(function (root) {
  'use strict';
  const NEAR = /^(localhost|127\.0\.0\.1|\[::1\])$/, TRIES = 2;
  function home(url) { let u = null; try { u = new URL(String(url || 'http://localhost:11434')); } catch (e) { throw new Error('That is no address.'); } if (!/^https?:$/.test(u.protocol) || !NEAR.test(u.hostname)) throw new Error('Only this computer may be asked: localhost.'); return u.origin; }

  async function call(url, path, body, wait) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), wait);
    try { const r = await fetch(home(url) + '/api/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: stop.signal, credentials: 'omit', referrerPolicy: 'no-referrer' } : { signal: stop.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!r.ok) throw new Error('status ' + r.status); return await r.json(); } finally { clearTimeout(t); }
  }
  let slow = 0;                                                  // answers in a row that did not come in time: after two of them the game speaks alone
  async function chat(o, system, user, more, wait) {
    if (o.kind === 'browser') return inBrowser(o, system, user, more, wait);
    const b = Object.assign({ model: o.model, stream: false, think: false, keep_alive: '5m', messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }, more); let r = null;
    try { r = await call(o.url, 'chat', b, wait); } catch (e) { if (!/^status/.test(e.message)) throw e; delete b.think; if (b.format) b.format = 'json'; r = await call(o.url, 'chat', b, wait); }     // an older server knows neither word
    return String((r && r.message && r.message.content) || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  }

  // the model inside the browser: a fresh session for every question, so it remembers nothing
  const tongues = (lang) => ({ expectedInputs: [{ type: 'text', languages: lang === 'fr' ? ['en', 'fr'] : ['en'] }], expectedOutputs: [{ type: 'text', languages: [lang === 'fr' ? 'fr' : 'en'] }] });
  const bases = {};
  async function inBrowser(o, system, user, more, wait) {
    const L = root.LanguageModel; if (!L) throw new Error('no model in this browser'); const stop = new AbortController(), t = setTimeout(() => stop.abort(), wait), key = (o.lang || 'en') + system; let s = null;
    try {
      const make = () => L.create(Object.assign({ initialPrompts: [{ role: 'system', content: system }], signal: more.format ? stop.signal : undefined }, tongues(o.lang)));
      if (more.format) s = await make(); else { if (!bases[key]) { for (const k in bases) { try { bases[k].destroy(); } catch (e) { /* gone */ } delete bases[k]; } bases[key] = await make(); } try { s = await bases[key].clone({ signal: stop.signal }); } catch (e) { delete bases[key]; throw e; } }
      return String(await s.prompt(user, Object.assign({ signal: stop.signal }, more.format ? { responseConstraint: more.format } : {}))).trim();
    } finally { clearTimeout(t); if (s) try { s.destroy(); } catch (e) { /* gone */ } }
  }

  /* ---------- 1. the player's words -> one of the moves, by its number ---------- */
  async function choose(words, moves, o) {
    const list = ['none of these'].concat(moves), sys = 'You translate a player\'s words into ONE move of a game. ' + (o.scene ? 'The scene: ' + o.scene + ' ' : '') + 'The player may write in English or French, in slang, in jokes, with mistakes. The moves:\n' + list.map((m, i) => i + '. ' + m).join('\n') + '\nAnswer with the number of the move that does what the player wants. If no move does it, answer 0. Never explain.';
    try { const t = await chat(o, sys, String(words).slice(0, 200), { format: { type: 'object', properties: { move: { type: 'integer', enum: list.map((m, i) => i) } }, required: ['move'] }, options: { temperature: 0, seed: 7, num_predict: 14, num_ctx: 4096 } }, 12000), n = Number(JSON.parse(t).move); return Number.isInteger(n) && n > 0 && n < list.length ? n : 0; } catch (e) { return 0; }
  }

  /* ---------- 2. the facts -> a few sentences, checked ---------- */
  const TELL = {
    en: 'You are the voice of a tabletop game master. You are given FACTS. Tell exactly these facts to the player, in English, in the second person (you), in two to four short, concrete, vivid sentences with a dry wit. Say every fact. Keep every name and every number exactly (write numbers in digits). Add no person, no place, no thing, no number and no event that is not in the facts. No question, no advice, no title.',
    fr: 'Tu es la voix d\'un maître de jeu. On te donne des FAITS en anglais. Raconte exactement ces faits au joueur, en français, en le tutoyant (tu), en deux à quatre phrases courtes, concrètes, vivantes, avec un humour sec. Dis chaque fait. Garde chaque nom et chaque nombre exactement (écris les nombres en chiffres). N\'ajoute aucune personne, aucun lieu, aucun objet, aucun nombre, aucun événement qui n\'est pas dans les faits. Pas de question, pas de conseil, pas de titre.'
  };
  const count = (l, from) => { const o = {}; l.split(' ').forEach((w, i) => { o[w.replace(/_/g, ' ')] = from + i; }); return o; };
  const NUM = { en: Object.assign(count('two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty', 2), { thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100 }), fr: Object.assign(count('deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt', 2), { trente: 30, quarante: 40, cinquante: 50, soixante: 60, cent: 100 }) };
  const OK = new Set('I You The A An And But Or It Its He She They His Her Their Your In On At Of To For From With As By If So No Not There This That Then When While Where What Who One Two Now Still Only Even Just Behind Above Below Under Over Health Points HP Point Tu Le La Les Un Une Des Il Elle Ils Ton Ta Tes Son Sa Ses Et Mais Ou Dans De Du Sur Sous Au Aux Ce Cette Ces Vie PV Difficulty Fortune Die Dice Down'.split(' '));
  const lit = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function numbers(text, lang) {
    let s = String(text).toLowerCase(); const out = new Set((s.match(/\d+/g) || []).map(Number)), N = NUM[lang] || NUM.en;
    // "forty-four" before "forty" and "four"
    const tens = Object.keys(N).filter((w) => N[w] >= 20 && N[w] < 100), ones = Object.keys(N).filter((w) => N[w] < 10).concat(['one', 'un', 'une']);
    s = s.replace(new RegExp('(^|[^a-zà-ÿ-])(' + tens.join('|') + ')(?:[- ]et)?[- ](' + ones.join('|') + ')(?![a-zà-ÿ-])', 'g'), (m, a, b, c) => { out.add(N[b] + (N[c] || 1)); return a + ' '; });
    for (const w of Object.keys(N).sort((a, b) => b.length - a.length)) { const rx = new RegExp('(^|[^a-zà-ÿ-])' + lit(w) + '(?![a-zà-ÿ-])', 'g'); if (rx.test(s)) { out.add(N[w]); s = s.replace(rx, '$1 '); } } return out;
  }
  const sentences = (t) => String(t).split(/(?<=[.!?:;\n])\s+/);
  const capitals = (t) => { const out = []; for (const s of sentences(t)) for (const w of s.split(/\s+/).slice(1).join(' ').match(/[A-ZÉÈÀÂÎÔÇÆ][\wÀ-ÿ'\u2019-]+/g) || []) out.push(w.replace(/['\u2019]s$/, '')); return out; };
  // what is wrong with a text: an empty list means that every name and number of the facts is there, and no other
  function check(text, facts, must, lang) {
    const t = String(text), all = facts.join(' '), low = t.toLowerCase(), have = numbers(t, lang), may = numbers(all, 'en'), why = [];
    for (const m of must) { if (typeof m === 'number') { if (!have.has(m)) why.push('number ' + m + ' missing'); } else if (low.indexOf(String(m).toLowerCase()) < 0) why.push('name ' + m + ' missing'); }
    const more = [...have].filter((n) => !may.has(n) && n !== 1 && n !== 2); if (more.length) why.push('number invented: ' + more.join(', ')); const names = new Set(capitals(t).filter((w) => !OK.has(w) && all.toLowerCase().indexOf(w.toLowerCase()) < 0)); if (names.size) why.push('name invented: ' + [...names].join(', '));
    const n = t.split(/\s+/).filter(Boolean).length; if (n < 8 || n > 85) why.push('length ' + n); if (lang === 'fr' ? !/(^|[^a-zà-ÿ])(tu|te|t['\u2019]|ton|ta|tes)([^a-zà-ÿ]|$)/i.test(t) : !/\byou(r|rs)?\b/i.test(t)) why.push('not to the player'); if (/[?]/.test(t) && !/[?]/.test(all)) why.push('a question'); return why;
  }
  // the names and the numbers that must come back
  function duty(plain, facts) { const all = plain.join(' '), must = new Set([...all.matchAll(/\d+/g)].map((m) => Number(m[0]))); for (const f of facts) for (const id in f.names || {}) { const n = f.names[id]; if (!n || !/^(person|place|power)$/.test(n.kind)) continue; const s = String(n.said || '').replace(/^the /, ''); if (s && all.indexOf(s) >= 0) must.add(s); } return [...must]; }
  async function tell(facts, o) {
    if (slow > 1 && !o.again) return null; const lang = o.lang === 'fr' ? 'fr' : 'en', use = facts.filter((f) => !f.min5 && f.k !== 'odds'), plain = use.map((f) => { try { return o.plain(f); } catch (e) { return ''; } }).filter(Boolean).map((s) => s.replace(/\s*\([^()]*\d+ [+\u2212-] ?\d+ = \d+[^()]*\)/g, '')), n = plain.join(' ').split(/\s+/).length; if (!plain.length || n > 90) return null; const must = duty(plain, use);
    for (let k = 0; k < TRIES; k++) { let t = ''; try { t = await chat(o, TELL[lang], 'FACTS:\n- ' + plain.join('\n- '), { options: { temperature: 0.6, seed: 11 + k, num_predict: 190, num_ctx: 4096 } }, 15000); slow = 0; } catch (e) { if (e && e.name === 'AbortError') slow++; return null; } t = t.replace(/^["\u201c]|["\u201d]$/g, '').replace(/\s*\n+\s*/g, ' ').trim(); if (!check(t, plain, must, lang).length) return t; } return null;
  }
  /* ---------- 3. which voices are there ---------- */
  // the model inside the browser: none, unavailable, downloadable, downloading, available
  async function inside(lang) { const L = root.LanguageModel; if (!L || !L.availability) return 'none'; try { return await L.availability(tongues(lang)); } catch (e) { return 'unavailable'; } }
  // the server on this computer: open (with its models), closed (it does not know this page), denied (the browser says no), nothing
  async function look(url) {
    let at = ''; try { at = home(url) + '/api/tags'; } catch (e) { return { state: 'nothing', why: e.message }; }
    try { const r = await call(url, 'tags', null, 20000); return { state: 'open', models: best(r.models || []) }; } catch (e) { if (/^status/.test(e.message)) return { state: 'closed' }; }
    try { const q = await root.navigator.permissions.query({ name: 'loopback-network' }); if (q.state === 'denied') return { state: 'denied' }; } catch (e) { /* a browser without that question */ }
    try { const stop = new AbortController(), t = setTimeout(() => stop.abort(), 6000); try { await fetch(at, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', signal: stop.signal }); } finally { clearTimeout(t); } return { state: 'closed' }; } catch (e) { return { state: 'nothing' }; }
  }
  // the models that can tell a tale and that run HERE, the most fitting first
  function best(models) {
    const GB = 1e9, fam = [/^qwen3\.5/, /^gemma[34]/, /^qwen3/, /^qwen2\.5/, /^llama3/, /^mistral/, /^phi/], rank = (n) => { const i = fam.findIndex((r) => r.test(n)); return i < 0 ? fam.length : i; }, fit = (s) => (s > 9.5 * GB ? 3 : s < 1.5 * GB ? 2 : s < 3 * GB ? 1 : 0);
    return models.filter((m) => m && m.name && !/embed|bge-|minilm|rerank|ocr|coder|[:-]cloud\b/i.test(m.name) && !m.remote_host && !m.remote_model).map((m) => ({ name: m.name, gb: Math.round((m.size || 0) / GB * 10) / 10, fit: fit(m.size || 0), r: rank(m.name) })).sort((a, b) => a.fit - b.fit || a.r - b.r || b.gb - a.gb || (a.name < b.name ? -1 : 1));
  }
  // one small scene: does it understand, does it keep to the facts, how long does it take
  const SCENE = ['You pay the 3 coins that Maud owes the ferryman.', 'The ferryman bites each coin, and lets Maud go.', 'It begins to rain.'];
  async function hear(o) {
    const facts = SCENE.map((s, i) => ({ k: 'scene', s, names: i < 2 ? { a: { kind: 'person', said: 'Maud' } } : {} })), t0 = Date.now(), n = await choose(o.lang === 'fr' ? 'la rivière, tout de suite' : 'get me to that water, quick', ['go north to the mill', 'go east to the river', 'talk to the guard'], o), t1 = Date.now(), text = await tell(facts, Object.assign({}, o, { plain: (f) => f.s, again: true }));
    return { understands: n === 2, text, seconds: Math.round((Date.now() - t1) / 100) / 10, first: Math.round((t1 - t0) / 100) / 10 };
  }

  /* ---------- 4. the page of the settings: a voice found step by step ---------- */
  function panel(box, P) {
    const doc = root.document, V = P.V, page = root.location && /^https?:$/.test(root.location.protocol) ? root.location.origin : 'https://fool-o-fortune.github.io', UA = root.navigator.userAgent, french = /^fr/i.test(root.navigator.language || '');
    let os = /Windows/.test(UA) ? 0 : /Mac/.test(UA) ? 1 : 2, turn = 0;
    const el = (tag, cls, kids, at) => { const e = doc.createElement(tag); if (cls) e.className = cls; for (const k of [].concat(kids == null ? [] : kids)) e.append(k); for (const a in at || {}) { if (at[a] == null) continue; if (a === 'onclick') e.addEventListener('click', at[a]); else e.setAttribute(a, at[a]); } return e; };
    const p = (s, c) => el('p', c || '', s), quiet = (s) => p(s, 'quiet'), act = (s, go) => el('button', 'act', s, { type: 'button', onclick: (e) => go(e.currentTarget) }), row = (...b) => el('div', 'pair', b), card = (h, ...k) => el('div', 'card', [el('h4', '', h), ...k]);
    const opts = (more) => Object.assign({ kind: V.kind, url: V.url, model: V.model, lang: P.lang() }, more || {}), who = () => (V.kind === 'browser' ? 'the model inside this browser' : V.model + ', through Ollama');
    const copy = (text, what) => { const b = act('Copy', () => { const ok = () => { b.textContent = 'Copied'; root.setTimeout(() => { b.textContent = 'Copy'; }, 1800); }, sel = () => { const r = doc.createRange(); r.selectNodeContents(c); const s = root.getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected'; }; try { root.navigator.clipboard.writeText(text).then(ok, sel); } catch (e) { sel(); } }), c = el('code', '', text); b.setAttribute('aria-label', 'Copy ' + (what || text)); return el('div', 'copy', [c, b]); };
    const put = (host, ...kids) => { host.textContent = ''; host.append(...kids); };
    function set(on, more) { Object.assign(V, more || {}, { on }); P.keep(); if (P.title) P.title(on ? 'A second voice: on' : 'A second voice, on your own computer'); }

    function draw(focus) {
      const now = ++turn; put(box, quiet('The game tells its tale by itself, on any phone. A small language model on your own computer can tell each move again in fresh words, and help the game understand slang, jokes and French. It decides nothing: a name or a number that is not in the facts is thrown away, and the words of the game stand. It remembers nothing. Nothing leaves this computer, and nobody signs in.'));
      if (P.phone && !V.on) { box.append(card('This one needs a computer', p('A phone or a small tablet cannot do it yet. The tale loses nothing without it.'))); return; }
      if (V.on) return drawOn(focus);
      const one = el('div', 'card'), two = el('div', 'card'); box.append(one, two); put(one, el('h4', '', 'With nothing to install'), quiet('Looking at this browser\u2026')); drawOllama(two); if (focus) { const b = two.querySelector('button'); if (b) b.focus(); }
      inside(P.lang()).then((s) => { if (now === turn) drawInside(one, s); });
    }
    function drawOn(focus) {
      const says = el('div', '', null, { role: 'status' }), again = act('Hear it', (b) => listen(says, b)); box.append(el('div', 'card', [el('h4', '', 'It is on: ' + who() + '.'), says, row(again, act('Turn it off', () => { set(false); draw(true); }), act('Another voice', () => { set(false); draw(true); }))])); if (focus) { again.focus(); listen(says, again); }
    }
    function listen(host, b) {
      b.disabled = true; put(host, quiet('Listening\u2026 The first answer can take a minute: the model wakes up.'));
      hear(opts()).then((r) => { put(host, r.text ? p(['The facts: ', el('span', 'quiet', SCENE.join(' '))]) : p('It answered, but it did not keep to the facts this time. The game would have used its own words.')); if (r.text) host.append(p(['The voice: ', el('em', '', r.text)]), quiet(r.seconds + ' seconds. ' + (r.seconds > 8 ? 'That is slow: a smaller model would be better company. ' : '') + (r.understands ? 'It understands what you type.' : 'It does not understand typed words well: the game asks it only when it is not sure itself.'))); }, () => put(host, p('No answer.'))).then(() => { b.disabled = false; });
    }

    /* the model inside the browser */
    function drawInside(host, s) {
      const line = el('p', 'quiet', '', { role: 'status' }), bar = el('div', 'grow', el('i')), use = (b) => {
        b.disabled = true; line.textContent = 'Opening it\u2026'; const L = root.LanguageModel;
        L.create(Object.assign({ monitor(m) { m.addEventListener('downloadprogress', (e) => { const n = Math.round((e.total ? e.loaded / e.total : e.loaded) * 100); if (s !== 'available') { if (!bar.parentNode) line.after(bar); bar.firstChild.style.width = n + '%'; line.textContent = n < 100 ? 'Your browser is fetching its model: ' + n + ' %. You can play on, and come back here.' : 'It is here. One more moment, it unpacks\u2026'; } }); } }, tongues(P.lang()))).then((x) => { x.destroy(); set(true, { kind: 'browser' }); if (host.isConnected) draw(true); }, (e) => { b.disabled = false; bar.remove(); line.textContent = 'It did not work' + (e && e.message ? ': ' + e.message : '') + '.'; }); };
      const T = { none: [quiet('This browser has no model of its own. Chrome has one, on a strong computer with Windows, macOS or Linux.')],
        unavailable: [quiet('This browser has a model, but not for this computer. It asks for 22 GB of free disk, and for a graphics card with more than 4 GB, or 16 GB of memory.')],
        downloadable: [p('Your browser can fetch its own model.'), quiet('Once, and for every page that uses it. It is large, a few GB: use a connection without a limit, and have 22 GB free on the disk.'), row(act('Fetch it, and use it', use)), line],
        downloading: [p('Your browser is fetching its own model already.'), row(act('Wait for it, and use it', use)), line], available: [p('Your browser has its own model, and it is ready.'), row(act('Use it', use)), line] };
      put(host, el('h4', '', 'With nothing to install'), ...(T[s] || T.unavailable));
    }

    /* Ollama, or a server that speaks like it */
    function drawOllama(host, found) {
      const head = el('h4', '', 'With Ollama'), line = el('p', 'quiet', '', { role: 'status' }), seek = (text) => act(text, (b) => { b.disabled = true; line.textContent = 'Looking\u2026 If the browser asks whether this page may reach apps on this device, say yes: that is this.'; look(V.url).then((r) => { drawOllama(host, r); const f = host.querySelector('button'); if (f) f.focus(); }); });
      const other = () => el('details', '', [el('summary', '', 'It lives at another address'), el('label', '', ['Address, on this computer only', el('input', '', null, { type: 'url', value: V.url, autocomplete: 'off', spellcheck: 'false' })])]), wired = (d) => { d.querySelector('input').addEventListener('change', (e) => { V.url = e.target.value.trim() || 'http://localhost:11434'; P.keep(); }); return d; };
      if (!found) return put(host, head, p('Ollama is a free program that runs language models on your own computer. If you have it, the game finds it.'), row(seek('Look for it')), line, wired(other()));
      if (found.state === 'open' && found.models.length) {
        let pick = found.models[0].name; const list = el('div', 'picks', null, { role: 'radiogroup', 'aria-label': 'Which model' }), fill = () => put(list, ...found.models.slice(0, 6).map((m, i) => el('button', 'act', [el('span', '', m.name), el('small', '', (m.gb ? m.gb + ' GB' : '') + (i ? '' : ' \u00b7 fits best'))], { type: 'button', role: 'radio', 'aria-checked': String(m.name === pick), onclick: () => { pick = m.name; fill(); list.querySelector('[aria-checked=true]').focus(); } })));
        fill(); return put(host, head, p('It is here, and it knows this page.'), list, row(act('Use it', () => { set(true, { kind: 'ollama', model: pick }); draw(true); })), line);
      }
      if (found.state === 'open') return put(host, head, p('It is here, and it knows this page. It has no model yet.'), model(), row(seek('Look again')), line);
      if (found.state === 'closed') return put(host, head, p('It is here, but it does not know this page yet. Tell it once:'), door(), row(seek('Look again')), line, quiet('It lets this page in, and no other. To take it back, remove what you added.'));
      if (found.state === 'denied') return put(host, head, p('The browser does not let this page ask. Press the sign to the left of the address, open the settings of the site, and allow \u201cApps on device\u201d (or \u201cLocal network access\u201d).'), row(seek('Look again')), line);
      const safari = /Safari/.test(UA) && !/Chrom|Edg|Firefox/.test(UA);
      put(host, head, p(safari ? 'Safari does not let a page ask this computer. Try Chrome, Edge or Firefox.' : 'Nothing answers yet. Three steps, once:'), ...(safari ? [] : [el('ol', '', [el('li', '', ['Get Ollama from ', el('a', '', 'ollama.com', { href: 'https://ollama.com/download', target: '_blank', rel: 'noopener noreferrer' }), ', and open it.']), el('li', '', ['Give it a model.', model()]), el('li', '', ['Tell it about this page.', door()])])]), row(seek('Look again')), line, wired(other()));
    }
    function model() { return el('div', '', [quiet('In its window, pick one and say hello: it comes by itself. Or write in a terminal:'), copy('ollama pull qwen3.5:9b'), quiet('About 7 GB, for a graphics card of 8 GB. On a smaller computer take this one, about 2 GB:'), copy('ollama pull llama3.2')]); }
    function door() {
      const host = el('div'), names = ['Windows', 'Mac', 'Linux'], fill = () => {
        const S = [[el('li', '', 'Press the Windows key, write \u201c' + (french ? 'environnement' : 'environment') + '\u201d, and open \u201c' + (french ? 'Modifier les variables d\u2019environnement pour votre compte' : 'Edit environment variables for your account') + '\u201d.'), el('li', '', ['In the upper half press \u201c' + (french ? 'Nouvelle' : 'New') + '\u201d. The name:', copy('OLLAMA_ORIGINS', 'the name')]), el('li', '', ['The value:', copy(page, 'the value')]), el('li', '', 'Press OK twice. Then quit Ollama with a right click on its sign beside the clock, and open it again.')],
          [el('li', '', ['Open Terminal, and paste this:', copy('launchctl setenv OLLAMA_ORIGINS "' + page + '"', 'the line')]), el('li', '', 'Quit Ollama from the bar on top, and open it again.'), el('li', '', 'A Mac forgets this when it restarts. Then paste it once more.')],
          [el('li', '', ['In a terminal:', copy('sudo systemctl edit ollama.service', 'the first line')]), el('li', '', ['Add these two lines, and save:', copy('[Service]\nEnvironment="OLLAMA_ORIGINS=' + page + '"', 'the two lines')]), el('li', '', ['Then:', copy('sudo systemctl restart ollama', 'the last line')])]][os];
        put(host, el('div', 'seg', names.map((n, i) => el('button', '', n, { type: 'button', 'aria-pressed': String(i === os), onclick: () => { os = i; fill(); host.querySelectorAll('.seg button')[i].focus(); } }))), el('ol', '', S)); };
      fill(); return host;
    }
    draw(false);
  }

  root.VOICE3MC = { choose, tell, hear, look, best, inside, panel, check, numbers, duty, tired: () => slow > 1, VERSION: 'voice 2' };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.VOICE3MC;
})(typeof window !== 'undefined' ? window : globalThis);
