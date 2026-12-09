// Negative tests: inject one known fault per scratch copy of the .drawio, run check.js, and require the named check to FAIL.
// Usage: node mutate.js <outDir> <edgeCatalog.csv> <decisionSourceDir> <scratchDir>
'use strict';
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const [OUT, CSV, DECSRC, SCR] = process.argv.slice(2).map(p => path.resolve(p));
const FILE = process.env.CQ_DRAWIO || 'ClearQuery_Architecture_v1.1.2.drawio';
const WORK = process.env.CQ_WORK ? path.resolve(process.env.CQ_WORK) : path.join(OUT, '_work');
const base = fs.readFileSync(path.join(OUT, FILE), 'utf8');

const addEdge = (x, pid, id, src, dst) => {
  const i = x.indexOf(`<diagram id="${pid}"`), j = x.indexOf('</root>', i);
  return x.slice(0, j) + `<UserObject id="${pid}_${id}" label="" cq_edge_kind="local"><mxCell style="" edge="1" parent="${pid}_1" source="${pid}_${src}" target="${pid}_${dst}"><mxGeometry relative="1" as="geometry"/></mxCell></UserObject>\n` + x.slice(j);
};
const cellRe = id => new RegExp(`<UserObject id="${id}"[\\s\\S]*?</UserObject>`);
const edit = (x, id, f) => { const m = x.match(cellRe(id)); if (!m) throw new Error('no cell ' + id); return x.replace(m[0], f(m[0])); };
const del = (x, id) => x.replace(cellRe(id), '');
const retarget = (x, id, t) => edit(x, id, s => s.replace(/target="[^"]+"/, `target="${t}"`));

const M = [
  ['M01', 'AR-01', 'SQL proposal → result shortcut re-added', x => addEdge(x, 'p03', 'MUT', 's_sql', 's_res'), 'AR-01 SQL proposal reaches a result only through C10'],
  ['M02', 'AR-01', 'Clarify → SQL gate without a new decision', x => addEdge(x, 'p03', 'MUT', 's_cla', 'gate'), 'AR-01 Abstain never reaches the gate'],
  ['M03', 'AR-01', 'typed input routed into the editable speech draft', x => retarget(x, 'p03_L2t', 'p03_s_draft'), 'AR-01 typed input skips ASR'],
  ['M04', 'AR-01', 'model output fed straight into C10', x => addEdge(x, 'p03', 'MUT', 'llm', 'c10'), 'model / ASR cells emit only'],
  ['M05', 'AR-02', 'direct Admin edit bypasses revalidation', x => retarget(x, 'p04_L6', 'p04_a_erd'), 'AR-02 direct Admin edit and new versions reach submit only through validation'],
  ['M06', 'AR-02', 'review → publication without Approve', x => addEdge(x, 'p04', 'MUT', 'r_rev', 'r_pub'), 'AR-02 publication reachable only after Approve'],
  ['M07', 'AR-03', 'E49 (relay → Mongo audit) grouped under the PostgreSQL alias', x => edit(x, 'p01_A15', s => s.replace('cq_aliases="', 'cq_aliases="E49|')), 'AR-03 every page-01 alias'],
  ['M08', 'AR-03', 'alias route bent through an unrelated trust zone', x => edit(x, 'p01_A11', s => s.replace(/<Array as="points">[\s\S]*?<\/Array>/, '').replace('</mxGeometry>', '<Array as="points"><mxPoint x="2100" y="600"/></Array></mxGeometry>')), 'no edge route passes through a trust zone'],
  ['M09', 'AR-04', 'second confirmation made unconditional (bypass branch removed)', x => del(x, 'p05_L6n'), 'AR-04 second confirmation is a conditional branch'],
  ['M10', 'AR-04', 'E43 ends on the worker group, not the validation entry', x => retarget(x, 'p05_E43', 'p05_wg'), 'AR-04 E43 enters the worker validation entry'],
  ['M11', 'AR-04', 'automatic retry after uncertain commit', x => addEdge(x, 'p05', 'MUT', 'w5b', 'w3'), 'AR-04 rollback and reconciliation drawn distinctly'],
  ['M12', 'AR-05', 'relay writes straight to offline checkpoint storage', x => del(retarget(x, 'p10_E51a', 'p10_ckpt'), 'p10_E51b'), 'AR-05 no direct relay → offline checkpoint edge'],
  ['M13', 'AR-06', 'E63 label reduced to predictions_ref', x => edit(x, 'p09_E63', s => s.replace(/label="[^"]*"/, 'label="E63 · predictions_ref"')), 'AR-06 E63 label names'],
  ['M14', 'v1.0', 'E02 source moved to the wrong node', x => edit(x, 'p07_E02', s => s.replace(/source="[^"]+"/, 'source="p07_api"')), '67/67 edges drawn on primary page'],
  ['M15', 'v1.0', 'E59 deleted', x => del(x, 'p10_E59'), '67/67 edges drawn on primary page'],
  // v1.1.2: D-49 voice input (E66 / E67)
  ['M16', 'D-49', 'E66 (C04 → ASR) deleted', x => del(x, 'p04_E66'), 'D-49 E66 drawn on p04'],
  ['M17', 'D-49', 'E67 retargeted from the ASR adapter to the LLM provider', x => retarget(x, 'p05_E67', 'p05_llm'), 'D-49 E67 drawn on p05'],
  ['M18', 'D-49', 'superseded "text-only design" wording restored on C04', x => edit(x, 'p04_c04g', s => s.replace('typed or spoken brief (D-49)', 'text-only design')), 'D-49 no superseded text-only'],
  ['M19', 'D-49', 'E66 removed from the page-01 ASR alias', x => edit(x, 'p01_A07', s => s.replace('cq_aliases="E21|E66|E67"', 'cq_aliases="E21|E67"')), 'D-49 page-01 ASR alias groups'],
  ['M20', 'D-49', 'ASR output wired straight to Schema publication', x => addEdge(x, 'p04', 'MUT', 'asr', 'r_pub'), 'model / ASR cells emit only'],
  ['M21', 'D-49', 'Live change request no longer authorized before ASR', x => edit(x, 'p05_l_req', s => s.replace('before any ASR or model call', 'before any model call')), 'D-49 p05 change request'],
];

const out = [];
for (const [id, ar, desc, f, want] of M) {
  const dir = path.join(SCR, id); fs.mkdirSync(path.join(dir, '_work'), { recursive: true });
  const mutated = f(base); if (mutated === base) throw new Error(id + ': mutation changed nothing');
  fs.writeFileSync(path.join(dir, FILE), mutated);
  spawnSync(process.execPath, [path.join(__dirname, 'check.js'), dir, CSV, DECSRC], { encoding: 'utf8', env: { ...process.env, CQ_WORK: path.join(dir, '_work') } });
  const r = JSON.parse(fs.readFileSync(path.join(dir, '_work', 'check_results.json'), 'utf8'));
  const failed = r.results.filter(x => x.pass === false).map(x => x.name);
  const caught = failed.some(n => n.startsWith(want));
  out.push({ id, finding: ar, mutation: desc, expected_failing_check: want, caught, failures: failed.length, coverage: r.covered });
  console.log(`${caught ? 'CAUGHT' : 'MISSED'}  ${id} ${ar}  ${desc}  → ${failed.length} failing check(s), coverage ${r.covered}/67`);
}
fs.mkdirSync(WORK, { recursive: true });
fs.writeFileSync(path.join(WORK, 'mutation_results.json'), JSON.stringify(out, null, 1));
const missed = out.filter(x => !x.caught).length;
console.log(`\nmutations=${out.length} caught=${out.length - missed} missed=${missed}`);
process.exit(missed ? 1 : 0);
