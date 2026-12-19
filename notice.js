// 維護公告：各款遊戲的 index.html 用一行載入這支程式，
//   <script async src="https://kiwifoxgame-ctrl.github.io/fox-official-web-pub/notice.js" data-game="foxtd" data-lang-key="foxtd.lang"></script>
// 它讀同一個資料夾的 notice.json，該遊戲有公告而且還沒過期，就在畫面最上方顯示一行字（可以按 × 收起）。
// 公告由 tools/notice.py 發出與撤下（部署伺服器前發、部署完撤）。讀不到、格式不對都當作沒有公告，不影響遊戲。
(function () {
  if (window.__foxNotice) return;
  var me = document.currentScript || {}, ds = me.dataset || {};
  var game = ds.game || '', src = ds.src || (me.src ? me.src.replace(/notice\.js.*$/, 'notice.json') : 'notice.json');
  var TEXT = {
    'zh-TW': '伺服器維護中，連線功能可能暫時中斷，稍後就會恢復。',
    'zh-CN': '服务器维护中，联机功能可能暂时中断，稍后就会恢复。',
    en: 'Server maintenance in progress. Online features may be briefly unavailable.',
    ja: 'サーバーメンテナンス中です。オンライン機能が一時的に使えない場合があります。'
  };
  function lang() {
    var l = '';
    try { l = (ds.langKey && localStorage.getItem(ds.langKey)) || ''; } catch (e) { /* 無痕模式 */ }
    if (!l && ds.htmlLang !== undefined) l = document.documentElement.lang || '';     // data-html-lang：遊戲把語言寫在 <html lang>
    l = String(l || (navigator.languages && navigator.languages[0]) || navigator.language || 'zh-TW').toLowerCase();
    if (l.indexOf('zh') === 0) return /cn|sg|my|hans/.test(l) ? 'zh-CN' : 'zh-TW';
    return l.indexOf('ja') === 0 ? 'ja' : l.indexOf('en') === 0 ? 'en' : 'zh-TW';
  }
  var bar = null, shut = '';
  function show(text, id) {
    if (shut === id) return;
    if (!bar) {
      bar = document.createElement('div');
      bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;gap:.8em;' +
        'padding:.5em 2.6em .5em 1em;padding-top:max(.5em,env(safe-area-inset-top));background:rgba(120,40,20,.94);color:#fff;' +
        'font:600 14px/1.4 "PingFang TC","Microsoft JhengHei","Noto Sans TC","Hiragino Sans",sans-serif;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.35)';
      var t = document.createElement('span'), x = document.createElement('button');
      x.textContent = '×'; x.setAttribute('aria-label', 'close');
      x.style.cssText = 'position:absolute;right:.4em;top:50%;transform:translateY(-50%);width:2em;height:2em;border:0;background:none;color:#fff;font-size:18px;cursor:pointer';
      x.onclick = function () { shut = bar.dataset.id; hide(); };
      bar.appendChild(t); bar.appendChild(x); (document.body || document.documentElement).appendChild(bar);
    }
    bar.dataset.id = id; bar.firstChild.textContent = '🔧 ' + text; bar.style.display = 'flex';
  }
  function hide() { if (bar) bar.style.display = 'none'; }
  function check() {
    var x = new XMLHttpRequest();
    x.open('GET', src + (src.indexOf('?') < 0 ? '?' : '&') + 't=' + Math.floor(Date.now() / 60000));   // 每分鐘換網址，避開快取
    x.timeout = 8000;
    x.onload = function () {
      var list = [], d = null;
      try { d = JSON.parse(x.responseText); } catch (e) { /* 當作沒有 */ }
      if (d && typeof d === 'object') for (var k in d) if ((game === 'site' || k === game || k === 'all') && d[k] && Date.parse(d[k].until) > Date.now()) list.push(d[k]);
      if (!list.length) return hide();
      var n = list[0], L = lang(), msg = (n.text && (n.text[L] || n.text['zh-TW'])) || TEXT[L];
      show(msg, String(n.until) + msg);
    };
    x.onerror = x.ontimeout = function () { /* 讀不到就維持現狀 */ };
    try { x.send(); } catch (e) { /* 離線 */ }
  }
  window.__foxNotice = { check: check };
  check(); setInterval(check, 120000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
})();
