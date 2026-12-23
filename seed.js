/* 3MC - campaign from a seed, layer 1, slice 1: THE SEED.
   Any text or number is a seed. A draw is NAMED: draw(seed, name, n) = hash(seed + US + name) -> splitmix64 x4 -> xoshiro256**,
   so a named draw never shifts when a table grows or another draw is added. Same numbers as scripts/campaign/seed.gd
   (shared vectors: data/campaign/seed_vectors.json). No network, no model. Pure functions. */
(function (root) {
  const M = (1n << 64n) - 1n;
  const enc = (s) => (typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(s) : Buffer.from(s, 'utf8'));
  function fnv1a64(text) {            // FNV-1a 64 over the UTF-8 bytes
    let h = 0xcbf29ce484222325n;
    for (const b of enc(String(text))) { h ^= BigInt(b); h = (h * 0x100000001b3n) & M; }
    return h;
  }
  function splitmix64(state) {        // returns [next state, output]
    const s = (state + 0x9e3779b97f4a7c15n) & M;
    let z = s;
    z = ((z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n) & M;
    z = ((z ^ (z >> 27n)) * 0x94d049bb133111ebn) & M;
    return [s, z ^ (z >> 31n)];
  }
  const rotl = (x, k) => ((x << BigInt(k)) | (x >> BigInt(64 - k))) & M;
  function stream(seed, name) {      // a xoshiro256** stream for one named draw
    let st = fnv1a64(String(seed) + '\u001f' + String(name)); const s = [];
    for (let i = 0; i < 4; i++) { const r = splitmix64(st); st = r[0]; s.push(r[1]); }
    return {
      next() {
        const out = (rotl((s[1] * 5n) & M, 7) * 9n) & M;
        const t = (s[1] << 17n) & M;
        s[2] ^= s[0]; s[3] ^= s[1]; s[1] ^= s[2]; s[0] ^= s[3]; s[2] ^= t; s[3] = rotl(s[3], 45);
        return out;
      },
      below(n) {                       // 0..n-1, equal odds (rejection on the top 32 bits)
        if (!(n >= 1 && n <= 4294967296)) throw new Error('n out of range');
        const N = BigInt(n), lim = (1n << 32n) - ((1n << 32n) % N);
        for (;;) { const r = this.next() >> 32n; if (r < lim) return Number(r % N); }
      }
    };
  }
  const draw = (seed, name, n) => stream(seed, name).below(n);          // one named roll, equal odds over n
  const pick = (seed, name, list) => list[draw(seed, name, list.length)];
  const dice = (seed, name, sides, count) => { const st = stream(seed, name); const out = []; for (let i = 0; i < (count || 1); i++) out.push(st.below(sides) + 1); return out; };
  const api = { fnv1a64, splitmix64, stream, draw, pick, dice, VERSION: 'seed v1' };
  if (typeof module !== 'undefined') module.exports = api; else root.SEED3MC = api;
})(typeof window !== 'undefined' ? window : globalThis);
