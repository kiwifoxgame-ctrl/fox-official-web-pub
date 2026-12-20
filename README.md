# fox-official-web-pub

KiwiFox Culture 官方網站（GitHub Pages）：https://kiwifoxgame-ctrl.github.io/fox-official-web-pub/

- `games.js`：遊戲清單與四語說明（繁中、简中、English、日本語）。加新遊戲只要加一筆，並放入 `img/icon-<id>.webp`、`img/icon-<id>-192.webp`。
- `site.js`：語言切換與畫面產生。`?lang=zh-Hant|zh-Hans|en|ja` 可指定語言。
- `tools/make_icons.py`：用各款遊戲自己的美術合成入口圖示（需要 Pillow，來源路徑在 `C:\ClaudeWorkSpace`）。

## 維護公告（五款遊戲共用）
- `notice.js`：各款遊戲的 `index.html` 用一行載入（`data-game` 是遊戲代號，`data-lang-key` 是該遊戲存語言的 localStorage 鍵）；它讀 `notice.json`，該遊戲有還沒過期的公告就在畫面最上方顯示一行「伺服器維護中…」（四語，可按 × 收起，每 2 分鐘重查）。讀不到就當作沒有公告。
- 發公告：`python tools/notice.py on <foxtd|foxsurvive|dualseal|foxrush|foxtower|all> [分鐘=30]`（會 commit＋push 並等到線上生效，約 1 分鐘）；撤下：`python tools/notice.py off <遊戲>`；查看：`python tools/notice.py list`。公告到時間會自己消失。
- **部署伺服器的順序**（使用者 2026-12-20 規定）：先 `on` → 馬上部署 → 確認伺服器正常 → `off`。
- 檢查：`node tools/test_notice.js`。原生（Android）版沒有網頁層，不會顯示。
