# 石破成年 V4｜遊戲版候選（AR-052 C／model06）

狀態：可動代表樣，等使用者確認。尚未接入遊戲。

## 檔案

- `model06.glb`：本體，9,800 三角面，65 節骨架（與其他主角同名），2048 色彩貼圖加 1024 法線，14 段動作。身高 1.95 公尺，+Z 朝前，腳底 Y=0。
- `model06-shield.glb`：獨立盾，2,200 三角面，1024 貼圖。
- `hero-shield.js`：盾的掛點程式。掛點為模型內的 `Shield_Back`（背）與 `Shield_Arm`（左前臂）。
- `index.html`：檢視頁原始檔。執行時另需 games 倉庫 `03_endless_war/vendor/three` 的 three 與 GLTFLoader。
- `motion-report.json`：腳滑、離地、盾重疊量測。
- `build/`：製作腳本，順序為 dec1、low、rig 與 src、build。腳本內為當時的暫存路徑，重跑前要改。原稿由 games 倉庫的 8 個分片還原，指紋已核對。

## 動作與命中時間

| 片段 | 用途 | 命中（秒） |
|---|---|---|
| idle、run | 待機、跑步 | |
| punch_right、punch_left、punch_finish | 岩拳三段 | 0.085、0.085、0.12 |
| guard_up、guard_hold、guard_bash | 玄甲盾：舉盾、撐住、結束盾擊 | 盾擊 0.14 |
| quake | 旋龜震地 | 0.18 |
| arrival | 龜甲落地（換人上場） | 0.16 |
| roll | 滾甲 | |
| invoke | 旋龜鎮岳 | 0.80 |
| hurt、fall | 受擊、倒地（取自共用主角動作，已轉到石破骨架） | |

跑步以遊戲速度 4.5 為基準製作，遊戲會依實際速度縮放播放。

## 接入 4-1 前要知道

遊戲程式只有石破的數值，`guard`、`ground_line`、`taunt`、`fortress` 四種招式還沒有寫。接入時要補這四種，數值照 `data/combat/heroes.json`。
普攻在按下當下就算傷害，所以命中格放在前 0.12 秒內。
未測：實體手機、關卡內效能。
