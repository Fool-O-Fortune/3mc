/* 3MC - the sky outside the windows of every page.
   The hour is the visitor's own clock. Sun, moon and stars stand where they stand at latitude 45 north, at the longitude the
   clock's time zone stands for. No place is asked, nothing is fetched but the site's own two cloud pictures.
   The weather is the game's: drawn from the date as a seed, the same for every visitor that day.
   Bright stars: J2000 places and magnitudes, Yale Bright Star Catalogue. The faint dust between them is scattered by chance and turns with them. */
(function (root) {
  'use strict';
  const LAT = 45, STATES = ['clear', 'partly', 'cloudy', 'overcast', 'fog', 'drizzle', 'rain', 'snow', 'storm'];
  const VEIL = { clear: 0, partly: 0.35, cloudy: 0.55, overcast: 0.8, fog: 0.85, drizzle: 0.7, rain: 0.8, snow: 0.8, storm: 0.9 };
  const LABEL = { clear: 'Clear sky', partly: 'A few clouds', cloudy: 'Cloudy', overcast: 'Overcast', fog: 'Fog', drizzle: 'Drizzle', rain: 'Rain', snow: 'Snow', storm: 'Storm' };
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI, sind = d => Math.sin(rad(d)), cosd = d => Math.cos(rad(d));
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mod = (a, b) => ((a % b) + b) % b, lerp = (a, b, t) => a + (b - a) * t;
  const J2000 = Date.UTC(2000, 0, 1, 12);
  const lonOfClock = date => -date.getTimezoneOffset() / 4;

  /* ---- where things stand ---- */
  function sun(date, lon, lat) {
    lat = lat === undefined ? LAT : lat;
    const T = (date.getTime() - J2000) / 86400000 / 36525;
    const L0 = mod(280.46646 + T * (36000.76983 + T * 0.0003032), 360), M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    const C = sind(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + sind(2 * M) * (0.019993 - 0.000101 * T) + sind(3 * M) * 0.000289;
    const R = 1.000001018 * (1 - e * e) / (1 + e * cosd(M + C)), om = 125.04 - 1934.136 * T, lam = L0 + C - 0.00569 - 0.00478 * sind(om);
    const eps = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * cosd(om);
    const dec = deg(Math.asin(sind(eps) * sind(lam))), y = Math.tan(rad(eps / 2)) ** 2;
    const eot = 4 * deg(y * sind(2 * L0) - 2 * e * sind(M) + 4 * e * y * sind(M) * cosd(2 * L0) - 0.5 * y * y * sind(4 * L0) - 1.25 * e * e * sind(2 * M));
    const ha = mod(date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60 + eot + 4 * lon, 1440) / 4 - 180;
    const zen = deg(Math.acos(clamp(sind(lat) * sind(dec) + cosd(lat) * cosd(dec) * cosd(ha), -1, 1)));
    const a = deg(Math.acos(clamp((sind(lat) * cosd(zen) - sind(dec)) / (cosd(lat) * Math.max(1e-9, sind(zen))), -1, 1)));
    return { alt: 90 - zen, az: ha > 0 ? mod(a + 180, 360) : mod(540 - a, 360), R };
  }
  function moon(date, lon, lat) {
    lat = lat === undefined ? LAT : lat;
    const d = (date.getTime() - Date.UTC(1999, 11, 31)) / 86400000, N = 125.1228 - 0.0529538083 * d, i = 5.1454, w = 318.0634 + 0.1643573223 * d;
    const a = 60.2666, e = 0.0549, M = mod(115.3654 + 13.0649929509 * d, 360), ws = 282.9404 + 4.70935e-5 * d, Ms = mod(356.0470 + 0.9856002585 * d, 360), es = 0.016709 - 1.151e-9 * d;
    let E = M + deg(e * sind(M) * (1 + e * cosd(M)));
    for (let k = 0; k < 6; k++) E -= (E - deg(e * sind(E)) - M) / (1 - e * cosd(E));
    const xv = a * (cosd(E) - e), yv = a * Math.sqrt(1 - e * e) * sind(E), v = deg(Math.atan2(yv, xv)); let r = Math.hypot(xv, yv);
    const xh = r * (cosd(N) * cosd(v + w) - sind(N) * sind(v + w) * cosd(i)), yh = r * (sind(N) * cosd(v + w) + cosd(N) * sind(v + w) * cosd(i)), zh = r * sind(v + w) * sind(i);
    let ln = deg(Math.atan2(yh, xh)), la = deg(Math.atan2(zh, Math.hypot(xh, yh)));
    const Ls = Ms + ws, Lm = M + w + N, D = Lm - Ls, F = Lm - N;
    ln += -1.274 * sind(M - 2 * D) + 0.658 * sind(2 * D) - 0.186 * sind(Ms) - 0.059 * sind(2 * M - 2 * D) - 0.057 * sind(M - 2 * D + Ms) + 0.053 * sind(M + 2 * D) + 0.046 * sind(2 * D - Ms)
      + 0.041 * sind(M - Ms) - 0.035 * sind(D) - 0.031 * sind(M + Ms) - 0.015 * sind(2 * F - 2 * D) + 0.011 * sind(M - 4 * D);
    la += -0.173 * sind(F - 2 * D) - 0.055 * sind(M - F - 2 * D) - 0.046 * sind(M + F - 2 * D) + 0.033 * sind(F + 2 * D) + 0.017 * sind(2 * M + F);
    r += -0.58 * cosd(M - 2 * D) - 0.46 * cosd(2 * D);
    const Es = Ms + deg(es * sind(Ms) * (1 + es * cosd(Ms))), sl = deg(Math.atan2(Math.sqrt(1 - es * es) * sind(Es), cosd(Es) - es)) + ws, ecl = 23.4393 - 3.563e-7 * d;
    const xg = cosd(ln) * cosd(la), yg = sind(ln) * cosd(la), zg = sind(la), ye = yg * cosd(ecl) - zg * sind(ecl), ze = yg * sind(ecl) + zg * cosd(ecl);
    const ra = deg(Math.atan2(ye, xg)), dec = deg(Math.atan2(ze, Math.hypot(xg, ye))), ut = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    const ha = mod((Ls + 180) / 15 + ut + lon / 15, 24) * 15 - ra, x = cosd(ha) * cosd(dec), y2 = sind(ha) * cosd(dec), z = sind(dec);
    const xo = x * sind(lat) - z * cosd(lat), zo = x * cosd(lat) + z * sind(lat); let alt = deg(Math.asin(clamp(zo, -1, 1))); alt -= deg(Math.asin(1 / r)) * cosd(alt);
    const el = deg(Math.acos(clamp(cosd(sl - ln) * cosd(la), -1, 1)));
    return { alt, az: mod(deg(Math.atan2(y2, xo)) + 180, 360), lit: (1 + cosd(180 - el)) / 2, age: mod(ln - sl, 360) };
  }
  const refraction = h => h < -1.5 ? 0 : 1.02 / Math.tan(rad(h + 10.3 / (h + 5.11))) / 60;
  const airmass = h => { h = Math.max(h, -0.5); return 1 / (sind(h) + 0.50572 * Math.pow(h + 6.07995, -1.6364)); };
  const sidereal = (date, lon) => mod(280.46061837 + 360.98564736629 * (date.getTime() - J2000) / 86400000 + lon, 360);
  function place(ra, dec, lst, lat) {               // -> [azimuth, height], refraction counted
    lat = lat === undefined ? LAT : lat; const h = lst - ra;
    let a = deg(Math.asin(clamp(sind(lat) * sind(dec) + cosd(lat) * cosd(dec) * cosd(h), -1, 1)));
    const z = mod(deg(Math.atan2(-sind(h) * cosd(dec), sind(dec) * cosd(lat) - cosd(dec) * sind(lat) * cosd(h))), 360); a += refraction(a); return [z, a];
  }
  const STARS = 'Polaris 37.95 89.264 1.98 w|Kochab 222.68 74.155 2.08 o|Pherkad 230.18 71.834 3 w|eps UMi 251.49 82.037 4.2 w|zet UMi 236.01 77.795 4.3 w|eta UMi 244.38 75.755 4.9 w|Yildun 263.05 86.586 4.4 w|Dubhe 165.93 61.751 1.79 o|Merak 165.46 56.382 2.37 w|Phecda 178.46 53.695 2.44 w|Megrez 183.86 57.033 3.31 w|Alioth 193.51 55.96 1.77 w|Mizar 200.98 54.925 2.27 w|Alkaid 206.89 49.313 1.86 b|Schedar 10.13 56.537 2.24 o|Caph 2.29 59.15 2.28 w|gam Cas 14.18 60.717 2.15 b|Ruchbah 21.45 60.235 2.68 w|Segin 28.6 63.67 3.37 b|Alderamin 319.64 62.586 2.45 w|Errai 354.84 77.633 3.21 o|Alfirk 322.16 70.561 3.23 b|Eltanin 269.15 51.489 2.23 o|Rastaban 262.61 52.301 2.79 y|Thuban 211.1 64.376 3.65 w|Capella 79.17 45.998 0.08 y|Menkalinan 89.88 44.948 1.9 w|Mirfak 51.08 49.861 1.79 y|Algol 47.04 40.956 2.1 b|Deneb 310.36 45.28 1.25 w|Vega 279.23 38.784 0.03 b|Sirius 101.29 -16.716 -1.46 b|Rigel 78.63 -8.202 0.13 b|Betelgeuse 88.79 7.407 0.42 r|Bellatrix 81.28 6.35 1.64 b|Alnilam 84.05 -1.202 1.69 b|Alnitak 85.19 -1.943 1.77 b|Mintaka 83 -0.299 2.23 b|Saiph 86.94 -9.67 2.06 b|Aldebaran 68.98 16.509 0.86 r|Elnath 81.57 28.608 1.65 b|Alcyone 56.87 24.105 2.87 b|Procyon 114.83 5.225 0.34 w|Pollux 116.33 28.026 1.14 o|Castor 113.65 31.888 1.58 w|Alhena 99.43 16.399 1.93 w|Mirzam 95.68 -17.956 1.98 b|Adhara 104.66 -28.972 1.5 b|Wezen 107.1 -26.393 1.84 y|Hamal 31.79 23.462 2 o|Diphda 10.9 -17.987 2.04 o|Fomalhaut 344.41 -29.622 1.16 w|Altair 297.7 8.868 0.76 w|Regulus 152.09 11.967 1.4 b|Arcturus 213.92 19.182 -0.05 o|Spica 201.3 -11.161 0.97 b|Antares 247.35 -26.432 1.06 r|Markab 346.19 15.205 2.49 w|Scheat 345.94 28.083 2.42 r|Alpheratz 2.1 29.09 2.06 b|Mirach 17.43 35.621 2.05 r|Almach 30.97 42.33 2.1 o'
    .split('|').map(s => { const p = s.split(' '), c = p.pop(), m = +p.pop(), d = +p.pop(), r = +p.pop(); return { name: p.join(' '), ra: r, dec: d, mag: m, c }; });
  const TINT = { w: [1, .97, .92], b: [.80, .87, 1], y: [1, .93, .75], o: [1, .84, .62], r: [1, .70, .52] };
  function chance(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const DUST = (() => { const r = chance(45), out = []; for (let i = 0; i < 1500; i++) out.push({ ra: r() * 360, dec: deg(Math.asin(2 * r() - 1)), mag: 6.1 - 2.6 * Math.pow(r(), 2.6), c: 'wwwbbyo'[Math.floor(r() * 7)] }); return out; })();

  /* ---- the weather of the day: the front door's own rule ---- */
  const dayKey = date => { const p = n => String(n).padStart(2, '0'); return date.getFullYear() + '-' + p(date.getMonth() + 1) + '-' + p(date.getDate()); };
  function weatherOfDay(date, seedApi) {
    const S = seedApi || root.SEED3MC; if (S && S.pick) return S.pick(dayKey(date), 'front door weather', STATES);
    return PICK(dayKey(date), 'front door weather', STATES);
  }
  const PICK = (() => {                             // the same draw as the site's seed, for the pages that do not carry it
    const M = (1n << 64n) - 1n, rot = (x, k) => ((x << BigInt(k)) | (x >> BigInt(64 - k))) & M;
    return (seed, name, list) => {
      let h = 0xcbf29ce484222325n; for (const b of new TextEncoder().encode(seed + '\u001f' + name)) h = ((h ^ BigInt(b)) * 0x100000001b3n) & M;
      const s = []; for (let i = 0; i < 4; i++) { h = (h + 0x9e3779b97f4a7c15n) & M; let z = h; z = ((z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n) & M; z = ((z ^ (z >> 27n)) * 0x94d049bb133111ebn) & M; s.push(z ^ (z >> 31n)); }
      const n = BigInt(list.length), lim = (1n << 32n) - ((1n << 32n) % n);
      for (;;) { const o = (rot((s[1] * 5n) & M, 7) * 9n) & M, t = (s[1] << 17n) & M; s[2] ^= s[0]; s[3] ^= s[1]; s[1] ^= s[2]; s[0] ^= s[3]; s[2] ^= t; s[3] = rot(s[3], 45); const r = o >> 32n; if (r < lim) return list[Number(r % n)]; }
    };
  })();

  /* ---- colours ---- */
  const keyed = (el, K) => { if (el <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (el <= K[i][0]) { const t = (el - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return K[i - 1][1].map((v, j) => lerp(v, K[i][1][j], t)); } return K[K.length - 1][1]; };
  const ZEN = [[-18, [.010, .014, .035]], [-10, [.022, .036, .085]], [-5, [.055, .085, .19]], [-1, [.12, .17, .33]], [4, [.23, .35, .60]], [15, [.27, .43, .68]], [40, [.23, .41, .69]]];
  const HOR = [[-18, [.025, .032, .062]], [-10, [.07, .075, .13]], [-6, [.26, .17, .20]], [-2, [.72, .38, .24]], [2, [.96, .62, .34]], [7, [.93, .78, .58]], [14, [.78, .84, .89]], [40, [.68, .80, .92]]];
  const CLIT = [[-14, [.040, .046, .066]], [-7, [.13, .11, .16]], [-3, [.62, .30, .28]], [1, [1, .60, .38]], [7, [1, .86, .70]], [16, [1, .985, .95]]];
  const CDIM = [[-14, [.014, .017, .028]], [-7, [.05, .05, .085]], [-3, [.17, .13, .20]], [1, [.36, .28, .33]], [7, [.46, .46, .52]], [16, [.50, .55, .63]]];
  const css = (c, a) => 'rgba(' + c.map(v => Math.round(clamp(v, 0, 1) * 255)).join(',') + ',' + (a === undefined ? 1 : Math.round(a * 1000) / 1000) + ')';
  const mul = (c, k) => c.map((v, i) => v * (k.length ? k[i] : k)), add = (a, b) => a.map((v, i) => v + b[i]), blend = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

  function state(date, weather, seedApi) {
    const d = date || new Date(), lon = lonOfClock(d), s = sun(d, lon), m = moon(d, lon), wx = STATES.includes(weather) ? weather : weatherOfDay(d, seedApi);
    const day = clamp((s.alt + 4) / 16, 0, 1), cover = { clear: 0, partly: .25, cloudy: .55, overcast: .95, fog: .85, drizzle: .94, rain: .97, snow: .95, storm: 1 }[wx];
    const gold = clamp(1 - Math.abs(s.alt - 2) / 9, 0, 1) * (1 - cover), dark = { storm: .52, rain: .28, drizzle: .16, overcast: .12, fog: .06, snow: .06 }[wx] || 0;
    const moonlit = clamp(m.alt / 10, 0, 1) * m.lit * (1 - day) * (1 - .8 * cover);
    // under a covered sky the moon still glows through, and fallen snow gives the light back
    const above = clamp(m.alt / 10, 0, 1) * m.lit * (1 - day), hor = keyed(s.alt, HOR), zen = keyed(s.alt, ZEN);
    const grey = add(mul([.60, .63, .68], .80 * day * (1 - dark)), mul([.45, .54, .73], (.105 + .10 * above + (wx === 'snow' ? .045 : 0)) * (1 - .6 * dark) * (1 - day)));
    const l = mul(blend(blend([.80, .86, 1], [1, .80, .58], gold), hor, .25), 1);
    return { date: d, lon, alt: s.alt, wx, veil: VEIL[wx], night: s.alt < -6, sun: s, moon: m, day, gold, cover, dark, moonlit, hor, zen, grey,
      light: l, power: clamp((.05 + .58 * day + .12 * clamp((s.alt + 9) / 8, 0, 1)) * (1 - .45 * cover) * (1 - dark * .4) + moonlit * .20 + above * cover * .05, 0, 1), above };
  }
  const label = st => LABEL[st.wx] + (st.night ? ', night' : st.alt < 8 ? ', low sun' : ', day');

  /* ---- pictures of clouds ---- */
  const here = (() => { try { const s = document.currentScript; return s && s.src ? s.src.replace(/[^/]*$/, '') : ''; } catch (e) { return ''; } })();
  const PIC = {};
  function picture(name) { return PIC[name] || (PIC[name] = new Promise(done => { const i = new Image(); i.onload = () => done(i); i.onerror = () => done(null); i.decoding = 'async'; i.src = here + 'img/' + name + '.webp'; })); }
  const needs = wx => wx === 'clear' ? [] : ['partly', 'cloudy'].includes(wx) ? ['clouds'] : wx === 'fog' ? ['clouds', 'ceiling'] : ['ceiling'];
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  function dye(img, lit, dim, veil) {               // shade + light x picture, kept inside the picture's own outline
    const c = sheet(img.width, img.height), g = c.getContext('2d'); g.drawImage(img, 0, 0);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = css(lit.map((v, i) => Math.max(0, v - dim[i] * .55))); g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = 'lighter'; g.fillStyle = css(mul(dim, .62)); g.fillRect(0, 0, c.width, c.height);
    if (veil) { g.globalCompositeOperation = 'destination-in'; g.drawImage(img, 0, 0); }
    return c;
  }

  /* ---- one view: a window or the row of arches ---- */
  const frac = (x, s) => { const v = Math.sin(x * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  const soft = (x, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(frac(i, s), frac(i + 1, s), u) * 2 - 1; };
  const flat = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, e = y - j, u = f * f * (3 - 2 * f), v = e * e * (3 - 2 * e); return lerp(lerp(frac(i + j * 57, 7), frac(i + 1 + j * 57, 7), u), lerp(frac(i + j * 57 + 57, 7), frac(i + 58 + j * 57, 7), u), v) * 2 - 1; };
  const ridge = (x, s) => soft(x, s) + .5 * soft(x * 2.1, s + 1) + .25 * soft(x * 4.3, s + 2) + .12 * soft(x * 8.9, s + 3) + .06 * soft(x * 18.7, s + 4);
  function geometry(kind, W, H) {
    if (kind === 'band') { const u = H / 260, y0 = H * .80, sp = y0 / 80; return { u, y0, sp, hill: 1.75, px: (az, alt) => [(az - 100) / 160 * W, y0 - alt * sp], az: x => 100 + x / W * 160, tex: 620 }; }
    const u = H / 706, y0 = 593.7 * u;
    if (kind === 'north') return { u, y0, sp: 6 * u, hill: 1.45, tex: 620, px: (az, alt) => { const a = mod(az + 180, 360) - 180; return [W / 2 + a * 6 * u * Math.max(cosd(Math.min(alt, 89)), .15), y0 - alt * 6 * u]; }, az: x => (x - W / 2) / (6 * u) };
    return { u, y0, sp: 8.7 * u, hill: 1, tex: 620, px: (az, alt) => [(1 + (az - 100) / 160 * 210) * u, y0 - alt * 8.7 * u], az: x => 100 + x / W * 160 };
  }
  function glow(g, x, y, r, c, a) { const q = g.createRadialGradient(x, y, 0, x, y, r); for (let i = 0; i <= 8; i++) { const t = i / 8; q.addColorStop(t, css(c, a * Math.exp(-t * t * 4.2) * (1 - t * t * t))); } g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }

  function flare(g, x, y, r, c, a) { const q = g.createRadialGradient(x, y, 0, x, y, r), k = 5.2, e = Math.exp(-k); for (let i = 0; i <= 18; i++) { const t = Math.pow(i / 18, 1.6); q.addColorStop(t, css(c, a * (Math.exp(-k * t) - e) / (1 - e))); } g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }      // a small core and a long faint skirt

  function moonDisc(st, r) {
    const n = Math.ceil(r) * 2 + 4, c = sheet(n, n), g = c.getContext('2d'), D = g.createImageData(n, n), m = st.moon, s = st.sun, dz = rad(s.az - m.az);
    const b = Math.atan2(Math.sin(dz) * cosd(s.alt), cosd(m.alt) * sind(s.alt) - sind(m.alt) * cosd(s.alt) * Math.cos(dz)), ux = Math.sin(b), uy = -Math.cos(b), q = 2 * m.lit - 1;
    const SEA = [[-.35, -.35, .30], [.15, -.38, .18], [.32, -.05, .22], [.63, -.25, .12], [.55, .18, .15], [-.15, .38, .2], [-.62, .02, .34], [.36, .33, .1]], RAY = [[-.10, .72, .10], [-.33, .13, .07], [.62, -.55, .05]];
    const warm = clamp(1 - m.alt / 14, 0, 1), col = blend([.99, .97, .92], [1, .74, .48], warm);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const dx = (x + .5 - n / 2) / r, dy = (y + .5 - n / 2) / r, d = Math.hypot(dx, dy); if (d > 1 + 1 / r) continue;
      const al = dx * ux + dy * uy, ac = -dx * uy + dy * ux, edge = -q * Math.sqrt(Math.max(0, 1 - ac * ac)), lit = clamp((al - edge) * r * .55 + .5, 0, 1);
      let sea = 0; for (const k of SEA) sea += Math.exp(-((dx - k[0]) ** 2 + (dy - k[1]) ** 2) / (k[2] * k[2]) * .85);
      let ray = 0; for (const k of RAY) ray += Math.exp(-((dx - k[0]) ** 2 + (dy - k[1]) ** 2) / (k[2] * k[2]) * 1.4);
      const rough = flat(dx * 4 + 40, dy * 4 + 20) * .6 + flat(dx * 9 + 9, dy * 9 + 4) * .4; sea = clamp((sea + .30 * rough - .30) / .75, 0, 1); sea = sea * sea * (3 - 2 * sea);
      const v = (.96 - .27 * sea + .05 * ray + .035 * rough) * (1 - .16 * d * d), w = lerp(.10, v, lit), i = (y * n + x) * 4;
      D.data[i] = 255 * Math.min(1, w * col[0]); D.data[i + 1] = 255 * Math.min(1, w * col[1]); D.data[i + 2] = 255 * Math.min(1, w * col[2]);
      D.data[i + 3] = 255 * clamp((1 - d) * r + .5, 0, 1) * lerp(.22 * (1 - st.day), 1, lit);
    }
    g.putImageData(D, 0, 0); return c;
  }

  function back(view, st) {                         // sky, stars, sun, moon
    const { W, H, G } = view, c = view.back, g = c.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    const q = g.createLinearGradient(0, G.y0, 0, 0), top = G.y0 / G.sp, heavy = st.cover >= .85;
    for (let i = 0; i <= 16; i++) { const t = i / 16, k = Math.pow(clamp(t * top / 38, 0, 1), .58); q.addColorStop(t, css(blend(st.hor, st.zen, k))); }
    g.fillStyle = q; g.fillRect(0, 0, W, H);
    view.shine = [];
    const sp = G.px(st.sun.az, st.sun.alt + refraction(st.sun.alt)), mp = G.px(st.moon.az, st.moon.alt + refraction(st.moon.alt));
    const hi = clamp((st.sun.alt - 1) / 44, 0, 1), high = .44 + .56 * hi * hi * (3 - 2 * hi);          // a low sun is seen through more air: its glare is smaller
    if (st.gold > 0 || st.day > 0) {                 // the side of the sky where the sun stands
      const x = view.kind === 'north' ? (st.sun.az > 180 ? -W * .9 : W * 1.9) : sp[0], y = Math.min(G.y0, sp[1]);
      g.globalCompositeOperation = 'screen'; glow(g, x, y, Math.max(W, 300 * G.u) * 1.15, [1, .50, .16], .80 * st.gold);      // gold that never burns out to white
      g.globalCompositeOperation = 'lighter'; glow(g, x, y, Math.max(W, 300 * G.u) * .9, [1, .95, .85], .22 * st.day * high);
    }
    const see = clamp((-4 - st.alt) / 8, 0, 1) * (1 - .55 * st.moonlit);
    if (see > 0 && !heavy) {
      g.globalCompositeOperation = 'lighter'; const lst = sidereal(st.date, st.lon), big = view.kind === 'band' ? 1.0 : 1;
      const dot = (s, faint) => {
        const [az, alt] = place(s.ra, s.dec, lst); if (alt < .8) return; const p = G.px(az, alt); if (p[0] < -20 || p[0] > W + 20 || p[1] < -20) return;
        if (view.kind !== 'north' && (az < 95 || az > 265)) return;
        const air = Math.exp(-.09 * (airmass(alt) - 1)), b = see * air * (faint ? .16 + .30 * (6.1 - s.mag) / 2.6 : Math.min(1, Math.pow(10, -.4 * (s.mag - 2.2)) * .6 + .42));
        const r = Math.max(.62 * view.dpr * .8, (faint ? .50 : .80 + Math.max(0, 2.8 - s.mag) * .36) * G.u * big * (view.kind === 'band' ? 1.25 : 1)), col = TINT[s.c];
        if (!faint) { glow(g, p[0], p[1], r * (4.5 + Math.max(0, 2.2 - s.mag) * 2.4), col, b * .30); if (s.mag < 2.3) view.shine.push([p[0], p[1], r, col, b, frac(s.ra, 1) * 6.28, 1.2 + frac(s.dec, 2)]); }
        if (faint) { g.fillStyle = css(col, b); g.beginPath(); g.arc(p[0], p[1], r * .82, 0, 7); g.fill(); return; }
        glow(g, p[0], p[1], r * 2.1, col, b); if (!faint) { g.fillStyle = css(blend(col, [1, 1, 1], .5), b); g.beginPath(); g.arc(p[0], p[1], r * .62, 0, 7); g.fill(); }
        view.seen.push([s.name || '', p[0], p[1]]);
      };
      view.seen = []; if (st.wx !== 'cloudy') for (const s of DUST) dot(s, true); for (const s of STARS) dot(s, false);
    } else view.seen = [];
    view.sunAt = null;
    if (st.sun.alt > -1.2 && view.kind !== 'north' && !heavy) {
      const a = st.sun.alt, low = Math.exp(-Math.max(a, 0) / 5), r = 12.5 * G.u / st.sun.R * (1 + .45 * low), sq = Math.max(.78, 1 - .22 * Math.exp(-Math.max(a, 0) / 1.6));
      const X = airmass(a), t = [.030, .062, .145].map(k => Math.exp(-k * X)), mx = Math.max(...t), col = t.map(v => v / mx), br = .6 + .4 * Math.min(1, mx * 3);
      g.globalCompositeOperation = 'lighter'; flare(g, sp[0], sp[1], r * 34, col, .86 * br * high); // the disc adds its light to the glow it stands in: nothing beside it can be brighter
      const hot = blend(col, [1, 1, 1], clamp(a / 10, .25, 1)); g.save(); g.translate(sp[0], sp[1]); g.scale(1, sq); const d = g.createRadialGradient(0, 0, 0, 0, 0, r * 1.5); d.addColorStop(0, css(hot)); d.addColorStop(.44, css(hot)); d.addColorStop(.58, css(hot, .74)); d.addColorStop(.70, css(hot, .42)); d.addColorStop(.84, css(hot, .15)); d.addColorStop(1, css(hot, 0)); g.fillStyle = d; g.beginPath(); g.arc(0, 0, r * 1.5, 0, 7); g.fill(); g.restore(); g.globalCompositeOperation = 'source-over'; view.sunAt = [sp[0], sp[1], r];
    }
    if (st.moon.alt > -1 && view.kind !== 'north' && !heavy && st.moon.lit > .008) {
      const low = Math.exp(-Math.max(st.moon.alt, 0) / 5), r = 14.5 * G.u * (1 + .35 * low); g.globalCompositeOperation = 'lighter';
      const k = st.moon.lit * (.25 + .75 * (1 - st.day)); glow(g, mp[0], mp[1], r * 4.2, [.78, .84, .95], .34 * k); glow(g, mp[0], mp[1], r * 13, [.55, .66, .92], .24 * k);
      // by night the disc covers what is behind it; by day it is a pale light added to the blue
      const m = moonDisc(st, r), put = () => g.drawImage(m, mp[0] - m.width / 2, mp[1] - m.height / 2);
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1 - st.day; put(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .45 * st.day; put(); g.globalAlpha = 1; view.moonAt = [mp[0], mp[1], r];
    } else view.moonAt = null;
    g.globalCompositeOperation = 'source-over';
  }

  function front(view, st) {                        // haze, hills, trees, snow on the sill
    const { W, H, G } = view, g = view.front.getContext('2d'); g.clearRect(0, 0, W, H); const h = G.hill, sp = G.sp, y0 = G.y0;
    const fogc = blend(blend(st.hor, st.zen, .25), st.grey, st.cover), see = { fog: .20, snow: .55, rain: .70, drizzle: .72, storm: .72 }[st.wx] || .94;
    const lk = (.05 + .95 * st.day) * (1 - .45 * st.cover) + .08 * st.moonlit + st.cover * (st.wx === 'snow' ? .05 * (1 - st.day) + .13 * st.above : .03 * st.above);
    const hz = g.createLinearGradient(0, y0 - 24 * sp, 0, y0 - 2 * sp); hz.addColorStop(0, css(fogc, 0)); hz.addColorStop(1, css(fogc, st.wx === 'fog' ? .96 : .16 + .45 * st.cover)); g.fillStyle = hz; g.fillRect(0, 0, W, y0);
    const off = view.kind === 'north' ? 3 : 40, wide = W / (view.kind === 'band' ? 130 * G.u : 105 * G.u), step = Math.max(1, view.dpr * .5);
    const SNOW = st.wx === 'snow', earth = SNOW ? [.62, .67, .76] : [.10, .14, .15];
    [[4.6, 2.3, .8, 3, .62], [3.0, 1.5, 1.25, 8, .40], [1.5, .8, 1.9, 13, .17]].forEach(([base, amp, f, seed, mix], i) => {
      const col0 = add(mul(st.hor, mix * (.32 + .68 * st.day) * (1 - .5 * st.cover)), mul(earth, (1 - mix) * lk)), k = Math.pow(see, 1.7 - i * .45), col = blend(fogc, col0, k);
      g.beginPath(); g.moveTo(0, H); let peak = H;
      for (let x = 0; x <= W + step; x += step) {
        const t = x / W * wide * f + off + i * 17; let a = base + amp * ridge(t, seed);
        if (i === 2) { const c = x / (3.1 * G.u), n = Math.floor(c), w = c - n; a += (.35 + .9 * frac(n, 5)) * (1 - Math.abs(w * 2 - 1)) * 1.0; }   // a wood along the nearest ridge
        const y = y0 - a * h * sp; peak = Math.min(peak, y); g.lineTo(x, y);
      }
      g.lineTo(W, H); g.closePath(); const q = g.createLinearGradient(0, peak, 0, y0 + 2 * sp); q.addColorStop(0, css(col)); q.addColorStop(1, css(blend(col, fogc, i < 2 ? .34 + .2 * (1 - see) : .10))); g.fillStyle = q; g.fill();
    });
    const gd = g.createLinearGradient(0, y0, 0, H), gc = blend(fogc, add(mul(SNOW ? [.70, .75, .84] : [.10, .135, .12], lk + .02), mul(st.hor, .10)), Math.pow(see, .8)); gd.addColorStop(0, css(gc)); gd.addColorStop(1, css(mul(gc, SNOW ? .62 : .45))); g.fillStyle = gd; g.fillRect(0, y0 - .4 * sp, W, H);
    // tall firs close by, uneven and few
    const r = chance(view.kind === 'north' ? 5 : 11), fir = blend(fogc, add(mul(SNOW ? [.20, .24, .27] : [.030, .045, .042], lk + .03), mul(st.hor, .015)), Math.pow(see, .45)), foot = y0 + (H - y0) * .62; g.fillStyle = css(fir);
    for (let x = -10 * G.u; x < W + 10 * G.u; x += (5 + r() * 15) * G.u) {
      const t = (26 + 48 * Math.pow(r(), 1.7) + 16 * soft(x / (60 * G.u), 77)) * G.u * (view.kind === 'band' ? .62 : 1), w = t * .19; g.beginPath(); g.moveTo(x, foot - t);
      for (let k = 1; k <= 7; k++) { const yy = foot - t + t * k / 7; g.lineTo(x + w * k / 7 * (1 + .25 * r()), yy); g.lineTo(x + w * k / 7 * .55, yy - t * .015); } g.lineTo(x + w * .2, H); g.lineTo(x - w * .2, H);
      for (let k = 7; k >= 1; k--) { const yy = foot - t + t * k / 7; g.lineTo(x - w * k / 7 * .55, yy - t * .015); g.lineTo(x - w * k / 7 * (1 + .25 * r()), yy); } g.closePath(); g.fill();
    }
    const near = SNOW ? mul(gc, .93) : mul(fir, .95), ng = g.createLinearGradient(0, foot - 8 * G.u, 0, H); ng.addColorStop(0, css(near)); ng.addColorStop(1, css(mul(near, SNOW ? .7 : .45))); g.fillStyle = ng; g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= W + 2; x += 2) g.lineTo(x, foot - (2 + 6 * soft(x / (70 * G.u) + off, 31) + 1.6 * soft(x / (6 * G.u), 32)) * G.u); g.lineTo(W, H); g.fill();
    if (SNOW) { const base = H - (view.kind === 'band' ? 5 : 11) * G.u, q = g.createLinearGradient(0, base - 6 * G.u, 0, H), w = mul([.86, .90, .98], .13 + .83 * st.day + .12 * st.moonlit + .15 * st.above); q.addColorStop(0, css(w)); q.addColorStop(1, css(mul(w, .6))); g.fillStyle = q; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 2) g.lineTo(x, base - (3 * soft(x / (34 * G.u), 4) + 1.2 * soft(x / (9 * G.u), 9)) * G.u); g.lineTo(W, H); g.fill(); }
  }

  function compose(view, st, t) {
    const g = view.g, { W, H, G } = view, F = view.ceiling, full = F && st.wx !== 'fog'; g.globalAlpha = 1; if (!full) g.drawImage(view.back, 0, 0);
    const tw = G.tex * G.u, C = view.clouds, flip = view.flip;
    const lay = (img, w, dx, y0, a, fl) => {     // a pattern: the picture closes on itself on all sides
      const p = g.createPattern(img, 'repeat'), k = w / img.width; if (!p) return; if (p.setTransform && typeof DOMMatrix !== 'undefined') p.setTransform(new DOMMatrix([fl ? -k : k, 0, 0, k, fl ? W - dx : dx, y0]));
      g.globalAlpha = a; g.fillStyle = p; g.fillRect(0, 0, W, G.y0); g.globalAlpha = 1;
    };
    if (F) { lay(F, tw * 1.25, t * 1.1 * G.u, -30 * G.u, st.wx === 'fog' ? .75 : 1, flip); if (st.wx !== 'fog') lay(F, tw * 2.1, 200 * G.u + t * 2 * G.u, -160 * G.u, .40, !flip); }
    if (C && st.wx !== 'fog') { if (st.wx === 'cloudy') { lay(C, tw * .72, 90 * G.u + t * .9 * G.u, -20 * G.u, .85, flip); lay(C, tw * 1.5, 320 * G.u + t * 1.7 * G.u, -190 * G.u, .95, flip); } else lay(C, tw, view.slide * G.u + t * 1.3 * G.u, -110 * G.u, .97, flip); }
    const top = Math.max(0, Math.floor(G.y0 - 24 * G.sp)); g.drawImage(view.front, 0, top, W, H - top, 0, top, W, H - top);
    if (C && st.wx === 'fog') lay(C, tw * 2.2, t * 3 * G.u, H * .35, .30, false);
  }

  /* ---- rain, snow, lightning, the shimmer of stars ---- */
  function drops(view, st) {
    const r = chance(9), area = view.W * view.H / (view.dpr * view.dpr) / 10000, n = Math.round({ drizzle: 9, rain: 15, storm: 24, snow: 15 }[st.wx] * area * (view.kind === 'band' ? 1.3 : 1)) || 0, out = [];
    for (let i = 0; i < n; i++) out.push([r(), r(), r(), r()]); return out;
  }
  function weather(view, st, t) {
    const g = view.f, { W, H, G, dpr } = view; g.clearRect(0, 0, W, H); const wx = st.wx, lum = .20 + .80 * st.day + .16 * st.above;
    if (wx === 'rain' || wx === 'drizzle' || wx === 'storm') {
      const slope = wx === 'storm' ? .30 : .12, k = wx === 'drizzle' ? .6 : 1; g.lineCap = 'round';
      for (let z = 0; z < 3; z++) { const near = (z + 1) / 3; g.strokeStyle = css(mul([.80, .86, .95], lum * (.75 + .25 * near) + .06), .20 + .20 * near); g.lineWidth = (.55 + .55 * near) * dpr * .9; g.beginPath();
        for (let i = z; i < view.drops.length; i += 3) { const d = view.drops[i], L = (10 + 22 * near) * k * dpr * (.8 + .4 * d[2]), v = (330 + 420 * near) * k * dpr, y = mod(d[1] * (H + 2 * L) + t * v, H + 2 * L) - L, x = mod(d[0] * W * 1.3 + (y * slope), W * 1.3) - W * .15; g.moveTo(x, y); g.lineTo(x + L * slope, y + L); } g.stroke(); }
    } else if (wx === 'snow') {
      for (let z = 0; z < 3; z++) { const near = (z + 1) / 3; g.fillStyle = css(mul([.95, .97, 1], lum * .9 + .10), .45 + .45 * near); g.beginPath();
        for (let i = z; i < view.drops.length; i += 3) { const d = view.drops[i], r = (.7 + 1.5 * near * (.6 + .8 * d[2])) * dpr * .85, v = (13 + 26 * near) * dpr, y = mod(d[1] * (H + 12) + t * v * (.8 + .4 * d[3]), H + 12) - 6, x = mod(d[0] * W + Math.sin(t * (.4 + .5 * d[2]) + d[3] * 6.28) * 9 * near * dpr + t * 5 * dpr * near, W + 12) - 6; g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.3); } g.fill(); }
    }
    if (wx === 'storm') { const p = mod(t, 13), f = p < .5 ? Math.pow(1 - p / .5, 2) : 0; if (f > 0) { g.fillStyle = css([.80, .84, 1], .34 * f); g.fillRect(0, 0, W, G.y0); if (view.kind !== 'north') bolt(g, view, Math.floor(t / 13), f); } }
    if (view.shine.length && st.cover < .5) { g.globalCompositeOperation = 'lighter'; for (const s of view.shine) { const a = s[4] * .28 * Math.max(0, Math.sin(t * s[6] * 2.1 + s[5]) * Math.sin(t * s[6] * .9 + s[5] * 2)); if (a > .02) glow(g, s[0], s[1], s[2] * 3.4, s[3], a); } g.globalCompositeOperation = 'source-over'; }
  }
  function bolt(g, view, n, f) {
    const r = chance(700 + n), { W, H, G } = view; g.lineCap = 'round'; let x = W * (.25 + .5 * r()), y = 0; const p = [[x, y]]; while (y < G.y0 - 20 * G.u) { x += (r() - .5) * 26 * G.u; y += (12 + 20 * r()) * G.u; p.push([x, y]); }
    for (const [w, a] of [[7, .14], [3, .35], [1.3, .95]]) { g.strokeStyle = css([.90, .93, 1], a * f); g.lineWidth = w * G.u; g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); }
  }

  /* ---- keeping it alive ---- */
  const VIEWS = []; let ST = null, forced = {}, onstate = null, raf = 0, last = 0, slow = 0, born = 0, minute = 0;
  const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stats = { frames: 0, ms: 0, worst: 0, scene: 0 };
  function size(view) {
    const r = view.box.getBoundingClientRect(), dpr = clamp(root.devicePixelRatio || 1, 1, 4), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr); if (W < 8 || H < 8) { view.off = true; return false; }
    view.off = false; if (view.W === W && view.H === H) return true; Object.assign(view, { W, H, dpr, G: geometry(view.kind, W, H) }); for (const c of [view.scene, view.fx]) { c.width = W; c.height = H; } view.back = sheet(W, H); view.front = sheet(W, H); return true;
  }
  async function refresh() {
    const d = forced.date ? new Date(forced.date) : new Date(), st = state(d, forced.wx || api.weather); ST = st; if (onstate) onstate(st);
    const lab = typeof document !== 'undefined' && document.querySelector('[data-sky-label]'); if (lab) {
      const say = () => { const w = label(ST); if (lab.textContent !== w) lab.textContent = w; }; say();
      if (!lab.t3 && typeof MutationObserver !== 'undefined') { lab.t3 = true; new MutationObserver(say).observe(lab, { childList: true, characterData: true, subtree: true }); }      // one voice for this line, whoever else writes it
    }
    const rest = () => started && !document.hidden ? new Promise(f => setTimeout(f, 12)) : null, started = VIEWS.every(v => v.drops);
    const paint = async pics => { for (const v of VIEWS.slice()) { if (!size(v)) continue; await rest(); if (ST !== st) return; back(v, st); await rest(); if (ST !== st) return; front(v, st); await rest(); if (ST !== st) return; v.drops = drops(v, st); v.flip = v.kind === 'north' ? st.sun.az > 180 : (st.alt > -8 ? st.sun.az < 180 : st.moon.az < 180); v.slide = v.kind === 'north' ? 260 : 40; v.clouds = pics.clouds || null; v.ceiling = pics.ceiling || null; compose(v, st, clock()); weather(v, st, clock()); v.box.classList.add('lit'); } };
    const names = needs(st.wx); if (!names.length || !names.every(n => PIC[n] && PIC[n].ready)) await paint({});
    if (names.length) { const got = {}; for (const n of names) { const i = await picture(n); PIC[n].ready = true; if (i) got[n] = i; } if (ST !== st) return;
      const lit = add(keyed(st.alt, CLIT), mul([.16, .18, .23], st.moonlit)), dim = add(keyed(st.alt, CDIM), mul([.03, .035, .05], st.moonlit)), made = {};
      if (got.clouds) made.clouds = st.wx === 'fog' ? dye(got.clouds, mul(st.grey, 1.25), mul(st.grey, .9), true) : dye(got.clouds, lit, dim, true);
      if (got.ceiling) { const g = add(st.grey, mul(st.hor, .10 * st.day)); made.ceiling = dye(got.ceiling, mul(g, st.wx === 'storm' ? 1.5 : 1.32), mul(g, .52), false); } await paint(made); }
  }
  const clock = () => still() || api.frozen !== null ? (api.frozen || 0) : (performance.now() - born) / 1000;
  function frame(now) {
    raf = 0; if (document.hidden || still() || api.frozen !== null) return; if (now - last >= 32) { last = now; const t0 = performance.now(), t = clock(), move = ST && ST.wx !== 'clear', scene = move && now - slow > 240; if (scene) slow = now;
      for (const v of VIEWS) if (!v.off && v.seenNow !== false && v.drops) { if (scene) compose(v, ST, t); if (ST.night || !['clear', 'partly', 'cloudy', 'overcast', 'fog'].includes(ST.wx)) { v.tick = (v.tick || 0) + 1; if (ST.wx !== 'clear' && ST.wx !== 'partly' && ST.wx !== 'cloudy' || v.tick % 3 === 0) weather(v, ST, t); } }
      const ms = performance.now() - t0; stats.frames++; stats.ms += ms; stats.worst = Math.max(stats.worst, ms); }
    if (VIEWS.some(v => v.seenNow !== false && !v.off)) raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && VIEWS.length && !document.hidden && VIEWS.some(v => v.seenNow !== false && !v.off)) raf = requestAnimationFrame(frame); };
  function attach(box, kind) {
    const mk = () => { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); box.appendChild(c); return c; }, v = { box, kind, scene: mk(), fx: mk(), shine: [], seen: [] }; v.g = v.scene.getContext('2d', { alpha: false }); v.f = v.fx.getContext('2d'); VIEWS.push(v);
    if (typeof IntersectionObserver !== 'undefined') new IntersectionObserver(e => { v.seenNow = e[e.length - 1].isIntersecting; if (v.seenNow) wake(); }).observe(box); return v;
  }
  function detach() { VIEWS.length = 0; }
  function start(cb) {
    onstate = cb || onstate; born = born || performance.now(); if (!minute) { minute = setInterval(() => { if (!document.hidden) refresh(); }, 60000); document.addEventListener('visibilitychange', () => { if (!document.hidden) { refresh(); wake(); } }); let w = 0; root.addEventListener('resize', () => { clearTimeout(w); w = setTimeout(() => { if (VIEWS.some(v => { const r = v.box.getBoundingClientRect(); return Math.round(r.width * (root.devicePixelRatio || 1)) !== v.W || Math.round(r.height * (root.devicePixelRatio || 1)) !== v.H; })) refresh(); wake(); }, 120); }); }
    return refresh().then(wake);
  }
  function force(o) { forced = o || {}; return refresh(); }
  function step(t, what) { for (const v of VIEWS) if (!v.off && v.drops) { if (what !== 'weather') compose(v, ST, t); if (what !== 'scene') weather(v, ST, t); } }          // one whole picture at a given second
  const api = { step, LAT, STATES, VEIL, LABEL, STARS, sun, moon, place, sidereal, refraction, sunAltitude: (d, lon, lat) => sun(d, lon, lat).alt, lonOfClock, dayKey, weatherOfDay, state, label, geometry, attach, detach, start, refresh, force, stats, views: VIEWS, frozen: null, weather: null, VERSION: 'sky v2' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SKY3MC = api;
})(typeof window !== 'undefined' ? window : globalThis);
