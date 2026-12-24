/* 3MC - the World Master's table: the ground under the stones, drawn on one canvas.
   A floor of stone slabs, or the rooms and corridors of a deep place cut into the rock, or a picture. The stone is the stone of the site (img/slab.webp);
   everything else is drawn here, square by square, in pieces that are kept, so that moving the map costs nothing.
   MAPDRAW3MC.make(canvas, { slab: address of the stone, again: called when a new piece is wanted on the screen }) -> { ground, view, paint, size, look }. No library, no request beside the stone. */
(function (root) {
'use strict';
const TAU = Math.PI * 2, PIECE = 8, SCALES = [24, 48, 96, 160], CAP = .34, FACE = .5;      // squares in a piece, pixels a square, the top of a wall, its face
const SIDE = { n: [0, -1], s: [0, 1], w: [-1, 0], e: [1, 0] };
function dice(text) { let h = 2166136261; text = String(text); for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); } h = h || 1; return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }; }
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
function round(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
// how each age lays its floors: the tone laid over the stone, how rough the slabs are, and what they are made of
const AGE = { A: { tone: 'rgba(150,112,70,.10)', big: .62, r: .05, wall: 'rgba(176,112,58,.20)' }, F: { tone: 'rgba(124,78,34,.24)', big: .30, r: .17, wall: 'rgba(150,92,42,.26)' }, C: { tone: 'rgba(64,98,128,.26)', big: 1, r: .03, wall: 'rgba(70,104,132,.24)', plates: true } };

function make(canvas, o) {
  const g = canvas.getContext('2d', { alpha: false }), pieces = new Map(), bare = new Map(); let model = null, rockTex = null, dark = null, light = null, wallTex = null, ready = false, W = 1, H = 1, dpr = 1, version = 0, old = null, oldT = 0, busy = false;
  const again = () => { if (!busy) { busy = true; root.requestAnimationFrame(() => { busy = false; if (o.again) o.again(); }); } };
  // the stone of the site, three times: dark for the rock, brighter for the floor, warmer for the walls
  const img = new Image(); img.onload = () => { const S = 720, lay = (up, tone, down) => { const c = sheet(S, S), q = c.getContext('2d'); q.drawImage(img, 0, 0, S, S); if (up) { q.globalCompositeOperation = 'color-dodge'; q.fillStyle = up; q.fillRect(0, 0, S, S); } q.globalCompositeOperation = 'source-over'; if (tone) { q.fillStyle = tone; q.fillRect(0, 0, S, S); } if (down) { q.fillStyle = down; q.fillRect(0, 0, S, S); } return c; };
    light = lay('rgb(116,116,114)', '', ''); wallTex = lay('rgb(132,128,120)', '', ''); dark = lay('', '', 'rgba(5,3,2,.62)'); rockTex = lay('', '', 'rgba(5,3,2,.74)'); ready = true; pieces.clear(); again(); }; img.onerror = () => { ready = true; again(); }; img.src = o.slab;

  // one stone: a cut of the texture with its own tone, light on its upper edge and shadow on its lower one
  function stone(q, tex, x, y, w, h, S, r, rnd, tone, deep) {
    q.save(); round(q, x, y, w, h, r); q.clip(); const U = 118 / S;
    if (tex) { const sw = Math.min(700, w * U), sh = Math.min(700, h * U); q.drawImage(tex, rnd() * (720 - sw), rnd() * (720 - sh), sw, sh, x, y, w, h); } else { q.fillStyle = '#5b4e40'; q.fillRect(x, y, w, h); }
    if (tone) { q.fillStyle = tone; q.fillRect(x, y, w, h); }
    const v = rnd(); q.fillStyle = v < .5 ? 'rgba(10,6,3,' + (.30 * (.5 - v) * 2).toFixed(3) + ')' : 'rgba(255,236,204,' + (.10 * (v - .5) * 2).toFixed(3) + ')'; q.fillRect(x, y, w, h);
    const l = q.createLinearGradient(x, y, x + w * .35, y + h); l.addColorStop(0, 'rgba(255,238,210,.11)'); l.addColorStop(.45, 'rgba(255,238,210,0)'); l.addColorStop(1, 'rgba(6,3,1,' + (deep || .24) + ')'); q.fillStyle = l; q.fillRect(x, y, w, h);
    const e = Math.max(.7, S * .017); q.lineWidth = e * 2; q.strokeStyle = 'rgba(255,234,202,.22)'; q.beginPath(); q.moveTo(x, y + h - r); q.lineTo(x, y + r); q.arcTo(x, y, x + r, y, r); q.lineTo(x + w - r, y); q.stroke(); q.strokeStyle = 'rgba(8,4,2,.50)'; q.beginPath(); q.moveTo(x + r, y + h); q.lineTo(x + w - r, y + h); q.arcTo(x + w, y + h, x + w, y + h - r, r); q.lineTo(x + w, y + r); q.stroke(); q.restore();
  }
  function crack(q, x, y, w, h, S, rnd) {
    const pts = [], n = 4 + Math.floor(rnd() * 3), flip = rnd() < .5; let a = flip ? x : x + rnd() * w, b = flip ? y + rnd() * h : y; const ex = flip ? x + w * (.45 + rnd() * .5) : x + rnd() * w, ey = flip ? y + rnd() * h : y + h * (.45 + rnd() * .5); for (let i = 0; i <= n; i++) pts.push([a + (ex - a) * i / n + (i % n ? (rnd() - .5) * S * .22 : 0), b + (ey - b) * i / n + (i % n ? (rnd() - .5) * S * .22 : 0)]);
    const line = (dx, dy, c, lw) => { q.strokeStyle = c; q.lineWidth = lw; q.lineJoin = 'round'; q.beginPath(); pts.forEach((p, i) => (i ? q.lineTo(p[0] + dx, p[1] + dy) : q.moveTo(p[0] + dx, p[1] + dy))); q.stroke(); }; const e = Math.max(.6, S * .014); line(e, e, 'rgba(255,232,200,.13)', e); line(0, 0, 'rgba(8,4,2,.62)', e * 1.25);
  }
  // the slabs of one piece of the floor, eight squares by eight: every joint lies on a line of the grid, and no two pieces are laid the same
  function slabs(q, px, py, S, age, wanted) {
    const A = AGE[age] || AGE.A, n = PIECE, rnd = dice('slabs ' + age + px + ',' + py), own = new Uint8Array(n * n), J = Math.max(.6, S * .022);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (own[y * n + x]) continue; const free = (w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (x + i >= n || y + j >= n || own[(y + j) * n + x + i]) return false; return true; };
      const z = rnd(), want = A.plates ? [[2, 2]] : z < A.big * .55 ? [[2, 2], [2, 1], [1, 2]] : z < A.big ? [[2, 1], [1, 2]] : z < A.big + .16 ? [[1, 2], [2, 1]] : [], s = want.find(w => free(w[0], w[1])) || [1, 1]; let here = false; for (let j = 0; j < s[1]; j++) for (let i = 0; i < s[0]; i++) { own[(y + j) * n + x + i] = 1; if (wanted(px * n + x + i, py * n + y + j)) here = true; }
      const own2 = dice('slab ' + (px * n + x) + ',' + (py * n + y)); if (!here) continue; const rnd2 = own2, ax = x * S + J, ay = y * S + J, pw = s[0] * S - 2 * J, ph = s[1] * S - 2 * J; stone(q, light, ax, ay, pw, ph, S, S * A.r * (.6 + rnd2() * .8), rnd2, A.tone);
      if (A.plates) { q.fillStyle = 'rgba(8,10,14,.55)'; [[.12, .12], [.88, .12], [.12, .88], [.88, .88]].forEach(p => { q.beginPath(); q.arc(ax + pw * p[0], ay + ph * p[1], S * .035, 0, TAU); q.fill(); }); if (rnd2() < .3) { q.fillStyle = 'rgba(120,190,210,.10)'; q.fillRect(ax + pw * .2, ay + ph * .49, pw * .6, Math.max(1, S * .02)); } }
      else { if (rnd2() < .17) { q.save(); q.beginPath(); q.rect(ax, ay, pw, ph); q.clip(); crack(q, ax, ay, pw, ph, S, rnd2); q.restore(); } if (rnd2() < .22) { q.fillStyle = 'rgba(10,6,4,.55)'; q.beginPath(); q.arc(rnd2() < .5 ? ax : ax + pw, rnd2() < .5 ? ay : ay + ph, S * (.05 + rnd2() * .07), 0, TAU); q.fill(); }
        for (let i = 0; i < 3; i++) if (rnd2() < .4) { q.fillStyle = rnd2() < .5 ? 'rgba(8,5,3,.30)' : 'rgba(255,236,208,.10)'; q.beginPath(); q.arc(ax + rnd2() * pw, ay + rnd2() * ph, S * (.008 + rnd2() * .018), 0, TAU); q.fill(); } } }
  }

  // ---------------------------------------------------------------- the model: what lies where, worked out once
  function ground(m) {                                              // m: { key, board, cols, rows, age, whole, picture, rooms: [{ x, y, w, h, light }], cells, ends, doors, stairs, gates }; key changes with every change, board only when it is another place
    if (model && model.key === m.key) return false;
    if (model && o.fade && !o.still) { old = sheet(canvas.width, canvas.height); old.getContext('2d').drawImage(canvas, 0, 0); oldT = root.performance.now(); }
    const other = !model || model.board !== m.board; model = m; version++; bare.clear(); if (other) pieces.clear(); const cell = new Set(m.cells.map(c => c[0] + ',' + c[1])), dusk = new Set((m.ends || []).map(c => c[0] + ',' + c[1])), rooms = m.rooms, inRoom = (x, y) => rooms.some(r => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h), real = (x, y) => cell.has(x + ',' + y) || inRoom(x, y), floor = (x, y) => real(x, y) || dusk.has(x + ',' + y), blocks = [], shade = [];
    const run = (x, y, n, side) => {                                // a stretch of wall, cut into blocks
      const rnd = dice('wall ' + x + ',' + y + side), flat = side === 'n' || side === 's'; let a = 0; const from = floorEnd(x, y, side, -1) ? (flat ? -CAP : -FACE) : 0, to = n + (flat && floorEnd(x + n - 1, y, side, 1) ? CAP : 0); a = from;
      while (a < to - .02) { let l = Math.min(to - a, .8 + rnd() * .75); if (to - a - l < .45) l = to - a; const id = rnd();
        if (side === 'n') { blocks.push({ x: x + a, y: y - FACE - CAP, w: l, h: CAP, id }); } else if (side === 's') blocks.push({ x: x + a, y: y + 1, w: l, h: CAP, id }); else if (side === 'w') blocks.push({ x: x - CAP, y: y + a, w: CAP, h: l, id }); else blocks.push({ x: x + 1, y: y + a, w: CAP, h: l, id }); a += l; }
      if (side === 'n') for (let c = 0; c < 2; c++) { let b = 0; const r2 = dice('face ' + x + ',' + y + c); while (b < n - .02) { let l = Math.min(n - b, (c ? .5 : .35) + r2() * .6); if (n - b - l < .3) l = n - b; blocks.push({ x: x + b, y: y - FACE + c * FACE / 2, w: l, h: FACE / 2, id: r2(), face: c + 1 }); b += l; } }
      shade.push({ x, y, n, side });
    };
    // does the wall end in a corner of its own there, so that a block must close it?
    const floorEnd = (x, y, side, way) => { const flat = side === 'n' || side === 's', s = SIDE[side], ax = flat ? x + way : x, ay = flat ? y : y + way; return !floor(ax, ay) && !floor(ax + s[0], ay + s[1]); };
    for (const r of rooms) for (const side of ['n', 's', 'w', 'e']) { const flat = side === 'n' || side === 's', len = flat ? r.w : r.h, s = SIDE[side]; let st = -1; for (let i = 0; i <= len; i++) { const x = flat ? r.x + i : side === 'w' ? r.x : r.x + r.w - 1, y = flat ? (side === 'n' ? r.y : r.y + r.h - 1) : r.y + i, w = i < len && !floor(x + s[0], y + s[1]); if (w && st < 0) st = i; if (!w && st >= 0) { run(flat ? r.x + st : x, flat ? y : r.y + st, i - st, side); st = -1; } } }
    for (const c of m.cells) for (const side of ['n', 's', 'w', 'e']) { const s = SIDE[side]; if (!floor(c[0] + s[0], c[1] + s[1])) run(c[0], c[1], 1, side); }
    const order = b => (b.face ? 0 : 1); blocks.sort((p, q) => order(p) - order(q)); m.blocks = blocks; m.shade = shade; m.lamps = []; m.floor = real; m.dusk = [];
    for (const k of m.ends || []) for (const side of ['n', 's', 'w', 'e']) { const s = SIDE[side]; if (real(k[0] + s[0], k[1] + s[1])) m.dusk.push({ x: k[0], y: k[1], side }); }
    if (m.whole && !m.picture) for (const r of rooms) for (let i = 0, n = Math.max(1, Math.round(r.w / 7)); i < n; i++) m.lamps.push({ x: r.x + r.w * (i + .5) / n, y: r.y - FACE * .62, room: r, power: .9 });
    if (!m.whole) for (const r of rooms) { const n = r.light >= 2 ? 2 : r.light === 1 ? 1 : 0, rnd = dice('lamp ' + r.x + ',' + r.y); for (let i = 0; i < n; i++) { let x = n === 2 ? r.x + r.w * (i ? .78 : .22) : r.x + r.w * (.3 + rnd() * .4), g2 = 0; while (g2++ < 6 && floor(Math.floor(x), r.y - 1)) x += 1.2; if (x < r.x + r.w - .3) m.lamps.push({ x, y: r.y - FACE * .62, room: r, power: r.light >= 2 ? 1 : .62 }); } }
    again(); return true;
  }

  // the rock around it all, the same everywhere
  const ROCKS = 5.2; function rock(z, ox, oy) { g.fillStyle = '#100c09'; g.fillRect(0, 0, W, H); if (!rockTex) return; const t = ROCKS * z; for (let i = Math.floor(-ox / t); i * t + ox < W; i++) for (let j = Math.floor(-oy / t); j * t + oy < H; j++) g.drawImage(rockTex, i * t + ox, j * t + oy, t + 1, t + 1); }
  const emptyPiece = (px, py) => { const x0 = px * PIECE - 2, y0 = py * PIECE - 2, x1 = x0 + PIECE + 4, y1 = y0 + PIECE + 4, near = (x, y, w, h) => x < x1 && y < y1 && x + w > x0 && y + h > y0; return !model.rooms.some(r => near(r.x, r.y, r.w, r.h)) && !model.cells.some(c => near(c[0], c[1], 1, 1)); };

  // ---------------------------------------------------------------- one piece of the ground, eight squares by eight
  function piece(px, py, S) {
    const m = model, A = AGE[m.age] || AGE.A, c = sheet(PIECE * S, PIECE * S), q = c.getContext('2d'), X0 = px * PIECE, Y0 = py * PIECE, X1 = X0 + PIECE, Y1 = Y0 + PIECE, X = x => (x - X0) * S, Y = y => (y - Y0) * S, hits = (x, y, w, h) => x < X1 && y < Y1 && x + w > X0 && y + h > Y0;
    // the walls stand out of the rock: first their shadow, then the blocks
    q.fillStyle = 'rgba(0,0,0,.20)'; for (const k of [.62, .44, .28]) for (const r of m.shade) { const flat = r.side === 'n' || r.side === 's', x = r.side === 'w' ? r.x - CAP - k : r.side === 'e' ? r.x + 1 : r.x - CAP - k, y = r.side === 'n' ? r.y - FACE - CAP - k : r.side === 's' ? r.y + 1 : r.y - k, w = flat ? r.n + 2 * (CAP + k) : CAP + k, h = flat ? (r.side === 'n' ? FACE : 0) + CAP + k : r.n + 2 * k; if (hits(x, y, w, h)) { round(q, X(x), Y(y), w * S, h * S, k * S * .7); q.fill(); } }
    for (const b of m.blocks) { if (!hits(b.x, b.y, b.w, b.h)) continue; const J = Math.max(.5, S * .012), rnd = dice(b.id); q.fillStyle = '#0b0705'; q.fillRect(X(b.x) - J, Y(b.y) - J, b.w * S + 2 * J, b.h * S + 2 * J); stone(q, wallTex, X(b.x) + J, Y(b.y) + J, b.w * S - 2 * J, b.h * S - 2 * J, S, S * .045, rnd, A.wall, b.face ? .30 : .14);
      if (b.face) { q.fillStyle = 'rgba(6,3,2,' + (b.face === 1 ? .34 : .52) + ')'; q.fillRect(X(b.x), Y(b.y), b.w * S, b.h * S); } }
    // the floor
    const pic = m.whole && m.picture;
    const rooms = m.rooms.filter(r => hits(r.x, r.y, r.w, r.h)), cells = m.cells.filter(k => hits(k[0], k[1], 1, 1));
    if (!pic && rooms.length + cells.length) { q.save(); q.beginPath(); rooms.forEach(r => q.rect(X(r.x), Y(r.y), r.w * S, r.h * S)); cells.forEach(k => q.rect(X(k[0]), Y(k[1]), S, S)); q.clip(); q.fillStyle = '#120d09'; q.fillRect(0, 0, c.width, c.height); slabs(q, px, py, S, m.age, m.floor); q.restore(); }
    for (const k of cells) { q.fillStyle = 'rgba(6,3,2,.34)'; q.fillRect(X(k[0]), Y(k[1]), S, S); }
    for (const r of rooms) { if (pic) { q.drawImage(pic, X(r.x), Y(r.y), r.w * S, r.h * S); continue; }
      if (!m.whole) { const d = r.light >= 2 ? .02 : r.light === 1 ? .16 : .36; q.fillStyle = r.light ? 'rgba(12,7,3,' + d + ')' : 'rgba(8,8,16,' + d + ')'; q.fillRect(X(r.x), Y(r.y), r.w * S, r.h * S); } }
    // the shadow that a wall throws on the floor
    const strip = (x, y, w, h, x2, y2, a) => { if (!hits(x, y, w, h)) return; const l = q.createLinearGradient(X(x2 < 0 ? x + w : x), Y(y2 < 0 ? y + h : y), X(x2 > 0 ? x + w : x), Y(y2 > 0 ? y + h : y)); l.addColorStop(0, 'rgba(4,2,1,' + a + ')'); l.addColorStop(.45, 'rgba(4,2,1,' + (a * .36).toFixed(3) + ')'); l.addColorStop(1, 'rgba(4,2,1,0)'); q.fillStyle = l; q.fillRect(X(x), Y(y), w * S, h * S); };
    const soft = pic ? .6 : 1; for (const r of m.shade) { if (r.side === 'n') strip(r.x, r.y, r.n, .95, 0, 1, .74 * soft); else if (r.side === 'w') strip(r.x, r.y, .75, r.n, 1, 0, .56 * soft); else if (r.side === 'e') strip(r.x + 1 - .5, r.y, .5, r.n, -1, 0, .40 * soft); else strip(r.x, r.y + 1 - .4, r.n, .4, 0, -1, .30 * soft); }
    // a corridor or a door that leads to where nobody has been: the floor ends in the dark
    for (const d of m.dusk) { const s = SIDE[d.side], x = d.x + s[0], y = d.y + s[1]; if (!hits(Math.min(d.x, x) - 1, Math.min(d.y, y) - 1, 4, 4)) continue; q.fillStyle = '#050302'; const e = .34; q.fillRect(X(d.x + (s[0] ? (s[0] > 0 ? 1 - e : 0) : 0)), Y(d.y + (s[1] ? (s[1] > 0 ? 1 - e : 0) : 0)), (s[0] ? e : 1) * S, (s[1] ? e : 1) * S);
      const l = q.createLinearGradient(X(s[0] < 0 ? x + 1 : x), Y(s[1] < 0 ? y + 1 : y), X(s[0] > 0 ? x + 1 : x), Y(s[1] > 0 ? y + 1 : y)); l.addColorStop(0, 'rgba(5,3,2,1)'); l.addColorStop(.35, 'rgba(5,3,2,.72)'); l.addColorStop(1, 'rgba(5,3,2,0)'); q.fillStyle = l; q.fillRect(X(x), Y(y), S, S); }
    // a bare floor is not lit the same everywhere
    if (m.whole && !pic) { const r = m.rooms[0], cx = X(r.x + r.w / 2), cy = Y(r.y + r.h * .42), R = Math.max(r.w, r.h) * .72 * S, f = q.createRadialGradient(cx, cy, R * .25, cx, cy, R); f.addColorStop(0, 'rgba(8,4,2,0)'); f.addColorStop(.6, 'rgba(8,4,2,.22)'); f.addColorStop(1, 'rgba(6,3,2,.58)'); q.fillStyle = f; q.save(); q.beginPath(); q.rect(X(r.x), Y(r.y), r.w * S, r.h * S); q.clip(); q.fillRect(0, 0, c.width, c.height); q.restore(); }
    // light: the lamps of the rooms, and the day that falls through the way in
    q.save(); q.globalCompositeOperation = 'lighter';
    for (const l of m.lamps) { const R = 4.6 * (.7 + .3 * l.power); if (!hits(l.x - R, l.y - R, 2 * R, 2 * R)) continue; q.save(); q.beginPath(); q.rect(X(l.room.x), Y(l.room.y - FACE - CAP), l.room.w * S, (l.room.h + FACE + CAP) * S); q.clip(); const f = q.createRadialGradient(X(l.x), Y(l.y), 0, X(l.x), Y(l.y + .3), R * S), cold = m.age === 'C'; f.addColorStop(0, cold ? 'rgba(150,205,235,' + .42 * l.power + ')' : 'rgba(255,176,88,' + .50 * l.power + ')'); f.addColorStop(.22, cold ? 'rgba(100,160,200,' + .20 * l.power + ')' : 'rgba(236,128,48,' + .24 * l.power + ')'); f.addColorStop(1, 'rgba(180,80,20,0)'); q.fillStyle = f; q.fillRect(X(l.x - R), Y(l.y - R), 2 * R * S, 2 * R * S); q.restore(); }
    for (const t of m.gates) { if (!hits(t.x - 3, t.y - 2, 7, 8)) continue; const x = X(t.x + .5), y = Y(t.y), f = q.createRadialGradient(x, y, 0, x, y, S * 4.8); f.addColorStop(0, 'rgba(150,176,214,.105)'); f.addColorStop(.35, 'rgba(116,142,186,.042)'); f.addColorStop(1, 'rgba(90,120,170,0)'); q.fillStyle = f; for (let i = 0; i < 7; i++) { const k = i / 6, a = .5 - .16 * k, e = .9 + 1.9 * (1 - k); q.beginPath(); q.moveTo(X(t.x + .5 - a), Y(t.y)); q.lineTo(X(t.x + .5 + a), Y(t.y)); q.lineTo(X(t.x + .5 + e), Y(t.y + 5)); q.lineTo(X(t.x + .5 - e), Y(t.y + 5)); q.closePath(); q.fill(); } }
    q.restore();
    for (const l of m.lamps) if (hits(l.x - .3, l.y - .4, .6, .8)) lamp(q, X(l.x), Y(l.y), S, m.age === 'C', l.power);
    for (const t of m.gates) if (hits(t.x - .5, t.y - 1.2, 2, 1.4)) gate(q, X(t.x), Y(t.y), S);
    for (const t of m.stairs) if (hits(t.x, t.y, 2, 1)) stairs(q, X(t.x), Y(t.y), S, t.down);
    for (const d of m.doors) if (hits(d.x - 1, d.y - 1, 3, 3)) door(q, X(d.x), Y(d.y), S, d, m.age);
    return c;
  }
  function lamp(q, x, y, S, cold, p) {
    if (cold) { q.fillStyle = 'rgba(210,238,250,.95)'; round(q, x - S * .16, y - S * .035, S * .32, S * .07, S * .03); q.fill(); return; }
    q.fillStyle = '#1a0f07'; round(q, x - S * .035, y - S * .02, S * .07, S * .20, S * .02); q.fill(); const f = q.createRadialGradient(x, y - S * .04, 0, x, y - S * .06, S * .15); f.addColorStop(0, 'rgba(255,246,214,1)'); f.addColorStop(.4, 'rgba(255,190,96,.95)'); f.addColorStop(1, 'rgba(226,96,20,0)'); q.fillStyle = f; q.beginPath(); q.moveTo(x, y - S * .24 * (.8 + .2 * p)); q.quadraticCurveTo(x + S * .13, y - S * .04, x, y + S * .05); q.quadraticCurveTo(x - S * .13, y - S * .04, x, y - S * .24 * (.8 + .2 * p)); q.fill();
  }
  // the way in: an opening in the north wall, and steps that go up into the light
  function gate(q, x, y, S) {
    q.fillStyle = '#0a0705'; q.fillRect(x, y - S * (FACE + CAP), S, S * (FACE + CAP)); const n = 4; for (let i = 0; i < n; i++) { const h = S * (FACE + CAP) / n, v = 74 + i * 34; q.fillStyle = 'rgb(' + Math.round(v * .86) + ',' + Math.round(v * .93) + ',' + Math.round(v * 1.08) + ')'; q.fillRect(x + S * .06, y - h * (i + 1), S * .88, h * .84); }
    const l = q.createLinearGradient(x, y - S, x, y); l.addColorStop(0, 'rgba(196,216,246,.60)'); l.addColorStop(1, 'rgba(120,150,200,0)'); q.fillStyle = l; q.fillRect(x, y - S * (FACE + CAP), S, S * (FACE + CAP));
  }
  function stairs(q, x, y, S, down) {
    const n = 6, w = 2 * S, h = S; q.fillStyle = '#080503'; q.fillRect(x + S * .06, y + S * .08, w - S * .12, h - S * .16); for (let i = 0; i < n; i++) { const k = down ? 1 - i / n : (i + 1) / n, v = Math.round(26 + 112 * (down ? k * .8 : k)); q.fillStyle = 'rgb(' + v + ',' + Math.round(v * .87) + ',' + Math.round(v * .72) + ')'; const sx = x + S * .1 + i * (w - S * .2) / n; q.fillRect(sx, y + S * .12, (w - S * .2) / n - Math.max(1, S * .03), h - S * .24); q.fillStyle = 'rgba(255,236,204,' + (.10 + .16 * k).toFixed(2) + ')'; q.fillRect(sx, y + S * .12, Math.max(1, S * .025), h - S * .24); }
    q.strokeStyle = 'rgba(6,3,2,.9)'; q.lineWidth = Math.max(1, S * .045); q.strokeRect(x + S * .08, y + S * .1, w - S * .16, h - S * .2);
  }
  // a door seen from above: two posts, a leaf of planks with iron, and for the World Master the sign of what holds it
  function door(q, x, y, S, d, age) {
    q.save(); const s = d.side, turn = s === 'n' ? 0 : s === 's' ? Math.PI : s === 'w' ? -Math.PI / 2 : Math.PI / 2; q.translate(x + S / 2, y + S / 2); q.rotate(turn); q.translate(-S / 2, -S / 2);      // from here on the wall is above, and the floor of the room below
    const T = S * .17, y0 = -T * .5; const post = px => { q.fillStyle = '#0a0604'; q.fillRect(px - S * .02, y0 - S * .07, S * .15, T + S * .14); q.fillStyle = age === 'C' ? '#76848c' : '#8d745a'; q.fillRect(px, y0 - S * .05, S * .11, T + S * .10); };
    if (d.kind === 'hidden') {                                       // a piece of wall like any other, with a thin joint round it
      if (!d.open) { q.fillStyle = '#0b0705'; q.fillRect(0, -S * .30, S, S * .30); for (let i = 0; i < 2; i++) stone(q, wallTex, S * (.02 + i * .49), -S * .28, S * .47, S * .26, S, S * .03, dice('hid' + d.x + d.y + i), (AGE[age] || AGE.A).wall); } if (d.found) { q.strokeStyle = 'rgba(244,196,96,.75)'; q.lineWidth = Math.max(1, S * .035); q.setLineDash([S * .1, S * .07]); q.strokeRect(S * .05, -S * .27, S * .9, S * .25); } q.restore(); return; }
    const leaf = (lx, ly, lw) => { q.fillStyle = 'rgba(0,0,0,.55)'; q.fillRect(lx - S * .02, ly + S * .03, lw + S * .04, T + S * .04); const p = q.createLinearGradient(0, ly, 0, ly + T); if (age === 'C') { p.addColorStop(0, '#a9b6bd'); p.addColorStop(.5, '#6f7d86'); p.addColorStop(1, '#414b52'); } else { p.addColorStop(0, '#a4713c'); p.addColorStop(.5, '#7a4d24'); p.addColorStop(1, '#4a2c12'); } q.fillStyle = p; q.fillRect(lx, ly, lw, T); q.strokeStyle = 'rgba(12,6,3,.9)'; q.lineWidth = Math.max(.8, S * .02); q.strokeRect(lx, ly, lw, T);
      if (age !== 'C') { q.fillStyle = 'rgba(14,8,5,.55)'; for (let i = 1; i < 5; i++) q.fillRect(lx + lw * i / 5, ly, Math.max(.6, S * .012), T); } q.fillStyle = age === 'C' ? '#2f3940' : '#2b2623'; q.fillRect(lx + lw * .14, ly - S * .01, S * .06, T + S * .02); q.fillRect(lx + lw * .80, ly - S * .01, S * .06, T + S * .02); };
    if (d.open) { q.save(); q.translate(S * .10, y0 + T / 2); q.rotate(1.22); leaf(0, -T / 2, S * .78); q.restore(); } else leaf(S * .10, y0, S * .80);
    post(0); post(S * .89); q.restore();
    if (d.held && !d.open) { const n = SIDE[s], cx = x + S / 2 + n[0] * S * .5, cy = y + S / 2 + n[1] * S * .5; sign(q, cx, cy, S * .25, d.held); }
  }
  // what holds a door: a lock, two bars, a wedge, a tooth
  function sign(q, x, y, r, kind) {
    q.save(); q.translate(x, y); q.fillStyle = '#130c07'; q.strokeStyle = '#e8bd62'; q.lineWidth = Math.max(1, r * .16); q.beginPath(); q.arc(0, 0, r * .92, 0, TAU); q.fill(); q.stroke(); q.lineCap = 'round'; q.lineJoin = 'round'; q.fillStyle = '#f3dca6'; q.strokeStyle = '#f3dca6'; q.lineWidth = Math.max(1, r * .17);
    if (kind === 'locked') { q.beginPath(); q.arc(0, -r * .14, r * .24, 0, TAU); q.fill(); q.beginPath(); q.moveTo(-r * .10, 0); q.lineTo(r * .10, 0); q.lineTo(r * .19, r * .48); q.lineTo(-r * .19, r * .48); q.closePath(); q.fill(); }
    else if (kind === 'barred') { q.beginPath(); q.moveTo(-r * .5, -r * .2); q.lineTo(r * .5, -r * .2); q.moveTo(-r * .5, r * .2); q.lineTo(r * .5, r * .2); q.stroke(); }
    else if (kind === 'trapped') { q.beginPath(); q.moveTo(0, -r * .5); q.lineTo(r * .48, r * .36); q.lineTo(-r * .48, r * .36); q.closePath(); q.stroke(); }
    else { q.beginPath(); q.moveTo(-r * .42, -r * .24); q.lineTo(r * .42, -r * .24); q.lineTo(0, r * .46); q.closePath(); q.fill(); } q.restore();
  }

  // a lid of stone over a part of the floor
  function lid(x, y, w, h, z) {
    g.save(); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x - 1, y + 2, w + 2, h + 2); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#17110c'; g.fillRect(x, y, w, h); const t = Math.max(120, 5.2 * z); if (dark) for (let i = 0; i * t < w; i++) for (let j = 0; j * t < h; j++) g.drawImage(dark, x + i * t, y + j * t, t + 1, t + 1);
    const l = g.createLinearGradient(x, y, x + w * .3, y + h); l.addColorStop(0, 'rgba(255,226,190,.13)'); l.addColorStop(.5, 'rgba(255,226,190,.02)'); l.addColorStop(1, 'rgba(0,0,0,.34)'); g.fillStyle = l; g.fillRect(x, y, w, h); g.lineWidth = 2; g.strokeStyle = 'rgba(255,226,190,.22)'; g.beginPath(); g.moveTo(x + 1, y + h); g.lineTo(x + 1, y + 1); g.lineTo(x + w, y + 1); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.75)'; g.beginPath(); g.moveTo(x + w - 1, y); g.lineTo(x + w - 1, y + h - 1); g.lineTo(x, y + h - 1); g.stroke(); g.restore();
  }

  // ---------------------------------------------------------------- the canvas: the pieces that are in sight, then the quiet grid
  function size(w, h, ratio) { dpr = ratio; W = w; H = h; const a = Math.max(1, Math.round(w * dpr)), b = Math.max(1, Math.round(h * dpr)); if (canvas.width !== a || canvas.height !== b) { canvas.width = a; canvas.height = b; } }
  function paint(v) {                                                // v: { z: pixels a square, x, y: the square in the middle of the window }
    const t0 = root.performance.now(); g.setTransform(dpr, 0, 0, dpr, 0, 0); const z = v.z, ox = W / 2 - v.x * z, oy = H / 2 - v.y * z; rock(z, ox, oy); if (!model || !ready) return false;
    let k = 0; while (k < SCALES.length - 1 && SCALES[k] < z * dpr * .8) k++; const S = SCALES[k], P = PIECE * z, i0 = Math.floor(-ox / P), j0 = Math.floor(-oy / P), i1 = Math.floor((W - ox) / P), j1 = Math.floor((H - oy) / P), want = []; let late = false; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'medium';
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) want.push([i, j, Math.hypot((i + .5) * P + ox - W / 2, (j + .5) * P + oy - H / 2)]); want.sort((a, b) => a[2] - b[2]); let made = 0;      // one piece at least with every frame, more when there is time
    for (const [i, j] of want) { const id = i + ',' + j; let none = bare.get(id); if (none === undefined) bare.set(id, none = emptyPiece(i, j)); if (none) continue; let c = pieces.get(S + ':' + id); if (!c || c.version !== version) { if (!made || root.performance.now() - t0 < 24 || o.patient) { made++; c = piece(i, j, S); c.version = version; pieces.delete(S + ':' + id); pieces.set(S + ':' + id, c); } else { late = true; if (!c) for (const s2 of SCALES) c = c || pieces.get(s2 + ':' + id); } } else { pieces.delete(S + ':' + id); pieces.set(S + ':' + id, c); }
      if (c) { const x = Math.round((i * P + ox) * dpr) / dpr, y = Math.round((j * P + oy) * dpr) / dpr, x2 = Math.round(((i + 1) * P + ox) * dpr) / dpr, y2 = Math.round(((j + 1) * P + oy) * dpr) / dpr; g.drawImage(c, x, y, x2 - x, y2 - y); } }
    let sum = 0; const all = [...pieces.entries()].reverse(); for (const [key2, c] of all) { sum += c.width * c.height; if (sum > 2.4e7) pieces.delete(key2); }
    if (z >= 9) { g.lineWidth = 1 / dpr; const a = Math.min(.34, .10 + z / 220), line = (r) => { const x0 = r.x * z + ox, y0 = r.y * z + oy, w = r.w * z, h = r.h * z; if (x0 > W || y0 > H || x0 + w < 0 || y0 + h < 0) return; g.beginPath(); for (let i = 1; i < r.w; i++) { const x = Math.round((x0 + i * z) * dpr) / dpr + .5 / dpr; if (x > -1 && x < W + 1) { g.moveTo(x, Math.max(0, y0)); g.lineTo(x, Math.min(H, y0 + h)); } } for (let i = 1; i < r.h; i++) { const y = Math.round((y0 + i * z) * dpr) / dpr + .5 / dpr; if (y > -1 && y < H + 1) { g.moveTo(Math.max(0, x0), y); g.lineTo(Math.min(W, x0 + w), y); } } g.stroke(); };
      g.strokeStyle = 'rgba(6,3,2,' + a.toFixed(3) + ')'; model.rooms.forEach(line); g.save(); g.translate(1 / dpr, 1 / dpr); g.strokeStyle = 'rgba(255,232,198,' + (a * .22).toFixed(3) + ')'; model.rooms.forEach(line); g.restore(); }
    if (old) { const p = (root.performance.now() - oldT) / 900; if (p >= 1) old = null; else { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1 - p * p * (3 - 2 * p); g.drawImage(old, 0, 0, canvas.width, canvas.height); g.globalAlpha = 1; g.setTransform(dpr, 0, 0, dpr, 0, 0); late = true; } }
    if (late) again(); return !late;
  }
  return { ground, paint, size, lid, ctx: g, model: () => model, ready: () => ready, sign: (x, y, r, kind) => sign(g, x, y, r, kind) };
}
root.MAPDRAW3MC = { make, dice };
if (typeof module !== 'undefined' && module.exports) module.exports = root.MAPDRAW3MC;
})(typeof window !== 'undefined' ? window : globalThis);
