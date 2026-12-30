// Figure 4.1 (v1.2.4: D-52 designation labels; v1.2.3: D-49 label only: Schema Design input is voice and text; same components, layout and relationships as v1.2.2): simplified academic System Architecture for SDD Chapter 4.1.1.
// Portrait A4 text block: 1000 x 1450 units placed 6.3 in wide => 1 unit = 0.4536 pt; min text 21 units = 9.5 pt.
// Five layers; human-readable names only (canonical IDs are mapped in Chapter_4_1_1_Composition_Viewpoint_Draft.md).
'use strict';
const W = 1000, H = 1450;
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
n('api', 'app', C[1], 370, CW, 100, 'FastAPI REST', 'request routing');
n('auth', 'mod', C[2], 370, CW, 100, 'Auth and Workspace', 'authentication, RBAC, workspace');

// 3 Application: functional modules
g('L3', 20, 510, 960, 470, '3  Application Layer (Modular)');
n('ana', 'mod', K[0], 550, K[2] + KW - K[0], 100, 'Analytics Orchestrator', 'BIR and ambiguity resolution: Answer / Clarify / Abstain', { tone: 'warn' });
n('sdo', 'mod', K[3], 550, KW, 100, 'Schema Design Orchestrator');
n('gw', 'mod', K[0], 690, KW, 130, 'Safe SQL Gateway', 'read-only, validated SQL');
n('appr', 'mod', K[3], 690, KW, 130, 'Approval Service', 'Admin review');
n('arch', 'mod', K[1], 690, KW, 130, 'Report Archive', 'saved reports');
n('meta', 'mod', K[3], 860, KW, 100, 'Metadata Registry', 'approved catalog');
n('ldb', 'mod', K[1], 860, KW, 100, 'Live DB Admin', 'Admin-only changes');
n('aud', 'mod', K[2], 860, KW, 100, 'Security Audit', 'audit events');

// 4 Infrastructure and data
g('L4', 20, 1030, 960, 200, '4  Infrastructure and Data Layer'); nodes.at(-1).tpos = 'br'; // title bottom-right keeps the top free for straight arrows
n('ai', 'inf', K[3], 1060, KW, 130, 'Local AI Services', 'Faster-Whisper, Qwen3 on Ollama');
n('pg', 'db', K[0], 1060, KW, 130, 'PostgreSQL', 'business data');
n('wkr', 'priv', K[1], 1060, KW, 130, 'Isolated Admin Worker');
n('mongo', 'db', K[2], 1060, KW, 130, 'MongoDB', 'documents, audit');

// 5 Supporting and isolated components
g('L5', 20, 1270, 470, 170, '5  Operational Support');
n('load', 'ops', 270, 1310, 200, 120, 'Data Loader', 'synthetic data');
n('ops', 'ops', 40, 1310, 200, 120, 'Backup and Monitoring');
g('R', 510, 1270, 470, 170, 'Isolated Research Environment', 'zone');
n('eval', 'res', 530, 1310, 200, 120, 'Evaluation Runner', 'no Live access');
n('snap', 'db', 760, 1310, 200, 120, 'Research Snapshots', 'immutable copies');

e('r1', 'L1', 'nginx', 'HTTPS', { srcSides: [1], dstSides: [3] });
e('r2', 'nginx', 'api');
e('r3', 'api', 'auth');
e('r4', 'auth', 'L3', 'authorized requests only');
e('r5', 'ana', 'ai', 'speech, text', { srcSides: [0], dstSides: [2] });
e('r6', 'ana', 'gw', 'Answer only');
e('r7', 'gw', 'pg', 'read-only', { srcSides: [1], dstSides: [3] });
e('r8', 'sdo', 'appr', 'validated version', { srcSides: [1], dstSides: [3] });
e('r9', 'appr', 'meta', 'publish metadata', { srcSides: [1], dstSides: [3] });
e('r10', 'ldb', 'wkr', 'confirmed Admin DDL/DML');
e('r11', 'wkr', 'pg');
e('r12', 'arch', 'mongo', '', { srcSides: [0], dstSides: [2] });
e('r13', 'aud', 'mongo', 'audit read-only', { srcSides: [1], dstSides: [3] });
e('r14', 'load', 'pg', 'import', { srcSides: [3], dstSides: [1] });
e('r15', 'eval', 'snap');

const P = [{ no: 'Figure 4.1', id: 'a01', title: 'System Architecture', head: ['ClearQuery System Architecture', 'Layered Architecture with Modular Design · planned target design'], w: W, h: H, nodes, edges }];
module.exports = { P, W, H, TITLE, FONTS: { edge: 21, min: 21, cont: 22 } };
