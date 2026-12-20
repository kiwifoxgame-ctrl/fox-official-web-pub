(function () {
  var LANGS = ['zh-Hant', 'zh-Hans', 'en', 'ja'];
  var LABEL = ['繁體中文', '简体中文', 'English', '日本語'];
  var T = {
    title: ['KiwiFox Culture 官方網站', 'KiwiFox Culture 官方网站', 'KiwiFox Culture — Official Site', 'KiwiFox Culture 公式サイト'],
    heroTitle: ['狐仙們的遊戲，都在這裡', '狐仙们的游戏，都在这里', 'All our games, in one place', '狐仙たちのゲーム、ぜんぶここに'],
    heroSub: [
      '免下載、免安裝，開瀏覽器就能玩。點圖示看說明，或直接開始。',
      '免下载、免安装，打开浏览器就能玩。点图标看说明，或直接开始。',
      'No download, no install — they run right in your browser. Tap an icon for details, or just start playing.',
      'ダウンロードもインストールも不要、ブラウザですぐ遊べます。アイコンをタップして説明を見るか、そのまま始めましょう。',
    ],
    secGames: ['遊戲一覽', '游戏一览', 'Games', 'ゲーム一覧'],
    secHow: ['開始之前', '开始之前', 'Before you start', '遊ぶ前に'],
    how1: [
      '所有遊戲都是網頁版，手機與電腦的瀏覽器都能開。',
      '所有游戏都是网页版，手机与电脑的浏览器都能打开。',
      'Every game is a web game and opens in a phone or desktop browser.',
      'すべてブラウザゲームです。スマホでも PC でも開けます。',
    ],
    how2: [
      '進度存在瀏覽器裡；清除瀏覽資料會連存檔一起清掉。有帳號或雲端存檔功能的遊戲，建議先綁定。',
      '进度存在浏览器里；清除浏览数据会连存档一起清掉。有账号或云端存档功能的游戏，建议先绑定。',
      'Progress is stored in your browser, so clearing site data erases it. Where a game offers an account or cloud save, link it first.',
      '進行状況はブラウザに保存されます。閲覧データを消去するとセーブも消えるので、アカウントやクラウドセーブがあるゲームは先に連携しておきましょう。',
    ],
    how3: [
      '遊戲會持續更新，新內容寫在各遊戲裡的更新公告。',
      '游戏会持续更新，新内容写在各游戏里的更新公告。',
      'The games are updated regularly; see the in-game news for what changed.',
      'ゲームは随時アップデートされます。内容は各ゲーム内のお知らせをご覧ください。',
    ],
    play: ['開始遊戲', '开始游戏', 'Play', 'プレイ'],
    howTo: ['怎麼玩', '怎么玩', 'How to play', '遊び方'],
    feat: ['特色', '特色', 'Features', '特徴'],
    xmasBanner: ['🎄 聖誕雪夜 · 狐仙們祝你佳節愉快', '🎄 圣诞雪夜 · 狐仙们祝你佳节愉快', '🎄 Christmas Snow Night — happy holidays from the fox spirits', '🎄 クリスマス雪夜 · 狐仙たちからメリークリスマス'],
    xmasEvent: ['🎁 聖誕活動', '🎁 圣诞活动', '🎁 Christmas event', '🎁 クリスマスイベント'],
    foot: ['感謝遊玩', '感谢游玩', 'Thanks for playing', '遊んでくれてありがとう'],
  };

  function pick() {
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) >= 0) return q;
    try { var s = localStorage.getItem('kf_lang'); if (LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var n = (navigator.language || 'zh-Hant').toLowerCase();
    if (n.indexOf('zh') === 0) return /cn|sg|hans/.test(n) ? 'zh-Hans' : 'zh-Hant';
    if (n.indexOf('ja') === 0) return 'ja';
    return 'en';
  }
  function xmasOn() {
    var q = new URLSearchParams(location.search).get('xmas');
    if (q === '1') return true;
    if (q === '0') return false;
    var d = new Date();
    return d.getMonth() === 11 && d.getDate() >= 20 && d.getDate() <= 26;
  }
  var XMAS = xmasOn();
  function snow() {
    if (!XMAS || document.getElementById('snow')) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var c = document.createElement('canvas');
    c.id = 'snow'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var x = c.getContext('2d'), W, H, f = [];
    function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
    size(); addEventListener('resize', size);
    var n = Math.min(90, Math.round(innerWidth / 14));
    for (var k = 0; k < n; k++) f.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, v: .4 + Math.random() * 1, p: Math.random() * 6.28 });
    (function tick() {
      x.clearRect(0, 0, W, H);
      x.fillStyle = 'rgba(255,255,255,.85)';
      f.forEach(function (s) {
        s.y += s.v; s.p += .015; s.x += Math.sin(s.p) * .5;
        if (s.y > H + 5) { s.y = -5; s.x = Math.random() * W; }
        x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.283); x.fill();
      });
      requestAnimationFrame(tick);
    })();
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function list(items) {
    var ul = el('ul');
    items.forEach(function (s) { ul.appendChild(el('li', null, s)); });
    return ul;
  }

  function render(lang) {
    var i = LANGS.indexOf(lang);
    document.documentElement.lang = lang;
    document.title = T.title[i];
    document.querySelectorAll('[data-t]').forEach(function (n) { n.textContent = T[n.dataset.t][i]; });

    var langs = document.getElementById('langs');
    langs.textContent = '';
    LANGS.forEach(function (l, k) {
      var b = el('button', null, LABEL[k]);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(l === lang));
      b.onclick = function () {
        try { localStorage.setItem('kf_lang', l); } catch (e) {}
        render(l);
      };
      langs.appendChild(b);
    });

    document.body.classList.toggle('xmas', XMAS);
    var ban = document.getElementById('xmasBanner');
    if (ban) { ban.hidden = !XMAS; ban.textContent = T.xmasBanner[i]; }
    var quick = document.getElementById('quick');
    var games = document.getElementById('games');
    quick.textContent = '';
    games.textContent = '';
    window.GAMES.forEach(function (g) {
      var url = window.SITE_BASE + g.path;

      var a = el('a');
      a.href = '#' + g.id;
      var qi = el('img');
      qi.src = 'img/icon-' + g.id + '-192.webp'; qi.alt = ''; qi.width = 104; qi.height = 104;
      a.appendChild(qi);
      a.appendChild(document.createTextNode(g.name[i]));
      quick.appendChild(a);

      var card = el('article', 'game');
      card.id = g.id;
      var left = el('div', 'left');
      var ia = el('a');
      ia.href = url; ia.setAttribute('aria-label', T.play[i] + ' — ' + g.name[i]);
      var ico = el('img', 'ico');
      ico.src = 'img/icon-' + g.id + '.webp'; ico.alt = g.name[i]; ico.width = 176; ico.height = 176; ico.loading = 'lazy';
      ia.appendChild(ico);
      left.appendChild(ia);
      var play = el('a', 'play', '▶ ' + T.play[i]);
      play.href = url;
      left.appendChild(play);
      card.appendChild(left);

      var body = el('div');
      var h = el('h3', null, g.name[i]);
      if (g.sub !== g.name[i]) h.appendChild(el('span', 'en', g.sub));
      body.appendChild(h);
      var tags = el('div', 'tags');
      g.tags[i].forEach(function (t) { tags.appendChild(el('span', null, t)); });
      body.appendChild(tags);
      body.appendChild(el('p', null, g.desc[i]));
      body.appendChild(el('h4', null, T.howTo[i]));
      body.appendChild(list(g.how[i]));
      body.appendChild(el('h4', null, T.feat[i]));
      body.appendChild(list(g.feats[i]));
      if (XMAS && g.event) {
        var ev = el('div', 'event');
        ev.appendChild(el('b', null, T.xmasEvent[i] + '　'));
        ev.appendChild(document.createTextNode(g.event[i]));
        body.appendChild(ev);
      }
      if (g.note && g.note[i]) body.appendChild(el('div', 'note', g.note[i]));
      card.appendChild(body);
      games.appendChild(card);
    });
  }

  render(pick());
  snow();
})();
