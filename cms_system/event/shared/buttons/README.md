# 共用活動輔助按鈕

所有 event 引用 `buttons.css`，分享、音效及左右方向鍵使用同一家族，除非明確另行指定設計。保留現有按鈕 ID 與 ARIA 狀態；分享／音效列統一使用共用尺寸與位置。

`body[data-event-controls]`：pink（預設）、gold、cosmic、desert。新主題用 `--ev-control-tint` 調色，不複製樣式表。音效圖由原本 `aria-pressed` 狀態切換，主要 CTA 維持原主題。

分享及音效使用 Survival Spin 原始交付 WebP，原稿位於 `event/20261111_survival_spin/source/ui/`。方向鍵底框以同素材延伸生成，原稿保留在 `../source/images/shared_SRC001_arrow-frame-original.png`，網頁用 128px WebP；箭頭由 CSS 疊加，可保持小尺寸清晰。

輔助按鈕的可見美術尺寸統一為 36 × 36 CSS px（Lucky Wheel／Survival Spin 基準），由共用 `--ev-control-size` 控制；分享、音效、方向鍵皆適用。方向鍵美術在原點擊區中央；分享／音效容器固定 36×36px。頂列 padding 為 8px 16px 0，按鈕間距 8px，頂端對齊；音量按鈕一律靠最右，包含嵌入時語系列隱藏的情況。

商城導引 `#btnShop` 另沿用各活動自己的 `btnPrimary`，不是輔助按鈕的共用 36px 底圖。商城按鈕位於主要操作按鈕之後、跑馬燈之前，保留至少 44px 點擊高度；寬度一律與上方操作列相同（2026-12-25 使用者指示）：轉盤與「自動／快速／略過」整排同寬、高 54px，400×110 底圖只拉伸中段，兩端圓頭不變形；卡包／寶箱／甜點王國與 `#btnAction` 同寬同高；文字由 i18n 疊加，完整購買說明由 aria-label／title 提供。

商城操作列使用獨立 z-index:2，位於轉盤角色層（z-index:1）前方；角色腳部不能蓋住商城按鈕，保持角色與控制項既定尺寸／座標。
