// D-49 voice-input diagram checks (v1.1.2). Called by check.js with the parsed XML; reads only the .drawio cells and the catalogue rows.
'use strict';
module.exports = ({ pages, cells, cat, ok, refsOf, text, unesc }) => {
  const G = 'D-49 voice input';
  const pg = id => pages.find(p => p.id === id);
  const edgesOf = p => Object.values(p.cells).filter(c => c.edge === '1');
  const lab = c => text(c && c.label);
  const drawn = (pid, eid, src, dst, re) => edgesOf(pg(pid)).filter(e => e.cq_edge === eid && e.cq_secondary !== '1')
    .some(e => refsOf(cells[e.source]).includes(src) && refsOf(cells[e.target]).includes(dst) && re.test(lab(e)));
  ok('D-49 E66 drawn on p04: schema_design_orchestrator → Local ASR adapter, labelled I12', drawn('p04', 'E66', 'schema_design_orchestrator', 'Local ASR adapter', /E66.*I12/), '', G);
  ok('D-49 E67 drawn on p05: live_db_admin → Local ASR adapter', drawn('p05', 'E67', 'live_db_admin', 'Local ASR adapter', /E67/), '', G);
  for (const id of ['E66', 'E67']) {
    const r = cat.find(x => x.edge_id === id) || {};
    ok(`D-49 catalogue ${id} = I12, TB-03→TB-03, authorize before ASR, local only, traced to D-49`,
      r.interface === 'I12' && r.source_zone === 'TB-03' && r.destination_zone === 'TB-03' && r.destination === 'Local ASR adapter'
      && /Authorize before ASR/.test(r.security_policy || '') && /Local only/i.test(r.guard || '') && /D-49/.test(r.traceability || ''), JSON.stringify([r.interface, r.source_zone, r.destination_zone]), G);
  }
  const e21 = cat.find(x => x.edge_id === 'E21') || {};
  ok('D-49 E66/E67 keep the E21 guard and security policy (same ASR path)', ['E66', 'E67'].every(id => { const r = cat.find(x => x.edge_id === id) || {}; return r.guard === e21.guard && r.security_policy === e21.security_policy && r.protocol === e21.protocol; }), '', G);
  const a07 = Object.values(pg('p01').cells).find(c => (c.cq_aliases || '').split('|').includes('E21'));
  ok('D-49 page-01 ASR alias groups E21, E66 and E67', !!a07 && ['E21', 'E66', 'E67'].every(x => a07.cq_aliases.split('|').includes(x)), a07 ? a07.cq_aliases : 'none', G);
  const asrIn = pid => edgesOf(pg(pid)).filter(e => refsOf(cells[e.target]).includes('Local ASR adapter')).map(e => e.cq_edge);
  ok('D-49 p04/p05 ASR nodes receive only E66 / E67', JSON.stringify(asrIn('p04')) === '["E66"]' && JSON.stringify(asrIn('p05')) === '["E67"]', `${asrIn('p04')} | ${asrIn('p05')}`, G);
  const all = Object.values(cells).map(c => lab(c)).join(' \n ');
  const stale = all.match(/text-only|typed only|typed text only|text only design|no voice input/gi) || [];
  ok('D-49 no superseded text-only Schema Design wording in any page', stale.length === 0, stale.slice(0, 3).join(', '), G);
  const role = (pid, r) => Object.values(pg(pid).cells).find(c => c.cq_role === r);
  ok('D-49 p04 brief stage: typed or spoken with confirmed transcript', /spoken/.test(lab(role('p04', 'brief'))) && /confirmed transcript/.test(lab(role('p04', 'brief'))), lab(role('p04', 'brief')), G);
  ok('D-49 p05 change request: typed or spoken, authorized before any ASR or model call', /spoken/.test(lab(role('p05', 'request'))) && /before any ASR/.test(lab(role('p05', 'request'))), lab(role('p05', 'request')), G);
  const ap = edgesOf(pg('p04')).filter(e => refsOf(cells[e.source]).includes('Local ASR adapter') || refsOf(cells[e.target]).includes('Local ASR adapter')).filter(e => /approval_service/.test(refsOf(cells[e.source]).concat(refsOf(cells[e.target])).join('|')));
  ok('D-49 ASR not connected to approval / publication on p04', ap.length === 0, ap.map(e => e.id).join(' '), G);
};
