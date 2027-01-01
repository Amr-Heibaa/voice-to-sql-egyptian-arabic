// Figure 4.1 (v1.4.0: D-53 Java backend labels, four service links, audit-event path through the Transactional Outbox and the Outbox Relay; v1.2.4: D-52 designation labels): simplified academic System Architecture for SDD Chapter 4.1.1.
// Portrait A4 text block: 1000 x 1550 units placed 150 mm wide => 1 unit = 0.425 pt; min text 21 units = 8.9 pt.
// Four layers and two separate areas; human-readable names only (canonical IDs are mapped in Chapter_4_1_1_Composition_Viewpoint_Draft.md).
'use strict';
const W = 1000, H = 1550;
const TITLE = 'ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic';
const nodes = [], edges = [];
const n = (id, kind, x, y, w, h, t, d = '', o = {}) => nodes.push({ id, kind, x, y, w, h, t, d, fs: 24, ...o });
const g = (id, x, y, w, h, t, kind = 'group') => nodes.push({ id, kind, zid: kind === 'zone' ? 'RES' : undefined, x, y, w, h, t, d: '' });
const e = (id, src, dst, label = '', o = {}) => edges.push({ id, kind: 'alias', src, dst, label, ...o });
const C = [80, 370, 660], CW = 260;          // three columns inside a layer
const K = [40, 280, 520, 760], KW = 200;     // four aligned columns: application rows and infrastructure layer

// 1 Presentation
g('L1', 20, 110, 960, 160, '1  Presentation Layer: web chat interface');
n('ask', 'ui', C[0], 150, CW, 100, 'Ask Data', 'voice and text');
n('design', 'ui', C[1], 150, CW, 100, 'AI Schema Design', 'voice and text');
n('admin', 'ui', C[2], 150, CW, 100, 'Administration', 'review and live changes');

// 2 API and access control
g('L2', 20, 300, 960, 180, '2  API and Access Control Layer');
n('nginx', 'app', C[0], 370, CW, 100, 'Nginx', 'single entry point');
n('api', 'app', C[1], 370, CW, 100, 'Spring Boot REST', 'request routing');
n('auth', 'mod', C[2], 370, CW, 100, 'Auth and Workspace', 'authentication, RBAC, workspace');

// 3 Application: functional modules
g('L3', 20, 510, 960, 470, '3  Application Layer (Modular)');
n('ana', 'mod', 40, 550, 440, 100, 'Analytics Orchestrator', 'BIR and ambiguity resolution: Answer\u00a0/\u00a0Clarify\u00a0/\u00a0Abstain', { tone: 'warn' });
n('sdo', 'mod', 540, 550, 395, 100, 'Schema Design Orchestrator');
n('gw', 'mod', 40, 690, 175, 130, 'Safe SQL Gateway', 'read-only, validated SQL');
n('meta', 'mod', 255, 690, 170, 130, 'Metadata Registry', 'approved catalog');
n('appr', 'mod', 555, 690, 170, 130, 'Approval Service', 'Admin review');
n('arch', 'mod', 765, 690, 170, 130, 'Report Archive', 'conversations, saved reports');
n('ldb', 'mod', 225, 860, 200, 100, 'Live DB Admin', 'Admin-only changes');
n('aud', 'mod', 765, 860, 170, 100, 'Security Audit', 'audit events');

// 4 Infrastructure and data
g('L4', 20, 1030, 960, 290, '4  Infrastructure and Data Layer'); nodes.at(-1).tpos = 'br'; // title bottom-right keeps the top free for straight arrows
n('ai', 'inf', 500, 1060, 230, 150, 'Local AI Services', 'Speech-to-Text service (Python), Qwen3\u00a0on\u00a0Ollama');
n('pg', 'db', 40, 1060, 200, 240, 'PostgreSQL', 'business data, accounts, catalog', { textH: 88 });
n('obx', 'db', 55, 1200, 170, 90, 'Transactional Outbox', 'audit event', { fs: 21, flat: true });
n('wkr', 'priv', 270, 1060, 160, 130, 'Isolated Admin Worker');
n('mongo', 'db', 765, 1060, 170, 130, 'MongoDB', 'documents, audit');

// 5 Supporting and isolated components
g('L5', 20, 1360, 560, 180, 'Operational Support');
n('ops', 'ops', 30, 1400, 150, 130, 'Backup and Monitoring');
n('load', 'ops', 200, 1400, 150, 130, 'Data Loader', 'synthetic data');
n('relay', 'ops', 370, 1400, 200, 130, 'Outbox Relay', 'background job, retries delivery only, idempotent');
g('R', 600, 1360, 380, 180, 'Isolated Research Environment', 'zone');
n('eval', 'res', 610, 1400, 160, 130, 'Evaluation Runner', 'no Live access');
n('snap', 'db', 790, 1400, 180, 130, 'Research Snapshots', 'immutable copies');

e('r1', 'L1', 'nginx', 'HTTPS', { srcSides: [1], dstSides: [3] });
e('r2', 'nginx', 'api');
e('r3', 'api', 'auth');
e('r4', 'auth', 'L3', 'authorized requests only');
e('r5', 'ana', 'ai', 'speech, text', { fix: [[445, 650], [445, 1000], [560, 1000], [560, 1060]], labAt: [445, 840] });
e('r6', 'ana', 'gw', 'Answer only', { srcSides: [1], dstSides: [3] });
e('r7', 'gw', 'pg', 'read-only', { srcSides: [1], dstSides: [3] });
e('r8', 'sdo', 'appr', 'validated version', { fix: [[640, 650], [640, 690]], labAt: [640, 667] });
e('r9', 'appr', 'meta', 'publish|metadata', { fix: [[555, 755], [425, 755]], labAt: [500, 755] });
e('r10', 'ldb', 'wkr', 'confirmed Admin|DDL/DML', { fix: [[315, 960], [315, 1060]], labAt: [315, 1005] });
e('r11', 'wkr', 'pg');
e('r12', 'arch', 'mongo', '', { fix: [[935, 755], [958, 755], [958, 1125], [935, 1125]] });
e('r13', 'aud', 'mongo', 'audit read-only', { fix: [[850, 960], [850, 1060]], labAt: [850, 1005] });
e('r14', 'load', 'pg', 'import', { fix: [[280, 1400], [280, 1340], [200, 1340], [200, 1300]], labAt: [158, 1340] });
// Service links (D-53); all four exist in the edge catalogue (E20, E29, E24/E66, E25/E67).
e('r19', 'ana', 'meta', '', { fix: [[340, 650], [340, 690]] });
e('r20', 'gw', 'meta', '', { fix: [[215, 755], [255, 755]] });
e('r21', 'sdo', 'ai', 'speech, text', { fix: [[745, 650], [745, 1000], [660, 1000], [660, 1060]], labAt: [745, 840] });
e('r22', 'ldb', 'ai', '', { fix: [[410, 960], [410, 1022], [465, 1022], [465, 1125], [500, 1125]] });
e('r15', 'eval', 'snap');
// Audit-event path (edge catalogue E44, E48, E49). r17 shows the event flow; the relay opens the connection by polling (E48).
e('r16', 'pg', 'obx', 'one transaction', { fix: [[70, 1165], [70, 1200]], labAt: [156, 1182] });
e('r17', 'obx', 'relay', 'committed events', { fix: [[225, 1245], [430, 1245], [430, 1400]], labAt: [335, 1245] });
e('r18', 'relay', 'mongo', 'audit events after commit', { fix: [[550, 1400], [550, 1250], [850, 1250], [850, 1190]], labAt: [700, 1250] });

const P = [{ no: 'Figure 4.1', id: 'a01', title: 'System Architecture', head: ['ClearQuery System Architecture', 'Layered Architecture with Modular Design · planned target design'], w: W, h: H, nodes, edges }];
module.exports = { P, W, H, TITLE, FONTS: { edge: 21, min: 21, cont: 22 } };
