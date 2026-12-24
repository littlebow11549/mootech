青藍開關頁面｜HTML 靜態網頁
版本：2026-12-24 最新細線進度版（41e38a9）

解壓縮後直接開啟 index.html，即可在瀏覽器觀看。
本頁為本機互動原型，無需伺服器、套件或網路連線。更新與 VPN 連線為視覺模擬。
暫時關閉更新提示會維持需要更新狀態；按 Update Now 即可觀看下載、安裝、100% 完成狀態。
source/images/cms_system_IMG1701_power-switch-plate.png 為乾淨底圖（頁面使用壓縮版 assets/cms_system_IMG1700_power-switch-plate.webp），可提供即夢使用。

音效：全部使用使用者提供的檔案（assets/sounds/，原檔在 source/sounds/）。按鍵＝SFX048 金屬開關 clunk；關閉電源＝SFX050 機械降頻嗡聲；關掉更新視窗只有按鍵聲。第一次點擊後才會出聲（瀏覽器規定）。
開啟動畫：按下電源開始連線時，播放即夢影片的充能段（原片 2.0～5.0 秒、1.5 倍速，assets/videos/cms_system_VID009_psw-power-on.mp4），同時播放使用者提供的充能音 SFX043（11020.wav，重擊對準畫面閃光）；更新視窗彈出用使用者提供的 SFX042（9176.wav）；更新進行中循環播放使用者提供的 loading 音 SFX046（counting-518133.mp3，提高音量），到 100% 時淡出；完成不另出聲；影片最後一格與靜態底圖相同，播完淡出。原片與原始 WAV 在 source/。
畫面不顯示計時數字（只保留 Disconnected／Connected 狀態文字）；預設為未開啟，第一次按就直接播開啟動畫，不再先跳更新視窗。關閉時播放原片 0～2.0 秒（2 倍速）由亮轉暗，開啟、關閉、待機三者首尾格相同，切換不跳格。
