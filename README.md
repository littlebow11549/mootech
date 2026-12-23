# mootech

mootech-asia 四個專案的備份，每個專案一個資料夾，保留完整 commit 歷史。

| 資料夾 | 來源 | 分支 |
|---|---|---|
| cms_system/ | mootech-asia/cms_system | main |
| mootech_website/ | mootech-asia/mootech_website | claude/inspiring-hypatia-rpjq0j（預設分支） |
| bo_system/ | mootech-asia/bo_system | claude/web-deployment-url-yvya4o（預設分支） |
| Informatica-Administrator/ | mootech-asia/Informatica-Administrator | main |

設計改動推上原 repo 後，同一批改動會同步到這裡對應的資料夾。

## 網站發布

`cms_system/event/` 的活動遊戲與 `cms_system/v2/site/` 商城頁會發布到 <https://littlebow11549.github.io/mootech/>，遊戲中心從這裡開啟遊戲。
仍以 mootech-asia/cms_system 為準：改好後同步到這裡，推上 main 就自動發布，不要直接改這裡的遊戲檔。
發布內容由 `.github/scripts/build-games.sh` 決定，不含原稿、文件與其他專案。
