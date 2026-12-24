# SRC053 — 使用者提供的兩支誤擊音效
2026-12-24 09:42 台灣時間，使用者附上「老鼠尖叫.wav」「女人尖叫.mp3」，指示套用。原檔逐位元保存為 rat-original.wav、lady-original.mp3。
- 老鼠原始 WAV 2.721 秒，去前 0.150 秒及 2.28 秒之後的空尾，2.13 秒有效片段，12 ms 淡入、90 ms 淡出，MP3 128k；取代既有 SFX009 路徑，峰值 -5.6 dBFS。
- 女人原始 MP3 6.139 秒，0.365–1.695 秒保留有效完整尖叫，其餘原音空白不影響打擊時點；+6 dB，12 ms 淡入、90 ms 淡出，PCM WAV 1.330 秒，峰值 -5.5 dBFS；新 SFX027。
- 原始內容沒有重製、合成或增補，兩檔皆 gain 0.7、rate=1；誤打老鼠對 rat，誤打美女貓對 lady。只在命中事件後播放，保留既有靜音、WebAudio bank、扣分、命中及動畫。沒有改音樂。
- 部門：互動動效／聲音；承辦 Daniel，原音使用者已提供；技能 h5-game-production、audio-video、event-workflow；實際測試使用隔離 dev 固定兩個目標經原命中流程，兩個 WebAudio BufferSource 順利啟動（2.130／1.330秒）；瀏覽器 HTTP 200，未驗實機喇叭聽感。
