// 自動遊戲測試：用 Chromium（軟體繪圖 WebGL 2）載入每款遊戲，
// 做正常遊玩、破壞性和存檔竄改測試，每個問題送一筆到反饋 API。
// 沒有設定 FOX_FEEDBACK_KEY 時只印出問題、不送出（方便先試跑）。
import { chromium, devices } from 'playwright';
import fs from 'node:fs/promises';

const ENDPOINT = 'https://kiwifox-pet-hub.fly.dev/hub/feedback';
const KEY = process.env.FOX_FEEDBACK_KEY || '';
const OUT = 'test-output';
const MAX_POSTS = 25;
const BOOT_TIMEOUT = 150_000; // 軟體繪圖比較慢，給 2.5 分鐘

const BASE = 'https://kiwifoxgame-ctrl.github.io';
const TARGETS = [
  { game: 'foxtd',      name: '仙狐御界',   url: `${BASE}/fox-td-pub/`,      cocos: true,  prefix: 'foxtd' },
  { game: 'foxsurvive', name: '仙狐倖存者', url: `${BASE}/fox-survive-pub/`, cocos: true,  prefix: 'foxsurvive' },
  { game: 'foxtower',   name: '狐火鎮淵',   url: `${BASE}/fox-tower-pub/`,   cocos: true,  prefix: 'foxtower' },
  { game: 'foxrush',    name: '仙狐疾行',   url: `${BASE}/fox-rush-pub/`,    cocos: false, prefix: 'foxrush' },
  { game: 'dualseal',   name: '雙璽',       url: `${BASE}/dual-seal-pub/`,   cocos: false, prefix: 'dualseal' },
];

const VIEWPORTS = [
  { label: 'pc chrome',      platform: 'pc chrome (actions)',      ctx: { viewport: { width: 1440, height: 810 } } },
  { label: 'android chrome', platform: 'android chrome (actions)', ctx: { ...devices['Pixel 7'] } },
];

const CHROME_ARGS = [
  '--use-angle=swiftshader',
  '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist',
  '--enable-webgl',
];

const issues = [];
function addIssue(i) {
  const title = clean(i.title).slice(0, 120);
  if (issues.some(x => x.game === i.game && x.title === title)) return;
  issues.push({ ...i, title, body: clean(i.body || '').slice(0, 3800), steps: clean(i.steps || '').slice(0, 3800) });
}

// 把錯誤訊息裡的網址、程式碼符號拿掉，避免反饋內容被當成指令或連結
function clean(s) {
  return String(s)
    .replace(/https?:\/\/\S+/g, '[網址]')
    .replace(/\b[\w.-]+\.(com|io|dev|net|org|app|js|json)\b/gi, '[檔案或網域]')
    .replace(/[<>`{}]/g, ' ')
    .replace(/\s+\n/g, '\n')
    .trim();
}
// 讓同一種錯誤每次標題都一樣，伺服器才會合併計數
function normalize(msg) {
  return clean(msg).replace(/\d+/g, 'N').replace(/\s+/g, ' ').slice(0, 70);
}

async function testOne(browser, t, vp) {
  const ctx = await browser.newContext(vp.ctx);
  const page = await ctx.newPage();
  const errors = [];
  const failed = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('requestfailed', r => {
    const u = r.url();
    if (u.startsWith(BASE)) failed.push(u.replace(BASE, ''));
  });
  const shot = async tag => page.screenshot({ path: `${OUT}/${t.game}-${vp.label.replace(' ', '_')}-${tag}.png` }).catch(() => {});
  const base = { game: t.game, platform: vp.platform, url: t.url };

  await page.goto(t.url, { waitUntil: 'load', timeout: 60_000 });

  // 1) WebGL 2 是否可用（確認測試環境本身沒問題）
  const gl = await page.evaluate(() => {
    const c = document.createElement('canvas');
    const g2 = !!c.getContext('webgl2');
    const g1 = !!document.createElement('canvas').getContext('webgl');
    return { g2, g1 };
  });
  console.log(`[${t.game} ${vp.label}] WebGL2=${gl.g2} WebGL1=${gl.g1}`);

  // 2) 載入：Cocos 遊戲等開機畫面消失
  if (t.cocos) {
    const t0 = Date.now();
    const booted = await page.waitForSelector('#foxBoot', { state: 'detached', timeout: BOOT_TIMEOUT })
      .then(() => true).catch(() => false);
    console.log(`[${t.game} ${vp.label}] 開機 ${booted ? '完成' : '逾時'}，${Math.round((Date.now() - t0) / 1000)} 秒`);
    if (!booted) {
      await shot('boot-timeout');
      if (gl.g2 || gl.g1) {
        addIssue({ ...base, kind: 'crash', severity: 'critical',
          title: `${vp.label} 載入畫面在 ${BOOT_TIMEOUT / 1000} 秒內沒有進入遊戲`,
          body: `瀏覽器支援 WebGL（WebGL2：${gl.g2}），但開機畫面一直沒有消失。主控台錯誤：\n${errors.slice(0, 5).map(clean).join('\n') || '無'}`,
          steps: '1. 開啟遊戲網頁\n2. 等待載入' });
      } else {
        console.log('  這台測試機沒有 WebGL，不算遊戲問題，略過回報');
      }
      await ctx.close();
      return;
    }
  } else {
    await page.waitForTimeout(5000);
  }
  await shot('loaded');

  // 3) 正常操作 + 破壞性：在畫面上隨機點擊、按鍵、改視窗大小
  const box = vp.ctx.viewport || { width: 412, height: 915 };
  for (let i = 0; i < 60; i++) {
    const x = Math.floor(Math.random() * box.width);
    const y = Math.floor(Math.random() * box.height);
    await page.mouse.click(x, y).catch(() => {});
    if (i % 10 === 0) await page.keyboard.press(['Space', 'Enter', 'Escape', 'ArrowUp', 'ArrowLeft'][i % 5]).catch(() => {});
    await page.waitForTimeout(250);
  }
  if (vp.ctx.viewport) {
    await page.setViewportSize({ width: 600, height: 900 });
    await page.waitForTimeout(1500);
    await page.setViewportSize(vp.ctx.viewport);
  }
  await shot('after-play');

  // 4) 重新整理後是否還能正常載入
  await page.reload({ waitUntil: 'load' }).catch(() => {});
  await page.waitForTimeout(t.cocos ? 20_000 : 5000);
  await shot('after-reload');

  // 5) 存檔竄改：把本機存檔改成壞資料，重新整理看會不會壞掉
  const keys = await page.evaluate(() => Object.keys(localStorage));
  const before = errors.length;
  await page.evaluate(ks => {
    for (const k of ks) {
      const v = localStorage.getItem(k) || '';
      if (v.startsWith('{') || v.startsWith('[')) localStorage.setItem(k, v.slice(0, Math.floor(v.length / 2)));
      else if (/^\d+$/.test(v)) localStorage.setItem(k, '-999999999');
      else localStorage.setItem(k, 'xx' + v.split('').reverse().join(''));
    }
  }, keys);
  await page.reload({ waitUntil: 'load' }).catch(() => {});
  const bootedAgain = t.cocos
    ? await page.waitForSelector('#foxBoot', { state: 'detached', timeout: BOOT_TIMEOUT }).then(() => true).catch(() => false)
    : true;
  await page.waitForTimeout(5000);
  await shot('after-tamper');
  if (!bootedAgain) {
    addIssue({ ...base, kind: 'crash', severity: 'high',
      title: '本機存檔損毀時遊戲無法載入',
      body: `把瀏覽器本機的 ${keys.length} 筆存檔改成損毀或極端數值後重新整理，遊戲停在載入畫面，沒有提示也沒有自動重置。`,
      steps: '1. 正常遊玩讓本機產生存檔\n2. 把本機存檔改成不完整的資料\n3. 重新整理' });
  }
  const tamperErrors = errors.slice(before);

  // 6) 主控台錯誤：每種錯誤一筆
  const seen = new Set();
  for (const e of errors) {
    const n = normalize(e);
    if (seen.has(n)) continue;
    seen.add(n);
    const afterTamper = tamperErrors.includes(e);
    addIssue({ ...base, kind: 'bug', severity: afterTamper ? 'medium' : 'high',
      title: `${afterTamper ? '存檔損毀後' : ''}主控台錯誤：${n}`,
      body: `測試中出現的錯誤訊息：\n${clean(e).slice(0, 1500)}`,
      steps: afterTamper ? '1. 把本機存檔改成損毀資料\n2. 重新整理\n3. 看主控台' : '1. 開啟遊戲並隨機操作約 15 秒\n2. 看主控台' });
  }
  for (const f of [...new Set(failed)].slice(0, 5)) {
    addIssue({ ...base, kind: 'bug', severity: 'medium',
      title: `資源載入失敗：${normalize(f.split('/').pop() || f)}`,
      body: `遊戲網站上的資源下載失敗，路徑：${clean(f)}`,
      steps: '1. 開啟遊戲網頁\n2. 看網路請求' });
  }
  await ctx.close();
}

async function post(i) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'x-feedback-key': KEY };
  const body = JSON.stringify({ ...i, tester: 'github-actions' });
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers, body, signal: AbortSignal.timeout(25_000) });
      const j = await r.json().catch(() => ({}));
      console.log(`  POST ${r.status} ${JSON.stringify(j)} ← ${i.game} ${i.title}`);
      if (r.status !== 429 && r.status < 500) return r.status;
    } catch (e) {
      console.log(`  POST 失敗（第 ${attempt} 次）：${e.message}`);
    }
    await new Promise(r => setTimeout(r, 5000 * attempt));
  }
  return 0;
}

await fs.mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ args: CHROME_ARGS });
for (const t of TARGETS) {
  for (const vp of VIEWPORTS) {
    try { await testOne(browser, t, vp); }
    catch (e) { console.log(`[${t.game} ${vp.label}] 測試本身出錯：${e.message}`); }
  }
}
await browser.close();

await fs.writeFile(`${OUT}/issues.json`, JSON.stringify(issues, null, 2));
console.log(`\n共 ${issues.length} 個問題`);
if (!KEY) {
  console.log('沒有設定 FOX_FEEDBACK_KEY，這次只印出、不送出。');
} else {
  for (const i of issues.slice(0, MAX_POSTS)) await post(i);
  if (issues.length > MAX_POSTS) console.log(`超過 ${MAX_POSTS} 筆，其餘只存在 issues.json`);
}
