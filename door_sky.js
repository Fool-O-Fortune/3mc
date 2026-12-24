/* 3MC - the front door's two windows: the sky of the hour.
   Time of day = the visitor's own clock. The sun's height is computed with the NOAA formulas (the same ones the
   look it follows uses), at ONE fixed neutral latitude (40 N) and at the longitude the visitor's own time zone stands for,
   so local noon is about noon. No location is asked, nothing is fetched, no outside service is called.
   Weather on the front door = drawn from the date as a seed (the same sky for every visitor that day); a campaign page
   passes its own land's weather instead. Pure functions + one canvas painter. */
(function (root) {
  const LAT = 40;                                   // fixed, neutral (DRAFT, reversible)
  const STATES = ['clear', 'partly', 'cloudy', 'overcast', 'fog', 'drizzle', 'rain', 'snow', 'storm'];
  const VEIL = { clear: 0, partly: 0.35, cloudy: 0.55, overcast: 0.8, fog: 0.85, drizzle: 0.7, rain: 0.8, snow: 0.8, storm: 0.9 };
  const DAY_ZEN = [70, 130, 200], DAY_HOR = [170, 205, 235];
  const GOLD_ZEN = [90, 110, 170], GOLD_HOR = [245, 170, 95];
  const NIGHT_ZEN = [8, 12, 30], NIGHT_HOR = [25, 35, 65];
  const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
  const sind = (d) => Math.sin(rad(d)), cosd = (d) => Math.cos(rad(d));

  function sunAltitude(date, lonDeg, latDeg) {      // degrees above the horizon (NOAA)
    const lat = latDeg === undefined ? LAT : latDeg;
    const jd = date.getTime() / 86400000 + 2440587.5;
    const T = (jd - 2451545.0) / 36525;
    const L0 = ((280.46646 + T * (36000.76983 + T * 0.0003032)) % 360 + 360) % 360;
    const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    const C = sind(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + sind(2 * M) * (0.019993 - 0.000101 * T) + sind(3 * M) * 0.000289;
    const om = 125.04 - 1934.136 * T;
    const lam = L0 + C - 0.00569 - 0.00478 * sind(om);
    const eps = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * cosd(om);
    const decl = deg(Math.asin(sind(eps) * sind(lam)));
    const y = Math.tan(rad(eps / 2)) ** 2;
    const eot = 4 * deg(y * sind(2 * L0) - 2 * e * sind(M) + 4 * e * y * sind(M) * cosd(2 * L0) - 0.5 * y * y * sind(4 * L0) - 1.25 * e * e * sind(2 * M));
    const utcMin = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
    const tst = ((utcMin + eot + 4 * lonDeg) % 1440 + 1440) % 1440;
    const ha = tst / 4 - 180;
    const cz = sind(lat) * sind(decl) + cosd(lat) * cosd(decl) * cosd(ha);
    return 90 - deg(Math.acos(Math.max(-1, Math.min(1, cz))));
  }
  const lonOfClock = (date) => -date.getTimezoneOffset() / 4;   // the visitor's time zone, as a longitude (15 degrees an hour)

  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  function skyColours(alt) {                        // -> [zenith, horizon]: night below -12, golden hour 0-8, day above 15
    if (alt <= -12) return [NIGHT_ZEN, NIGHT_HOR];
    if (alt < 0) { const t = (alt + 12) / 12; return [mix(NIGHT_ZEN, GOLD_ZEN, t), mix(NIGHT_HOR, GOLD_HOR, t)]; }
    if (alt < 15) { const t = alt / 15; return [mix(GOLD_ZEN, DAY_ZEN, t), mix(GOLD_HOR, DAY_HOR, t)]; }
    return [DAY_ZEN, DAY_HOR];
  }
  function dayKey(date) {                           // the visitor's own calendar date, YYYY-MM-DD
    const p = (n) => String(n).padStart(2, '0');
    return date.getFullYear() + '-' + p(date.getMonth() + 1) + '-' + p(date.getDate());
  }
  function weatherOfDay(date, seedApi) {            // the same sky for every visitor that day
    const S = seedApi || root.SEED3MC;
    return S.pick(dayKey(date), 'front door weather', STATES);
  }
  function state(date, weather, seedApi) {
    const d = date || new Date();
    const alt = sunAltitude(d, lonOfClock(d));
    const [zen, hor] = skyColours(alt);
    const wx = weather || weatherOfDay(d, seedApi);
    return { alt, zen, hor, wx, veil: VEIL[wx] || 0, night: alt < -6 };
  }
  const rgb = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a === undefined ? 1 : a) + ')';

  function paint(canvas, st) {                      // one arched window; the arch itself is the frame's CSS
    const ctx = canvas.getContext('2d'); const W = canvas.width, H = canvas.height;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgb(st.zen)); g.addColorStop(1, rgb(st.hor));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (st.night) for (let i = 0; i < 40; i++) {    // a few fixed stars (decor, not a catalogue)
      const x = ((i * 0.6180339887) % 1) * W, y = ((i * 0.7548776662 + 0.13) % 1) * H * 0.7;
      ctx.fillStyle = 'rgba(230,230,210,' + (0.5 + 0.5 * ((i * 0.37) % 1)) + ')'; ctx.fillRect(x, y, 1.5, 1.5);
    }
    if (st.alt > -2) {                              // the sun low in the window by its height
      const sy = H * (0.85 - Math.max(0, Math.min(60, st.alt)) / 60 * 0.7), sx = W * 0.55, r = Math.max(4, W * 0.07);
      ctx.fillStyle = 'rgba(255,230,150,0.35)'; ctx.beginPath(); ctx.arc(sx, sy, r * 1.9, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,240,190,1)'; ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill();
    }
    if (st.veil) {
      ctx.fillStyle = st.alt > 0 ? 'rgba(200,200,205,' + st.veil * 0.78 + ')' : 'rgba(60,62,70,' + st.veil * 0.78 + ')';
      ctx.fillRect(0, 0, W, H);
      if (['drizzle', 'rain', 'storm', 'snow'].includes(st.wx)) {
        const n = Math.round(W * H / 600);
        for (let i = 0; i < n; i++) {
          const x = ((i * 0.6180339887) % 1) * W, y = ((i * 0.7548776662 + 0.31) % 1) * H;
          if (st.wx === 'snow') { ctx.fillStyle = 'rgba(250,250,255,0.9)'; ctx.fillRect(x, y, 2, 2); }
          else { ctx.strokeStyle = 'rgba(150,170,200,0.8)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 6); ctx.stroke(); }
        }
      }
    }
  }
  function mount(selector, weather) {               // paint every <canvas class="sky"> now and each minute
    if (typeof document === 'undefined') return;
    const run = () => {
      const st = state(new Date(), weather);
      document.querySelectorAll(selector || 'canvas.sky').forEach((c) => {
        const r = c.getBoundingClientRect(); c.width = Math.max(40, Math.round(r.width)); c.height = Math.max(60, Math.round(r.height)); paint(c, st);
      });
      const lab = document.querySelector('[data-sky-label]'); if (lab) lab.textContent = LABEL[st.wx] + (st.night ? ', night' : st.alt < 8 ? ', low sun' : ', day');
    };
    run(); setInterval(run, 60000); if (typeof window !== 'undefined') window.addEventListener('resize', run);
  }
  const LABEL = { clear: 'Clear sky', partly: 'A few clouds', cloudy: 'Cloudy', overcast: 'Overcast', fog: 'Fog', drizzle: 'Drizzle', rain: 'Rain', snow: 'Snow', storm: 'Storm' };
  const api = { LAT, STATES, VEIL, sunAltitude, lonOfClock, skyColours, dayKey, weatherOfDay, state, paint, mount, LABEL, VERSION: 'door sky v1' };
  if (typeof module !== 'undefined') module.exports = api; else root.DOORSKY = api;
})(typeof window !== 'undefined' ? window : globalThis);
