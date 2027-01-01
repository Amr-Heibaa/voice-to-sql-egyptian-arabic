// Semantic QA rules added in v1.1 (review findings AR-01..AR-06, AR-08). Called by check.js with the parsed XML.
// Each rule reads only the .drawio cells (cq_role, cq_flow, cq_response, cq_aliases, geometry); nothing is imported from model.js.
'use strict';
module.exports = ({ pages, cells, cat, ok, refsOf, zoneOf, chain }) => {
  const S = 'semantic workflow';
  const pg = id => pages.find(p => p.id === id);
  const edgesOf = p => Object.values(p.cells).filter(c => c.edge === '1');
  const role = (p, r) => Object.values(p.cells).filter(c => c.cq_role === r).map(c => c.id);
  const one = (p, r) => role(p, r)[0];
  const stands = (p, name) => Object.values(p.cells).filter(c => c.vertex === '1' && (c.cq_refs || '').split('|').map(x => x.replace(/&amp;/g, '&')).includes(name)).map(c => c.id);
  // reachability over every drawn edge on the page (local flows, catalogue edges, responses), optionally avoiding cells
  const reach = (p, from, to, avoid = []) => {
    const E = edgesOf(p), seen = new Set(from), q = [...from], tgt = new Set(to), av = new Set(avoid);
    while (q.length) { const x = q.shift(); for (const e of E) if (e.source === x && !seen.has(e.target) && !av.has(e.target)) { if (tgt.has(e.target)) return true; seen.add(e.target); q.push(e.target); } }
    return false;
  };
  const has = (p, a, b, f = () => true) => edgesOf(p).some(e => e.source === a && e.target === b && f(e));
  const outs = (p, a) => edgesOf(p).filter(e => e.source === a);

  // ---------- AR-01 page 03: Answer-only guarded execution
  const p3 = pg('p03');
  const sql = one(p3, 'sql'), res = one(p3, 'result'), gate = one(p3, 'answer_gate'), c10 = stands(p3, 'safe_sql_gateway');
  ok('AR-01 SQL proposal reaches a result only through C10 (no shortcut)', !!(sql && res) && !reach(p3, [sql], [res], c10), '', S);
  ok('AR-01 SQL proposal leaves only via E28 to C10', !!sql && outs(p3, sql).every(e => e.cq_edge === 'E28' && c10.includes(e.target)) && outs(p3, sql).length === 1, outs(p3, sql || '').map(e => e.id).join(' '), S);
  ok('AR-01 confirmed q_ar reaches SQL only through the Answer-only gate', !!gate && !reach(p3, role(p3, 'q_ar'), [sql], [gate]), '', S);
  ok('AR-01 gate requires Answer permit and q_en', !!gate && edgesOf(p3).some(e => e.target === gate && role(p3, 'answer').includes(e.source)) && edgesOf(p3).some(e => e.target === gate && role(p3, 'q_en').includes(e.source)), '', S);
  ok('AR-01 Abstain never reaches the gate, SQL or C10; Clarify only via a fresh resolver decision', !role(p3, 'abstain').some(x => reach(p3, [x], [gate, sql, ...c10])) && !reach(p3, role(p3, 'clarify'), [gate, sql, ...c10], role(p3, 'decide')), '', S);
  ok('AR-01 Clarify loops to the same BIR, unresolved → Abstain', has(p3, one(p3, 'clarify'), one(p3, 'bir')) && has(p3, one(p3, 'clarify'), one(p3, 'abstain')), '', S);
  const typed = edgesOf(p3).filter(e => e.cq_flow === 'typed'), voice = edgesOf(p3).filter(e => e.cq_flow === 'voice');
  ok('AR-01 typed input skips ASR and the editable draft', typed.length > 0 && typed.every(e => e.source === one(p3, 'input') && e.target === one(p3, 'q_ar')), typed.map(e => `${e.id}->${e.target}`).join(' '), S);
  ok('AR-01 voice path: input → editable draft → confirmed q_ar', voice.some(e => e.source === one(p3, 'input') && e.target === one(p3, 'draft')) && voice.some(e => e.source === one(p3, 'draft') && e.target === one(p3, 'q_ar')), '', S);
  const resp = Object.values(cells).filter(c => c.cq_response);
  ok('AR-01 every response arrow returns over its catalogue edge (no new route)', resp.length > 0 && resp.every(r => Object.values(cells).some(c => c.page === r.page && c.cq_edge === r.cq_response && c.target === r.source && c.source && reach(pg(r.page), [c.source], [r.target]))), resp.map(r => r.id).join(' '), S);

  // ---------- AR-02 page 04: revalidation, review branches, separate publication
  const p4 = pg('p04'), val = one(p4, 'validate');
  ok('AR-02 direct Admin edit and new versions reach submit only through validation', !!val && !reach(p4, [...role(p4, 'edit'), ...role(p4, 'version')], role(p4, 'submit'), [val]), '', S);
  ok('AR-02 Admin edit is revalidated (edit → validation)', has(p4, one(p4, 'edit'), val), '', S);
  ok('AR-02 validation branches pass → VALIDATED_DRAFT, fail → stays DRAFT; invalid cannot submit', has(p4, val, one(p4, 'validated')) && has(p4, val, one(p4, 'invalid')) && !reach(p4, role(p4, 'invalid'), role(p4, 'submit')), '', S);
  const rev = one(p4, 'review');
  ok('AR-02 review has separate approve / request-changes / reject branches', ['approve', 'request_changes', 'reject'].every(r => has(p4, rev, one(p4, r))), '', S);
  ok('AR-02 publication reachable only after Approve; never from reject / request changes', !reach(p4, [rev], role(p4, 'publish'), role(p4, 'approve')) && !reach(p4, [...role(p4, 'reject'), ...role(p4, 'request_changes')], role(p4, 'publish')), '', S);

  // ---------- AR-04 page 05: conditional second confirmation, worker lifecycle
  const p5 = pg('p05'), c1 = one(p5, 'confirm1'), c2 = one(p5, 'confirm2'), bk = one(p5, 'backup');
  ok('AR-04 execution request only after the verified recovery artifact', !reach(p5, [c1], role(p5, 'execreq'), [bk]), '', S);
  ok('AR-04 second confirmation is a conditional branch (path to backup without it exists)', has(p5, c1, c2) && reach(p5, [c1], [bk], [c2]) && has(p5, c2, bk), '', S);
  const e43 = Object.values(p5.cells).filter(c => c.cq_edge === 'E43');
  ok('AR-04 E43 enters the worker validation entry (mTLS + replay)', e43.length === 1 && e43[0].target === one(p5, 'worker_entry'), e43.map(c => c.target).join(' '), S);
  ok('AR-04 worker reaches commit only through revalidation and the transaction', !reach(p5, role(p5, 'worker_entry'), role(p5, 'commit'), role(p5, 'revalidate')) && !reach(p5, role(p5, 'revalidate'), role(p5, 'commit'), role(p5, 'transaction')), '', S);
  ok('AR-04 rollback and reconciliation drawn distinctly; no automatic retry edge', has(p5, one(p5, 'transaction'), one(p5, 'rollback')) && has(p5, one(p5, 'commit'), one(p5, 'reconcile')) && outs(p5, one(p5, 'rollback')).length === 0 && outs(p5, one(p5, 'reconcile')).length === 0, '', S);
  const insp = stands(p5, 'Live inspection adapter');
  ok('AR-04 fixed inspection stays read-only (inspection → adapter → E40 only)', outs(p5, one(p5, 'inspect')).every(e => e.cq_edge === 'E39') && insp.every(i => outs(p5, i).every(e => e.cq_edge === 'E40')), '', S);

  // ---------- AR-05 page 10: controlled export + independent custody
  const p10 = pg('p10'), relay = stands(p10, 'Outbox Relay'), off = role(p10, 'ckpt_offline');
  ok('AR-05 no direct relay → offline checkpoint edge', !edgesOf(p10).some(e => relay.includes(e.source) && off.includes(e.target)), '', S);
  ok('AR-05 E51 split: relay → protected staging → offline custody', has(p10, relay[0], one(p10, 'ckpt_staging'), e => e.cq_edge === 'E51') && has(p10, one(p10, 'ckpt_staging'), off[0], e => e.cq_edge === 'E51'), '', S);

  // ---------- AR-06 page 09: scoring handoff content, no feedback to generation
  const p9 = pg('p09'), lab = id => (Object.values(p9.cells).find(c => c.cq_edge === id) || {}).label || '';
  ok('AR-06 E63 label names frozen predictions and authorized gold', /prediction/i.test(lab('E63')) && /gold/i.test(lab('E63')), lab('E63'), S);
  ok('AR-06 E64 label names gold, predictions and scoring outputs', /gold/i.test(lab('E64')) && /prediction/i.test(lab('E64')) && /output/i.test(lab('E64')), lab('E64'), S);
  ok('AR-06 no path from evaluation back to generation', !reach(p9, stands(p9, 'Evaluation Runner'), stands(p9, 'Experiment Runner')), '', S);

  // ---------- model / ASR cells hold no execution authority (all pages, local flows included)
  const MODEL = ['Unified LLM provider', 'Local ASR adapter', 'Ollama', 'Speech-to-Text service', 'Gemini Free'];
  const bad = Object.values(cells).filter(e => e.edge === '1' && MODEL.some(m => (cells[e.source].cq_refs || '').split('|').includes(m)) && !['E22', 'E26', 'E27'].includes(e.cq_edge) && !(e.cq_aliases || '').split('|').every(x => ['E22', 'E26', 'E27'].includes(x)));
  ok('model / ASR cells emit only E22 / E26 / E27 (no local or other edges)', bad.length === 0, bad.map(e => e.id).join(' '), S);

  // ---------- AR-03 page-01 aliases: every grouped E-ID's catalogue ends lie inside the alias end cells, in the right zones
  const p1 = pg('p01'), sub = id => Object.values(p1.cells).filter(c => c.vertex === '1' && chain(c).some(x => x.id === id));
  const aliasBad = [];
  for (const a of Object.values(p1.cells).filter(c => c.cq_aliases)) for (const id of a.cq_aliases.split('|')) {
    const r = cat.find(x => x.edge_id === id); if (!r) { aliasBad.push(`${a.id}:${id} unknown`); continue; }
    const sOk = sub(a.source).some(c => refsOf(c).includes(r.source) && (r.source_zone === 'Multiple' || zoneOf(c) === r.source_zone));
    const tOk = sub(a.target).some(c => refsOf(c).includes(r.destination) && zoneOf(c) === r.destination_zone);
    if (!sOk) aliasBad.push(`${a.id}:${id} source "${r.source}" not inside ${a.source}`);
    if (!tOk) aliasBad.push(`${a.id}:${id} destination "${r.destination}" not inside ${a.target}`);
  }
  ok('AR-03 every page-01 alias groups only edges whose source and destination it truly connects', aliasBad.length === 0, aliasBad.join('; '), 'alias semantics');

  // ---------- AR-03 routing: no edge passes through a trust zone unrelated to its endpoints
  const abs = (p, c) => { let x = c.gx, y = c.gy, q = p.cells[c.parent]; while (q && q.vertex === '1') { x += q.gx; y += q.gy; q = p.cells[q.parent]; } return { x, y, w: c.gw, h: c.gh }; };
  const zones = p => Object.values(p.cells).filter(c => c.cq_kind === 'zone');
  const cross = [];
  for (const p of pages) for (const e of edgesOf(p)) {
    const s = p.cells[e.source], t = p.cells[e.target], mine = new Set([...chain(s), ...chain(t)].filter(x => x.cq_kind === 'zone').map(x => x.id));
    const ctr = c => { const r = abs(p, c); return [r.x + r.w / 2, r.y + r.h / 2]; };
    const pts = [e.sp || ctr(s), ...(e.mids || []), e.tp || ctr(t)];
    for (const z of zones(p)) {
      if (mine.has(z.id)) continue;
      const r = abs(p, z), m = 3;
      for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; const x1 = Math.min(a[0], b[0]), x2 = Math.max(a[0], b[0]), y1 = Math.min(a[1], b[1]), y2 = Math.max(a[1], b[1]);
        if (x2 > r.x + m && x1 < r.x + r.w - m && y2 > r.y + m && y1 < r.y + r.h - m) { cross.push(`${e.id} through ${z.cq_zone}`); break; } }
    }
  }
  ok('no edge route passes through a trust zone unrelated to its endpoints', cross.length === 0, cross.join(', '), 'routing semantics');
};
