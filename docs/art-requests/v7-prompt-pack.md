# v7 生圖提示詞包（A9＋A10，交 GPT 用）

- 開單：中央 2026-12-15；④美術撰寫、總監審；用於 [A9](v7-a9-tubi-mascot-icons.md)、[A10](v7-a10-tubi-costume-system.md)。
- 起因：使用者評 A1～A8 美術「不高級、沒有深度」。本檔先診斷，再給可直接貼進 GPT 的提示詞。
- 使用方式：每次生圖 = **〔風格聖經〕＋〔兔比鎖定〕＋〔該張提示〕＋〔禁止清單〕**，並附上 `brand/moo-rabbit/01_character/turnaround-sheet.png` 與 `01_character/views/02-three-quarter.png` 當角色參考圖。

## 一、為什麼現在的美術不高級（總監診斷）

| 問題 | 現況（A1～A8） | 高級做法 |
|---|---|---|
| 單色 | 12 張封面都是墨藍底＋金色雕刻，並排分不出哪款 | 每款一個主色調，主角暖、背景冷，色彩互補 |
| 沒有光 | 平光，物件沒有亮部、暗部、輪廓光 | 三點光：暖主光＋冷輪廓光＋地面反彈光，物件邊緣有一條亮線 |
| 沒有前中後景 | 一個物件浮在空背景 | 前景失焦粒子、中景主角、背景霧氣與光源，形成縱深 |
| 沒有故事 | 物件靜物擺拍 | 角色正在做一件事的瞬間：打開、撥動、接住、掉落 |
| 材質單一 | 全是金屬雕刻 | 每張至少三種材質對比：毛、金屬、玻璃／寶石、布料、光 |
| 沒有主角 | 物件沒有表情 | 兔比是每張的主角，表情帶個性 |

## 二、參考與取用

| 參考 | 學什麼 | 不學什麼 |
|---|---|---|
| MetaWin（使用者截圖） | 同一角色換裝出現在所有宣傳圖；角色頭部衝出橫幅；每張換一個強色底 | 它的角色、字體、藍色介面 |
| [BoxBet × Flatstudio](https://flatstudio.co/blog/igaming-brand-mascot-design-system-for-boxbet-by-flatstudio) | 吉祥物有固定表情組與「每個情境一個版本」；獎池最戲劇化（金幣、暗底、大數字），其他活動較克制；避免看起來像罐頭博弈廣告 | 黃色主色、15° 傾角 |
| 高階 slot 縮圖（[Gamix Labs](https://www.behance.net/gamixlabs)、[Slotopaint](https://dribbble.com/slotopaint/shots)） | 飽和主色＋輪廓光、主物件佔滿、背景有場景 | 卡通化過頭、畫面塞滿文字 |
| [ArtStation：行銷美術如何抓住玩家](https://magazine.artstation.com/2017/08/look-marketing-artists-gamers/) | 一張圖只講一個瞬間，視線導向主角臉部 | — |

## 三、〔風格聖經〕每張都貼

```
Premium stylized 3D render, feature-animation film quality (high-end studio look),
soft subsurface fur, physically based materials, cinematic three-point lighting:
warm golden key light from upper left at 45 degrees, cool cyan-blue rim light from
behind right that draws a thin bright edge around the character's silhouette,
soft warm bounce light from below. Clear depth layers: out-of-focus floating particles
in the foreground, the hero subject sharp in the midground, atmospheric haze and distant
light sources in the background. Shallow depth of field, 50mm lens, camera slightly below
eye level looking up. Filmic color grade, rich deep shadows that keep detail, no crushed
blacks, saturated but not neon. Background tones sit in deep navy (#0A0E16 to #1C2638)
so the art blends into a dark website; highlights in warm gold (#F2B544 to #FFD27A).
Capture a single moment of action, not a static pose.
```

## 四、〔兔比鎖定〕每張都貼

```
The hero is "Tubi", the exact rabbit from the attached reference sheet. Keep identical:
fluffy white fur, pink inner ears, long upright ears, tech sunglasses with blue-purple-orange
gradient lenses that still show the eyes, black headphones with glowing blue and orange
rings and a small mic, navy quilted puffer vest with NO logo or text on it, chibi-realistic
proportions (head about one third of body height). Personality: clever, witty, a little
mischievous — raised eyebrow, crooked half smile, or a wink. Costume pieces may be ADDED on
top (hat, cape, headscarf, shoulder armor) but sunglasses, headphones and vest stay visible.
```

## 五、〔禁止清單〕每張都貼

```
Do not include: any text, letters, numbers, logos or watermarks; dragons, tigers, phoenixes,
qilin, koi, pixiu, lion dance or any Chinese zodiac or mythical animal; extra characters
besides Tubi; extra fingers or melted hands; plastic toy look; flat lighting; plain empty
background; neon purple glassmorphism; stock casino clip-art.
```

## 六、A10 提示詞

### IMG1401｜累積獎池（透明 PNG 1200×1500）
```
Tubi rising from the bottom edge, upper body only, right paw resting on the top edge of an
off-frame golden counter plaque (do not draw the plaque), left paw pointing up-left toward
an off-frame jackpot number, raised eyebrow and confident smirk. A storm of gold coins and
sparkles bursts up behind him with motion blur, warm gold glow from below lighting his chin.
Transparent background, character and coins only, bottom of the canvas cut straight.
```

### IMG1452｜累積獎池 v2（完整場景 PNG 1600×1000，取代 IMG1401）
```
The jackpot moment. Inside Tubi's drifting-space vault, a huge round vault door on the right has
just blasted open; a geyser of gold coins and warm light beams erupts out of it. Tubi stands on a
spilling mountain of gold coins in the right 45% of the frame, seen from a slightly low hero angle,
full body to the knees, never cut by the frame edge. One paw thrusts a giant glowing gold coin high
above his head, the other paw points left toward empty space where the website will place the
jackpot number. Mouth open in a triumphant laugh, eyebrows up, sunglasses reflecting the gold.
Foreground: three or four large out-of-focus gold coins flying toward the camera. Background: dark
vault hull, a porthole full of stars, volumetric god rays. The left 55% stays dark, calm and low
detail (deep navy shadow with faint distant coin sparkle) for website text. Lighting rig as in the
style bible: warm gold key from upper left, cool blue rim from behind right, gold bounce light from
the coin pile under his chin.
```

### IMG1402～1407｜六個活動主插畫（1600×1040，上方 140 px 透明，左側 55% 暗且安靜）
共用尾句：
```
Wide 16:10 composition. Tubi stands in the right 45% of the frame; his ears and the top of
his head break above the scene into the transparent top band. The left 55% is a dark, calm,
low-detail area for website copy. Full environment behind him, consistent with the lighting rig.
```
| 編號 | 活動 | 該張提示 |
|---|---|---|
| IMG1402 | 聖誕星願 | `Inside a drifting spaceship observation deck, a red-and-white Santa hat on Tubi, both paws cupping a glowing golden star close to his chest while making a wish, eyes closed with a tiny smile; through the huge window, a snowy nebula and slow falling snow; warm star light on his face against cold blue space.` |
| IMG1403 | 宇宙魔幻卡包 | `Zero-gravity cabin, Tubi tearing open a holographic foil card pack; glowing cards spiral out around him in an arc, one card reflected in his sunglasses; raised eyebrow; purple and teal card glow mixed with the gold key light.` |
| IMG1404 | 沙漠精靈的贈禮 | `Turquoise silk headscarf over his ears' base, Tubi kneeling and lifting the lid of an ornate brass treasure chest just a crack, peeking inside; golden light spilling from the gap lights his face from below; sand dunes and a turquoise-tiled arch under a starry desert sky behind.` |
| IMG1405 | 幸運轉盤 | `Tubi spinning a giant polished gold-and-navy prize wheel with one paw, the wheel blurred with motion, small light bulbs around its rim; crooked confident smile; stage spotlights from above.` |
| IMG1406 | 生存轉盤 | `Sci-fi explorer shoulder armor on Tubi, gripping the wheel's pointer while standing on a metal platform; red warning beacons rotating behind him in a dark hangar, tense determined smirk; red and gold rim lights.` |
| IMG1407 | 甜點王國 | `Candy crown on Tubi, sitting on top of a giant layered pink cake mountain, holding up a swirl lollipop like a scepter; candy castle and pastel clouds behind, sugar sparkles in the foreground; soft pink and gold light.` |

### IMG1411～1418｜大獎頭像（1024×1024 透明，胸部以上，頭部置中偏上）
共用：`Bust portrait of Tubi from the chest up, head centered slightly above middle, simple transparent background, strong gold rim light, readable at 48 pixels.` 各張只改一句：
1 `sunglasses pushed up onto his forehead, surprised grin` 2 `peace sign next to his cheek, wink` 3 `whistling, eyes looking sideways` 4 `hugging a stack of gold coins` 5 `one eyebrow raised in disbelief, mouth open in a small "oh"` 6 `slow wink with a crooked smile` 7 `paws on hips, chin up, proud` 8 `small gold crown tilted on one ear`

### IMG1421｜登入視窗（透明 900×700）
`Tubi's upper body popping up from below, one paw waving hello, the other paw gripping the top edge of an off-frame window; friendly wink; warm gold rim light.`

### IMG1422｜VIP 胸像（透明 800×800）
`Tubi wearing a deep navy velvet cape with a gold VIP medallion brooch, raising a crystal glass of sparkling juice in a toast, elegant half smile; soft gold bokeh behind.`

## 七、A9 遊戲封面提示詞（1024×1365，不透明）

共用尾句：
```
Vertical 3:4 game cover. Tubi fills 55 to 70 percent of the height in the upper and middle part.
The bottom 30 percent fades smoothly into deep navy #0A0E16 for the game title overlay; keep the
face and key prop out of that zone. Keep the top-left corner calm for a small badge.
Each cover has its own dominant color; never all gold.
```
| 編號 | 遊戲 | 該張提示 |
|---|---|---|
| 01 | Lucky Carrot Bank | `Hugging a giant golden carrot-shaped piggy bank, coins overflowing from the slot and tumbling toward the camera; warm orange and gold.` |
| 02 | Crown Royale | `Lounging on a wine-red velvet throne, crown slightly tilted, scepter resting on his shoulder, raised eyebrow; burgundy and gold palace hall.` |
| 03 | Pharaoh Bunny | `Egyptian pharaoh headdress with his ears poking through, holding a scarab-topped staff; pyramids under a lapis-blue night sky, torch light.` |
| 04 | Diamond Vault | `Pulling open a massive round vault door; inside, a faceted diamond floats on a magnetic stand, ice-blue light flooding out; looking back with a knowing wink; silver and ice blue.` |
| 05 | Safari Rush | `Explorer hat and binoculars, standing on a rock above golden savanna grass at sunset; no big cats; sunset orange and grass green.` |
| 06 | Royal Roulette | `One paw flicking a roulette wheel, the other pointing at the bouncing white ball mid-air; green felt table and gold; crooked smile.` |
| 07 | Cosmic Cascade | `Sitting on a tiny planet, gems pouring down like a waterfall from the starry sky, reaching out to catch one; purple and cyan.` |
| 08 | Neon Reels | `Pulling the lever of a chrome slot machine, neon reels spinning (fruit and star symbols only, no numbers); hot pink and electric blue neon.` |
| 09 | Treasure Hunt | `Kneeling to open a treasure chest, treasure map in the other paw, gold light from the chest lighting his face; brown cave and gold.` |
| 10 | Wild Harvest | `Arms full of an overflowing fruit basket (cherries, grapes, lemons, watermelon), one cherry falling toward the camera; red and fresh green.` |
| 11 | Ace Table | `Behind a dark-green card table dealing cards that fan out toward the camera (suits only, no letters or numbers), chip stacks beside him; emerald and gold.` |
| 12 | Ocean Reef | `Diving goggles over his sunglasses, floating among coral, a sunken treasure chest and bubbles nearby, sun rays from the surface; ocean blue and coral.` |

## 八、A9 分類圖示提示詞（1024×1024 透明）

共用尾句：`Icon composition: Tubi head and shoulders, the prop enlarged in the foreground taking over 40 percent of the canvas, everything inside an 8 percent safe margin, transparent background, readable at 48 pixels: you see the prop first, then Tubi.`
熱門 `holding a ball of fire in both paws, face lit by the flames` ／ 電子 `hugging a mini slot machine with cherry, bell and star reels` ／ 真人 `two fanned playing cards covering half his face, one eye winking` ／ 體育 `balancing a soccer ball on his head` ／ 捕魚 `fishing rod with a small glowing ordinary fish on the line` ／ 小遊戲 `mid-throw of two dice with dot pips` ／ 優惠 `popping his head out of a gift box, ribbon on his head` ／ 活動 `raising a star-shaped medal, streamers on his ears`

## 九、交件前自查（④收件時逐張核對）

1. 與四視圖並排：臉、墨鏡、耳機、背心一致；背心沒有標誌。
2. 縮到實際顯示尺寸（封面 160 px 寬、圖示 48 px、頭像 48 px）仍認得出兔比與道具。
3. 看得出三點光：兔比輪廓有冷色亮邊，臉上有暖主光。
4. 至少三層景深。
5. 同組並排：主色不重複、姿勢不重複、地平線與兔比大小一致。
6. 沒有任何文字、數字、標誌與禁止動物。
