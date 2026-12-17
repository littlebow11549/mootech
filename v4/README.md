# v7（CMS_Frontend_v4）

統整 v2／v3／v6 的新版面。工單與視覺語言見 [docs/modules/v7-redesign/README.md](../docs/modules/v7-redesign/README.md)。

| 資料夾 | 用途 |
|---|---|
| `site/` | 前台（第一輪：首頁、熱門遊戲、儲值、會員中心） |
| `site/assets/images/<分組>/` | GPT 正式交付圖（壓縮後、頁面實際引用） |
| `source/images/<分組>/` | GPT 原稿（不部署到 Pages，由 `scripts/stage-pages.py` 排除） |

分組：`hero`（A1）、`pattern`（A2）、`icons`（A3）、`games`（A4）、`vip`（A5）、`payment`（A6）、`empty`（A7）、`banner`（A8）。每張需求單的檔名、尺寸與驗收條件見 [docs/art-requests/README.md](../docs/art-requests/README.md)；GPT 接手先讀 [docs/GPT_TAKEOVER.md](../docs/GPT_TAKEOVER.md)。
