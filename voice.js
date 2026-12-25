/* 3MC - the open world: A VOICE ON THIS COMPUTER. Optional, off until the player turns it on in the settings.
   A small language model that already runs on the player's own computer (a server such as Ollama) may do two things, and nothing else:
     choose(words, moves, opts) -> the number of ONE of the offered moves, or 0. Asked only when the game's own reader is not sure.
     tell(facts, opts)          -> the plain facts of a move in two to four sentences, or null when it did not keep to them.
   It never decides what happens, remembers nothing, adds nothing: a text in which a name or a number of the facts is missing, or a new one
   stands, is thrown away. Two tries, then the game keeps its own words. Only this computer is ever asked: any other address is refused here. */
(function (root) {
  'use strict';
  const NEAR = /^(localhost|127\.0\.0\.1|\[::1\])$/, TRIES = 2;
  function home(url) { let u = null; try { u = new URL(String(url || 'http://localhost:11434')); } catch (e) { throw new Error('That is no address.'); } if (!/^https?:$/.test(u.protocol) || !NEAR.test(u.hostname)) throw new Error('Only this computer may be asked: localhost.'); return u.origin; }

  async function call(url, path, body, wait) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), wait);
    try { const r = await fetch(home(url) + '/api/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: stop.signal, credentials: 'omit', referrerPolicy: 'no-referrer' } : { signal: stop.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!r.ok) throw new Error('status ' + r.status); return await r.json(); } finally { clearTimeout(t); }
  }
  async function chat(o, system, user, more, wait) {
    const b = Object.assign({ model: o.model, stream: false, think: false, keep_alive: '5m', messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }, more); let r = null;
    try { r = await call(o.url, 'chat', b, wait); } catch (e) { if (!/^status/.test(e.message)) throw e; delete b.think; if (b.format) b.format = 'json'; r = await call(o.url, 'chat', b, wait); }     // an older server knows neither word
    return String((r && r.message && r.message.content) || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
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
  const OK = new Set('I You The A An And But Or It Its He She They His Her Their Your In On At Of To For From With As By If So No Not There This That Then When While Where What Who One Two Now Still Only Even Just Behind Above Below Under Over Hit Points HP Point Tu Le La Les Un Une Des Il Elle Ils Ton Ta Tes Son Sa Ses Et Mais Ou Dans De Du Sur Sous Au Aux Ce Cette Ces Vie PV Difficulty Fortune Die Dice Down'.split(' '));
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
    const lang = o.lang === 'fr' ? 'fr' : 'en', use = facts.filter((f) => !f.min5 && f.k !== 'odds'), plain = use.map((f) => { try { return o.plain(f); } catch (e) { return ''; } }).filter(Boolean).map((s) => s.replace(/\s*\([^()]*\d+ [+\u2212-] ?\d+ = \d+[^()]*\)/g, '')), n = plain.join(' ').split(/\s+/).length; if (!plain.length || n > 90) return null; const must = duty(plain, use);
    for (let k = 0; k < TRIES; k++) { let t = ''; try { t = await chat(o, TELL[lang], 'FACTS:\n- ' + plain.join('\n- '), { options: { temperature: 0.6, seed: 11 + k, num_predict: 190, num_ctx: 4096 } }, 15000); } catch (e) { return null; } t = t.replace(/^["\u201c]|["\u201d]$/g, '').replace(/\s*\n+\s*/g, ' ').trim(); if (!check(t, plain, must, lang).length) return t; } return null;
  }
  async function test(o) {
    let l = null; try { l = ((await call(o.url, 'tags', null, 5000)).models || []).map((m) => m.name); } catch (e) { if (/Only this|no address/.test(e.message)) return e.message; return 'No answer. Is the model server running, and does it accept this page? For Ollama, start it with OLLAMA_ORIGINS=' + (root.location ? root.location.origin : '*') + '.'; }
    if (!l.some((n) => n === o.model || n.split(':')[0] === o.model)) return 'It answers, but it has no model of that name. It has: ' + (l.join(', ') || 'none') + '.';
    const n = await choose('la rivière, tout de suite', ['go north to the mill', 'go east to the river', 'talk to the guard'], o); return n === 2 ? 'It answers, and it understands.' : 'It answers, but it did not choose well. The game asks it only when it is not sure itself.';
  }
  root.VOICE3MC = { choose, tell, test, check, numbers, duty, VERSION: 'voice 1' };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.VOICE3MC;
})(typeof window !== 'undefined' ? window : globalThis);
