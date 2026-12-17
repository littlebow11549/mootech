# cms_system

CMS 生成系統的統一預覽 repo。現行版本為 v1.5、v2、v3、v4（原 v7，Bet100 深色產品型），
另有封存設計區 Archived_Design_01～03（原 v4～v6），封存區仍同步 CMS 功能修改。

## 目錄結構

```
cms_system/
├── index.html            # 統一首頁：現行版本入口＋封存設計區
├── v1.5/site/            # WIN10096 前台（Tailwind）
├── v2/{site,site-mobile,studio}/
├── v3/{site,site-mobile,studio}/
├── v4/{site,studio}/     # Bet100 深色產品型（原 v7）
├── archived-design-01/{site,studio}/  # 紅金喜慶（原 v4）
├── archived-design-02/{site,studio}/  # 烈焰賭場（原 v5）
├── archived-design-03/{site,studio}/  # Peak Odds（原 v6）
├── event/                # 活動頁（各版前台以 iframe 嵌入）
└── src/<版本>/theme.css  # Tailwind 建置入口（npm run build）
```

## 開發規範

見 [`CLAUDE.md`](./CLAUDE.md)。

## GitHub Pages

https://mootech-asia.github.io/cms_system/

## 素材管理

- [跨 repo 素材目錄與製作標準](docs/ASSET_STANDARD.md)
- [素材編號、用途與規格清單](docs/ASSETS.md)
- 檢查：`python3 tools/assets.py check`；更新清單：`python3 tools/assets.py catalog`。
- 新功能製作清單：`python3 tools/assets.py brief --name 功能英文名稱`，有既有玩法範本時優先沿用範本。

## 協作與交接

Codex／Claude 接手請先讀 [CLAUDE.md](CLAUDE.md)、[AGENTS.md](AGENTS.md) 與 [HANDOFF.md](HANDOFF.md)。每次工作完成後更新交接紀錄、驗證範圍、發布狀態及待辦，避免依賴個別對話記憶。
