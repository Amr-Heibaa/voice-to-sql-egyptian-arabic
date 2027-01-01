// Deterministic generator: model.js -> editable draw.io (uncompressed mxGraph XML) + per-page SVG twin + render/QA HTML.
// Usage: node build.js <outDir>
'use strict';
const fs = require('fs'), path = require('path');
// optional: node build.js <outDir> <model.js> <drawioName>  (default: the ten-page engineering model)
const { P, TITLE, FONTS = {} } = require(process.argv[3] ? require('path').resolve(process.argv[3]) : './model');
const NAME = process.argv[4] || 'ClearQuery_System_Architecture_Academic_v1.4.0';
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const WORK = process.env.CQ_WORK ? path.resolve(process.env.CQ_WORK) : path.join(OUT, '_work');
for (const d of [WORK, path.join(OUT, 'svg')]) fs.mkdirSync(d, { recursive: true });

const G = 10, M = 10, BEND = 5, FONT = 'Arial, Helvetica, sans-serif', EFS = FONTS.edge || 19, MINF = FONTS.min || 19;
const TF = n => Math.max(n.fs || 17, 21), DF = n => Math.max((n.fs || 17) - 3, MINF);
const NAVY = '#1B2F5B', TXT = '#14233F';
const ST = {
  actor: ['#FFFFFF', NAVY, 2], ui: ['#EAF1FB', '#1F3A68', 1.5], app: ['#EAF1FB', '#1F3A68', 1.5], mod: ['#D6E4F5', NAVY, 2.25],
  stage: ['#FFFFFF', '#4A6493', 1.5], inf: ['#F1ECFA', '#5B3E96', 1.75], db: ['#EAF6EE', '#2E6B45', 1.75], priv: ['#FFE9C7', '#A0661A', 2.5],
  ops: ['#FFF6E8', '#A0661A', 1.5], res: ['#E6F3F4', '#2B6E7A', 1.75], ext: ['#F4F4F4', '#6B6B6B', 1.5], note: ['#F7F9FC', '#9AA5B8', 1.25],
  deny: ['#FFF5F5', '#9B2C2C', 1.5], member: ['#FFFFFF', '#9AA5B8', 1.25], legend: ['#FFFFFF', '#9AA5B8', 1.25], title: ['none', 'none', 0],
  zone: ['none', NAVY, 2], group: ['#F7F9FC', '#7A8BA8', 1.5],
};
const TONE = { ok: ['#EAF6EE', '#2E6B45'], warn: ['#FFF4E0', '#A0661A'], gray: ['#F2F2F2', '#6B6B6B'] };
const isCont = n => n.kind === 'zone' || n.kind === 'group';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wbr = s => esc(s).replace(/_/g, '_<wbr/>');

// ---------- labels (identical HTML for draw.io and SVG twin)
function legendHtml() {
  const line = (st, extra = '') => `<span style="display:inline-block;width:44px;vertical-align:middle;border-top:${st}"></span>${extra}`;
  const sw = (f, s, t) => `<span style="display:inline-block;width:16px;height:12px;vertical-align:middle;background:${f};border:1.5px solid ${s}"></span> ${t}`;
  return `<div style="text-align:left;font-size:19px;line-height:1.45;color:${TXT}"><b style="font-size:21px">Legend</b><br/>` +
    `${line(`3px solid ${NAVY}`, '▶')} catalogue edge Exx (directed; ID from the edge catalogue)<br/>` +
    `${line(`2px dashed ${NAVY}`, '▷')} optional / conditional external call (off by default)<br/>` +
    `${line('2px dotted #5A6B85', '▷')} local in-process flow or state step (not a route)<br/>` +
    `<span style="display:inline-block;width:40px;height:12px;vertical-align:middle;border:2px dashed ${NAVY}"></span> trust zone TB-xx &#160; ⊘ prohibited path (no route drawn)<br/>` +
    `${sw('#D6E4F5', NAVY, 'canonical module')} &#160;${sw('#EAF1FB', '#1F3A68', 'application')} &#160;${sw('#F1ECFA', '#5B3E96', 'inference')} &#160;${sw('#EAF6EE', '#2E6B45', 'data')}<br/>` +
    `${sw('#FFE9C7', '#A0661A', 'privileged / operations')} &#160;${sw('#E6F3F4', '#2B6E7A', 'research')} &#160;${sw('#F4F4F4', '#6B6B6B', 'external')}</div>`;
}
function legendCompact() {
  const line = st => `<span style="display:inline-block;width:40px;vertical-align:middle;border-top:${st}"></span>`;
  const sw = (f, s, t) => `<span style="display:inline-block;width:14px;height:11px;vertical-align:middle;background:${f};border:1.5px solid ${s}"></span> ${t}`;
  return `<div style="text-align:left;font-size:19px;line-height:1.4;color:${TXT}"><b>Legend</b> &#160; ${line(`3px solid ${NAVY}`)}▶ catalogue edge Exx &#160; ${line(`2px dashed ${NAVY}`)}▷ optional / conditional external call &#160; ${line('2px dotted #5A6B85')}▷ local in-process flow (not a route)<br/>` +
    `<span style="display:inline-block;width:36px;height:11px;vertical-align:middle;border:2px dashed ${NAVY}"></span> trust zone TB-xx (network / process / logical boundary as labelled) &#160; ⊘ prohibited path, never drawn as an arrow &#160; rounded panel = process or logical grouping<br/>` +
    `${sw('#D6E4F5', NAVY, 'canonical module')} &#160;${sw('#EAF1FB', '#1F3A68', 'application')} &#160;${sw('#F1ECFA', '#5B3E96', 'inference')} &#160;${sw('#EAF6EE', '#2E6B45', 'data')} &#160;${sw('#FFE9C7', '#A0661A', 'privileged / operations')} &#160;${sw('#E6F3F4', '#2B6E7A', 'research')} &#160;${sw('#F4F4F4', '#6B6B6B', 'external')}</div>`;
}
function nodeHtml(p, n) {
  const fs_ = Math.max(n.fs || 17, MINF);
  if (n.kind === 'title' && p.head) return `<div style="text-align:left"><b style="font-size:34px;color:${NAVY}">${esc(p.head[0])}</b><br/><span style="font-size:${MINF}px;color:#4A5873">${esc(p.head[1])}</span></div>`;
  if (n.kind === 'title') return `<div style="text-align:left"><b style="font-size:34px;color:${NAVY}">${esc(p.no)} · ${esc(p.title)}</b><br/><span style="font-size:${MINF}px;color:#4A5873">${esc(TITLE)}${p.w < 2000 ? " — planned target design (CQP-37 v1.1)" : " — CQP-37 Architecture v1.1 · planned target design, not implementation, deployment or test evidence · draft for independent human review"}</span></div>`;
  if (n.kind === 'legend') return p.no === '01' ? legendHtml() : legendCompact();
  if (isCont(n)) return wbr(n.t);
  if (n.kind === 'note' || n.kind === 'deny') {
    const lines = Array.isArray(n.d) ? n.d : [n.d];
    const body = lines.map(l => (n.kind === 'note' ? '• ' : '') + esc(l)).join('<br/>');
    return `<div style="text-align:left;line-height:1.35"><b style="font-size:${fs_ + 2}px">${esc(n.t)}</b><br/><span style="font-size:${fs_}px">${body}</span></div>`;
  }
  return `<b style="font-size:${TF(n)}px">${wbr(n.t)}</b>` + (n.d ? `<br/><span style="font-size:${DF(n)}px">${esc(n.d)}</span>` : '');
}
function wrapLabel(s, max = 34) {
  const out = []; let cur = '';
  for (const w of s.split(' ')) { if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
  if (cur) out.push(cur); return out;
}

// ---------- geometry helpers
const inter = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
const contains = (o, i) => o !== i && i.x >= o.x && i.y >= o.y && i.x + i.w <= o.x + o.w && i.y + i.h <= o.y + o.h;
function segHitsRect(a, b, r) { // axis-aligned segment vs rect (open)
  const x1 = Math.min(a[0], b[0]), x2 = Math.max(a[0], b[0]), y1 = Math.min(a[1], b[1]), y2 = Math.max(a[1], b[1]);
  return x2 > r.x && x1 < r.x + r.w && y2 > r.y && y1 < r.y + r.h;
}
const CFS = FONTS.cont || 20;
const contLabelRect = n => { const w = n.titleW || Math.min(n.w, n.t.length * CFS * 0.6 + 30); return n.tpos === 'br' ? { x: n.x + n.w - w, y: n.y + n.h - 34, w, h: 34 } : { x: n.x, y: n.y, w, h: 34 }; }; // titleW: measured override for long titles (v1.1.1)

// ---------- binary heap
class Heap { constructor() { this.a = []; } push(k, v) { const a = this.a; a.push([k, v]); let i = a.length - 1; while (i) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  pop() { const a = this.a, top = a[0], last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l][0] < a[m][0]) m = l; if (r < a.length && a[r][0] < a[m][0]) m = r; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return top; } get size() { return this.a.length; } }

const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // 0 right,1 down,2 left,3 up
function routePage(p) {
  const byId = Object.fromEntries(p.nodes.map(n => [n.id, n]));
  const cols = p.w / G + 1, rows = p.h / G + 1;
  const usedH = new Map(), usedV = new Map(), ports = new Map();
  const solids = p.nodes.filter(n => !isCont(n));
  const contLabels = p.nodes.filter(isCont).map(n => ({ ...contLabelRect(n), owner: n.id }));
  const order = [...p.edges].sort((a, b) => dist(a) - dist(b));
  // v1.1.1: soft cost for running on (10) or next to (3) a container border, so routes cross borders but never follow them
  const bpen = new Float32Array(cols * rows);
  for (const c of p.nodes.filter(isCont)) for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = i * G, y = j * G, inX = x >= c.x - 10 && x <= c.x + c.w + 10, inY = y >= c.y - 10 && y <= c.y + c.h + 10;
    const dv = inY ? Math.min(Math.abs(x - c.x), Math.abs(x - c.x - c.w)) : 99, dh = inX ? Math.min(Math.abs(y - c.y), Math.abs(y - c.y - c.h)) : 99, d = Math.min(dv, dh);
    if (d === 0) bpen[j * cols + i] += 10; else if (d <= 10) bpen[j * cols + i] += 3;
  }
  function dist(e) { const s = byId[e.src], t = byId[e.dst]; return Math.abs(s.x + s.w / 2 - t.x - t.w / 2) + Math.abs(s.y + s.h / 2 - t.y - t.h / 2); }
  for (const e of order) {
    // v1.4.0: optional fixed route (e.fix) for connectors that start or end inside another box
    if (e.fix) { e.pts = e.fix; for (let i = 1; i < e.pts.length; i++) { const [a, b] = [e.pts[i - 1], e.pts[i]], hz = a[1] === b[1]; for (let k = 0; k <= Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); k += G) (hz ? usedH : usedV).set(hz ? `${Math.min(a[0], b[0]) + k},${a[1]}` : `${a[0]},${Math.min(a[1], b[1]) + k}`, 1); } continue; }
    const S = byId[e.src], T = byId[e.dst];
    if (!S || !T) throw new Error(`${p.id} ${e.id}: unknown endpoint`);
    const obs = solids.filter(n => n !== S && n !== T && !contains(n, S) && !contains(n, T)).map(n => ({ x: n.x - M, y: n.y - M, w: n.w + 2 * M, h: n.h + 2 * M }))
      .concat(contLabels.filter(l => l.owner !== S.id && l.owner !== T.id).map(l => ({ x: l.x - 2, y: l.y - 2, w: l.w + 4, h: l.h + 4 })));
    const zoneChain = N => { const out = []; for (let q = N; q; q = q.parent && byId[q.parent]) if (q.kind === 'zone') out.push(q); return out; };
    const okZ = new Set([...zoneChain(S), ...zoneChain(T)].map(q => q.zid));
    const foreign = p.nodes.filter(q => q.kind === 'zone' && !okZ.has(q.zid) && !contains(q, S) && !contains(q, T));
    const zpen = new Uint8Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = i * G, y = j * G; if (foreign.some(r => x > r.x + 2 && x < r.x + r.w - 2 && y > r.y + 2 && y < r.y + r.h - 2)) zpen[j * cols + i] = 1; }
    const npen = new Uint8Array(cols * rows); // v1.1.1: keep clear of unrelated boxes (points 10 units from a box edge)
    for (const n of solids) if (n !== S && n !== T && n.id !== 'hdr') for (let j = Math.max(0, Math.floor((n.y - 20) / G)); j <= Math.min(rows - 1, Math.ceil((n.y + n.h + 20) / G)); j++) for (let i = Math.max(0, Math.floor((n.x - 20) / G)); i <= Math.min(cols - 1, Math.ceil((n.x + n.w + 20) / G)); i++) { const x = i * G, y = j * G, near = x >= n.x - 10 && x <= n.x + n.w + 10 && y >= n.y - 10 && y <= n.y + n.h + 10; npen[j * cols + i] = Math.max(npen[j * cols + i], near ? 2 : 1); };
    const blocked = new Uint8Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = i * G, y = j * G; let b = x < 10 || y < 100 || x > p.w - 10 || y > p.h - 10;
      if (!b) for (const r of obs) if (x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h) { b = true; break; }
      if (!b) for (const r of [S, T]) if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) { b = true; break; }
      blocked[j * cols + i] = b ? 1 : 0;
    }
    const gS = new Float64Array(cols * rows * 4).fill(Infinity), prev = new Int32Array(cols * rows * 4).fill(-1), heap = new Heap();
    const hfun = (x, y) => (Math.max(0, T.x - x, x - T.x - T.w) + Math.max(0, T.y - y, y - T.y - T.h)) / G;
    const sides = (R, allowed) => {
      const out = [];
      const add = (x, y, d, off) => { if (!allowed || allowed.includes(d)) out.push([x, y, d, off]); };
      for (let y = R.y + (isCont(R) ? 50 : 20); y <= R.y + R.h - 20; y += G) { add(R.x + R.w, y, 0, Math.abs(y - R.y - R.h / 2)); add(R.x, y, 2, Math.abs(y - R.y - R.h / 2)); }
      const lr = isCont(R) ? contLabelRect(R) : null;
      for (let x = R.x + 20; x <= R.x + R.w - 20; x += G) { add(x, R.y + R.h, 1, Math.abs(x - R.x - R.w / 2)); if (!lr || x > lr.x + lr.w + 10) add(x, R.y, 3, Math.abs(x - R.x - R.w / 2)); }
      return out;
    };
    for (const [x, y, d, off] of sides(S, e.srcSides)) {
      const s = ((y / G) * cols + x / G) * 4 + d; const c = off * 0.004 + (ports.get(`${S.id}:${x},${y}`) ? 30 : 0) + ([-20, -10, 10, 20].some(k => ports.get(`${S.id}:${x + k},${y}`) || ports.get(`${S.id}:${x},${y + k}`)) ? 12 : 0);
      if (c < gS[s]) { gS[s] = c; heap.push(c + hfun(x, y), s); }
    }
    const goalSides = new Map(); for (const [x, y, d] of sides(T, e.dstSides)) goalSides.set(`${x},${y}`, (d + 2) % 4);
    let goal = -1; const goals = new Set(); // v1.1.1: goal test on pop, so the cheapest route wins
    while (heap.size) {
      const [, s] = heap.pop(); if (goals.has(s)) { goal = s; break; } const d = s & 3, pi = s >> 2, x = (pi % cols) * G, y = Math.floor(pi / cols) * G; const gc = gS[s];
      for (let nd = 0; nd < 4; nd++) {
        if (nd === (d + 2) % 4) continue;
        const nx = x + DIRS[nd][0] * G, ny = y + DIRS[nd][1] * G; if (nx < 0 || ny < 0 || nx > p.w || ny > p.h) continue;
        const k = `${nx},${ny}`, ni = (ny / G) * cols + nx / G;
        const isStart = prev[s] === -1 && gS[s] < 1;
        if (isStart && nd !== d) continue; // leave the source perpendicular
        if (goalSides.has(k) && goalSides.get(k) === nd) { const ns = ni * 4 + nd; const c = gc + 1 + (nd !== d ? BEND : 0) + ([-20, -10, 10, 20].some(q => ports.get(`${T.id}:${nx + q},${ny}`) || ports.get(`${T.id}:${nx},${ny + q}`)) ? 12 : 0); if (c < gS[ns]) { gS[ns] = c; prev[ns] = s; heap.push(c, ns); goals.add(ns); } continue; }
        if (blocked[ni]) continue;
        let c = gc + 1 + (nd !== d ? BEND : 0) + (zpen[ni] ? 25 : 0) + bpen[ni] + (npen[ni] === 2 ? 6 : 0); // v1.1.1: 10 units from an unrelated box costs extra
        const horiz = nd % 2 === 0, uh = usedH.get(k), uv = usedV.get(k);
        if (horiz ? uh : uv) c += 40; if (horiz ? uv : uh) c += 120;
        if (horiz ? (usedH.get(`${nx},${ny - G}`) || usedH.get(`${nx},${ny + G}`)) : (usedV.get(`${nx - G},${ny}`) || usedV.get(`${nx + G},${ny}`))) c += 15; // v1.1.1: parallel spacing
        const ns = ni * 4 + nd; if (c < gS[ns]) { gS[ns] = c; prev[ns] = s; heap.push(c + hfun(nx, ny), ns); }
      }
    }
    if (goal < 0) { e.error = 'NO_ROUTE'; e.pts = [[S.x + S.w / 2, S.y + S.h / 2], [T.x + T.w / 2, T.y + T.h / 2]]; continue; }
    const raw = []; for (let s = goal; s !== -1; s = prev[s]) { const pi = s >> 2; raw.push([(pi % cols) * G, Math.floor(pi / cols) * G]); }
    raw.reverse();
    for (let i = 1; i < raw.length; i++) { const [ax, ay] = raw[i - 1], [bx, by] = raw[i]; const m = ay === by ? usedH : usedV; for (const q of [`${ax},${ay}`, `${bx},${by}`]) m.set(q, (m.get(q) || 0) + 1); }
    ports.set(`${S.id}:${raw[0][0]},${raw[0][1]}`, 1); ports.set(`${T.id}:${raw.at(-1)[0]},${raw.at(-1)[1]}`, 1);
    const pts = [raw[0]]; for (let i = 1; i < raw.length - 1; i++) { const a = pts.at(-1), b = raw[i], c = raw[i + 1]; if (!((a[0] === b[0] && b[0] === c[0]) || (a[1] === b[1] && b[1] === c[1]))) pts.push(b); } pts.push(raw.at(-1));
    e.pts = pts;
  }
  placeLabels(p, byId, solids, contLabels);
}

function placeLabels(p, byId, solids, contLabels) {
  const placed = [];
  for (const e of p.edges) {
    if (!e.label) continue;
    // v1.4.0: optional fixed label position (e.labAt); '|' starts a new line
    if (e.labAt) { const [cx, cy] = e.labAt, ls = e.label.split('|'), w = Math.max(...ls.map(l => l.length)) * EFS * 0.5, h = ls.length * EFS * 1.2; let tot = 0, bst = null;
      for (let i = 1; i < e.pts.length; i++) { const [p1, p2] = [e.pts[i - 1], e.pts[i]], L = Math.abs(p1[0] - p2[0]) + Math.abs(p1[1] - p2[1]), qx = Math.min(Math.max(cx, Math.min(p1[0], p2[0])), Math.max(p1[0], p2[0])), qy = Math.min(Math.max(cy, Math.min(p1[1], p2[1])), Math.max(p1[1], p2[1])), dd = Math.abs(cx - qx) + Math.abs(cy - qy), at = tot + Math.abs(qx - p1[0]) + Math.abs(qy - p1[1]); if (!bst || dd < bst.dd) bst = { dd, at, qx, qy }; tot += L; }
      e.lab = { cx, cy, dx: cx - bst.qx, dy: cy - bst.qy, f: bst.at / tot, lines: ls, r: { x: cx - w / 2, y: cy - h / 2, w, h } }; e.lines = ls; placed.push(e.lab.r); continue; }
    const segs = []; let total = 0;
    for (let i = 1; i < e.pts.length; i++) { const a = e.pts[i - 1], b = e.pts[i]; const len = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); segs.push([a, b, total, len]); total += len; }
    let best = null;
    [34, 20, 12].forEach((wm, wi) => {
      const lines = wrapLabel(e.label, wm); const w = Math.max(...lines.map(l => l.length)) * EFS * 0.56 + 10, h = lines.length * EFS * 1.2 + 6;
      for (const [a, b, off, len] of segs) {
        const horiz = a[1] === b[1];
        const offs = horiz ? [[0, 0], [0, -(h / 2 + 5)], [0, h / 2 + 5]] : [[0, 0], [-(w / 2 + 5), 0], [w / 2 + 5, 0]];
        for (const t of [0.5, 0.35, 0.65, 0.2, 0.8]) for (const [dx, dy] of offs) {
          const px = a[0] + (b[0] - a[0]) * t, py = a[1] + (b[1] - a[1]) * t, cx = px + dx, cy = py + dy; const r = { x: cx - w / 2, y: cy - h / 2, w, h };
          let s = 0;
          for (const n of solids) s += inter(r, n) * 1.0;
          for (const l of placed) s += inter(r, l) * 3;
          const rm = { x: r.x - 6, y: r.y - 6, w: r.w + 12, h: r.h + 12 }; for (const l of contLabels) s += inter(rm, l) * 2;
          for (const o of p.edges) if (o !== e && o.pts) for (let i = 1; i < o.pts.length; i++) if (segHitsRect(o.pts[i - 1], o.pts[i], r)) s += 600; else if (segHitsRect(o.pts[i - 1], o.pts[i], rm)) s += 150;
          if (r.x < 10 || r.y < 100 || r.x + w > p.w - 10 || r.y + h > p.h - 10) s += 1e6;
          s += Math.abs(t - 0.5) * 40 - Math.min(len, 300) * 0.2 + wi * 15 + (dx || dy ? 25 : 0);
          if (!best || s < best.s) best = { s, cx, cy, dx, dy, lines, f: total ? (off + len * t) / total : 0.5, r };
        }
      }
    });
    e.lab = best; e.lines = best.lines; placed.push(best.r);
  }
}

// ---------- parents
function assignParents(p) {
  const conts = p.nodes.filter(isCont);
  for (const n of p.nodes) { let par = null; for (const c of conts) if (contains(c, n) && (!par || c.w * c.h < par.w * par.h)) par = c; n.parent = par ? par.id : null; }
  const depth = n => n.parent ? 1 + depth(p.nodes.find(x => x.id === n.parent)) : 0;
  for (const n of p.nodes) n.depth = depth(n);
  for (const n of p.nodes) { let z = null; for (let q = n; q; q = q.parent && p.nodes.find(x => x.id === q.parent)) if (q.kind === 'zone') { z = q.zid; break; } n.zone = n.kind === 'zone' ? n.zid : z; }
}

// ---------- draw.io XML
function styleOf(n) {
  const [f, s, sw] = n.tone ? [...TONE[n.tone], 1.75] : ST[n.kind];
  const base = `html=1;whiteSpace=wrap;fontFamily=Arial;fontColor=${TXT};fillColor=${f};strokeColor=${s};strokeWidth=${sw};`;
  if (n.kind === 'zone') return base + `rounded=0;dashed=1;dashPattern=8 4;verticalAlign=top;align=left;spacingLeft=10;spacingTop=2;fontStyle=1;fontSize=${CFS};fontColor=${NAVY};container=1;collapsible=0;`;
  if (n.kind === 'group') return base + `rounded=1;absoluteArcSize=1;arcSize=10;${n.tpos === 'br' ? 'verticalAlign=bottom;align=right;spacingRight=10;spacingBottom=2;' : 'verticalAlign=top;align=left;spacingLeft=10;spacingTop=2;'}fontStyle=1;fontSize=${CFS};fontColor=${NAVY};container=1;collapsible=0;`;
  if (n.kind === 'title') return base + 'text;strokeColor=none;fillColor=none;align=left;verticalAlign=middle;spacing=0;';
  if (n.kind === 'db' && !n.flat) return base + (n.textH ? 'verticalAlign=top;spacingTop=-8;' : '') + `shape=cylinder3;boundedLbl=1;backgroundOutline=1;size=10;fontSize=${Math.max(n.fs || 17, MINF)};spacing=6;`;
  const left = ['note', 'deny', 'legend'].includes(n.kind);
  return base + `rounded=1;absoluteArcSize=1;arcSize=8;fontSize=${Math.max(n.fs || 17, MINF)};spacing=${left ? 10 : 6};` + (left ? 'align=left;verticalAlign=top;' : 'align=center;verticalAlign=middle;') + (n.kind === 'ext' ? 'dashed=1;dashPattern=6 4;' : '');
}
function edgeStyle(e, S, T) {
  const a = e.pts[0], b = e.pts.at(-1);
  const r = v => Math.round(v * 10000) / 10000;
  const ends = `exitX=${r((a[0] - S.x) / S.w)};exitY=${r((a[1] - S.y) / S.h)};exitDx=0;exitDy=0;exitPerimeter=0;entryX=${r((b[0] - T.x) / T.w)};entryY=${r((b[1] - T.y) / T.h)};entryDx=0;entryDy=0;entryPerimeter=0;`;
  const base = `edgeStyle=none;rounded=0;html=1;fontFamily=Arial;fontSize=${EFS};labelBackgroundColor=#FFFFFF;` + ends;
  if (e.kind === 'local') return base + 'dashed=1;dashPattern=2 4;strokeColor=#5A6B85;strokeWidth=1.75;endArrow=open;endFill=0;endSize=8;fontStyle=2;fontColor=#5A6B85;';
  if (e.kind === 'opt') return base + `dashed=1;dashPattern=10 6;strokeColor=${NAVY};strokeWidth=2;endArrow=open;endFill=0;endSize=10;fontColor=${NAVY};`;
  return base + `strokeColor=${NAVY};strokeWidth=${e.kind === 'alias' ? 2.5 : 2};endArrow=block;endFill=1;endSize=8;fontColor=${NAVY};`;
}
function drawioPage(p) {
  const byId = Object.fromEntries(p.nodes.map(n => [n.id, n]));
  const pid = id => `${p.id}_${id}`;
  const cells = [`<mxCell id="${p.id}_0"/>`, `<mxCell id="${p.id}_1" parent="${p.id}_0"/>`];
  const verts = [...p.nodes].sort((a, b) => a.depth - b.depth || b.w * b.h - a.w * a.h);
  for (const n of verts) {
    const par = n.parent ? byId[n.parent] : null, x = n.x - (par ? par.x : 0), y = n.y - (par ? par.y : 0);
    const attrs = [`cq_kind="${n.kind}"`];
    if (n.cid) attrs.push(`cq_component="${n.cid}"`);
    if (n.zone) attrs.push(`cq_zone="${n.zone}"`);
    if (n.refs) attrs.push(`cq_refs="${esc(n.refs.join('|'))}"`);
    if (n.role) attrs.push(`cq_role="${n.role}"`);
    cells.push(`<UserObject id="${pid(n.id)}" label="${esc(nodeHtml(p, n))}" ${attrs.join(' ')}><mxCell style="${styleOf(n)}" vertex="1" parent="${par ? pid(par.id) : p.id + '_1'}"><mxGeometry x="${x}" y="${y}" width="${n.w}" height="${n.h}" as="geometry"/></mxCell></UserObject>`);
  }
  for (const e of p.edges) {
    const S = byId[e.src], T = byId[e.dst];
    const lbl = e.lines ? e.lines.map(esc).join('<br/>') : '';
    const attrs = [`cq_edge_kind="${e.kind}"`];
    if (e.kind === 'cat' || e.kind === 'opt') attrs.push(`cq_edge="${e.cat || e.id}"`);
    if (e.aliases) attrs.push(`cq_aliases="${e.aliases.join('|')}"`);
    if (e.secondary) attrs.push('cq_secondary="1"');
    if (e.flow) attrs.push(`cq_flow="${e.flow}"`);
    if (e.resp) attrs.push(`cq_response="${e.resp}"`);
    if (e.split) attrs.push(`cq_split="${e.split}"`);
    const mids = e.pts.slice(1, -1).map(([x, y]) => `<mxPoint x="${x}" y="${y}"/>`).join('');
    const lx = e.lab ? Math.round((e.lab.f * 2 - 1) * 10000) / 10000 : 0;
    cells.push(`<UserObject id="${pid(e.id)}" label="${esc(lbl)}" ${attrs.join(' ')}><mxCell style="${edgeStyle(e, S, T)}" edge="1" parent="${p.id}_1" source="${pid(S.id)}" target="${pid(T.id)}"><mxGeometry x="${lx}" relative="1" as="geometry">${e.lab && (e.lab.dx || e.lab.dy) ? `<mxPoint x="${Math.round(e.lab.dx)}" y="${Math.round(e.lab.dy)}" as="offset"/>` : ''}<mxPoint x="${e.pts[0][0]}" y="${e.pts[0][1]}" as="sourcePoint"/><mxPoint x="${e.pts.at(-1)[0]}" y="${e.pts.at(-1)[1]}" as="targetPoint"/>${mids ? `<Array as="points">${mids}</Array>` : ''}</mxGeometry></mxCell></UserObject>`);
  }
  return `  <diagram id="${p.id}" name="${p.no} ${esc(p.title)}">\n    <mxGraphModel dx="1600" dy="900" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${p.w}" pageHeight="${p.h}" background="#FFFFFF" math="0" shadow="0">\n      <root>\n        ${cells.join('\n        ')}\n      </root>\n    </mxGraphModel>\n  </diagram>`;
}

// ---------- SVG twin (same geometry, same HTML labels)
function svgPage(p) {
  const o = [`<svg xmlns="http://www.w3.org/2000/svg" width="${p.w}" height="${p.h}" viewBox="0 0 ${p.w} ${p.h}" font-family="${FONT}">`,
    `<defs><marker id="blk" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${NAVY}"/></marker>` +
    `<marker id="opn" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10" fill="none" stroke="${NAVY}" stroke-width="1.6"/></marker>` +
    `<marker id="opg" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10" fill="none" stroke="#5A6B85" stroke-width="1.6"/></marker></defs>`,
    `<rect width="${p.w}" height="${p.h}" fill="#FFFFFF"/>`];
  const verts = [...p.nodes].sort((a, b) => a.depth - b.depth || b.w * b.h - a.w * a.h);
  const fo = (n, html, cls, pad, align, valign) => `<foreignObject x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}"><div xmlns="http://www.w3.org/1999/xhtml" class="box ${cls}" data-id="${n.id}" style="box-sizing:border-box;width:${n.w}px;height:${n.h}px;padding:${pad};display:flex;align-items:${valign};justify-content:${align};overflow:hidden;font-family:${FONT};color:${TXT};"><div class="in" style="width:100%;text-align:${align === 'center' ? 'center' : 'left'};font-size:${Math.max(n.fs || 17, MINF)}px;line-height:1.2;overflow-wrap:normal">${html}</div></div></foreignObject>`;
  for (const n of verts) {
    const [f, s, sw] = n.tone ? [...TONE[n.tone], 1.75] : ST[n.kind];
    const dash = n.kind === 'zone' ? ' stroke-dasharray="8 4"' : n.kind === 'ext' ? ' stroke-dasharray="6 4"' : '';
    if (n.kind === 'db' && !n.flat) {
      const ry = 10, { x, y, w, h } = n;
      o.push(`<path d="M${x},${y + ry} A${w / 2},${ry} 0 0 1 ${x + w},${y + ry} L${x + w},${y + h - ry} A${w / 2},${ry} 0 0 1 ${x},${y + h - ry} Z" fill="${f}" stroke="${s}" stroke-width="${sw}"/><path d="M${x},${y + ry} A${w / 2},${ry} 0 0 0 ${x + w},${y + ry}" fill="none" stroke="${s}" stroke-width="${sw}"/>`);
      o.push(fo({ ...n, y: n.y + 2 * ry, h: n.textH || n.h - 3 * ry, id: n.id }, nodeHtml(p, n), 'node', '0 6px', 'center', 'center'));
      continue;
    }
    if (n.kind !== 'title') o.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${isCont(n) ? (n.kind === 'group' ? 10 : 0) : 8}" fill="${f}" stroke="${s}" stroke-width="${sw}"${dash}/>`);
    if (isCont(n)) o.push(`<foreignObject x="${n.x}" y="${n.tpos === 'br' ? n.y + n.h - 36 : n.y}" width="${n.w}" height="36"><div xmlns="http://www.w3.org/1999/xhtml" class="box cont" data-id="${n.id}" style="box-sizing:border-box;width:${n.w}px;height:36px;padding:4px 10px;${n.tpos === 'br' ? 'text-align:right;' : ''}overflow:hidden;white-space:nowrap;font-family:${FONT};font-weight:bold;font-size:${CFS}px;color:${NAVY}"><span class="in">${nodeHtml(p, n)}</span></div></foreignObject>`);
    else if (['note', 'deny', 'legend'].includes(n.kind)) o.push(fo(n, nodeHtml(p, n), 'node', '10px', 'flex-start', 'flex-start'));
    else if (n.kind === 'title') o.push(fo(n, nodeHtml(p, n), 'node', '0', 'flex-start', 'center'));
    else o.push(fo(n, nodeHtml(p, n), 'node', '6px', 'center', 'center'));
  }
  for (const e of p.edges) {
    const d = 'M' + e.pts.map(q => q.join(',')).join(' L');
    const st = e.kind === 'local' ? `stroke="#5A6B85" stroke-width="1.75" stroke-dasharray="2 4" marker-end="url(#opg)"` : e.kind === 'opt' ? `stroke="${NAVY}" stroke-width="2" stroke-dasharray="10 6" marker-end="url(#opn)"` : `stroke="${NAVY}" stroke-width="${e.kind === 'alias' ? 2.5 : 2}" marker-end="url(#blk)"`;
    o.push(`<path class="edge" data-id="${e.id}" d="${d}" fill="none" ${st}/>`);
  }
  for (const e of p.edges) if (e.lab) {
    const { cx, cy } = e.lab, col = e.kind === 'local' ? '#5A6B85' : NAVY, LH = Math.ceil(e.lines.length * EFS * 1.25 + 12);
    o.push(`<foreignObject x="${cx - 200}" y="${cy - LH / 2}" width="400" height="${LH}"><div xmlns="http://www.w3.org/1999/xhtml" class="lbox" style="width:400px;height:${LH}px;overflow:hidden;display:flex;align-items:center;justify-content:center;font-family:${FONT}"><span class="elab" data-id="${e.id}" style="background:#FFFFFF;color:${col};font-size:${EFS}px;line-height:1.2;white-space:nowrap;text-align:center;${e.kind === 'local' ? 'font-style:italic;' : ''}">${e.lines.map(esc).join('<br/>')}</span></div></foreignObject>`);
  }
  o.push('</svg>');
  return o.join('\n');
}

// ---------- in-browser QA (runs under headless Chrome --dump-dom)
const QA_JS = `
document.addEventListener('DOMContentLoaded',()=>{const G=window.GEOM,res={overflow:[],labelHitsNode:[],labelHitsLabel:[],labelHitsEdge:[],labelOutOfCanvas:[]};
for(const b of document.querySelectorAll('.box')){const i=b.querySelector('.in');if(!i)continue;const cs=getComputedStyle(b);const ph=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom),pw=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);
 if(b.classList.contains('cont')){if(i.getBoundingClientRect().width>b.clientWidth-pw+1)res.overflow.push(b.dataset.id);continue;}
 if(i.scrollHeight>b.clientHeight-ph+1||i.scrollWidth>i.clientWidth+1)res.overflow.push(b.dataset.id+' h='+i.scrollHeight+'/'+(b.clientHeight-ph)+' w='+i.scrollWidth+'/'+i.clientWidth);}
for(const s of document.querySelectorAll('.elab')){const bx=s.parentElement;if(s.scrollHeight>bx.clientHeight+1||s.getBoundingClientRect().width>bx.clientWidth+1)res.overflow.push('label '+s.dataset.id+' clipped');}
const labs=[...document.querySelectorAll('.elab')].map(s=>{const r=s.getBoundingClientRect();return{id:s.dataset.id,x:r.left,y:r.top,w:r.width,h:r.height}});
const ov=(a,b)=>Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>1&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>1;
const seg=(a,b,r)=>{const x1=Math.min(a[0],b[0]),x2=Math.max(a[0],b[0]),y1=Math.min(a[1],b[1]),y2=Math.max(a[1],b[1]);return x2>r.x+1&&x1<r.x+r.w-1&&y2>r.y+1&&y1<r.y+r.h-1};
for(const l of labs){for(const n of G.solids)if(ov(l,n))res.labelHitsNode.push(l.id+'×'+n.id);
 for(const m of labs)if(m.id<l.id&&ov(l,m))res.labelHitsLabel.push(l.id+'×'+m.id);
 for(const e of G.edges)if(e.id!==l.id)for(let i=1;i<e.pts.length;i++)if(seg(e.pts[i-1],e.pts[i],l)){res.labelHitsEdge.push(l.id+'×'+e.id);break;}
 for(const c of G.contLabels)if(ov(l,c))res.labelHitsNode.push(l.id+'×label:'+c.owner);
 if(l.x<0||l.y<0||l.x+l.w>G.w||l.y+l.h>G.h)res.labelOutOfCanvas.push(l.id);}
const pre=document.createElement('pre');pre.id='qa';pre.style.display='none';pre.textContent=JSON.stringify(res);document.body.appendChild(pre);});`;

// ---------- run
const geomAll = {};
for (const p of P) {
  assignParents(p);
  p.nodes.unshift({ id: 'hdr', kind: 'title', x: 30, y: 20, w: p.w - 60, h: 70, t: '', d: '', depth: 0, parent: null });
  routePage(p);
  const solids = p.nodes.filter(n => !isCont(n)).map(({ id, x, y, w, h }) => ({ id, x, y, w, h }));
  const contLabels = p.nodes.filter(isCont).map(n => ({ ...contLabelRect(n), owner: n.id }));
  geomAll[p.id] = { w: p.w, h: p.h, solids, contLabels, conts: p.nodes.filter(isCont).map(({ id, x, y, w, h }) => ({ id, x, y, w, h })), edges: p.edges.map(e => ({ id: e.id, kind: e.kind, src: e.src, dst: e.dst, pts: e.pts, error: e.error, lab: e.lab && e.lab.r })) };
  const svg = svgPage(p), name = `${p.no.replace(/[^A-Za-z0-9.]+/g, "_")}_${p.title.replace(/&/g, 'and').replace(/[^A-Za-z0-9]+/g, '_').replace(/_$/, '')}`;
  p.file = name;
  fs.writeFileSync(path.join(OUT, 'svg', name + '.svg'), '<?xml version="1.0" encoding="UTF-8"?>\n' + svg);
  fs.writeFileSync(path.join(WORK, name + '.html'), `<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff;overflow:hidden}</style></head><body>${svg}<script>window.GEOM=${JSON.stringify(geomAll[p.id])};${QA_JS}</script></body></html>`);
}
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<mxfile host="ClearQuery-CQP37-generator" agent="scripts/build.js (deterministic)" version="24.0.0" pages="${P.length}">\n${P.map(drawioPage).join('\n')}\n</mxfile>\n`;
fs.writeFileSync(path.join(OUT, NAME + '.drawio'), xml);
fs.writeFileSync(path.join(WORK, 'geometry.json'), JSON.stringify(geomAll));
fs.writeFileSync(path.join(WORK, 'pages.json'), JSON.stringify(P.map(p => ({ id: p.id, no: p.no, title: p.title, file: p.file, w: p.w, h: p.h }))));
// combined print document for the multi-page PDF
fs.writeFileSync(path.join(WORK, 'all.html'), `<!DOCTYPE html><html><head><meta charset="utf-8"><style>@page{size:${P[0].w}px ${P[0].h}px;margin:0}html,body{margin:0;padding:0}.pg{width:${P[0].w}px;height:${P[0].h}px;page-break-after:always;overflow:hidden}</style></head><body>${P.map(p => `<div class="pg">${fs.readFileSync(path.join(OUT, 'svg', p.file + '.svg'), 'utf8').replace(/^<\?xml[^>]*>\n/, '')}</div>`).join('')}</body></html>`);
const errs = P.flatMap(p => p.edges.filter(e => e.error).map(e => `${p.id}:${e.id}:${e.error}`));
console.log(`pages=${P.length} edges=${P.reduce((a, p) => a + p.edges.length, 0)} routeErrors=${errs.length ? errs.join(',') : 0}`);
