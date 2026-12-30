# 巔峰極限 · 2026-12-30 整包備份

本分支保存已驗收的 SL05、SL06 直式 2D 遊戲，包含原始檔、CMS 共用資源、遊戲中心素材、單檔離線版、測試、實玩影片和還原用的檔案清單。

[CMS 同步快照](https://github.com/littlebow11549/mootech/tree/7d89f813de914a8b47e5d7c3f5411e3dbf379214/cms_system/event/20261230_summit_limit) · [遊戲中心對應版本](https://github.com/littlebow11549/games/tree/145827377af46af1d7c2c1de60aba532003cd163)

## 還原

1. 按 Code → Download ZIP，先將 GitHub 外層 ZIP 解壓縮。或在本機取出這個分支。
2. 保留全部 12 個分卷在同一目錄。可先用 `sha256sum -c SHA256SUMS` 核對分卷。
3. 用 7-Zip 開啟 `Summit-Limit.7z.001` 並選擇解壓縮。使用另行交付的密碼。命令列也可使用 `7zz x Summit-Limit.7z.001 -oSummit-Limit`。
4. 進入還原的目錄，依內層 SHA256SUMS 再驗一次。直接打開 `Summit-Limit.html` 離線試玩。原始檔包根目錄的 README.md 有開發說明，驗收包的 verification.html 可觀看有聲實錄。

遊戲使用本機試玩金幣。分卷採用 7z AES-256 加密，請分開妥善保存密碼。備份不含帳戶、私人聲線模型或玩家進度。
