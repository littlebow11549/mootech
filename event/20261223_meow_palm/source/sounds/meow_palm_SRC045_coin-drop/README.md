# SRC045 硬幣落下

- `money-coin-drop.wav`：SFX Kit by Wyzowl，CC0-1.0，取自 npm 套件 `sfx-brain-kit` 1.0.1 的 `audio/money/`。
- 輸出 SFX002：`ffmpeg -i money-coin-drop.wav -af "volume=16dB,alimiter=limit=0.89:level=false:attack=0.1:release=20,afade=t=out:st=0.6:d=0.08" -ar 44100 -ac 1 -b:a 128k`
