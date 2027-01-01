// Local render + rendered-layout QA with an already-installed Chrome/Edge (headless). No network, no installs.
// Usage: node render.js <outDir> [scale=1.6]
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..')), SCALE = process.argv[3] || '1.6';
const WORK = process.env.CQ_WORK ? path.resolve(process.env.CQ_WORK) : path.join(OUT, '_work');
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
if (!CHROME) { console.error('No local Chrome/Edge found: export manually from draw.io desktop (File > Export as > PNG, zoom 160%, border 0).'); process.exit(2); }
const prof = path.join(WORK, 'chrome-profile');
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-networking', `--user-data-dir=${prof}`];
const url = f => 'file:///' + f.replace(/\\/g, '/');
const pngSize = f => { const b = fs.readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
const pages = JSON.parse(fs.readFileSync(path.join(WORK, 'pages.json'), 'utf8'));
const qa = {};
fs.mkdirSync(path.join(OUT, 'png'), { recursive: true });
for (const p of pages) {
  const html = path.join(WORK, p.file + '.html');
  const dom = execFileSync(CHROME, [...base, `--window-size=${p.w},${p.h}`, '--force-device-scale-factor=1', '--virtual-time-budget=3000', '--dump-dom', url(html)], { encoding: 'utf8', maxBuffer: 64 << 20 });
  const m = dom.match(/<pre id="qa"[^>]*>([\s\S]*?)<\/pre>/);
  qa[p.id] = m ? JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')) : { error: 'QA script produced no output' };
  const png = path.join(OUT, 'png', p.file + '.png');
  execFileSync(CHROME, [...base, `--window-size=${p.w},${p.h}`, `--force-device-scale-factor=${SCALE}`, '--virtual-time-budget=3000', `--screenshot=${png}`, url(html)], { stdio: 'ignore' });
  qa[p.id].png = { file: path.relative(OUT, png), size: pngSize(png) };
}
const pdf = path.join(OUT, (process.argv[4] || 'ClearQuery_System_Architecture_Academic_v1.4.0') + '.pdf');
execFileSync(CHROME, [...base, '--no-pdf-header-footer', '--virtual-time-budget=5000', `--print-to-pdf=${pdf}`, url(path.join(WORK, 'all.html'))], { stdio: 'ignore' });
const pdfPages = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
fs.writeFileSync(path.join(WORK, 'render_qa.json'), JSON.stringify({ chrome: CHROME, scale: SCALE, pdf: { file: path.basename(pdf), pages: pdfPages, bytes: fs.statSync(pdf).size }, pages: qa }, null, 1));
for (const [id, r] of Object.entries(qa)) console.log(id, r.png.size.join('x'), 'overflow', (r.overflow || []).length, 'lab×node', (r.labelHitsNode || []).length, 'lab×lab', (r.labelHitsLabel || []).length, 'lab×edge', (r.labelHitsEdge || []).length, 'out', (r.labelOutOfCanvas || []).length);
console.log('pdf pages', pdfPages);
