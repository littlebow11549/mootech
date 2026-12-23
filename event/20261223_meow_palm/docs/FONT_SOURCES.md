# 喵來神掌 · 字型來源

狀態：試接，待使用者確認；美術仍以 Codex 為準，要換字型只改 `theme.css` 的 `--ev-font-*`。
全部是 SIL Open Font License 1.1，授權全文在 `assets/fonts/LICENSES.txt`。檔案只含遊戲用到的字，共 9 檔約 200 KB，瀏覽器只下載目前語言需要的檔。

| 編號 | 用途 | 原字型 |
|---|---|---|
| FNT001、002 | 標題、按鈕、大數字：英文與泰文 | Kanit 900 Italic |
| FNT003 | 同上：繁中（由瀏覽器傾斜） | Chiron GoRound TC 900 |
| FNT004 | 同上：韓文（由瀏覽器傾斜） | Black Han Sans |
| FNT005、006 | 說明與小字：英文與泰文 | Kanit 600 |
| FNT007 | 同上：繁中 | Chiron GoRound TC 700 |
| FNT008 | 同上：韓文 | Gothic A1 700 |
| FNT009 | CREDIT 數字窗 | DSEG7 Classic Bold Italic |

改了 `i18n.js` 的文字後先查有沒有缺字，缺字就重新產生：

```bash
python3 tools/event-meow-palm/make-fonts.py --check
```

```bash
python3 tools/event-meow-palm/make-fonts.py <裝好 @fontsource 與 dseg 的 node_modules>
```
