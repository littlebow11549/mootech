# 巨鯊狂襲 · 事件配音與音效

四份母帶由 Sound 生成並分句剪輯。48 kHz、單聲道、16 bit PCM。男船長為本作虛構的台灣華語聲線。私人聲線資料不隨專案散布。無配樂。

- wake.wav 對應 SFX001，海聲已交疊接環。
- fx.wav 對應 SFX002，8 種音效按動作觸發。
- captain.wav 對應 SFX003，海域導覽和遊戲反應共 17 句。
- engine.wav 對應 SFX004，已剪去加速段並交疊接環。

cues.json 保留以秒為單位的起點和長度，須與 assets/js/config.js 的 cues 一致。修改語句請重新校時，保留停頓和淡出。使用 libmp3lame，配音 128 kbps、動作 112 kbps、環境與引擎 96 kbps。運行時只載入 MP3。
