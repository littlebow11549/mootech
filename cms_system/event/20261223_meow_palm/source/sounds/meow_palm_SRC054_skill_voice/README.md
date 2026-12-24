# SRC054 — 使用者提供喵掌波、喵亂打配音
2026-12-24 09:52 台灣時間：「也配音進去」。原始 WAV 逐位元保留 wave-voice-original.wav／flurry-voice-original.wav。
- SFX028 喵掌波：原始 1.224 秒，保留前 0.93 秒（尾端空白裁除），-5 dB、短淡出，MP3，解碼有效 0.93 秒，實際輸出峰值 -4.5 dBFS。
- SFX029 喵亂打：保留完整 7.2098 秒原錄音，用輕量動態壓縮與峰值限制提升清晰度、峰值 -4.3 dBFS；MP3 解碼有效 7.2098 秒。不縮放原技能 5 秒或連擊延長規則。
- 每次有效喵掌波仍保留原 SFX；配音使用單一 voice 通道避免連點重疊。喵亂打 MP 足夠且成功施放才播放一次，會優先中止尚在播的喵掌波配音，同時保留原招式音效。暫停、靜音、結束及 MP 原有規則不動。
- 聲音／互動部門，Daniel 代辦；h5-game-production、audio-video、event-workflow。真實遊戲瀏覽器測試由街場有效命中與施招事件驗證 4 個音檔的 HTTP 200、WebAudio 實際 BufferSource start、0 MP 喵亂打不觸發、連點喵掌波不疊聲；實體手機聽感待驗。詳見 SRC052 release-qa.json。
