// ClearQuery CQP-37 architecture model v1.2.0 (D-49 voice input: E66/E67; D-52 architecture designation labels; D-53 Java backend labels) — single source for all ten pages.
// Coordinates are absolute logical units (multiples of 10). refs = CSV endpoint names a node stands for (used by check.js).
'use strict';
const W = 2400, H = 1350;
const TITLE = 'ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic';

// Planned view mapping of the 39 approved directions (ARCHITECTURE_TRACEABILITY.md, "Drawing trace plan").
const DEC = {
  'AD-01': '03,08,09', 'AD-02': '01,02,07', 'AD-03': '01,07,08', 'AD-04': '05,07,08', 'AD-05': '05,10', 'AD-06': '06,10', 'AD-07': '05,10', 'AD-08': '05,06',
  'AD-09': '04,06', 'AD-10': '08,09,10', 'AD-11': '03,06,07', 'AD-12': '07,08', 'AD-13': '07,08,10', 'AD-14': '08,09', 'AD-15': '01-10', 'AD-16': '01-10',
  'CI-01': '01,02', 'CI-02': '02,03', 'CI-03': '02', 'CI-04': '02,03', 'CI-05': '03,08', 'CI-06': '06,08,09,10', 'CI-07': '01-10', 'CI-08': '02,04,05,06',
  'IC-01': '02,06', 'IC-02': '02,03', 'IC-03': '02,03', 'IC-04': '02,03,06', 'IC-05': '02,05', 'IC-06': '05,07,08', 'IC-07': '05', 'IC-08': '05,10', 'IC-09': '04,06,10',
  'SB-01': '07,08', 'SB-02': '03,07,08', 'SB-03': '05,07,08,10', 'SB-04': '10', 'SB-05': '05,10', 'SB-06': '07,08,09,10',
};
const decPages = v => v === '01-10' ? ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'] : v.split(',');

function mk() {
  const nodes = [], edges = [];
  const n = (id, kind, x, y, w, h, t, d, o = {}) => { nodes.push({ id, kind, x, y, w, h, t, d, ...o }); return id; };
  const z = (id, zid, x, y, w, h, t, o = {}) => n(id, 'zone', x, y, w, h, t, '', { zid, ...o });
  const g = (id, x, y, w, h, t, o = {}) => n(id, 'group', x, y, w, h, t, '', o);
  // edge kinds: cat (catalogue edge), opt (optional catalogue edge), alias (page-01 grouped alias), local (in-process flow)
  const e = (id, kind, src, dst, label, o = {}) => { edges.push({ id, kind, src, dst, label, ...o }); };
  return { nodes, edges, n, z, g, e };
}
const P = [];
function page(no, title, build) { const m = mk(); build(m); P.push({ no, id: 'p' + no, title, w: W, h: H, nodes: m.nodes, edges: m.edges }); }

const R = {
  actors: ['User / Designer / Admin'], webui: ['Web UI'], nginx: ['Nginx'], api: ['Spring Boot API'],
  c01: ['auth_workspace'], c02: ['metadata_registry'], c03: ['analytics_orchestrator'], c04: ['schema_design_orchestrator'],
  c05: ['approval_service'], c06: ['report_archive'], c07: ['live_db_admin'], c08: ['security_audit'], c09: ['data_loader'],
  c10: ['safe_sql_gateway'], c11: ['evaluation_runner'], jobc: ['AI job coordinator'], asr: ['Local ASR adapter'],
  fw: ['Speech-to-Text service'], llm: ['Unified LLM provider'], ollama: ['Ollama'], gemini: ['Gemini Free'], mail: ['Mail adapter'],
  mailpit: ['Mailpit'], brevo: ['Brevo'], insp: ['Live inspection adapter'], worker: ['Isolated Admin Worker'],
  backup: ['Backup service'], relay: ['Outbox Relay'], recon: ['Reconciliation Job'], operator: ['Operator'],
  prov: ['Metadata/DB provisioning tools'], obs: ['Observability stack'], cust: ['Research custodian'],
  exp: ['Experiment Runner'], evalr: ['Evaluation Runner'], preds: ['Protected predictions store'], vault: ['VeraCrypt research vault'],
  ckpt: ['Offline checkpoint storage'], rstore: ['Encrypted recovery storage'],
};

// ---------------------------------------------------------------- page 01
// v1.1 (AR-03, AR-07): larger print type, fewer words, truthful aliases (every aliased E-ID's catalogue source and destination lie inside the alias end cells).
page('01', 'Full System Architecture', ({ n, z, g, e }) => {
  z('tb01', 'TB-01', 30, 110, 240, 700, 'TB-01 Client');
  n('actors', 'actor', 50, 170, 210, 150, 'User · Designer · Admin', 'application levels', { refs: R.actors, fs: 22 });
  n('webui', 'ui', 50, 440, 210, 180, 'Web UI', 'React chat hub; not a security boundary', { refs: R.webui, fs: 22 });
  z('tb02', 'TB-02', 300, 110, 200, 700, 'TB-02 Edge');
  n('nginx', 'app', 320, 440, 170, 180, 'Nginx OSS', 'sole external entry', { refs: R.nginx, fs: 22 });
  z('ext', 'External', 540, 110, 460, 150, 'External (off by default)');
  n('gemini', 'ext', 560, 150, 210, 100, 'Gemini Free', 'optional', { refs: R.gemini, fs: 22 });
  n('brevo', 'ext', 780, 150, 220, 100, 'Brevo SMTP', 'conditional (p. 08)', { refs: R.brevo, fs: 22 });
  z('tb04', 'TB-04', 1030, 110, 540, 150, 'TB-04 Inference');
  n('ollama', 'inf', 1050, 150, 250, 100, 'Ollama · Qwen3 8B', 'no DB access', { refs: R.ollama, fs: 22 });
  n('fw', 'inf', 1310, 150, 250, 100, 'Speech-to-Text service', 'Python, credential-free', { refs: R.fw, fs: 22 });
  z('tb05', 'TB-05', 1600, 110, 270, 240, 'TB-05 Privileged');
  n('worker', 'priv', 1620, 160, 240, 170, 'Isolated Admin Worker', 'mTLS; only db_manager holder', { refs: R.worker, fs: 22 });
  z('tb03', 'TB-03', 530, 290, 1040, 530, 'TB-03 Application (one Spring Boot process)');
  n('llm', 'app', 1050, 330, 250, 80, 'Unified LLM provider', '', { refs: R.llm, fs: 22 });
  n('asr', 'app', 1310, 330, 250, 80, 'Local ASR adapter', '', { refs: R.asr, fs: 22 });
  g('mono', 550, 430, 1010, 380, 'Layered application', { refs: ['Instrumented components'] });
  n('api', 'app', 560, 480, 150, 120, 'Spring Boot API', 'REST /api/v1', { refs: R.api, fs: 22 });
  n('c01', 'mod', 560, 640, 150, 150, 'C01 auth_workspace', '① authorization gate', { refs: R.c01, cid: 'C01', fs: 22, role: 'auth_gate' });
  g('mods', 820, 470, 720, 330, 'Application modules', { refs: ['Application modules'] });
  const gx = [830, 1070, 1310], gy = [520, 610, 710];
  [
    ['c03', 'C03 analytics_orchestrator'], ['c10', 'C10 safe_sql_gateway'], ['c02', 'C02 metadata_registry'],
    ['c04', 'C04 schema_design_orchestrator'], ['c05', 'C05 approval_service'], ['c06', 'C06 report_archive'],
    ['jobc', 'AI job coordinator'], ['c08', 'C08 security_audit'], ['c07', 'C07 live_db_admin'],
  ].forEach(([id, t], i) => n(id, id === 'jobc' ? 'app' : 'mod', gx[i % 3], gy[Math.floor(i / 3)], 220, 90, t, '', { refs: R[id], cid: id === 'jobc' ? undefined : id.toUpperCase(), fs: 19 }));
  z('tb06', 'TB-06', 1900, 110, 430, 690, 'TB-06 Persistence');
  n('mongo', 'db', 1920, 530, 390, 260, 'MongoDB', 'documents · saved reports · schema artifacts · audit collection', { refs: ['MongoDB documents', 'MongoDB audit collection', 'PostgreSQL/MongoDB live'], fs: 22 });
  n('pg', 'db', 1920, 160, 390, 270, 'PostgreSQL (Live)', 'control plane · synthetic Sales / Inventory / HR · approved read-only views · audit ingress / outbox', { refs: ['PostgreSQL control plane', 'PostgreSQL live approved views', 'PostgreSQL live', 'PostgreSQL live + control plane', 'PostgreSQL durable audit ingress', 'PostgreSQL durable audit ingress/outbox', 'PostgreSQL live/sandbox target', 'PostgreSQL/MongoDB live'], fs: 22 });

  z('tb07', 'TB-07', 890, 850, 1440, 200, 'TB-07 Operations (separate identities per duty)');
  [
    ['operator', 'actor', 'Operator'], ['c09', 'mod', 'C09 data_loader'], ['prov', 'ops', 'Provisioning CLI'], ['obs', 'ops', 'Observability'],
    ['recon', 'ops', 'Reconciliation Job'], ['rstore', 'db', 'Recovery + checkpoint storage'], ['backup', 'ops', 'Backup service'], ['relay', 'ops', 'Outbox Relay'],
  ].forEach(([id, k, t], i) => n(id, k, 900 + i * 180, 900, 170, 130, t, '', { refs: R[id] || (id === 'rstore' ? ['Encrypted recovery storage', 'Offline checkpoint storage'] : undefined), cid: id === 'c09' ? 'C09' : undefined, fs: 19 }));
  z('tb08', 'TB-08', 30, 850, 830, 200, 'TB-08 Research (no Live access)');
  n('cust', 'actor', 40, 900, 150, 130, 'Research custodian', '', { refs: R.cust, fs: 19 });
  n('c11', 'mod', 320, 900, 200, 130, 'C11 evaluation_runner', '', { refs: [...R.c11, 'Experiment Runner', 'Evaluation Runner'], cid: 'C11', fs: 19 });
  n('resinf', 'res', 580, 900, 270, 130, 'Research inference + frozen snapshots', '', { refs: ['Research inference + read-only snapshots'], fs: 19 });

  e('A01', 'alias', 'actors', 'webui', 'E01', { aliases: ['E01'] });
  e('A02', 'alias', 'webui', 'nginx', 'E02', { aliases: ['E02'] });
  e('A03', 'alias', 'nginx', 'api', 'E03', { aliases: ['E03'] });
  e('A04', 'alias', 'api', 'c01', '① E04 authorize', { aliases: ['E04'] });
  e('A05', 'alias', 'api', 'mods', '② E09–E15', { aliases: ['E09', 'E10', 'E11', 'E12', 'E13', 'E14', 'E15'] });
  e('A06', 'alias', 'mods', 'llm', 'E23–E25', { aliases: ['E23', 'E24', 'E25'] });
  e('A07', 'alias', 'mods', 'asr', 'E21 · E66 · E67', { aliases: ['E21', 'E66', 'E67'] });
  e('A08', 'alias', 'asr', 'fw', 'E22', { aliases: ['E22'] });
  e('A09', 'alias', 'llm', 'ollama', 'E26', { aliases: ['E26'] });
  e('A10', 'opt', 'llm', 'gemini', 'E27 optional', { aliases: ['E27'] });
  e('A11', 'alias', 'c07', 'worker', 'E43 mTLS', { aliases: ['E43'] });
  e('A12', 'alias', 'worker', 'pg', 'E44 db_manager', { aliases: ['E44'], srcSides: [1], dstSides: [2] });
  e('A13', 'alias', 'mods', 'mongo', 'E32 · E34 · E50', { aliases: ['E32', 'E34', 'E50'] });
  e('A14', 'alias', 'mono', 'pg', 'E05 · E16 · E30 · E36 · E38 · E47', { aliases: ['E05', 'E16', 'E30', 'E36', 'E38', 'E47'] });
  e('A15', 'alias', 'tb07', 'pg', 'E48 · E53 · E55 · E56 · E58 pg_dump', { aliases: ['E48', 'E53', 'E55', 'E56', 'E58'], srcSides: [0], dstSides: [1] });
  e('A19', 'alias', 'tb07', 'mongo', 'E57 · E58 mongodump', { aliases: ['E57', 'E58'], dstSides: [1] });
  e('A20', 'alias', 'relay', 'mongo', 'E49 audit append', { aliases: ['E49'], dstSides: [1] });
  e('A16', 'alias', 'cust', 'c11', 'E60 · E63', { aliases: ['E60', 'E63'] });
  e('A17', 'alias', 'c11', 'resinf', 'E61', { aliases: ['E61'] });
  e('A18', 'alias', 'mono', 'obs', 'E65', { aliases: ['E65'], srcSides: [1], dstSides: [3] });

  n('legend', 'legend', 30, 1070, 730, 260, '', '');
  n('inv', 'note', 780, 1070, 1590, 260, 'Key invariants (planned design; each alias names the catalogue edges it groups)', [
    '① C01 authorizes protected requests before ② any module, ASR or LLM call; sign-in, MFA and recovery reach C01 only.',
    'q_ar (confirmed Arabic) decides; SQL only after Answer, read-only via C10. Schema Design publishes metadata only.',
    'Live Database Management is Admin-only; only the isolated worker holds db_manager. Nginx is the only external entry.',
  ], { fs: 20 });
});

// ---------------------------------------------------------------- page 02
page('02', 'Backend Component Architecture', ({ n, z, g, e }) => {
  z('tb03', 'TB-03', 30, 110, 1560, 1060, 'TB-03 Application — Spring Boot: Layered Architecture with Modular Design (one process; typed Java interfaces + validated DTOs; CI-03)');
  n('api', 'app', 60, 500, 240, 200, 'Spring Boot API', 'REST /api/v1 · OpenAPI (CI-01, CI-07); business outcomes separate from HTTP errors (CI-04); correlation IDs, idempotency, conflict checks (CI-08)', { refs: R.api });
  [
    ['c01', 'C01 auth_workspace', 'I01 / I02 · mandatory gate for protected routes'], ['c03', 'C03 analytics_orchestrator', 'I04 · Ask Data pipeline'],
    ['c06', 'C06 report_archive', 'I05 · history, saved reports, versions'], ['c04', 'C04 schema_design_orchestrator', 'I06 · typed or spoken design brief'],
    ['c05', 'C05 approval_service', 'I07 · exact-version review, publication'], ['c07', 'C07 live_db_admin', 'I08 · Admin-only live management'],
    ['jobc', 'AI job coordinator', 'I10 · shared adapter, not a 12th module'], ['c08', 'C08 security_audit', 'I09 · minimized durable audit'],
  ].forEach(([id, t, d], i) => n(id, id === 'jobc' ? 'app' : 'mod', 480, 150 + i * 120, 300, 90, t, d, { refs: R[id], cid: id === 'jobc' ? undefined : id.toUpperCase(), fs: 16 }));
  n('c02', 'mod', 960, 150, 300, 90, 'C02 metadata_registry', 'I11 · approved catalog, publication mapping', { refs: R.c02, cid: 'C02', fs: 16 });
  n('c10', 'mod', 960, 270, 300, 90, 'C10 safe_sql_gateway', 'I14 · guard + read-only execution', { refs: R.c10, cid: 'C10', fs: 16 });
  g('adp', 960, 400, 300, 460, 'Shared adapters (in-process)');
  n('asr', 'app', 980, 440, 260, 90, 'Local ASR adapter', 'I12 → isolated Speech-to-Text service', { refs: R.asr, fs: 15 });
  n('llm', 'app', 980, 540, 260, 90, 'Unified LLM provider', 'I13 → Ollama / optional Gemini', { refs: R.llm, fs: 15 });
  n('insp', 'app', 980, 640, 260, 90, 'Live inspection adapter', 'I15 · fixed code, no raw SQL', { refs: R.insp, fs: 15 });
  n('mail', 'app', 980, 740, 260, 90, 'Mail adapter', 'I03 · conditional recovery mail', { refs: R.mail, fs: 15 });
  n('mods', 'app', 960, 980, 300, 120, 'Application modules (aggregate)', 'actual authorized callers of I09 (C01–C07, C10)', { refs: ['Application modules'], fs: 15 });
  n('ports', 'note', 1300, 150, 270, 710, 'Typed ports I01–I24 (owner)', [
    'I01 authorize — C01', 'I02 identity repo — C01', 'I03 mail — C01', 'I04 analytics — C03', 'I05 archive — C06', 'I06 schema design — C04',
    'I07 approval — C05', 'I08 live admin — C07', 'I09 audit — C08', 'I10 jobs — coordinator', 'I11 metadata — C02', 'I12 ASR — adapter',
    'I13 LLM — provider', 'I14 safe SQL — C10', 'I15 inspection — adapter', 'I16 backup — service', 'I17 worker — worker',
    'I18 outbox — relay', 'I19 loader — C09', 'I20 provisioning — operator', 'I21 reconciliation — job', 'I22 experiment — C11',
    'I23 evaluation — C11', 'I24 telemetry — all',
  ], { fs: 14 });
  z('tb06', 'TB-06', 1630, 110, 740, 230, 'TB-06 Persistence');
  n('pgc', 'db', 1660, 160, 280, 160, 'PostgreSQL control plane', 'durable job state (IC-01); atomic lease + fencing token', { refs: ['PostgreSQL control plane'] });
  n('jobs', 'note', 1970, 160, 380, 160, 'Job states (IC-01–IC-03)', ['QUEUED → RUNNING → COMPLETED | FAILED | CANCELLED | TIMED_OUT | INTERRUPTED; poll 1–2 s → 5 s'], { fs: 14 });
  z('tb07', 'TB-07', 1630, 370, 360, 180, 'TB-07 Operations');
  n('c09', 'mod', 1650, 410, 320, 120, 'C09 data_loader', 'separate restricted CLI entrypoint; same codebase; no public endpoint', { refs: R.c09, cid: 'C09', fs: 16 });
  z('tb08', 'TB-08', 2010, 370, 360, 180, 'TB-08 Research');
  n('c11', 'mod', 2030, 410, 320, 120, 'C11 evaluation_runner', 'separate research entrypoint; Python tools; no Live access', { refs: R.c11, cid: 'C11', fs: 16 });
  z('tb05', 'TB-05', 1630, 580, 740, 150, 'TB-05 Privileged execution');
  n('worker', 'priv', 1650, 620, 700, 90, 'Isolated Admin Worker', 'same codebase, separate process — the only exception to in-process module calls (AD-02, AD-04)', { refs: R.worker, fs: 16 });
  n('rules', 'note', 1630, 760, 740, 410, 'Composition rules', [
    'C01–C08 and C10 are logical modules in one process; logical separation is not OS isolation.',
    '① E04 authorization must pass before ② any protected dispatch (E09–E15); public sign-in, MFA and recovery endpoints reach C01 only.',
    'The job coordinator admits bounded AI work (analysis, schema versions, live previews); it never executes a live mutation (E19 preview only).',
    'INTERRUPTED jobs are not blindly replayed; work is reauthorized (IC-02).',
    'Ordinary idempotency receipts (IC-05) are separate from durable mutation replay protection; live mutation has its own lifecycle and the worker path (page 05).',
    'E46 is an aggregate: it expands only to actual authorized callers; research processes have no route to Live audit.',
  ], { fs: 15 });
  e('E04', 'cat', 'api', 'c01', '① E04 · I01 authorize');
  e('E09', 'cat', 'api', 'c03', '② E09 · I04');
  e('E10', 'cat', 'api', 'c06', '② E10 · I05');
  e('E11', 'cat', 'api', 'c04', '② E11 · I06');
  e('E12', 'cat', 'api', 'c05', '② E12 · I07');
  e('E13', 'cat', 'api', 'c07', '② E13 · I08 Admin + MFA');
  e('E15', 'cat', 'api', 'jobc', '② E15 · I10');
  e('E14', 'cat', 'api', 'c08', '② E14 · I09 Admin read');
  e('E16', 'cat', 'jobc', 'pgc', 'E16 · durable job state (TLS)');
  e('E17', 'cat', 'jobc', 'c03', 'E17');
  e('E18', 'cat', 'jobc', 'c04', 'E18 · new version', { srcSides: [0], dstSides: [0] });
  e('E19', 'cat', 'jobc', 'c07', 'E19 · preview only');
  e('E46', 'cat', 'mods', 'c08', 'E46 · minimized events (aggregate)');
});

// ---------------------------------------------------------------- page 03
page('03', 'AI & Analytics Pipeline', ({ n, z, g, e }) => {
  z('tb03', 'TB-03', 30, 110, 1580, 1060, 'TB-03 Application');
  g('c03g', 50, 150, 1270, 680, 'C03 analytics_orchestrator — Ask Data stages (dotted = local flow, not a route)', { refs: R.c03, cid: 'C03' });
  n('s_auth', 'stage', 70, 200, 180, 120, '① Authorize', 'C01 check before any ASR / LLM', { role: 'authorize' });
  n('s_in', 'stage', 300, 200, 170, 120, 'Input', 'typed text skips ASR + draft', { role: 'input' });
  n('s_draft', 'stage', 540, 200, 180, 120, 'Editable Arabic draft', 'voice only: user corrects', { role: 'draft' });
  n('s_conf', 'stage', 800, 200, 200, 120, 'Confirmed q_ar', 'authoritative, immutable', { role: 'q_ar' });
  n('s_tr', 'stage', 1060, 200, 240, 120, 'Derived q_en + audit', 'non-authoritative; never decides', { role: 'q_en' });
  n('s_bir', 'stage', 70, 380, 200, 120, 'BIR extraction', 'on q_ar', { role: 'bir' });
  n('s_dec', 'stage', 300, 380, 230, 120, 'Resolver + policy', 'deterministic decision on BIR', { role: 'decide' });
  n('s_ans', 'stage', 580, 370, 190, 90, 'Answer', 'mints a permit', { tone: 'ok', role: 'answer' });
  n('s_cla', 'stage', 580, 480, 210, 120, 'Clarify (one turn)', 'reply corrects the same BIR', { tone: 'warn', role: 'clarify' });
  n('s_abs', 'stage', 580, 650, 210, 150, 'Abstain', 'guided alternative; if accepted → new linked request', { tone: 'gray', role: 'abstain' });
  n('nosql', 'deny', 300, 560, 230, 150, '⊘ No SQL', 'Clarify and Abstain execute no SQL', { role: 'nosql' });
  n('gate', 'stage', 860, 350, 220, 150, 'Answer-only SQL gate', 'permit AND resolved BIR AND q_en AND approved catalog (E20)', { tone: 'ok', role: 'answer_gate' });
  n('s_sql', 'stage', 860, 550, 220, 100, 'SQL proposal', 'untrusted until C10', { role: 'sql' });
  n('s_res', 'stage', 1110, 350, 190, 150, 'Result · chart', 'only from authorized rows (E28 response)', { role: 'result' });
  n('s_ref', 'stage', 1110, 560, 190, 250, 'Refinement', 'presentation-only: re-render same rows, no SQL · semantic: new linked request from ①', { role: 'refine' });
  n('llm', 'app', 1400, 190, 190, 140, 'Unified LLM provider', 'I13; untrusted output', { refs: R.llm, fs: 16 });
  n('asr', 'app', 1400, 400, 190, 110, 'Local ASR adapter', 'typed port I12 (in API process)', { refs: R.asr, fs: 16 });
  n('c06', 'mod', 1400, 560, 190, 130, 'C06 report_archive', 'explicit save only; versions', { refs: R.c06, cid: 'C06', fs: 16 });
  n('c10', 'mod', 840, 880, 300, 170, 'C10 safe_sql_gateway', 'single SELECT; allowlist; current authorization; 10 s / 1000 rows', { refs: R.c10, cid: 'C10', fs: 16 });
  n('c02', 'mod', 1330, 880, 260, 170, 'C02 metadata_registry', 'approved catalog version', { refs: R.c02, cid: 'C02', fs: 16 });
  n('r1s', 'note', 50, 880, 760, 290, 'Disclosure, outcomes and jobs', [
    'R1-S (AD-11): unit-cost outputs restricted for ordinary Sales users; suppressed or denied, never shown as zero.',
    'Read-only for every level, including Admin.',
    'Answer / Clarify / Abstain are business outcomes, not HTTP errors (CI-04); exact decimal strings (IC-04).',
    'Bounded jobs, polling (CI-02, IC-03); INTERRUPTED work is reauthorized (IC-02).',
  ], { fs: 15 });
  z('ext', 'External', 1660, 110, 710, 170, 'External (optional)');
  n('gemini', 'ext', 1700, 150, 300, 110, 'Gemini Free', 'off by default; D-47.8 gate', { refs: R.gemini, fs: 16 });
  n('gnote', 'member', 2040, 150, 310, 110, 'No paid fallback', 'no automatic provider switching; restricted egress', { fs: 15 });
  z('tb04', 'TB-04', 1660, 310, 710, 300, 'TB-04 Inference (isolated processes)');
  n('ollama', 'inf', 1700, 350, 300, 100, 'Ollama · Qwen3 8B (default)', 'same-host private HTTP; pinned config', { refs: R.ollama, fs: 16 });
  n('fw', 'inf', 1700, 470, 300, 110, 'Speech-to-Text service (Python)', 'separate credential-free process; no raw audio egress', { refs: R.fw, fs: 16 });
  n('inote', 'member', 2040, 350, 310, 230, 'Inference boundary', 'authorized minimal input only; no tool authority; no DB, worker or credentials; outputs are proposals (SB-02, CI-05)', { fs: 15 });
  z('tb06', 'TB-06', 1660, 650, 710, 520, 'TB-06 Persistence');
  n('pgv', 'db', 1700, 700, 340, 200, 'PostgreSQL approved read-only views', 'Sales / Inventory / HR; versioned; candidate views denied by default', { refs: ['PostgreSQL live approved views'], fs: 16 });
  n('pnote', 'member', 2070, 700, 280, 200, 'Department pools', 'sales_ro · inventory_ro · hr_ro; least privilege; no write credential', { fs: 15 });

  e('L1', 'local', 's_auth', 's_in', '');
  e('L2', 'local', 's_in', 's_draft', 'voice', { flow: 'voice' });
  e('L3', 'local', 's_draft', 's_conf', '', { flow: 'voice' });
  e('L2t', 'local', 's_in', 's_conf', 'typed', { flow: 'typed' });
  e('L4', 'local', 's_conf', 's_tr', '');
  e('L5', 'local', 's_conf', 's_bir', 'q_ar', { srcSides: [1], dstSides: [3] });
  e('L6', 'local', 's_bir', 's_dec', '');
  e('L7', 'local', 's_dec', 's_ans', '');
  e('L8', 'local', 's_dec', 's_cla', '');
  e('L9', 'local', 's_dec', 's_abs', '');
  e('L10', 'local', 's_ans', 'gate', 'permit');
  e('L11', 'local', 's_tr', 'gate', 'q_en');
  e('L12', 'local', 's_cla', 'nosql', '');
  e('L13', 'local', 's_abs', 'nosql', '');
  e('L16', 'local', 's_cla', 's_bir', 'reconfirm');
  e('L17', 'local', 's_cla', 's_abs', 'unresolved');
  e('L18', 'local', 'gate', 's_sql', 'pass');
  e('L19', 'local', 'c10', 's_res', 'E28 response: rows', { resp: 'E28' });
  e('L14', 'local', 's_res', 's_ref', '');
  e('L20', 'local', 's_ref', 's_res', '');
  e('E20', 'cat', 'c03g', 'c02', 'E20 · I11 approved catalog');
  e('E21', 'cat', 'c03g', 'asr', 'E21 · I12 voice only');
  e('E22', 'cat', 'asr', 'fw', 'E22 · HTTP');
  e('E23', 'cat', 'c03g', 'llm', 'E23 · I13');
  e('E26', 'cat', 'llm', 'ollama', 'E26 · same-host private HTTP');
  e('E27', 'opt', 'llm', 'gemini', 'E27 · optional HTTPS');
  e('E28', 'cat', 's_sql', 'c10', 'E28 · I14 permit + BIR + SQL');
  e('E29', 'cat', 'c10', 'c02', 'E29 · recheck compatibility');
  e('E30', 'cat', 'c10', 'pgv', 'E30 · read-only, verified TLS', { srcSides: [1], dstSides: [1] });
  e('E31', 'cat', 's_res', 'c06', 'E31 · I05');
});

// ---------------------------------------------------------------- page 04
page('04', 'Schema Design & Approval Architecture', ({ n, z, g, e }) => {
  z('tb03', 'TB-03', 30, 110, 1320, 1060, 'TB-03 Application');
  g('c04g', 50, 150, 900, 580, 'C04 schema_design_orchestrator — typed or spoken brief (D-49)', { refs: R.c04, cid: 'C04' });
  n('a_auth', 'stage', 70, 200, 260, 120, 'Authorized brief', 'Designer or Admin; typed or spoken (D-49); confirmed transcript', { role: 'brief' });
  n('a_srr', 'stage', 370, 200, 260, 120, 'SRR classification', 'unresolved high-impact → clarify first', { role: 'srr' });
  n('a_prop', 'stage', 670, 200, 260, 120, 'New immutable version', 'inert proposal; content hash', { role: 'version' });
  n('a_val', 'stage', 670, 380, 260, 120, 'Deterministic validation', 'every new version', { role: 'validate' });
  n('a_erd', 'stage', 370, 380, 260, 120, 'VALIDATED_DRAFT', 'ERD / diff vs base', { tone: 'ok', role: 'validated' });
  n('a_sub', 'stage', 70, 380, 260, 120, 'Submit exact version', 'VersionRef + hash (CI-08)', { role: 'submit' });
  n('a_inv', 'deny', 670, 560, 260, 150, 'Invalid → stays DRAFT', 'findings shown; cannot be submitted', { role: 'invalid' });
  n('a_edit', 'stage', 70, 560, 560, 150, 'Direct Admin AI edit', 'creates a new immutable version, which is revalidated; never edits a version or the live database', { role: 'edit' });
  g('c05g', 50, 770, 900, 400, 'C05 approval_service — Admin exact-version review', { refs: R.c05, cid: 'C05' });
  n('r_rev', 'stage', 70, 820, 240, 170, 'Admin review', 'exact version + hash', { role: 'review' });
  n('r_app', 'stage', 360, 820, 250, 90, 'Approve', 'records decision only', { tone: 'ok', role: 'approve' });
  n('r_chg', 'stage', 360, 940, 250, 100, 'Request changes', '→ new DRAFT version', { tone: 'warn', role: 'request_changes' });
  n('r_rej', 'stage', 360, 1070, 250, 90, 'Reject', 'terminal', { tone: 'gray', role: 'reject' });
  n('r_pub', 'stage', 660, 820, 270, 150, 'Separate explicit publication', 'Admin action on the approved exact version; metadata only', { role: 'publish' });
  n('states', 'note', 660, 1000, 270, 160, 'States', ['DRAFT → VALIDATED_DRAFT → IN_REVIEW → APPROVED → PUBLISHED'], { fs: 15 });
  n('llm', 'app', 1030, 180, 290, 110, 'Unified LLM provider', 'I13; untrusted proposals; no live execution', { refs: R.llm });
  n('asr', 'app', 1030, 370, 290, 110, 'Local ASR adapter', 'I12; same ASR as Ask Data (D-49)', { refs: R.asr, fs: 16 });
  n('c02', 'mod', 1030, 560, 290, 150, 'C02 metadata_registry', 'proposed sandbox metadata; published mapping versions; no physical grant', { refs: R.c02, cid: 'C02', fs: 16 });
  z('tb06', 'TB-06', 1390, 110, 980, 560, 'TB-06 Persistence');
  n('mongo', 'db', 1420, 150, 420, 200, 'MongoDB documents', 'inert versioned schema artifacts and diffs (logical category)', { refs: ['MongoDB documents'] });
  n('pgc', 'db', 1420, 420, 420, 210, 'PostgreSQL control plane', 'governance state; review and publication transitions', { refs: ['PostgreSQL control plane'] });
  n('cas', 'note', 1880, 150, 470, 480, 'Cross-store consistency (AD-06, IC-09)', [
    'Prepare immutable content version in MongoDB with hash → verify → CAS governance reference in PostgreSQL.',
    'Failed intermediate steps keep artifacts invisible until reconciled.',
    'No distributed ACID claim; no automatic artifact deletion.',
  ], { fs: 15 });
  n('deny', 'deny', 1390, 710, 980, 460, 'Prohibited in this workflow', [
    '⊘ No live DDL, DML or grants from Schema Design, review or publication.',
    '⊘ Physical provisioning is a separate operator duty (TB-07, E54 / E55, page 06).',
    '⊘ Candidate views are denied by default; activation is separately validated and operator-granted (AD-09).',
    '⊘ FR-21 reusable templates excluded (D-42).',
    '⊘ Publication creates no implicit access or grant.',
  ], { fs: 16 });
  e('L1', 'local', 'a_auth', 'a_srr', '');
  e('L2', 'local', 'a_srr', 'a_prop', '');
  e('L3', 'local', 'a_prop', 'a_val', '');
  e('L4', 'local', 'a_val', 'a_erd', 'pass');
  e('L4f', 'local', 'a_val', 'a_inv', 'fail');
  e('L5', 'local', 'a_erd', 'a_sub', '');
  e('L6', 'local', 'a_edit', 'a_val', 'new version → revalidate');
  e('L7', 'local', 'r_rev', 'r_app', '');
  e('L7c', 'local', 'r_rev', 'r_chg', '');
  e('L7r', 'local', 'r_rev', 'r_rej', '');
  e('L8', 'local', 'r_app', 'r_pub', '');
  e('E24', 'cat', 'c04g', 'llm', 'E24 · I13');
  e('E66', 'cat', 'c04g', 'asr', 'E66 · I12');
  e('E33', 'cat', 'c04g', 'c02', 'E33 · proposed sandbox metadata');
  e('E34', 'cat', 'c04g', 'mongo', 'E34 · inert versioned content (TLS)');
  e('E35', 'cat', 'c05g', 'c04g', 'E35 · check hash / version');
  e('E36', 'cat', 'c05g', 'pgc', 'E36 · durable transition (TLS)', { srcSides: [0] });
  e('E37', 'cat', 'r_pub', 'c02', 'E37 · separate publication; no DDL / grant');
});

// ---------------------------------------------------------------- page 05
page('05', 'Live Database Management Architecture', ({ n, z, g, e }) => {
  z('tb03', 'TB-03', 30, 110, 1450, 1060, 'TB-03 Application');
  n('c02', 'mod', 40, 200, 230, 110, 'C02 metadata_registry', 'I11 · protected catalog', { refs: R.c02, cid: 'C02', fs: 16 });
  n('llm', 'app', 40, 360, 230, 110, 'Unified LLM provider', 'I13 · untrusted output', { refs: R.llm });
  n('deny', 'deny', 40, 680, 290, 480, 'Prohibited', ['⊘ No AI-written SQL is executed', '⊘ API never holds db_manager', '⊘ No research writes', '⊘ No TRUNCATE, DB drop, arbitrary grants or protected objects', '⊘ No automatic mutation retry', '⊘ No hidden cascades or unbounded operations'], { fs: 15 });
  g('c07g', 360, 150, 1100, 540, 'C07 live_db_admin — Admin only (current Admin + MFA, scoped authority)', { refs: R.c07, cid: 'C07' });
  const X = [380, 630, 880, 1240];
  n('l_req', 'stage', X[0], 190, 220, 140, 'Admin change request', 'typed or spoken (D-49); Admin + MFA before any ASR or model call', { role: 'request' });
  n('l_prop', 'stage', X[1], 200, 220, 130, 'Structured proposal', 'never raw SQL (E25)', { role: 'proposal' });
  n('l_comp', 'stage', X[2], 200, 220, 130, 'Deterministic compiler', 'one primary target; bounded (AD-08)', { role: 'compile' });
  n('l_prev', 'stage', X[3], 200, 220, 130, 'Exact preview', 'impact + dependencies', { role: 'preview' });
  n('l_bk', 'stage', X[2], 550, 220, 130, 'Verified recovery artifact', 'bound to this operation (E42)', { role: 'backup' });
  n('l_c1', 'stage', X[2], 370, 220, 130, 'First confirmation', 'starts the 5-min window (IC-07)', { role: 'confirm1' });
  n('l_step', 'stage', X[3], 370, 220, 130, 'Step-up MFA', 'purpose-bound', { role: 'stepup' });
  n('l_c2', 'stage', X[1], 550, 220, 130, 'Second confirmation', 'Q20.3 cases; same window', { tone: 'warn', role: 'confirm2' });
  n('l_cmd', 'stage', X[3], 550, 220, 130, 'Execution request', 'durable; version / hash / refs', { role: 'execreq' });
  n('l_insp', 'stage', X[0], 550, 220, 130, 'Fixed inspection', 'read-only; allowlisted', { role: 'inspect' });
  n('asr', 'app', 40, 520, 230, 110, 'Local ASR adapter', 'I12 · same ASR (D-49)', { refs: R.asr });
  n('insp', 'app', 380, 770, 290, 110, 'Live inspection adapter', 'I15; fixed code; projection', { refs: R.insp, fs: 16 });
  n('l_state', 'note', 360, 910, 760, 250, 'Lifecycle (proposed labels)', [
    'PREVIEW_READY → CONFIRMED_FIRST → [CONFIRMED_SECOND only in Q20.3 cases] → BACKUP_VERIFYING → READY_TO_EXECUTE → EXECUTING → COMMITTED | ROLLED_BACK | RECONCILIATION_REQUIRED',
    'Also REJECTED, STALE, EXPIRED (window never extended), BACKUP_FAILED.',
    'Jobs schedule previews only (E19); commit is independent of audit delivery.',
  ], { fs: 15 });
  n('l_n2', 'note', 1520, 1070, 850, 110, 'Single outstanding mutation', ['one mutation per live database at a time; duplicate requests return the existing status (AD-04)', 'durable single logical audit sequencer (IC-08), page 10'], { fs: 15 });
  z('tb05', 'TB-05', 1520, 110, 850, 540, 'TB-05 Privileged execution');
  g('wg', 1540, 150, 810, 490, 'Isolated Admin Worker (separate process; exclusive db_manager)', { refs: R.worker });
  n('w1', 'stage', 1560, 200, 330, 110, 'Entry: mTLS identity + replay check', 'exact API identity; reject otherwise', { role: 'worker_entry' });
  n('w2', 'stage', 2000, 200, 330, 110, 'Revalidate', 'actor, version / hash, confirmations, backup', { role: 'revalidate' });
  n('w3', 'stage', 2000, 370, 330, 110, 'SERIALIZABLE transaction', 'validate target, permission, invariants', { role: 'transaction' });
  n('w4', 'stage', 1560, 370, 330, 110, 'Atomic commit', 'mutation + receipt + outbox, one PG transaction', { tone: 'ok', role: 'commit' });
  n('w5a', 'stage', 2000, 530, 330, 100, 'Pre-commit failure', '→ ROLLED_BACK; nothing committed', { tone: 'gray', role: 'rollback' });
  n('w5b', 'stage', 1560, 530, 330, 100, 'Uncertain commit', '→ RECONCILIATION_REQUIRED; no auto retry', { tone: 'warn', role: 'reconcile' });
  z('tb06', 'TB-06', 1520, 720, 410, 330, 'TB-06 Persistence');
  n('pg', 'db', 1550, 780, 350, 250, 'PostgreSQL live', 'control plane + synthetic business schemas in one database', { refs: ['PostgreSQL live', 'PostgreSQL live + control plane'] });
  z('tb07', 'TB-07', 1960, 720, 410, 330, 'TB-07 Operations');
  n('backup', 'ops', 1990, 780, 350, 250, 'Backup service', 'dedicated backup identity; Admin cannot delete backups; no research access; maintenance barrier (SB-05)', { refs: R.backup });

  e('L1', 'local', 'l_req', 'l_prop', '');
  e('L2', 'local', 'l_prop', 'l_comp', '');
  e('L3', 'local', 'l_comp', 'l_prev', '');
  e('L4', 'local', 'l_prev', 'l_step', '');
  e('L5', 'local', 'l_step', 'l_c1', '');
  e('L6', 'local', 'l_c1', 'l_c2', 'Q20.3 case', { srcSides: [1], dstSides: [3] });
  e('L6n', 'local', 'l_c1', 'l_bk', 'otherwise');
  e('L7', 'local', 'l_c2', 'l_bk', '');
  e('L8', 'local', 'l_bk', 'l_cmd', 'verified');
  e('L9', 'local', 'w1', 'w2', '');
  e('L10', 'local', 'w2', 'w3', '');
  e('L11', 'local', 'w3', 'w4', 'valid');
  e('L12', 'local', 'w3', 'w5a', 'fail');
  e('L13', 'local', 'w4', 'w5b', 'unknown');
  e('E41', 'cat', 'c07g', 'c02', 'E41');
  e('E25', 'cat', 'c07g', 'llm', 'E25');
  e('E67', 'cat', 'c07g', 'asr', 'E67');
  e('E39', 'cat', 'l_insp', 'insp', 'E39 · I15');
  e('E40', 'cat', 'insp', 'pg', 'E40 · RO');
  e('E43', 'cat', 'l_cmd', 'w1', 'E43 · I17 mTLS');
  e('E44', 'cat', 'wg', 'pg', 'E44 · db_manager (TLS)', { srcSides: [1] });
  e('E45', 'cat', 'wg', 'backup', 'E45 · reject missing / stale backup', { srcSides: [1] });
  e('E42', 'cat', 'l_bk', 'backup', 'E42 · I16 prepare / verify');
});

// ---------------------------------------------------------------- page 06
page('06', 'Hybrid Storage & Governance Architecture', ({ n, z, g, e }) => {
  z('tb03', 'TB-03', 30, 110, 2340, 170, 'TB-03 Application');
  n('c02', 'mod', 760, 150, 320, 110, 'C02 metadata_registry', 'approved mapping versions; no automatic physical grants', { refs: R.c02, cid: 'C02', fs: 16 });
  n('t3n', 'note', 1110, 150, 800, 110, 'Separate permissions', ['three department RO identities for C10; documents only through fixed code and object authorization'], { fs: 15 });
  n('c06', 'mod', 1950, 150, 320, 110, 'C06 report_archive', 'object authorization; current disclosure on retrieval', { refs: R.c06, cid: 'C06', fs: 16 });
  z('tb06', 'TB-06', 30, 310, 2340, 560, 'TB-06 Persistence (logical stores; no physical ERD, no adopted schema names)');
  g('pgg', 50, 350, 1100, 500, 'PostgreSQL live database — one transactional database', { refs: ['PostgreSQL live', 'PostgreSQL live/sandbox target', 'PostgreSQL control plane'] });
  n('pg_biz', 'db', 70, 400, 520, 120, 'Synthetic business schemas', 'Sales · Inventory · HR (synthetic demo company)');
  n('pg_ctl', 'db', 610, 400, 520, 120, 'Control-plane schemas', 'identity, jobs, governance, metadata versions, receipts, outbox, audit ingress', { refs: ['PostgreSQL control plane'] });
  n('pg_v', 'db', 70, 540, 520, 120, 'Approved read-only views', 'versioned; candidates denied by default; R1-S');
  n('pg_tx', 'note', 610, 540, 520, 120, 'Transaction boundary', ['mutation + receipt + outbox commit in one SERIALIZABLE transaction'], { fs: 15 });
  n('pg_ids', 'note', 70, 680, 1060, 150, 'Logical identities (physical grants pending)', ['sales_ro · inventory_ro · hr_ro · auth_service · loader_rw · db_manager (worker only) · backup, relay, reconciliation, inspection, research identities TBD', 'no application superuser; no shared broad credential'], { fs: 15 });
  g('mg', 1200, 350, 1150, 500, 'MongoDB — document artifacts (logical categories, not adopted collections)', { refs: ['MongoDB documents'] });
  n('m1', 'db', 1220, 400, 540, 120, 'Conversations and history', 'per-user, per-workspace');
  n('m2', 'db', 1790, 400, 540, 120, 'Saved report versions', 'explicit acceptance; Admin read is not ownership');
  n('m3', 'db', 1220, 540, 540, 120, 'Inert schema artifacts', 'versioned content + hash');
  n('m4', 'db', 1790, 540, 540, 120, 'Audit collection', 'separate writer and read-only identities');
  n('m5', 'note', 1220, 680, 1110, 150, 'Versioned cross-store references (AD-06, IC-09)', ['version + content hash + CAS; reconciliation preserves in-progress and successful artifacts; no distributed ACID; no automatic deletion'], { fs: 15 });
  z('tb07', 'TB-07', 30, 900, 1420, 270, 'TB-07 Operations (operator duty is not an application role)');
  n('operator', 'actor', 50, 960, 180, 140, 'Operator', 'separate human duty', { refs: R.operator });
  n('c09', 'mod', 330, 960, 280, 140, 'C09 data_loader', 'fixed mapping, validation, idempotent synthetic import; no public endpoint', { refs: R.c09, cid: 'C09', fs: 16 });
  n('prov', 'ops', 680, 960, 330, 140, 'Metadata / DB provisioning tools', 'operator-managed reviewed physical grants; denied by default', { refs: R.prov });
  n('recon', 'ops', 1070, 960, 360, 140, 'Reconciliation Job', 'version / hash compare; idempotent; no destructive cleanup', { refs: R.recon });
  n('gov', 'note', 1480, 900, 890, 270, 'View governance (AD-09, AD-11)', [
    'Approval, metadata publication and operator-managed physical grants stay separate.',
    'Candidate views are denied by default; dependencies, semantics, security and disclosure are validated before explicit, atomic activation.',
    'R1-S applies to all Ask Data roles; no view, grant or physical model is approved by this diagram (CQP-36 owns the database model).',
  ], { fs: 15 });
  e('E38', 'cat', 'c02', 'pg_ctl', 'E38 · approved mapping only (TLS)');
  e('E32', 'cat', 'c06', 'mg', 'E32 · object authorization (TLS)');
  e('E52', 'cat', 'operator', 'c09', 'E52 · CLI');
  e('E53', 'cat', 'c09', 'pgg', 'E53 · loader_rw');
  e('E54', 'cat', 'operator', 'prov', 'E54 · CLI');
  e('E55', 'cat', 'prov', 'pgg', 'E55 · operator identity');
  e('E56', 'cat', 'recon', 'pgg', 'E56 · control-plane refs');
  e('E57', 'cat', 'recon', 'mg', 'E57 · preserve artifacts');
});

// ---------------------------------------------------------------- page 07
page('07', 'Security & Trust Boundaries', ({ n, z, e }) => {
  z('tb01', 'TB-01', 30, 110, 250, 430, 'TB-01 Client');
  n('actors', 'actor', 50, 160, 210, 120, 'User · Designer · Admin', 'untrusted input; no embedded credentials', { refs: R.actors, fs: 16 });
  n('webui', 'ui', 50, 330, 170, 170, 'Web UI (browser)', 'role-aware UI is not a security boundary', { refs: R.webui, fs: 16 });
  z('tb02', 'TB-02', 310, 110, 220, 430, 'TB-02 Edge');
  n('nginx', 'app', 360, 330, 150, 170, 'Nginx OSS', 'only exposed listener; strips spoofed forwarding headers', { refs: R.nginx, fs: 16 });
  z('tb03', 'TB-03', 560, 110, 650, 430, 'TB-03 Application');
  n('t3', 'member', 580, 160, 610, 130, 'Members', 'C02–C08, C10, AI job coordinator, ASR / LLM / mail / inspection adapters; no db_manager; no arbitrary SQL');
  n('api', 'app', 640, 330, 200, 170, 'Spring Boot API', 'trusts only the configured proxy', { refs: R.api, fs: 16 });
  n('c01', 'mod', 980, 330, 210, 170, 'C01 auth_workspace', 'session, role, workspace and object checks; MFA; deny before any model call', { refs: R.c01, cid: 'C01', fs: 16 });
  z('tb06', 'TB-06', 1240, 110, 400, 430, 'TB-06 Persistence');
  n('t6', 'member', 1260, 160, 360, 130, 'Members', 'live business schemas, MongoDB documents + audit; restricted roles / pools');
  n('pgc', 'db', 1340, 330, 280, 170, 'PostgreSQL control plane', 'auth_service identity; validated TLS', { refs: ['PostgreSQL control plane'], fs: 16 });
  z('tb04', 'TB-04', 1670, 110, 340, 200, 'TB-04 Inference');
  n('t4', 'member', 1690, 150, 300, 140, 'Ollama + restricted ASR process', 'authorized minimal input only; no tool authority; no DB, worker or credentials');
  z('tb05', 'TB-05', 1670, 340, 340, 200, 'TB-05 Privileged execution');
  n('t5', 'member', 1690, 380, 300, 140, 'Isolated Admin Worker', 'exact API mTLS identity; exclusive db_manager; no public route, no model ingress');
  z('ext', 'External', 2040, 110, 330, 430, 'External untrusted');
  n('tx', 'member', 2060, 160, 290, 340, 'Gemini Free (optional) · Brevo Free SMTP (conditional)', 'both disabled in the default offline profile; component-specific egress allowlist; no paid fallback; research profiles offline');
  z('tb07', 'TB-07', 30, 570, 1180, 230, 'TB-07 Operations');
  n('t7', 'member', 50, 620, 1140, 160, 'Members', 'Operator CLI, C09 data_loader, provisioning tools, backup service, Outbox Relay, Reconciliation Job, observability stack, Mailpit (dev/test). Separate OS / service identities and mounts per duty; no shared all-powerful account; app Admin cannot delete protected backups; no public dashboard.');
  z('tb08', 'TB-08', 1240, 570, 1130, 230, 'TB-08 Research');
  n('t8', 'member', 1260, 620, 1090, 160, 'Members', 'C11 Experiment Runner and Evaluation Runner, isolated inference, primary / robustness PostgreSQL snapshots, vault(s). Separate profiles, networks, instances and credentials; input vs gold access split; no Live or worker access; no held-out assets on any GitHub surface.');
  n('deny', 'deny', 30, 830, 1180, 340, 'Prohibited paths — no route exists (never drawn as arrows)', [
    '⊘ Web UI → PostgreSQL / MongoDB / inference / worker / relay / monitoring',
    '⊘ LLM or ASR output → database or worker; models have no tool or execution authority',
    '⊘ Nginx → database, worker or research networks; no internal path routing',
    '⊘ API process → db_manager secret or worker key; arbitrary SQL from client or LLM',
    '⊘ Research → Live database or worker; gold data → model provider',
    '⊘ Private network membership alone is never treated as authentication',
  ], { fs: 16 });
  n('ctl', 'note', 1240, 830, 1130, 340, 'Controls (planned; verification pending)', [
    'Server-side RBAC + MFA; authorization rechecked at job claim, before execution and before release.',
    'Verified TLS (1.3 preferred, 1.2 minimum), internal HTTPS Nginx → API, DB TLS, worker mTLS (SB-01, IC-06).',
    'Default-deny networks and egress; credential-free ASR / LLM processes (SB-02).',
    'Offline local CA, distinct service certificates, protected versioned keys and rotation (SB-03, AD-13).',
    'Data classification: synthetic business data only; no raw audio, secrets or sensitive values in audit / telemetry.',
    'Boundary types: TB-02 / TB-06 network; TB-04 / TB-05 process; TB-03 modules are logical only.',
  ], { fs: 15 });
  e('E01', 'cat', 'actors', 'webui', 'E01 · human UI');
  e('E02', 'cat', 'webui', 'nginx', 'E02 · HTTPS (TLS ≥ 1.2)');
  e('E03', 'cat', 'nginx', 'api', 'E03 · verified private HTTPS');
  e('E05', 'cat', 'c01', 'pgc', 'E05 · auth_service (TLS)');
  e('L1', 'local', 'api', 'c01', '① I01 gate before any module');
});

// ---------------------------------------------------------------- page 08
page('08', 'Deployment & Infrastructure', ({ n, z, g, e }) => {
  g('host', 30, 110, 1850, 1070, 'Planned local Docker Compose host — Live profile (logical topology; no machines, ports or sizes asserted)');
  z('net_edge', 'TB-02', 50, 200, 300, 300, 'TB-02 · edge network', { net: true });
  n('nginx', 'app', 70, 270, 220, 170, 'Nginx OSS container', 'the only published listener; verified TLS', { refs: R.nginx, fs: 16 });
  z('net_app', 'TB-03', 380, 200, 690, 640, 'TB-03 · application network', { net: true });
  g('apip', 400, 250, 650, 570, 'Spring Boot API process (C01–C08, C10, jobs, adapters)', { refs: ['Spring Boot API', 'Instrumented components'] });
  n('c01', 'mod', 420, 300, 240, 100, 'C01 auth_workspace', 'recovery mail intents only', { refs: R.c01, cid: 'C01', fs: 16 });
  n('inproc', 'member', 420, 430, 240, 370, 'Also in-process', 'C02–C06, C08, C10 modules, AI job coordinator and live inspection adapter (logical separation, not OS isolation)', { fs: 15 });
  n('mail', 'app', 780, 300, 250, 100, 'Mail adapter', 'I03; no business or research data', { refs: R.mail, fs: 16 });
  n('asr', 'app', 780, 430, 250, 100, 'Local ASR adapter', 'I12', { refs: R.asr, fs: 16 });
  n('llm', 'app', 780, 560, 250, 100, 'Unified LLM provider', 'I13', { refs: R.llm, fs: 16 });
  n('c07', 'mod', 780, 700, 250, 100, 'C07 live_db_admin', 'I08', { refs: R.c07, cid: 'C07', fs: 16 });
  n('netp', 'note', 1100, 210, 760, 140, 'Network policy (SB-01)', ['default-deny membership and egress; only Nginx is published; no host network or docker.sock sharing', 'multi-homed components: IP forwarding prohibited; negative reachability to be tested'], { fs: 15 });
  z('net_inf', 'TB-04', 1100, 380, 360, 310, 'TB-04 · inference network', { net: true });
  n('fw', 'inf', 1120, 420, 320, 110, 'Speech-to-Text service (Python)', 'restricted, credential-free; no egress', { refs: R.fw, fs: 16 });
  n('ollama', 'inf', 1120, 560, 320, 110, 'Ollama process', 'same-host private HTTP; models pre-provisioned by operator', { refs: R.ollama, fs: 16 });
  z('net_wkr', 'TB-05', 1100, 700, 360, 160, 'TB-05 · worker network', { net: true });
  n('worker', 'priv', 1120, 750, 300, 90, 'Isolated Admin Worker', 'private mTLS endpoint; no Nginx route', { refs: R.worker, fs: 15 });
  z('net_data', 'TB-06', 1490, 380, 370, 460, 'TB-06 · data network', { net: true });
  n('pg', 'db', 1510, 430, 160, 390, 'PostgreSQL', 'TLS; restricted roles', { refs: ['PostgreSQL live + control plane'], fs: 16 });
  n('mongo', 'db', 1690, 430, 150, 390, 'MongoDB', 'TLS; restricted roles', { fs: 16 });
  z('net_ops', 'TB-07', 50, 870, 1810, 300, 'TB-07 · operations (separate OS identities, mounts, networks per duty)', { net: true, titleW: 690 });
  n('obs', 'ops', 870, 940, 450, 110, 'Observability stack', 'OTel collector · Prometheus · Grafana OSS · Loki · Tempo; restricted dashboard', { refs: R.obs, fs: 16 });
  n('mailpit', 'ops', 580, 940, 260, 110, 'Mailpit', 'dev / test only; never relays externally', { refs: R.mailpit, fs: 16 });
  n('backup', 'ops', 70, 940, 230, 110, 'Backup service', 'scheduled CLI job', { refs: R.backup, fs: 16 });
  n('relay', 'ops', 330, 940, 230, 110, 'Outbox Relay', 'polling process', { fs: 16 });
  n('recon', 'ops', 1350, 940, 230, 110, 'Reconciliation Job', 'scheduled CLI job', { fs: 16 });
  n('cli', 'ops', 1610, 940, 230, 110, 'Operator CLIs', 'C09 loader, provisioning', { fs: 16 });
  n('ca', 'ops', 70, 1065, 520, 100, 'Offline local CA (SB-03)', 'not a running service; distinct service certificates; protected versioned keys', { fs: 16 });
  n('sec', 'note', 620, 1065, 1220, 100, 'Secrets and storage (AD-13, SB-06)', ['protected host files with permissions (Compose secrets alone are not encryption); encrypted volumes and recovery artifacts; keys held separately'], { fs: 15 });
  z('ext', 'External', 1910, 110, 460, 360, 'External untrusted (disabled by default)');
  n('brevo', 'ext', 1930, 170, 420, 120, 'Brevo Free SMTP (TLS 465)', 'conditional opt-in (D-47.4); only the smtp-relay endpoint allowlisted; TCP 25 denied', { refs: R.brevo, fs: 16 });
  n('gem', 'ext', 1930, 320, 420, 120, 'Gemini Free (HTTPS)', 'optional; reachable only from the Gemini adapter when explicitly enabled', { refs: R.gemini, fs: 16 });
  n('res', 'note', 1910, 500, 460, 320, 'Research profiles (page 09)', ['separate Compose profiles, networks, PostgreSQL instances, OS identities, mounts and credentials', 'no Live network joins; no shared writable volumes', 'offline by default'], { fs: 15 });
  n('hw', 'note', 1910, 850, 460, 320, 'Pending (not evidence)', ['exact topology, certificates, health checks and capacity', 'hardware benchmark before freeze (AD-14)', 'Zero Mandatory Paid Dependencies is a design constraint, not proof of licences or hardware feasibility'], { fs: 15 });
  e('E06', 'cat', 'c01', 'mail', 'E06 · I03');
  e('E07', 'cat', 'mail', 'mailpit', 'E07 · local SMTP', { srcSides: [2], dstSides: [3] });
  e('E08', 'opt', 'mail', 'brevo', 'E08 · TLS SMTP 465, disabled by default', { srcSides: [3] });
  e('E65', 'cat', 'apip', 'obs', 'E65 · OTel / Prometheus / logs (sanitized); also worker, relay, jobs', { srcSides: [1], dstSides: [3] });
  e('E03', 'cat', 'nginx', 'apip', 'E03 · HTTPS', { secondary: true });
  e('E22', 'cat', 'asr', 'fw', 'E22', { secondary: true });
  e('E26', 'cat', 'llm', 'ollama', 'E26', { secondary: true });
  e('E43', 'cat', 'c07', 'worker', 'E43', { secondary: true });
  e('E44', 'cat', 'worker', 'pg', 'E44 · TLS', { secondary: true });
});

// ---------------------------------------------------------------- page 09
page('09', 'Research Evaluation Architecture', ({ n, z, g, e }) => {
  z('tb08', 'TB-08', 30, 110, 1780, 1060, 'TB-08 Research — separate Compose profiles, networks, instances, OS identities, mounts and credentials');
  n('cust', 'actor', 50, 520, 230, 150, 'Research custodian', 'separate duty; controls inputs, predictions refs and gold access', { refs: R.cust });
  g('c11g', 320, 160, 380, 980, 'C11 evaluation_runner (entrypoint)', { refs: R.c11, cid: 'C11' });
  n('exp', 'res', 340, 300, 340, 220, 'Experiment Runner', 'input-only held-out cases; no gold, no labels; pinned run config', { refs: R.exp });
  n('evalr', 'res', 340, 800, 340, 170, 'Evaluation Runner', 'gold-authorized scoring; separate identity; no feedback to generation', { refs: R.evalr });
  g('e61', 820, 160, 430, 450, 'E61 target: inference + snapshots', { refs: ['Research inference + read-only snapshots'] });
  n('rinf', 'inf', 840, 210, 390, 150, 'Isolated research inference', 'local adapters; same pinned provider and version for matched runs', { refs: ['Research inference + read-only snapshots'] });
  n('snap', 'db', 840, 400, 390, 190, 'Frozen read-only snapshots', 'Primary seed 42 · Robustness seed 2026 · fixed date 2026-06-30 (separate PG instances)', { refs: ['Research inference + read-only snapshots'] });
  n('preds', 'res', 840, 660, 390, 120, 'Protected predictions store', 'restricted file interface; no GitHub', { refs: R.preds });
  n('vault', 'res', 840, 840, 390, 150, 'VeraCrypt research vault', 'gold SQL / results, references; outside every GitHub surface', { refs: R.vault });
  n('cfg', 'note', 1290, 160, 500, 470, 'Evaluation configuration (D-46; planned only)', [
    'Pipelines P0–P4; P2 and P4 receive byte-identical frozen inputs with matched provider / config.',
    'P3 optional; settings S0–S2; SSER is the primary metric.',
    'Prompt iteration on dev data only; no training or fine-tuning.',
    'Final research model, pilot and evidence pending; no results are shown or implied.',
  ], { fs: 15 });
  n('cus', 'note', 1290, 660, 500, 480, 'Custody and handover', [
    'Consent, raw audio and speaker keys: separate custody; never in Git; no raw audio to any cloud service.',
    'E63: the custodian hands over references to frozen predictions and authorized gold + scoring config.',
    'E64: the Evaluation Runner scores in separate authorized vault directories (I23); outputs stay there.',
    'Gold goes only to evaluation; no feedback to generation; no Live route.',
  ], { fs: 15 });
  z('live', 'TB-06', 1850, 110, 520, 420, 'Live profile (separate; not reachable)', { liveOnly: true });
  n('livedb', 'db', 1880, 170, 460, 170, 'Live database (seed 100, mutable)', 'Ask Data, Schema Design and Live Database Management only');
  n('wk', 'priv', 1880, 370, 460, 130, 'Isolated Admin Worker', 'Live only');
  n('deny', 'deny', 1850, 560, 520, 610, 'Prohibited', ['⊘ Research → Live database or worker', '⊘ Live network joins or shared writable volumes', '⊘ Gold data in generation prompts', '⊘ Held-out cases, gold data or recordings on any GitHub surface', '⊘ Provider switching inside matched runs'], { fs: 16 });
  e('E60', 'cat', 'cust', 'exp', 'E60 · inputs only');
  e('E63', 'cat', 'cust', 'evalr', 'E63 · handoff: frozen predictions ref + authorized gold ref / config');
  e('E61a', 'cat', 'exp', 'rinf', 'E61a · isolated inference', { cat: 'E61', split: 'branch' });
  e('E61b', 'cat', 'exp', 'snap', 'E61b · PG TLS, read-only', { cat: 'E61', split: 'branch' });
  e('E62', 'cat', 'exp', 'preds', 'E62 · predictions', { srcSides: [1], dstSides: [2] });
  e('E64', 'cat', 'evalr', 'vault', 'E64 · gold, predictions, outputs');
});

// ---------------------------------------------------------------- page 10
page('10', 'Audit, Backup & Recovery Architecture', ({ n, z, e }) => {
  z('tb03', 'TB-03', 30, 110, 790, 520, 'TB-03 Application');
  n('src', 'note', 50, 170, 340, 430, 'Audit sources', [
    'Failed, rejected and denied operations → independent durable ingress (E47).',
    'Committed mutations → outbox written by the worker inside the same SERIALIZABLE transaction (E44, page 05).',
    'Telemetry is not audit (E65).',
  ], { fs: 15 });
  n('c08', 'mod', 430, 170, 340, 170, 'C08 security_audit', 'mask first; minimized events; fail closed; Admin read is audited', { refs: R.c08, cid: 'C08' });
  n('nores', 'note', 430, 400, 340, 200, 'Never in audit', ['raw audio, passwords, tokens, unrestricted prompts, sensitive result values'], { fs: 15 });
  z('tb06', 'TB-06', 870, 110, 660, 780, 'TB-06 Persistence');
  n('pgin', 'db', 900, 170, 380, 180, 'PostgreSQL durable audit ingress / outbox', 'protected queue; not the rolled-back transaction', { refs: ['PostgreSQL durable audit ingress', 'PostgreSQL durable audit ingress/outbox'], fs: 16 });
  n('mau', 'db', 900, 410, 380, 180, 'MongoDB audit collection', 'unique event IDs; separate writer and reader', { refs: ['MongoDB audit collection'], fs: 16 });
  n('pgl', 'db', 900, 650, 380, 90, 'PostgreSQL live', 'native dump', { refs: ['PostgreSQL/MongoDB live'], fs: 16 });
  n('mgl', 'db', 900, 780, 380, 90, 'MongoDB live', 'native dump', { refs: ['PostgreSQL/MongoDB live'], fs: 16 });
  z('tb07', 'TB-07', 1570, 110, 800, 1060, 'TB-07 Operations');
  n('relay', 'ops', 1600, 170, 300, 200, 'Outbox Relay', 'single sequencer; acknowledges only after append; delivery retry only', { refs: R.relay });
  n('stage', 'ops', 1600, 410, 300, 190, 'Protected checkpoint staging', 'controlled export (E51 payload); no offline write credential', { role: 'ckpt_staging' });
  n('ckpt', 'db', 2040, 170, 310, 200, 'Offline checkpoint storage', 'independent custody; relay cannot rewrite history', { refs: R.ckpt, role: 'ckpt_offline' });
  n('hmac', 'note', 2040, 410, 310, 190, 'HMAC chain (SB-04)', ['protected versioned key', 'checkpoints daily and at rotation, restore and governed purge'], { fs: 15 });
  n('backup', 'ops', 1600, 650, 300, 220, 'Backup service', 'dedicated identities; all-writer maintenance barrier; common encrypted manifest', { refs: R.backup });
  n('rst', 'db', 2040, 650, 310, 220, 'Encrypted recovery storage', 'key separation; weekly encrypted offline copy; protected retention', { refs: R.rstore });
  n('iso', 'note', 1600, 920, 750, 230, 'Isolated restore (SB-05, AD-07)', [
    'Restore into an isolated environment; retention-aware; original timestamps kept; newer valid history and audit chain reconciled.',
    'Retention: daily 14 days · weekly offline 8 weeks · DML 30 days · DDL 90 days · verified full backup before destructive DDL.',
  ], { fs: 15 });
  n('proc', 'note', 30, 660, 790, 510, 'Coordinated maintenance window (planned procedure)', [
    '1. Barrier: quiesce all writers — API, worker, relay, loader, reconciliation, jobs.',
    '2. Settle in-flight work; establish a common recovery point.',
    '3. Native pg_dump / mongodump; encrypted recovery manifest; keys held separately.',
    '4. New mutations fail closed if mandatory audit is unavailable; no automatic mutation retry.',
    'RPO ≤ 24 h and RTO ≤ 4 h are targets to be measured; read availability during maintenance is conditional; no verified restore exists yet.',
  ], { fs: 15 });
  n('rel', 'note', 870, 920, 660, 250, 'Separation', ['audit, telemetry, documents and research records are distinct stores and identities', 'audit read path is separate and read-only', 'commit status never depends on audit delivery'], { fs: 15 });
  e('E47', 'cat', 'c08', 'pgin', 'E47 · ingress (TLS)');
  e('E50', 'cat', 'c08', 'mau', 'E50 · read-only identity');
  e('E48', 'cat', 'relay', 'pgin', 'E48 · poll; ack after E49 append');
  e('E49', 'cat', 'relay', 'mau', 'E49 · idempotent append');
  e('E51a', 'cat', 'relay', 'stage', 'E51a · controlled export', { cat: 'E51', split: 'chain' });
  e('E51b', 'cat', 'stage', 'ckpt', 'E51b · offline custody', { cat: 'E51', split: 'chain' });
  e('E58a', 'cat', 'backup', 'pgl', 'E58a · pg_dump (TLS)', { cat: 'E58', split: 'branch' });
  e('E58b', 'cat', 'backup', 'mgl', 'E58b · mongodump (TLS)', { cat: 'E58', split: 'branch' });
  e('E59', 'cat', 'backup', 'rst', 'E59 · protected files');
});

// Footer on detail pages: compact legend + page-specific trace status (generated, not hand-maintained).
const p01 = P[0], al = new Set(p01.edges.flatMap(e => e.aliases || []));
const notAl = P.slice(1).flatMap(p => p.edges.filter(e => (e.kind === 'cat' || e.kind === 'opt') && !e.secondary).map(e => [(e.cat || e.id), p.no])).filter(([id], i, a) => !al.has(id) && a.findIndex(x => x[0] === id) === i);
p01.nodes.find(x => x.id === 'inv').d.push(`Not aliased here (drawn on detail pages): ${notAl.map(([id, pg]) => `${id} p${pg}`).join(', ')}.`);
for (const p of P) {
  if (p.no === '01') continue;
  const prim = p.edges.filter(e => (e.kind === 'cat' || e.kind === 'opt') && !e.secondary).map(e => e.id);
  const sec = p.edges.filter(e => e.secondary).map(e => e.id);
  const decs = Object.entries(DEC).filter(([, v]) => decPages(v).includes(p.no)).map(([k]) => k);
  p.nodes.push({ id: 'legend', kind: 'legend', x: 30, y: 1200, w: 1180, h: 130, t: '', d: '' });
  p.nodes.push({ id: 'status', kind: 'note', x: 1230, y: 1200, w: 1140, h: 130, fs: 14, t: 'Trace status (planned design; exact wire and physical contracts pending)', d: [
    `Primary catalogue edges here (${prim.length}): ${prim.join(', ')}${sec.length ? ` · repeated from other pages: ${sec.join(', ')}` : ''}`,
    `Directions shown: ${decs.join(', ')}`,
  ] });
}

module.exports = { P, W, H, TITLE, DEC, decPages };
