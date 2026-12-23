/* 3MC - campaign from a seed, b5 NAMES. thing + place, roots of one old language,
   every name with its plain meaning and its roots. Data: data/campaign/name_roots.json (DRAFT). Named draws: same seed = same name. */
(function (root) {
  const S = typeof require !== 'undefined' ? require('./seed.js') : root.SEED3MC;
  function placeName(seed, drawName, data, depth) {
    const L = S.pick(seed, drawName + ' language', data.languages);
    const t = S.pick(seed, drawName + ' thing', L.things), p = S.pick(seed, drawName + ' place', L.places);
    const w = t.form + p.form; const name = w.charAt(0).toUpperCase() + w.slice(1);
    if ((data.blocked || []).includes(name) && (depth || 0) < 8) return placeName(seed, drawName + ' again', data, (depth || 0) + 1);
    return { name, meaning: t.meaning + ' ' + p.meaning, roots: [t.root + ' (' + t.meaning + ')', p.root + ' (' + p.meaning + ')'], language: L.language };
  }
  const api = { placeName };
  if (typeof module !== 'undefined') module.exports = api; else root.NAMES3MC = api;
})(typeof window !== 'undefined' ? window : globalThis);
