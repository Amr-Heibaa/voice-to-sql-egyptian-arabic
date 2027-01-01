// A4 PDF (figure 150 mm wide, 25 mm margins, caption) and actual-size 6.3 in @ 150 dpi PNG, from the SVG twin. Local headless Chrome only.
// Usage: node scripts/a4.js <outDir> <pdfName>
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..')), NAME = process.argv[3] || 'ClearQuery_System_Architecture_Academic_v1.4.0';
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(fs.existsSync);
const svg = fs.readFileSync(path.join(OUT, 'svg', 'Figure_4.1_System_Architecture.svg'), 'utf8').replace(/^<\?xml[^>]*>\s*/, '');
const W = process.env.CQ_WORK ? path.resolve(process.env.CQ_WORK) : path.join(OUT, '_work'), url = f => 'file:///' + f.replace(/\\/g, '/');
fs.writeFileSync(path.join(W, 'a4.html'), '<!DOCTYPE html><html><head><meta charset="utf-8"><style>@page{size:A4;margin:25mm}html,body{margin:0}</style></head><body>'
  + svg.replace('<svg ', '<svg style="width:150mm;height:232.5mm" ') + '<p style="font:11pt Arial;margin:4mm 0 0">Figure 4.1: ClearQuery System Architecture</p></body></html>');
fs.writeFileSync(path.join(W, 'actual.html'), '<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0}</style></head><body>' + svg.replace('<svg ', '<svg style="display:block;width:945px;height:1465px" ') + '</body></html>');
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'cq-a4-'));
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${prof}`, '--no-first-run'];
try {
  const pdf = path.join(OUT, NAME + '.pdf');
  execFileSync(CHROME, [...base, '--no-pdf-header-footer', '--virtual-time-budget=5000', `--print-to-pdf=${pdf}`, url(path.join(W, 'a4.html'))], { stdio: 'ignore' });
  execFileSync(CHROME, [...base, '--window-size=945,1465', '--virtual-time-budget=5000', `--screenshot=${path.join(W, 'actual_size_6.3in_150dpi.png')}`, url(path.join(W, 'actual.html'))], { stdio: 'ignore' });
  const b = fs.readFileSync(pdf, 'latin1'), pages = (b.match(/\/Type\s*\/Page[^s]/g) || []).length, box = (b.match(/\/MediaBox\s*\[([^\]]*)\]/) || [])[1];
  if (pages !== 1) throw new Error('A4 PDF must have 1 page, got ' + pages);
  console.log('a4 pdf', path.basename(pdf), 'pages', pages, 'MediaBox', box && box.trim());
} finally { fs.rmSync(prof, { recursive: true, force: true }); }
