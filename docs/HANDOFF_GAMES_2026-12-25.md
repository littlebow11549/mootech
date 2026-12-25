# 遊戲製作交接（2026-12-25，換新對話用）

新對話請從頭讀完這份，再讀 `CLAUDE.md`。只寫目前有效的決定與進度，細節在各連結。

## 倉庫
| 倉庫 | 用途 | 推送到 |
|---|---|---|
| `mootech-asia/cms_system` | CMS 與六款活動的原始碼 | 活動改動驗證後推 `main`，並同步到 mootech |
| `littlebow11549/games` | 遊戲中心與四款遊戲，公開 | `claude/fervent-ride-4h0vjm`（推上去就會部署） |
| `littlebow11549/mootech` | 遊戲中心實際載入的活動來源，公開 | 該 repo 的 `main` |
| `littlebow11549/skill-library` | 共用技能庫，每個新任務先讀 | — |

三個倉庫都要先接上（add_repo）。另有 GPT 美術線會推 games 同一分支，推之前先 fetch、merge，不可 force push。

## 工作規則
- 繁體中文，回覆簡短，第一段列進度條（■□）。中央調度、總監顧美術、各部門執行；代理適度派，不要一次吃光用量。
- 使用者要的是**精品**。每款重製先交能玩的樣本，使用者看過才整批做；樣本走預覽，不改正式預設。其餘修改驗證後直接上線，不用再問。
- 生圖交 GPT。3D 場景模型可由 Claude 用 Blender Python（pip 套件 `bpy`）自己做。Tripo 會扣點數，沒有使用者同意不能用。
- games、cms_system、mootech 都是公開倉庫：不放商業策略、可被濫用的漏洞細節、個人資料。

## 四款重製
| 遊戲 | 現況 | 下一步 |
|---|---|---|
| 衝啊小巴隊長：宇宙魔幻水晶篇（原記憶水晶） | [試玩版 60 關](https://littlebow11549.github.io/games/01_memory_crash/crew/)，五章，點擊抵銷要三顆以上。[規劃與驗證](https://github.com/littlebow11549/games/blob/claude/fervent-ride-4h0vjm/01_memory_crash/crew/PLAN.md) | 依試玩回饋調整 → 魔王關、每日一題 → 收 AR-066、AR-067 換正式美術 → 接手正式入口 |
| 勇氣超人 | 34 項修正已上線（33 項有改）。1-1 第三人稱新視角約三成，**還不能玩**。[未完成進度](https://github.com/littlebow11549/games/blob/claude/fervent-ride-4h0vjm/docs/handoffs/2026-12-25-brave-guy-new-view.md) | 做完 1-1 樣本（`?view=new`），新舊並排給使用者看；通過後做其餘 13 關 |
| 無盡之戰 | 3-1 雷暴浮城可玩，場景模型與介面已換成正式版。[交接](https://github.com/littlebow11549/games/blob/claude/fervent-ride-4h0vjm/docs/handoffs/2026-12-25-endless-war-3-1.md) | 3-2、4-1、4-2 → 5-1、5-2 與[成長系統](https://github.com/littlebow11549/games/blob/claude/fervent-ride-4h0vjm/03_endless_war/GROWTH_PLAN.md) |
| 星之旅途 | 玩法大致定案，美術與介面全部重做，未開工 | 先開三張方向圖需求（戰鬥、驛站、招募），再做三個畫面樣本 |

已定案：小巴隊長是**系列主角**，之後會做更多題材，主標固定、只換副標；英文 Captain Pug!（使用者知道有同名童書，決定維持，商標未查）；三種玩法同一張地圖穿插，也能單獨玩。勇氣超人遊戲性不變，新視角將成預設，舊視角先留在設定。無盡之戰成長分三層：評級、等級、招式強化。星之旅途戰鬥角色改 Q 版 3D，立繪維持 2D，先做首發四人。

無盡之戰缺的模型見 [AR-052](https://github.com/littlebow11549/games/blob/claude/fervent-ride-4h0vjm/docs/art-requests/2026-12-12_endless-war_model-waves.md)：夔、嚴烈、石破、狍鴞、白崇、核心守衛、燭龍、神焰畢方、輕型機甲、礦工，以及隱藏關角色。石破成年 V4 原模在 games 分支 `art/endless-war-shipo-v4`，約 500 萬面、沒有骨架，要縮到 12,000 面內並加骨架和動作。

## 等 GPT 的美術
AR-066（3D 小巴隊長、兔比、聖誕女孩）、AR-067（Logo）、AR-068（環境音）、AR-069（抽獎遊戲補件）、AR-052（模型）。總表在 [games 需求單索引](https://github.com/littlebow11549/games/blob/claude/fervent-ride-4h0vjm/docs/art-requests/README.md)。

## 還沒做的抽獎類修正
兩款轉盤與共用層已完成。還沒做：聖誕星願、魔幻卡包、狗狗波特、喵來神掌。做的時候套用轉盤那一批的共用功能（見 `HANDOFF.md` 的「2026-12-24 兩款轉盤與活動共用修正」）。

逐項清單與使用者的選擇在私人頁面 https://claude.ai/artifact/3WxYoyaPJ6h93R7x94driJ 和使用者另外提供的 `triage.md`，標「不修」的不要動。要特別記得：拿掉「再玩一輪」；每日補充可以補拿，累積最多 50；活動改成無限期；遊戲內語系跟隨遊戲中心並鎖住，抽卡類移除左上角語言選單；移除假的中獎名單；喵來神掌橫放時提示轉直，做法參考無盡之戰。

全部完成後，要盤點哪些改動適合帶回 CMS。

## 等使用者決定
1. 小巴隊長 60 關試玩回饋；正式版要不要逐關解鎖。
2. 勇氣超人 3-3 是否調難一點（建議 `02_brave_guy/js/main.js` 約 2011 行的 0.06 改 0.085）。
3. 無盡之戰迷宮要不要開放手機橫放（建議先維持直式）；地圖碎片說明是否補「還要先過 5-2」。
4. 大獎演出影片複查；彈窗開著時 Tab 會跑到後面的問題，要先給截圖說明再決定。
5. 招式特效盤點 https://claude.ai/artifact/3vs4i7HMFzRWH6Rhpx9Gsj 的選擇；商業模式方向。

## 測試與發布
- 小巴隊長：`node --test 01_memory_crash/crew/tests/rules.test.mjs`；改規則後先跑 `tests/tune.mjs`，再跑 `tests/report.mjs`。
- 無盡之戰：完整 checkout 後跑 `node --test tools/tests/*.test.mjs`，既有失敗 23 項列在 `tools/browser/known-failing-unit-tests.txt`；`node levels/check-levels.mjs`；`node tools/art/asset-list.mjs --check`。瀏覽器流程腳本在 `tools/browser/`，先設 `EW` 為本機網址。
- 勇氣超人：271 項，既有失敗 2 項。
- 活動：`bash scripts/pre-report-check.sh`、`python3 scripts/event-assets.py check`；喵來神掌改檔後跑 `python3 tools/event-meow-palm/stamp.py`。
- 部署：推上後查 Actions 結論為 success，再比對線上檔案版本。連續推送會取消前一次部署。
- 實體手機一律還沒測，回報要寫明。
