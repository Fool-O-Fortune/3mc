/* 3MC - the look of every page: puts the windows into the wall (two beside the page on a wide screen, a row of arches above it on a narrow one)
   and hands them to sky.js. Nothing of the page itself is touched; without this file the page is whole, only without windows. */
(function () {
  'use strict';
  var me = document.currentScript, base = me && me.src ? me.src.replace(/[^/]*$/, '') : '', wide = matchMedia('(min-width: 1100px)'), tower = null, root = document.documentElement;
  function el(cls, parent) { var d = document.createElement('div'); d.className = cls; if (parent) parent.appendChild(d); return d; }
  function opening(cls, kind) { var w = el(cls, tower); el('t3-glow', w); var v = el('t3-view', w); el('t3-frame', w); el('t3-light', w); return { box: v, kind: kind }; }
  function build() {
    if (tower) tower.remove(); if (window.SKY3MC) SKY3MC.detach();
    tower = document.createElement('div'); tower.className = 't3-tower'; tower.setAttribute('aria-hidden', 'true'); el('t3-fire', tower);
    tower.views = wide.matches ? [opening('t3-win t3-left', 'north'), opening('t3-win t3-right', 'south')] : [opening('t3-band', 'band')];
    document.body.insertBefore(tower, document.body.firstChild); join();
  }
  function join() { if (!window.SKY3MC || !tower) return; tower.views.forEach(function (o) { SKY3MC.attach(o.box, o.kind); }); SKY3MC.start(light); }
  function light(st) { root.style.setProperty('--t3-sky', st.light.map(function (v) { return Math.round(Math.min(1, v) * 255); }).join(',')); root.style.setProperty('--t3-power', st.power.toFixed(3)); root.setAttribute('data-sky', st.wx + (st.night ? ' night' : ' day')); }
  function load() { if (window.SKY3MC) return join(); var s = document.createElement('script'); s.src = base + 'sky.js'; s.async = true; s.onload = join; document.head.appendChild(s); }
  // the height of a bar that stays at the top while the tale scrolls under it
  function bar() { var b = document.querySelector('.status, .strip'); if (!b || !window.ResizeObserver) return; new ResizeObserver(function () { var h = b.offsetHeight; if (h) root.style.setProperty('--t3-bar', h + 'px'); }).observe(b); }
  // the way back to the door, in the same corner of every page (the door itself and the creator have their own)
  function home() {
    if (document.body.classList.contains('t3-home') || document.querySelector('.tohome')) return;
    var a = document.createElement('a'); a.className = 't3-back'; a.href = base + 'index.html'; a.title = 'Home';
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V10.5a7 7 0 0 1 14 0V21M12 3.6V21M3 21h18M9.6 13.2v1.4M14.4 13.2v1.4"/></svg><span>Home</span>';
    document.body.insertBefore(a, document.body.firstChild);
  }
  function go() { build(); bar(); home(); if (!window.SKY3MC) load(); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  if (wide.addEventListener) wide.addEventListener('change', build); else if (wide.addListener) wide.addListener(build);
})();
