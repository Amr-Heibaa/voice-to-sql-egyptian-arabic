// Visual routing audit (v1.1.1): measures connector quality from _work/geometry.json (same geometry as the .drawio).
// Usage: node visual_audit.js <outDir> [--json out.json]
// Reports per page: crossings, overlapping connectors, connectors too close (<= 10 units apart), connectors running
// along container borders, connectors through unrelated nodes, arrowheads too close, corner ports, labels too close to
// connectors / container titles, excessive bends and detours.
'use strict';
const fs = require('fs'), path = require('path');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const WORK = process.env.CQ_WORK ? path.resolve(process.env.CQ_WORK) : path.join(OUT, '_work');
const G = JSON.parse(fs.readFileSync(path.join(WORK, 'geometry.json'), 'utf8'));
const segs = e => e.pts.slice(1).map((b, i) => [e.pts[i], b]);
const horiz = ([a, b]) => a[1] === b[1];
const ov = (a1, a2, b1, b2) => Math.min(Math.max(a1, a2), Math.max(b1, b2)) - Math.max(Math.min(a1, a2), Math.min(b1, b2));
const inR = (x, y, r, m = 0) => x > r.x - m && x < r.x + r.w + m && y > r.y - m && y < r.y + r.h + m;
const segHits = ([a, b], r) => { const x1 = Math.min(a[0], b[0]), x2 = Math.max(a[0], b[0]), y1 = Math.min(a[1], b[1]), y2 = Math.max(a[1], b[1]); return x2 > r.x && x1 < r.x + r.w && y2 > r.y && y1 < r.y + r.h; };
const len = e => segs(e).reduce((s, [a, b]) => s + Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]), 0);
const all = {};
for (const [pid, P] of Object.entries(G)) {
  const E = P.edges.filter(e => e.pts && !e.error), R = {}, add = (k, v) => (R[k] = R[k] || []).push(v);
  const conts = P.conts || [], byId = Object.fromEntries([...P.solids, ...conts].map(n => [n.id, n]));
  for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) {
    const A = E[i], B = E[j], shareEnd = A.dst === B.dst || A.src === B.src;
    for (const s of segs(A)) for (const t of segs(B)) {
      if (horiz(s) !== horiz(t)) { // crossing
        const [h, v] = horiz(s) ? [s, t] : [t, s], y = h[0][1], x = v[0][0];
        if (x > Math.min(h[0][0], h[1][0]) && x < Math.max(h[0][0], h[1][0]) && y > Math.min(v[0][1], v[1][1]) && y < Math.max(v[0][1], v[1][1])) add('crossing', `${A.id}×${B.id}`);
      } else {
        const hz = horiz(s), d = hz ? Math.abs(s[0][1] - t[0][1]) : Math.abs(s[0][0] - t[0][0]);
        const o = hz ? ov(s[0][0], s[1][0], t[0][0], t[1][0]) : ov(s[0][1], s[1][1], t[0][1], t[1][1]);
        if (d === 0 && o > 0) add('overlap', `${A.id}=${B.id}`);
        else if (d > 0 && d <= 10 && o > 30 && !shareEnd) add('tooClose', `${A.id}|${B.id} ${d}u×${o}`);
      }
    }
    // arrowheads too close on the same target
    if (A.dst === B.dst) { const a = A.pts.at(-1), b = B.pts.at(-1); if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < 30) add('arrowsClose', `${A.id},${B.id}`); }
  }
  for (const e of E) {
    const S = byId[e.src], T = byId[e.dst];
    for (const s of segs(e)) {
      for (const c of conts) { // running along a container border
        const hz = horiz(s);
        const lines = hz ? [[c.y, c.x, c.x + c.w], [c.y + c.h, c.x, c.x + c.w]] : [[c.x, c.y, c.y + c.h], [c.x + c.w, c.y, c.y + c.h]];
        for (const [k, l1, l2] of lines) { const d = Math.abs((hz ? s[0][1] : s[0][0]) - k), o = ov(hz ? s[0][0] : s[0][1], hz ? s[1][0] : s[1][1], l1, l2); if (d <= 10 && o > 30) add('borderHug', `${e.id}@${c.id} ${d}u×${o}`); }
      }
      for (const n of P.solids) if (n.id !== e.src && n.id !== e.dst && n.id !== 'hdr') { const hz = horiz(s), lines = hz ? [[n.y, n.x, n.x + n.w], [n.y + n.h, n.x, n.x + n.w]] : [[n.x, n.y, n.y + n.h], [n.x + n.w, n.y, n.y + n.h]]; for (const [k, l1, l2] of lines) { const d = Math.abs((hz ? s[0][1] : s[0][0]) - k), o = ov(hz ? s[0][0] : s[0][1], hz ? s[1][0] : s[1][1], l1, l2); if (d <= 10 && o > 40) add('nodeHug', e.id + '@' + n.id); } }
      for (const n of P.solids) if (n.id !== e.src && n.id !== e.dst && n.id !== 'hdr' && segHits(s, n) && !(S && inR(n.x + 1, n.y + 1, S) && inR(n.x + n.w - 1, n.y + n.h - 1, S)) && !(T && inR(n.x + 1, n.y + 1, T) && inR(n.x + n.w - 1, n.y + n.h - 1, T))) add('throughNode', `${e.id}→${n.id}`);
    }
    const bends = e.pts.length - 2; if (bends > 4) add('manyBends', `${e.id}:${bends}`);
    const a = e.pts[0], b = e.pts.at(-1), m = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]), L = len(e);
    if (L > 200 && L > 1.8 * m + 120) add('detour', `${e.id} ${Math.round(L)}/${m}`);
    for (const [pt, N] of [[a, S], [b, T]]) if (N && !conts.includes(N)) { const cx = Math.min(Math.abs(pt[0] - N.x), Math.abs(pt[0] - N.x - N.w)), cy = Math.min(Math.abs(pt[1] - N.y), Math.abs(pt[1] - N.y - N.h)); if (cx < 15 && cy < 15) add('cornerPort', `${e.id}@${N.id}`); }
    if (e.lab) {
      const r = { x: e.lab.x - 6, y: e.lab.y - 6, w: e.lab.w + 12, h: e.lab.h + 12 };
      for (const o of E) if (o !== e && segs(o).some(s => segHits(s, r))) add('labelNearEdge', `${e.id}~${o.id}`);
      for (const c of P.contLabels) if (segHits([[r.x, r.y], [r.x + r.w, r.y + r.h]], { x: c.x, y: c.y, w: c.w, h: c.h }) && r.x < c.x + c.w && r.x + r.w > c.x && r.y < c.y + c.h && r.y + r.h > c.y) add('labelNearTitle', `${e.id}~${c.owner}`);
    }
  }
  for (const k of Object.keys(R)) R[k] = [...new Set(R[k])];
  all[pid] = R;
}
const keys = ['crossing', 'overlap', 'tooClose', 'borderHug', 'throughNode', 'nodeHug', 'arrowsClose', 'cornerPort', 'labelNearEdge', 'labelNearTitle', 'manyBends', 'detour'];
console.log(['page', ...keys].join('\t'));
const tot = Object.fromEntries(keys.map(k => [k, 0]));
for (const [pid, R] of Object.entries(all)) { console.log([pid, ...keys.map(k => (R[k] || []).length)].join('\t')); keys.forEach(k => tot[k] += (R[k] || []).length); }
console.log(['TOTAL', ...keys.map(k => tot[k])].join('\t'));
const j = process.argv.indexOf('--json'); if (j > 0) fs.writeFileSync(process.argv[j + 1], JSON.stringify({ totals: tot, pages: all }, null, 1));
