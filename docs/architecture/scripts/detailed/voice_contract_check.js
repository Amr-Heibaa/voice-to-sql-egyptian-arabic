// D-49 voice-input static contract checks over the Architecture Master Pack (OpenAPI draft + contract Markdown + edge CSV).
// Static design-document checks only: they do not test an implemented system. Usage: node voice_contract_check.js <packDir> [outJson]
'use strict';
const fs = require('fs'), path = require('path');
const P = path.resolve(process.argv[2]); const OUTJ = process.argv[3];
const rd = f => fs.readFileSync(path.join(P, f), 'utf8');
const res = []; const ok = (name, pass, detail = '') => res.push({ name, pass: !!pass, detail, group: 'D-49 voice contract (static)' });
let d; try { d = JSON.parse(rd('openapi.public.json')); } catch (e) { ok('openapi parses', false, e.message); }
const S = d.components.schemas, props = k => (S[k] && S[k].properties) || {}, req = k => (S[k] && S[k].required) || [];
const ops = []; for (const [p, v] of Object.entries(d.paths)) for (const [m, o] of Object.entries(v)) if (['get', 'post', 'put', 'patch', 'delete'].includes(m)) ops.push({ p, m, o });
const op = (p, m) => (d.paths[p] || {})[m] || {};
const refs = [...JSON.stringify(d).matchAll(/"\$ref":"#\/components\/(\w+)\/([^"]+)"/g)].filter(m => !(d.components[m[1]] || {})[m[2]]);
ok('OpenAPI references resolve', refs.length === 0, refs.slice(0, 3).map(m => m[2]).join(', '));
ok('no new endpoint: 62 operations, 58 paths', ops.length === 62 && Object.keys(d.paths).length === 58, `${ops.length}/${Object.keys(d.paths).length}`);
const voicePaths = Object.keys(d.paths).filter(p => /transcri|audio|voice|speech/i.test(p));
ok('voice routes are only the existing transcribe + transcript read', JSON.stringify(voicePaths.sort()) === JSON.stringify(['/analytics/transcribe', '/analytics/transcripts/{transcript_id}']), voicePaths.join(' '));
// audio admission
const A = S.AudioUpload || {}, AP = props('AudioUpload');
ok('AudioUpload.purpose required, enum ask_data|schema_design|live_change', req('AudioUpload').includes('purpose') && JSON.stringify(AP.purpose && AP.purpose.enum) === '["ask_data","schema_design","live_change"]');
const cond = (k, purpose) => (S[k].allOf || []).find(c => c.if && c.if.properties && c.if.properties.purpose && c.if.properties.purpose.const === purpose);
const ad = cond('AudioUpload', 'ask_data');
ok('AudioUpload ask_data requires workspace_id and may bind an existing request (target_id + target_version)', !!ad && (ad.then.required || []).includes('workspace_id') && !JSON.stringify(ad.then.not || {}).includes('target_id') && !JSON.stringify(ad.then.not || {}).includes('target_version'));
ok('AudioUpload carries proposed_sandbox_domain (schema_design new brief) and expected_schema_version (live_change new request); Transcript records both', !!AP.proposed_sandbox_domain && !!AP.expected_schema_version && !!props('Transcript').proposed_sandbox_domain && !!props('Transcript').expected_schema_version);
const sd = cond('AudioUpload', 'schema_design'), lc = cond('AudioUpload', 'live_change');
ok('AudioUpload schema_design: new brief needs exactly one of workspace_id / proposed_sandbox_domain; a target forbids both', !!sd && /oneOf/.test(JSON.stringify(sd.then.else || {})) && /proposed_sandbox_domain/.test(JSON.stringify(sd.then.else || {})) && /workspace_id/.test(JSON.stringify(sd.then.then || {})) && /proposed_sandbox_domain/.test(JSON.stringify(sd.then.then || {})));
ok('AudioUpload live_change: new request requires expected_schema_version; a target forbids it; no workspace', !!lc && (((lc.then.else || {}).required) || []).includes('expected_schema_version') && /expected_schema_version/.test(JSON.stringify(lc.then.then || {})) && /workspace_id/.test(JSON.stringify(lc.then.not || {})));
ok('AudioUpload target_id and target_version required together', A.dependentRequired && JSON.stringify(A.dependentRequired.target_id) === '["target_version"]' && JSON.stringify(A.dependentRequired.target_version) === '["target_id"]');
ok('AudioUpload has no client-supplied actor, role, session or authorization field', !Object.keys(AP).some(k => /actor|user|role|level|session|auth|permission/i.test(k)), Object.keys(AP).join(','));
ok('AudioUpload rejects unknown fields', A.additionalProperties === false);
const T = op('/analytics/transcribe', 'post'), TD = T.description || '';
ok('transcribe: multipart only, Idempotency-Key required', JSON.stringify(Object.keys((T.requestBody || {}).content || {})) === '["multipart/form-data"]' && (T.parameters || []).some(p => p.name === 'Idempotency-Key' && p.required));
ok('transcribe: authorization of purpose/workspace/target BEFORE audio admission and ASR', T['x-access-policy'] === 'purpose' && /BEFORE audio admission and ASR/.test(TD) && /purpose/.test(TD) && /target/.test(TD));
ok('transcribe: local ASR only, temporary audio deleted', /local ASR only/i.test(TD) && /delete temporary audio/i.test(TD));
ok('transcribe: declares 401/403/404/409/413/429', ['401', '403', '404', '409', '413', '429'].every(c => (T.responses || {})[c]));
// transcript state
const TP = props('Transcript');
ok('Transcript bound to purpose, target, version, expiry and state', ['purpose', 'target_id', 'target_version', 'version', 'expires_at', 'state'].every(k => TP[k]) && ['purpose', 'version', 'state', 'expires_at'].every(k => req('Transcript').includes(k)));
ok('Transcript.state is DRAFT|CONSUMED|EXPIRED', JSON.stringify(TP.state && TP.state.enum) === '["DRAFT","CONSUMED","EXPIRED"]');
ok('transcript read: owner + same session + bound purpose, else concealed 404', /same session/.test(op('/analytics/transcripts/{transcript_id}', 'get').description || '') && /404/.test(op('/analytics/transcripts/{transcript_id}', 'get').description || ''));
// consumers
const GROUP = JSON.stringify({ transcript_id: ['transcript_version', 'confirmed'], transcript_version: ['transcript_id', 'confirmed'], confirmed: ['transcript_id', 'transcript_version'] });
const CONS = { AskVoice: '/analytics/ask', Refine: '/analytics/requests/{request_id}/refine', Clarify: '/analytics/requests/{request_id}/clarify', SchemaBrief: '/schema-proposals', SchemaRevision: '/schema-proposals/{proposal_id}/versions', ChangeRequest: '/admin/live-db/operations', ChangeClarify: '/admin/live-db/operations/{operation_id}/clarify' };
const TAIL = { '/analytics/ask': /transcript workspace must equal workspace_id/, '/analytics/requests/{request_id}/refine': /transcript target must be this parent request and its expected_version/, '/schema-proposals': /workspace or sandbox domain must equal/, '/admin/live-db/operations': /expected_schema_version must equal/ };
for (const k of Object.keys(CONS)) {
  const p = props(k), all = JSON.stringify(S[k]);
  const condOk = k === 'AskVoice' ? ['transcript_id', 'transcript_version', 'confirmed'].every(x => req(k).includes(x)) : JSON.stringify(S[k].dependentRequired) === GROUP && (k !== 'Refine' || (all.includes('"else":{"not":{"anyOf"') && all.includes('"then":{"required":["transcript_id","transcript_version","confirmed"]}')));
  ok(`${k} accepts a confirmed transcript (id + version + confirmed=true, a complete group)`, p.transcript_id && p.transcript_version && p.confirmed && p.confirmed.const === true && condOk);
}
const tailBad = Object.entries(TAIL).filter(([pth, re]) => !re.test(op(pth, 'post').description || '')).map(([pth]) => pth);
ok('consuming operations state their context binding (workspace, sandbox, parent request, expected schema version)', tailBad.length === 0, tailBad.join(' '));
const reuse = Object.values(CONS).concat(['/schema-proposals/{proposal_id}/clarify']).filter(pth => { const s = op(pth, 'post').description || ''; return !(/consumes the transcript once/.test(s) && /409/.test(s) && /404/.test(s) && /actor and session/.test(s) && /all-or-nothing/.test(s) && /re-authorized/.test(s)); });
ok('every consuming operation: single use, stale/consumed 409, cross-context 404, same actor and session', reuse.length === 0, reuse.join(' '));
ok('Schema/Live clarifications and revisions bind the transcript to this object and version', ['/schema-proposals/{proposal_id}/clarify', '/schema-proposals/{proposal_id}/versions', '/admin/live-db/operations/{operation_id}/clarify'].every(pth => /target must be this (proposal|operation) and expected version/.test(op(pth, 'post').description || '')));
// separation
const GATES = ['Confirm', 'Publish', 'SchemaReview', 'Execute'].filter(k => S[k]);
const mixed1 = GATES.filter(k => Object.keys(props(k)).some(x => /transcript/.test(x)));
ok('approval / publication / mutation-confirmation DTOs carry no transcript fields', GATES.length === 4 && mixed1.length === 0, mixed1.join(','));
const mixed2 = Object.keys(CONS).filter(k => Object.keys(props(k)).some(x => /operation_hash|step_up|content_hash|decision/.test(x)));
ok('transcript-consuming DTOs carry no approval / step-up / operation-hash fields', mixed2.length === 0, mixed2.join(','));
ok('Confirm still requires operation_hash + step_up_id + confirmed', ['operation_hash', 'step_up_id', 'confirmed'].every(x => req('Confirm').includes(x)));
ok('live change: transcript confirmation explicitly not operation confirmation', /NOT the operation confirmation/.test(op('/admin/live-db/operations', 'post').description || ''));
// Markdown contracts
const API = rd('API_CONTRACTS.md'), IF = rd('INTERFACE_CONTRACTS.md'), LC = rd('REQUEST_LIFECYCLES.md'), AC = rd('ACCESS_AND_DATA_POLICY.md');
const vr = (API.match(/- \*\*Voice input everywhere \(D-49\)[^\n]*/) || [''])[0];
const need = ['Authorization before audio admission and ASR', 'Binding', 'Editable confirmation', 'Single use', '409', '404', 'Retention', 'D-47.1', 'Separation', 'never the Live Database Management first or second confirmation', 'no new endpoint'];
const miss = need.filter(x => !vr.toLowerCase().includes(x.toLowerCase()));
ok('API_CONTRACTS voice rule covers authorization, binding, confirmation, reuse, retention and separation', miss.length === 0, miss.join(', '));
ok('API_CONTRACTS audio limits unchanged (120 s, 20 MB, local only)', /<=120s and <=20 MB/.test(API) && /local only/.test(API));
ok('INTERFACE_CONTRACTS defines VoiceBinding and single-use consume_confirmed', /`VoiceBinding`/.test(IF) && /consume_confirmed/.test(IF) && /succeeds once/.test(IF));
ok('INTERFACE_CONTRACTS I06 / I08 / I12 reference the D-49 ASR edges', /\| I06 \|[^\n]*E66/.test(IF) && /\| I08 \|[^\n]*E67/.test(IF) && /\| I12 \|[^\n]*E21\/E66\/E67/.test(IF));
ok('REQUEST_LIFECYCLES defines the transcript state machine and order', /## Voice input transcripts \(D-49/.test(LC) && /`DRAFT -> CONSUMED \| EXPIRED`/.test(LC) && /authorize actor, purpose, workspace and target\/version \(I01\) → admit audio/.test(LC));
ok('ACCESS_AND_DATA_POLICY: Schema Design and Live DB rows allow spoken input (D-49)', /\| Schema Design \|[^\n]*spoken \(D-49\)/.test(AC) && /\| Live DB Management \|[^\n]*spoken \(D-49\)/.test(AC));
const INCL = ['API_CONTRACTS.md', 'INTERFACE_CONTRACTS.md', 'REQUEST_LIFECYCLES.md', 'ACCESS_AND_DATA_POLICY.md', 'SECURITY_ARCHITECTURE.md', 'COMPONENT_CATALOG.md', 'WORKER_OUTBOX_CONTRACT.md', 'WORKER_AUDIT_RECOVERY_SECURITY.md'];
const stale = INCL.flatMap(f => (rd(f).match(/text-only|typed only|text only design|Schema Design text only|no voice input/gi) || []).map(m => `${f}: ${m}`));
ok('no superseded text-only / typed-only wording in the included contract documents', stale.length === 0, stale.join('; '));
// catalogue
const csv = rd('COMMUNICATION_EDGE_CATALOG.csv').trim().split(/\r?\n/);
const row = id => csv.find(l => l.startsWith(id + ','));
ok('edge catalogue has 67 rows', csv.length - 1 === 67, `${csv.length - 1}`);
ok('E66 schema_design_orchestrator → Local ASR adapter, I12', /^E66,schema_design_orchestrator,Local ASR adapter,Python Protocol,I12,/.test(row('E66') || ''));
ok('E67 live_db_admin → Local ASR adapter, I12', /^E67,live_db_admin,Local ASR adapter,Python Protocol,I12,/.test(row('E67') || ''));

require('./voice_contract_schema.js')(P, (n, p, d = '') => ok(n, p, d));

const fails = res.filter(r => !r.pass).length;
if (OUTJ) fs.writeFileSync(OUTJ, JSON.stringify({ fails, total: res.length, results: res }, null, 1));
for (const r of res) console.log(`${r.pass ? 'PASS' : 'FAIL'}  [${r.group}] ${r.name}${r.detail ? '  [' + r.detail + ']' : ''}`);
console.log(`\nvoice_contract_checks=${res.length} failures=${fails}`);
process.exit(fails ? 1 : 0);
