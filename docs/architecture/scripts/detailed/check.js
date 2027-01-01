// Independent structural + semantic QA of the .drawio XML (does not import model.js for edge facts; parses the file).
// Usage: node check.js <outDir> <edgeCatalog.csv> [decisionSourceDir]
'use strict';
const fs = require('fs'), path = require('path');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const WORK = process.env.CQ_WORK ? path.resolve(process.env.CQ_WORK) : path.join(OUT, '_work');
const CSV = process.argv[3] || path.join(WORK, 'COMMUNICATION_EDGE_CATALOG.csv');
const DECSRC = process.argv[4];
const xml = fs.readFileSync(path.join(OUT, process.env.CQ_DRAWIO || 'ClearQuery_Architecture_v1.2.0.drawio'), 'utf8');
const res = []; let fails = 0;
const ok = (name, pass, detail = '', group = 'structural') => { res.push({ name, pass, detail, group }); if (!pass) fails++; };
const manual = (name, detail) => res.push({ name, pass: null, detail, group: 'manual review, not an automated pass' });

const TITLES = ['Full System Architecture', 'Backend Component Architecture', 'AI & Analytics Pipeline', 'Schema Design & Approval Architecture', 'Live Database Management Architecture', 'Hybrid Storage & Governance Architecture', 'Security & Trust Boundaries', 'Deployment & Infrastructure', 'Research Evaluation Architecture', 'Audit, Backup & Recovery Architecture'];
const MODS = { C01: 'auth_workspace', C02: 'metadata_registry', C03: 'analytics_orchestrator', C04: 'schema_design_orchestrator', C05: 'approval_service', C06: 'report_archive', C07: 'live_db_admin', C08: 'security_audit', C09: 'data_loader', C10: 'safe_sql_gateway', C11: 'evaluation_runner' };
const TITLE = 'ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic';

const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#xa;/g, '\n').replace(/&amp;/g, '&');
const text = s => unesc(s || '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const attrs = s => { const o = {}; for (const m of s.matchAll(/([\w:]+)="([^"]*)"/g)) o[m[1]] = m[2]; return o; };

// ---- parse pages and cells
const pages = [...xml.matchAll(/<diagram id="([^"]+)" name="([^"]+)">([\s\S]*?)<\/diagram>/g)].map(m => ({ id: m[1], name: unesc(m[2]), body: m[3] }));
ok('page count = 10', pages.length === 10, `found ${pages.length}`);
pages.forEach((p, i) => ok(`page ${i + 1} title`, p.name === `${String(i + 1).padStart(2, '0')} ${TITLES[i]}`, p.name));
const allIds = [], cells = {};
for (const p of pages) {
  p.cells = {};
  // UserObject-wrapped cells and bare mxCells
  for (const m of p.body.matchAll(/<UserObject ([^>]*)>\s*<mxCell ([^>]*?)\/?>([\s\S]*?)<\/UserObject>/g)) {
    const u = attrs(m[1]), c = attrs(m[2]), gm = m[3].match(/<mxGeometry ([^>]*?)\/?>/), g = gm ? attrs(gm[1]) : {};
    const pt = k => { const q = m[3].match(new RegExp(`<mxPoint x="(-?[\\d.]+)" y="(-?[\\d.]+)" as="${k}"`)); return q ? [+q[1], +q[2]] : null; };
    const arr = (m[3].match(/<Array as="points">([\s\S]*?)<\/Array>/) || [, ''])[1];
    const mids = [...arr.matchAll(/<mxPoint x="(-?[\d.]+)" y="(-?[\d.]+)"/g)].map(q => [+q[1], +q[2]]);
    p.cells[u.id] = { ...c, ...u, page: p.id, gx: +(g.x || 0), gy: +(g.y || 0), gw: +(g.width || 0), gh: +(g.height || 0), sp: pt('sourcePoint'), tp: pt('targetPoint'), mids }; allIds.push(u.id);
  }
  for (const m of p.body.matchAll(/<mxCell ([^>]*?)\/?>/g)) { const c = attrs(m[1]); if (c.id) { p.cells[c.id] = { ...c, page: p.id }; allIds.push(c.id); } }
  Object.assign(cells, p.cells);
}
const dup = allIds.filter((v, i) => allIds.indexOf(v) !== i);
ok('cell IDs unique (whole file)', dup.length === 0, dup.slice(0, 5).join(', '));
let badRef = [];
for (const p of pages) for (const c of Object.values(p.cells)) {
  if (c.parent && !p.cells[c.parent]) badRef.push(`${c.id}.parent`);
  if (c.edge === '1') { if (!p.cells[c.source]) badRef.push(`${c.id}.source`); if (!p.cells[c.target]) badRef.push(`${c.id}.target`); }
}
ok('parent/source/target references valid (same page)', badRef.length === 0, badRef.slice(0, 5).join(', '));
const edgesNoEnds = Object.values(cells).filter(c => c.edge === '1' && (!c.source || !c.target)).map(c => c.id);
ok('every edge has a source and a target', edgesNoEnds.length === 0, edgesNoEnds.join(', '));

// ---- helpers over the parent chain
const chain = c => { const out = []; let x = c; const pc = pages.find(p => p.id === c.page).cells; while (x) { out.push(x); x = x.parent && pc[x.parent]; } return out; };
const refsOf = c => chain(c).flatMap(x => (x.cq_refs ? unesc(x.cq_refs).split('|') : []));
const zoneOf = c => { const z = chain(c).find(x => x.cq_kind === 'zone'); return z ? z.cq_zone : (c.cq_zone || null); };

// ---- modules and zones
const allText = Object.values(cells).map(c => text(c.label)).join(' \n ');
for (const [k, v] of Object.entries(MODS)) ok(`module ${k} ${v} labelled`, allText.includes(`${k} ${v}`) || allText.replace(/_ /g, '_').includes(`${k} ${v}`));
for (let i = 1; i <= 8; i++) { const z = `TB-0${i}`; ok(`trust zone ${z} drawn as zone`, Object.values(cells).some(c => c.cq_kind === 'zone' && c.cq_zone === z)); }
const unknownC = [...new Set((allText.match(/\bC\d\d\b/g) || []).filter(x => !MODS[x]))];
ok('no unknown Cxx module IDs', unknownC.length === 0, unknownC.join(', '));
const unknownTB = [...new Set((allText.match(/\bTB-\d\d\b/g) || []).filter(x => !/^TB-0[1-8]$/.test(x)))];
ok('no unknown TB zone IDs', unknownTB.length === 0, unknownTB.join(', '));
pages.forEach((p, i) => ok(`page ${i + 1} carries exact project title`, Object.values(p.cells).some(c => text(c.label).includes(TITLE))));

// ---- edge catalogue coverage
const parseCsv = s => { const rows = []; let row = [], f = '', q = false; for (let i = 0; i < s.length; i++) { const ch = s[i]; if (q) { if (ch === '"' && s[i + 1] === '"') { f += '"'; i++; } else if (ch === '"') q = false; else f += ch; } else if (ch === '"') q = true; else if (ch === ',') { row.push(f); f = ''; } else if (ch === '\n') { row.push(f.replace(/\r$/, '')); rows.push(row); row = []; f = ''; } else f += ch; } if (f || row.length) { row.push(f); rows.push(row); } return rows; };
const rows = parseCsv(fs.readFileSync(CSV, 'utf8')); const hdr = rows.shift();
const cat = rows.filter(r => r.length > 1).map(r => Object.fromEntries(hdr.map((h, i) => [h, r[i]])));
const N_EDGES = 67; // 65 (D-48 v1.0) + E66/E67 (D-49 voice input)
ok(`catalogue has ${N_EDGES} edges`, cat.length === N_EDGES, `found ${cat.length}`);
const edgeCells = Object.values(cells).filter(c => c.edge === '1' && c.cq_edge_kind);
const zoneMatch = (want, got) => !want || want === 'Multiple' || want.split(/\s*\/\s*/).includes(got);
const cov = [];
for (const r of cat) {
  const pid = 'p' + r.primary_page.padStart(2, '0');
  const prim = edgeCells.filter(c => c.page === pid && (c.cq_edge_kind === 'cat' || c.cq_edge_kind === 'opt') && c.cq_edge === r.edge_id && c.cq_secondary !== '1');
  const sec = edgeCells.filter(c => c.cq_edge === r.edge_id && c.cq_secondary === '1').map(c => c.id);
  const al = edgeCells.filter(c => c.cq_edge_kind === 'alias' || (c.cq_aliases || '').length).filter(c => (c.cq_aliases || '').split('|').includes(r.edge_id)).map(c => c.id);
  const probs = [];
  if (!prim.length) probs.push('not drawn on primary page');
  // compound chain split (E51a → E51b): the chain's first source and last target stand for the catalogue ends
  const chainSplit = prim.length > 1 && prim.every(c => c.cq_split === 'chain');
  if (chainSplit) {
    const first = prim.find(c => !prim.some(o => o.target === c.source)), last = prim.find(c => !prim.some(o => o.source === c.target));
    if (!first || !last || first === last) probs.push('chain split is not contiguous');
    else {
      if (!refsOf(cells[first.source]).includes(r.source)) probs.push(`${first.id}: chain start does not stand for "${r.source}"`);
      if (!refsOf(cells[last.target]).includes(r.destination)) probs.push(`${last.id}: chain end does not stand for "${r.destination}"`);
      for (const c of prim) for (const cc of [cells[c.source], cells[c.target]]) if (![r.source_zone, r.destination_zone].includes(zoneOf(cc))) probs.push(`${c.id}: hop leaves the catalogue zones`);
    }
  }
  for (const c of chainSplit ? [] : prim) {
    const s = cells[c.source], t = cells[c.target];
    if (!refsOf(s).includes(r.source)) probs.push(`${c.id}: source cell ${s.id} does not stand for "${r.source}"`);
    if (!refsOf(t).includes(r.destination)) probs.push(`${c.id}: target cell ${t.id} does not stand for "${r.destination}"`);
    if (!zoneMatch(r.source_zone, zoneOf(s))) probs.push(`${c.id}: source zone ${zoneOf(s)} ≠ ${r.source_zone}`);
    if (!zoneMatch(r.destination_zone, zoneOf(t))) probs.push(`${c.id}: target zone ${zoneOf(t)} ≠ ${r.destination_zone}`);
  }
  cov.push({ r, prim, sec, al, probs });
}
const covered = cov.filter(x => !x.probs.length).length;
ok(`${N_EDGES}/${N_EDGES} edges drawn on primary page with correct direction and zones`, covered === N_EDGES, cov.filter(x => x.probs.length).map(x => `${x.r.edge_id}: ${x.probs.join('; ')}`).join(' | '));
const extraIds = [...new Set(edgeCells.filter(c => c.cq_edge && !c.cq_aliases).map(c => c.cq_edge))].filter(id => !cat.some(r => r.edge_id === id));
ok('no catalogue IDs outside E01–E67', extraIds.length === 0, extraIds.join(', '));
const csvEsc = v => /[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
const covRows = [['edge_id', 'source', 'destination', 'source_zone', 'destination_zone', 'primary_page', 'page_id', 'edge_cell_ids', 'drawn_source_cell', 'drawn_target_cell', 'alias_and_repeat_notes', 'verification_status']];
for (const x of cov) {
  const notes = [];
  if (x.al.length) notes.push(`page-01 grouped alias ${x.al.join(' ')}`);
  if (x.sec.length) notes.push(`repeated (secondary) ${x.sec.join(' ')}`);
  if (x.prim.length > 1) notes.push(`compound edge split into ${x.prim.map(c => c.id.split('_').pop()).join(' + ')}`);
  if (x.r.source === 'Application modules') notes.push('aggregate source: actual authorized callers only');
  if (x.r.source_zone === 'Multiple') notes.push('source zone Multiple: drawn from the API process container');
  covRows.push([x.r.edge_id, x.r.source, x.r.destination, x.r.source_zone, x.r.destination_zone, x.r.primary_page, 'p' + x.r.primary_page.padStart(2, '0'), x.prim.map(c => c.id).join(' '), [...new Set(x.prim.map(c => c.source))].join(' '), [...new Set(x.prim.map(c => c.target))].join(' '), notes.join('; '), x.probs.length ? 'FAIL: ' + x.probs.join('; ') : 'PASS (structural: endpoints, direction, zones, primary page)']);
}
fs.writeFileSync(path.join(OUT, 'Architecture_Edge_Coverage.csv'), covRows.map(r => r.map(csvEsc).join(',')).join('\n') + '\n');

// ---- boundary rules
const zpairs = new Set(cat.flatMap(r => r.source_zone.split(/\s*\/\s*/).flatMap(a => r.destination_zone.split(/\s*\/\s*/).map(b => `${a}>${b}`))));
const unapproved = [];
for (const c of edgeCells) {
  const s = cells[c.source], t = cells[c.target], zs = zoneOf(s), zt = zoneOf(t);
  if (c.cq_edge_kind === 'local') { if (zs !== zt) unapproved.push(`${c.id} local edge crosses ${zs}>${zt}`); continue; }
  if (zs !== zt && !zpairs.has(`${zs}>${zt}`) && !cat.some(r => r.edge_id === c.cq_edge && r.source_zone === 'Multiple')) unapproved.push(`${c.id} ${zs}>${zt}`);
}
ok('no cross-boundary route outside catalogue zone pairs; local flows stay in one zone', unapproved.length === 0, unapproved.join(', '));
const kindOf = c => chain(c).map(x => x.cq_kind).find(Boolean);
const isDb = c => /PostgreSQL|MongoDB|db_manager/.test(refsOf(c).join('|')) || kindOf(c) === 'db';
const forb = [];
for (const c of edgeCells) {
  const s = cells[c.source], t = cells[c.target], zs = zoneOf(s), zt = zoneOf(t), rs = refsOf(s).join('|'), rt = refsOf(t).join('|');
  if (zs === 'TB-01' && zt !== 'TB-01' && zt !== 'TB-02') forb.push(`${c.id} client→${zt}`);
  if (/Web UI/.test(rs) && (isDb(t) || /Isolated Admin Worker/.test(rt))) forb.push(`${c.id} UI→DB/worker`);
  if (/Unified LLM provider|Ollama|Gemini|Speech-to-Text|Local ASR adapter/.test(rs) && (isDb(t) || /Isolated Admin Worker/.test(rt))) forb.push(`${c.id} model/ASR→DB/worker`);
  if (/Nginx/.test(rs) && !/Spring Boot API/.test(rt)) forb.push(`${c.id} Nginx→non-API`);
  if (zs === 'TB-08' && zt !== 'TB-08') forb.push(`${c.id} research→${zt}`);
  if (/Isolated Admin Worker/.test(rt) && !/live_db_admin|Isolated Admin Worker/.test(rs)) forb.push(`${c.id} non-C07→worker`);
  if (/Gemini|Brevo/.test(rt) && c.cq_edge_kind !== 'opt') forb.push(`${c.id} external call not marked optional`);
}
ok('forbidden paths absent, local flows included (UI/model/Nginx/research/worker/external rules)', forb.length === 0, forb.join(', '));

// ---- semantic workflow, alias and routing rules (AR-01..AR-06, AR-08)
require('./semantic.js')({ pages, cells, cat, ok, refsOf, zoneOf, chain, text, unesc });
require('./voice.js')({ pages, cells, cat, ok, refsOf, text, unesc }); // v1.1.2: D-49 voice input

// ---- decisions
const DEC = require('./model.js').DEC, decPages = require('./model.js').decPages;
const decIds = Object.keys(DEC);
ok('39 approved directions mapped', decIds.length === 39, `found ${decIds.length}`);
if (DECSRC) {
  const src = fs.statSync(DECSRC).isFile() ? fs.readFileSync(DECSRC, 'utf8') : fs.readdirSync(DECSRC).filter(f => f.endsWith('.md')).map(f => fs.readFileSync(path.join(DECSRC, f), 'utf8')).join('\n');
  const want = [...new Set(src.match(/\b(AD-(0[1-9]|1[0-6])|CI-0[1-8]|IC-0[1-9]|SB-0[1-6])\b/g))].sort();
  ok('decision set equals the source pack set', JSON.stringify(want) === JSON.stringify([...decIds].sort()), `pack ${want.length}`);
}
const decMiss = [];
for (const [k, v] of Object.entries(DEC)) for (const pg of decPages(v)) { if (pg === '01') continue; const p = pages.find(x => x.id === 'p' + pg); if (!Object.values(p.cells).some(c => text(c.label).includes(k))) decMiss.push(`${k}@${pg}`); }
ok('decision IDs present on each mapped detail page (presence only; not proof of the control)', decMiss.length === 0, decMiss.join(', '));

// ---- secrets / scope hygiene
const sec = xml.match(/(password\s*[=:]\s*\S+|api[_-]?key\s*[=:]|BEGIN [A-Z ]*PRIVATE KEY|\bsk-[A-Za-z0-9]{16,}|AKIA[0-9A-Z]{16}|mongodb(\+srv)?:\/\/[^"\s]*@|postgres(ql)?:\/\/[^"\s]*@|eyJ[A-Za-z0-9_-]{20,})/gi) || [];
ok('no secrets / connection strings / tokens in the diagram', sec.length === 0, sec.slice(0, 3).join(', '));
const pii = xml.match(/\b[\w.+-]+@[\w-]+\.[\w.]+\b/g) || [];
ok('no e-mail addresses in the diagram', pii.length === 0, pii.slice(0, 3).join(', '));
const scope = ['microservices', 'Kubernetes', 'Kafka', 'Redis', 'AWS', 'Azure', 'GCP', 'fine-tun', 'FR-21'].filter(w => new RegExp(w, 'i').test(allText));
manual('scope terms: occurrences listed for human review', `mentions: ${scope.join(', ')}; whether each is negated is a manual judgement`);
const imgs = (xml.match(/shape=image|data:image/g) || []).length;
ok('editable vector cells only (no embedded images)', imgs === 0, `${imgs}`);

const nAuto = res.filter(r => r.pass !== null).length, nMan = res.length - nAuto;
const nCells = Object.values(cells).filter(c => c.vertex === '1').length, nEdges = edgeCells.length;
fs.mkdirSync(WORK, { recursive: true });
fs.writeFileSync(path.join(WORK, 'check_results.json'), JSON.stringify({ fails, automated: nAuto, manual: nMan, vertices: nCells, edges: nEdges, covered, results: res }, null, 1));
for (const r of res) console.log(`${r.pass === null ? 'MANUAL' : r.pass ? 'PASS' : 'FAIL'}  [${r.group}] ${r.name}${r.detail ? '  [' + r.detail + ']' : ''}`);
console.log(`\nvertices=${nCells} edges=${nEdges} coverage=${covered}/${N_EDGES} failures=${fails}`);
process.exit(fails ? 1 : 0);
