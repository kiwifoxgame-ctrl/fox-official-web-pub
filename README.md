# fox-official-web-pub

KiwiFox Games 官方網站（GitHub Pages）：https://kiwifoxgame-ctrl.github.io/fox-official-web-pub/

- `games.js`：遊戲清單與四語說明（繁中、简中、English、日本語）。加新遊戲只要加一筆，並放入 `img/icon-<id>.webp`、`img/icon-<id>-192.webp`。
- `site.js`：語言切換與畫面產生。`?lang=zh-Hant|zh-Hans|en|ja` 可指定語言。
- `tools/make_icons.py`：用各款遊戲自己的美術合成入口圖示（需要 Pillow，來源路徑在 `C:\ClaudeWorkSpace`）。
