# 喵來神掌 · 音效來源

狀態：候選，待使用者試聽。只用來源寫清楚的聲音：

- 沿用：《無盡之戰》自製 DSP 音，原紀錄註明「不含商業遊戲或外來樣本」，見該 repo `03_endless_war/assets/source/sfx/endless_war_ar048_sources.csv`。母檔留在那裡，不重複存放。
- 新製：`tools/event-meow-palm/make-sfx.py` 合成，亂數種子 20261223，沒有外來取樣。母檔 WAV 在 `source/sounds/meow_palm_SRC001_effects/`。
- 沒採用：其他來源不明或可能取自商業遊戲的音檔。使用者 iCloud 的 sound 資料夾在這個環境讀不到，未搜尋。

| 編號 | 用途 | 來源 |
|---|---|---|
| SFX001 ui-tap | 按鈕 | 沿用 `endless_war_sfx_ui_tap_v01.wav` |
| SFX002 coin-in | 投幣成功、買到遊戲幣、紋章換 CREDIT | 硬幣落下，SFX Kit by Wyzowl（CC0），原檔在 `source/sounds/meow_palm_SRC044_coin-drop/`；原本誤用撿鑰匙的鈴聲 |
| SFX003 round-start | START 開局 | 沿用 `endless_war_sfx_ui_confirm_v01.wav` |
| SFX004 palm-whoosh | 每次出掌、喵亂打每一掌 | 沿用 `endless_war_sfx_hero_dodge_v01.wav` |
| SFX005 crate-break-1 | 木箱破（兩個輪流；金箱也用，音調較低） | 使用者提供的 ElevenLabs「Wooden crate smashed apart」第一下，原檔在 `source/sounds/meow_palm_SRC042_crate-smash` |
| SFX006 crate-break-2 | 同上 | 同一檔第二下 |
| SFX008 gold-chime | 金箱加成 | 沿用 `endless_war_sfx_pickup_shard_v02.wav` |
| SFX009 mouse-squeak | 誤打老鼠 | 新製 |
| SFX010 palm-wave | 喵掌波 | 沿用 `endless_war_sfx_wy_atk_v03.wav` |
| SFX011 meow-beam | 喵光波，0.3 秒蓄力＋0.7 秒橫掃 | 新製 |
| SFX012 flurry-open | 喵亂打起手 | 沿用 `endless_war_sfx_pres_cutin_in_v02.wav` |
| SFX013 last-ten | 最後 10 秒每秒一聲 | 沿用 `endless_war_sfx_pres_ono_accent_v02.wav` |
| SFX014 round-end | 時間到 | 沿用 `endless_war_sfx_ui_clear_v01.wav` |
| SFX015 badge | 抽到紋章 | 沿用 `endless_war_sfx_pickup_blessing_v01.wav` |
| SFX016 empty-box | 抽到空箱 | 新製 |
