// Optional browser check (needs Playwright): node tests/browser.cjs
// Serves the repo, opens demo/index.html in Chromium and checks that
//  1) the Riyal font loads and covers U+20C1
//  2) in the RTL paragraph the sign is drawn to the LEFT of the number
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 700 } });
  let fontRequests = 0; p.on('request', q => { if (q.url().endsWith('.woff2')) fontRequests++; });
  await p.goto(`http://127.0.0.1:${srv.address().port}/demo/index.html`);
  await p.waitForFunction(() => document.documentElement.dataset.riyal);
  const res = await p.evaluate(() => {
    const pos = (id) => {
      const node = document.getElementById(id).firstChild; const t = node.textContent;
      const r = document.createRange();
      const at = (i) => { r.setStart(node, i); r.setEnd(node, i + 1); return r.getBoundingClientRect(); };
      return { sign: at(t.indexOf('⃁')).left, digit: at(t.search(/[0-9]/)).left };
    };
    return { supported: document.documentElement.dataset.riyal, plain: pos('plain') };
  });
  await p.screenshot({ path: path.join(root, 'docs', 'demo.png') });
  await b.close(); srv.close();
  const ok = res.supported === 'yes' && res.plain.sign < res.plain.digit && fontRequests >= 1;
  console.log(JSON.stringify({ ...res, fontRequests }), ok ? 'OK' : 'FAIL');
  process.exit(ok ? 0 : 1);
});
