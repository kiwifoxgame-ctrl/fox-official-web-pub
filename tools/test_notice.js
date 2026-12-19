// 維護公告檢查：node tools/test_notice.js（自己起一個臨時伺服器，四種語言各截一張到 tools/shots/）
const http = require('http'), fs = require('fs'), path = require('path');
const puppeteer = require('C:/ClaudeWorkSpace/foxtd-e2e/node_modules/puppeteer-core');
const R = path.join(__dirname, '..'), OUT = path.join(__dirname, 'shots'); fs.mkdirSync(OUT, { recursive: true });
let data = {}, fails = 0; const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) fails++; };
const srv = http.createServer((q, s) => {
  const u = q.url.split('?')[0];
  if (u === '/n.json') { s.writeHead(200, { 'content-type': 'application/json' }); return s.end(typeof data === 'string' ? data : JSON.stringify(data)); }
  if (u === '/notice.js') { s.writeHead(200, { 'content-type': 'text/javascript' }); return s.end(fs.readFileSync(path.join(R, 'notice.js'))); }
  s.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  s.end('<body style="margin:0;background:#234;height:100vh"><canvas style="width:100%;height:100%;background:#345"></canvas><script src="/notice.js" data-game="foxtd" data-lang-key="foxtd.lang" data-src="/n.json"></script></body>');
});
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const B = 'http://127.0.0.1:' + srv.address().port + '/';
  const b = await puppeteer.launch({ executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', headless: 'new', defaultViewport: { width: 405, height: 720 } });
  const bar = p => p.evaluate(() => { const e = [...document.querySelectorAll('div')].find(d => d.style.position === 'fixed'); return e && e.style.display !== 'none' ? e.firstChild.textContent : ''; });
  const soon = new Date(Date.now() + 600000).toISOString(), past = new Date(Date.now() - 60000).toISOString();
  const open = async lang => { const p = await (await b.createBrowserContext()).newPage(); await p.goto(B); if (lang) { await p.evaluate(l => localStorage.setItem('foxtd.lang', l), lang); await p.reload(); } await new Promise(r => setTimeout(r, 500)); return p; };
  data = {}; let p = await open(); ok(await bar(p) === '', '沒有公告：不顯示');
  data = { foxsurvive: { until: soon } }; p = await open(); ok(await bar(p) === '', '別款遊戲的公告：不顯示');
  data = { foxtd: { until: past } }; p = await open(); ok(await bar(p) === '', '過期的公告：不顯示');
  data = '<html>404'; p = await open(); ok(await bar(p) === '', '讀到的不是 JSON：不顯示、不出錯');
  data = { foxtd: { until: soon } };
  for (const [l, word] of [['zh-TW', '伺服器維護中'], ['zh-CN', '服务器维护中'], ['en', 'Server maintenance'], ['ja', 'メンテナンス中']]) {
    p = await open(l); const t = await bar(p); ok(t.includes(word), `${l}：${t}`); await p.screenshot({ path: path.join(OUT, `notice-${l}.png`), clip: { x: 0, y: 0, width: 405, height: 120 } });
  }
  await p.evaluate(() => document.querySelector('button').click()); ok(await bar(p) === '', '按 × 收起');
  await p.evaluate(() => __foxNotice.check()); await new Promise(r => setTimeout(r, 400)); ok(await bar(p) === '', '收起後同一則不再跳出來');
  data = { all: { until: soon, text: { 'zh-TW': '自訂訊息' } } }; p = await open('zh-TW'); ok((await bar(p)).includes('自訂訊息'), '「all」對每款都顯示，可自訂文字');
  data = {}; await p.evaluate(() => __foxNotice.check()); await new Promise(r => setTimeout(r, 400)); ok(await bar(p) === '', '公告撤下後，下次檢查就消失');
  await b.close(); srv.close(); console.log(fails ? 'NOTICE TEST FAILED' : 'NOTICE TEST PASS'); process.exit(fails ? 1 : 0);
})();
