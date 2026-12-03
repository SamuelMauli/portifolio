// Gera Doc/SamuelMauli_<lang>.pdf a partir de cv/cv.html (Chrome headless via Playwright).
// Uso: node cv/build.mjs [lang ...]   (padrão: todos). Falha se houver overflow.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire('/Users/vanlink/.claude/work/shot/');
const { chromium } = require('playwright-core');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ALL = ['pt', 'en', 'es', 'fr', 'de', 'it', 'ja', 'zh'];
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const A4_PX = Math.round((297 / 25.4) * 96); // 1123
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };

const srv = http.createServer((req, res) => {
  const f = path.join(root, 'cv', path.basename(new URL(req.url, 'http://x').pathname) || 'cv.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(0, '127.0.0.1');
await new Promise((r) => srv.once('listening', r));
const base = `http://127.0.0.1:${srv.address().port}/cv.html`;

fs.mkdirSync('/tmp/pf', { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME });
let failed = false;
for (const lang of langs) {
  const p = await browser.newPage({ viewport: { width: 794, height: A4_PX } });
  await p.goto(`${base}?lang=${lang}`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const m = await p.evaluate(() => {
    const page = document.getElementById('page'), body = document.querySelector('.body');
    // #end fica depois do último bloco: precisa terminar antes do fim da área útil
    const colOver = document.getElementById('end').getBoundingClientRect().top - body.getBoundingClientRect().bottom;
    return { doc: document.documentElement.scrollHeight, pageScroll: page.scrollHeight, bodyClient: body.clientHeight,
             bodyScroll: body.scrollHeight, colOver, lang: document.documentElement.lang,
             named: !!document.getElementById('name').textContent && document.querySelectorAll('.job').length > 0 };
  });
  // overflow: documento mais alto que A4, ou coluna mais alta que a área útil do corpo
  // render vazio (JS quebrado) também é falha
  const over = !m.named || m.doc > A4_PX || m.pageScroll > A4_PX || m.bodyScroll > m.bodyClient + 1 || m.colOver > 0.5;
  console.log(`${lang}: doc=${m.doc}px page=${m.pageScroll}px (A4=${A4_PX}) body ${m.bodyScroll}/${m.bodyClient} folga=${(-m.colOver).toFixed(0)}px ${over ? 'OVERFLOW' : 'ok'}`);
  if (lang === 'pt' || lang === 'ja') await p.screenshot({ path: `/tmp/pf/cv_${lang}.png`, fullPage: true });
  if (over) { failed = true; await p.close(); continue; }
  await p.pdf({ path: path.join(root, 'Doc', `SamuelMauli_${lang}.pdf`), preferCSSPageSize: true, printBackground: true });
  await p.close();
}
await browser.close(); srv.close();
if (failed) { console.error('FALHA: overflow detectado'); process.exit(1); }
