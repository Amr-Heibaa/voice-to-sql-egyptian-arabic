// Negative tests for voice_contract_check.js: one injected contract fault per scratch copy of the pack; the named check must FAIL.
// Usage: node voice_contract_mutate.js <packDir> <scratchDir> [outJson]
'use strict';
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const [PACK, SCR] = process.argv.slice(2, 4).map(p => path.resolve(p)); const OUTJ = process.argv[4];
const J = f => x => { const d = JSON.parse(x['openapi.public.json']); f(d, d.components.schemas); x['openapi.public.json'] = JSON.stringify(d); };
const R = (file, a, b) => x => { if (!x[file].includes(a)) throw new Error(`${file}: "${a}" not found`); x[file] = x[file].replace(a, b); };
const M = [
  ['V01', 'purpose no longer required on audio admission', J((d, S) => { S.AudioUpload.required = ['audio']; }), 'AudioUpload.purpose required'],
  ['V02', 'ask_data audio without workspace binding', J((d, S) => { S.AudioUpload.allOf = S.AudioUpload.allOf.filter(c => c.if.properties.purpose.const !== 'ask_data'); }), 'AudioUpload ask_data requires workspace_id'],
  ['V03', 'target_id accepted without its expected version', J((d, S) => { delete S.AudioUpload.dependentRequired; }), 'AudioUpload target_id and target_version'],
  ['V04', 'client-supplied actor_level on audio upload', J((d, S) => { S.AudioUpload.properties.actor_level = { type: 'string' }; }), 'AudioUpload has no client-supplied'],
  ['V05', 'ASR runs before authorization (description reordered)', J(d => { const o = d.paths['/analytics/transcribe'].post; o.description = o.description.replace('BEFORE audio admission and ASR', 'after ASR'); }), 'transcribe: authorization of purpose'],
  ['V06', 'transcript state loses CONSUMED (no single-use state)', J((d, S) => { S.Transcript.properties.state.enum = ['DRAFT', 'EXPIRED']; }), 'Transcript.state is DRAFT|CONSUMED|EXPIRED'],
  ['V07', 'transcript not bound to a target', J((d, S) => { delete S.Transcript.properties.target_id; }), 'Transcript bound to purpose'],
  ['V08', 'SchemaBrief transcript fields no longer a complete group', J((d, S) => { delete S.SchemaBrief.dependentRequired; }), 'SchemaBrief accepts a confirmed transcript'],
  ['V09', 'ChangeRequest loses confirmed=true', J((d, S) => { delete S.ChangeRequest.properties.confirmed; }), 'ChangeRequest accepts a confirmed transcript'],
  ['V10', 'cross-context reuse no longer rejected on live clarify', J(d => { const o = d.paths['/admin/live-db/operations/{operation_id}/clarify'].post; o.description = o.description.replace('→ 404 (concealed)', 'allowed'); }), 'every consuming operation'],
  ['V11', 'transcript fields added to the live-change Confirm DTO', J((d, S) => { S.Confirm.properties.transcript_id = { type: 'string' }; }), 'approval / publication / mutation-confirmation DTOs'],
  ['V12', 'step_up_id added to ChangeRequest (input confirmation mixed with step-up)', J((d, S) => { S.ChangeRequest.properties.step_up_id = { type: 'string' }; }), 'transcript-consuming DTOs carry no approval'],
  ['V13', 'new dedicated schema transcription endpoint', J(d => { d.paths['/schema-proposals/transcribe'] = d.paths['/analytics/transcribe']; }), 'no new endpoint'],
  ['V14', '"Typed only" restored on POST /schema-proposals', R('API_CONTRACTS.md', '| Typed text or a confirmed `schema_design` transcript (single use);', '| Typed only;'), 'no superseded text-only'],
  ['V15', 'I08 no longer references the E67 ASR edge', R('INTERFACE_CONTRACTS.md', '(D-49, via I12/E67)', '(D-49)'), 'INTERFACE_CONTRACTS I06 / I08 / I12'],
  ['V16', 'lifecycle loses authorization-before-admission order', R('REQUEST_LIFECYCLES.md', 'authorize actor, purpose, workspace and target/version (I01) → admit audio', 'admit audio → authorize actor'), 'REQUEST_LIFECYCLES defines'],
  ['V17', 'E67 catalogue row deleted', x => { x['COMMUNICATION_EDGE_CATALOG.csv'] = x['COMMUNICATION_EDGE_CATALOG.csv'].split(/\r?\n/).filter(l => !l.startsWith('E67,')).join('\n'); }, 'edge catalogue has 67 rows'],
  ['V18', 'E66 interface changed to I13 (LLM)', x => { x['COMMUNICATION_EDGE_CATALOG.csv'] = x['COMMUNICATION_EDGE_CATALOG.csv'].replace(/^(E66,[^,]*,[^,]*,[^,]*,)I12,/m, '$1I13,'); }, 'E66 schema_design_orchestrator'],
  ['V19', 'AudioUpload cannot carry proposed_sandbox_domain (new Schema Design brief)', J((d, S) => { delete S.AudioUpload.properties.proposed_sandbox_domain; }), 'AudioUpload carries proposed_sandbox_domain'],
  ['V20', 'live_change new request no longer needs expected_schema_version', J((d, S) => { const c = S.AudioUpload.allOf.find(x => x.if.properties.purpose.const === 'live_change'); c.then.else = {}; }), 'AudioUpload live_change'],
  ['V21', 'ask_data audio can no longer bind an existing request', J((d, S) => { const c = S.AudioUpload.allOf.find(x => x.if.properties.purpose.const === 'ask_data'); c.then.not = { anyOf: [{ required: ['target_id'] }, { required: ['target_version'] }] }; }), 'AudioUpload ask_data requires workspace_id'],
  ['V22', 'ChangeRequest: transcript_version no longer requires transcript_id', J((d, S) => { S.ChangeRequest.dependentRequired.transcript_version = ['confirmed']; }), 'ChangeRequest accepts a confirmed transcript'],
  ['V23', 'Refine: text mode may carry transcript fields (mixed mode)', J((d, S) => { delete S.Refine.allOf[0].else; }), 'Refine accepts a confirmed transcript'],
  ['V24', 'Refine loses the single-use consumption rule', J(d => { const o = d.paths['/analytics/requests/{request_id}/refine'].post; o.description = o.description.replace('consumes the transcript once', 'reads the transcript'); }), 'every consuming operation: single use'],
  ['V25', 'live change loses re-authorization at consumption', J(d => { const o = d.paths['/admin/live-db/operations'].post; o.description = o.description.replace('re-authorized', 'authorized'); }), 'every consuming operation: single use'],
  ['V26', 'Refine loses its parent-request context binding', J(d => { const o = d.paths['/analytics/requests/{request_id}/refine'].post; o.description = o.description.replace('transcript target must be this parent request and its expected_version', 'transcript target is free'); }), 'consuming operations state their context binding'],
  ['V27', 'component schema no longer valid JSON Schema 2020-12', J((d, S) => { S.Refine.dependentRequired = 'x'; }), 'schema validation: all 75 component schemas pass'],
  ['V28', 'Refine negative fixtures removed', x => { const j = JSON.parse(x['D49_CONTRACT_FIXTURES.json']); j.fixtures = j.fixtures.filter(f => !(f.schema === 'Refine' && !f.valid)); x['D49_CONTRACT_FIXTURES.json'] = JSON.stringify(j); }, 'schema validation: every voice-consuming'],
  ['V29', 'SchemaBrief accepts confirmed=true without transcript_id (fixture now passes)', J((d, S) => { S.SchemaBrief.dependentRequired = { transcript_id: ['transcript_version', 'confirmed'], transcript_version: ['transcript_id', 'confirmed'] }; }), 'schema validation: 39 invalid D-49 fixtures are rejected'],
];
const files = fs.readdirSync(PACK).filter(f => fs.statSync(path.join(PACK, f)).isFile());
const out = [];
for (const [id, desc, f, want] of M) {
  const x = Object.fromEntries(files.map(n => [n, fs.readFileSync(path.join(PACK, n), 'utf8')])); const before = JSON.stringify(x); f(x);
  if (JSON.stringify(x) === before) throw new Error(id + ': mutation changed nothing');
  const dir = path.join(SCR, id); fs.mkdirSync(dir, { recursive: true }); for (const [n, s] of Object.entries(x)) fs.writeFileSync(path.join(dir, n), s);
  spawnSync(process.execPath, [path.join(__dirname, 'voice_contract_check.js'), dir, path.join(dir, '_r.json')], { encoding: 'utf8' });
  const r = JSON.parse(fs.readFileSync(path.join(dir, '_r.json'), 'utf8')); const failed = r.results.filter(z => !z.pass).map(z => z.name);
  const caught = failed.some(n => n.startsWith(want)); out.push({ id, mutation: desc, expected_failing_check: want, caught, failures: failed.length });
  console.log(`${caught ? 'CAUGHT' : 'MISSED'}  ${id}  ${desc}  → ${failed.length} failing check(s)`);
}
if (OUTJ) fs.writeFileSync(OUTJ, JSON.stringify(out, null, 1));
const missed = out.filter(z => !z.caught).length; console.log(`\nvoice_contract_mutations=${out.length} caught=${out.length - missed} missed=${missed}`); process.exit(missed ? 1 : 0);
