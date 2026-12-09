// Logical-connection preservation: compares every edge (page, id, source, target, label, kind) and every vertex label
// between an accepted .drawio and a revised one. Geometry, label line breaks and the page version stamp (v1.1 -> v1.1.1) are ignored. Exit 1 on any difference.
// Usage: node compare_edges.js <old.drawio> <new.drawio>
'use strict';
const fs = require('fs');
const [A, B] = process.argv.slice(2);
const read = f => {
  const x = fs.readFileSync(f, 'utf8').replace(/&lt;br\/&gt;/g, ' ').replace(/CQP-37 Architecture v1\.1\.1 ·/g, 'CQP-37 Architecture v1.1 ·'), E = new Map(), V = new Map();
  for (const m of x.matchAll(/<UserObject ([^>]*)>\s*<mxCell ([^>]*)>/g)) {
    const a = m[1] + ' ' + m[2], g = k => (a.match(new RegExp(`\\b${k}="([^"]*)"`)) || [])[1];
    const id = g('id');
    if (/\bedge="1"/.test(m[2])) E.set(id, [g('source'), g('target'), g('label'), g('cq_edge_kind')].join(' | '));
    else if (/\bvertex="1"/.test(m[2])) V.set(id, g('label'));
  }
  for (const m of x.matchAll(/<mxCell ([^>]*)>/g)) { const a = m[1], id = (a.match(/\bid="([^"]*)"/) || [])[1]; if (/\bedge="1"/.test(a) && !E.has(id)) E.set(id, [(a.match(/\bsource="([^"]*)"/) || [])[1], (a.match(/\btarget="([^"]*)"/) || [])[1], (a.match(/\bvalue="([^"]*)"/) || [])[1]].join(' | ')); }
  return { E, V };
};
const a = read(A), b = read(B); let diff = 0;
for (const [k, M] of [['edge', 'E'], ['vertex', 'V']]) {
  const x = a[M], y = b[M];
  for (const [id, v] of x) if (!y.has(id)) { diff++; console.log(`MISSING ${k} ${id}: ${v}`); } else if (y.get(id) !== v && k === 'edge') { diff++; console.log(`CHANGED ${k} ${id}\n  old: ${v}\n  new: ${y.get(id)}`); }
  for (const id of y.keys()) if (!x.has(id)) { diff++; console.log(`ADDED ${k} ${id}: ${y.get(id)}`); }
  const lab = [...x].filter(([id, v]) => y.has(id) && y.get(id) !== v && k === 'vertex');
  for (const [id, v] of lab) { diff++; console.log(`LABEL ${id}\n  old: ${v}\n  new: ${y.get(id)}`); }
  console.log(`${k}s: old=${x.size} new=${y.size}`);
}
console.log(diff ? `DIFFERENCES ${diff}` : 'IDENTICAL logical content (sources, targets, labels, kinds, vertex labels)');
process.exit(diff ? 1 : 0);
