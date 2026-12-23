# 喵來神掌｜MP-01 V7 3D 原稿包

正式 Git 歸檔：`mootech-asia/cms_system` 分支 `art/meow-palm-archive-06`，活動 source/3d。Claude 於架構分支接入候選，先讀 [V7 交接與驗收](MP01_V7_交接與驗收.md) 及 [ART_HANDOFF](../../../docs/ART_HANDOFF.md)，禁止直接以 source 當作正式載入資產。

- `Miao_MP01_Mobile_Rig_V7.glb`：10,113,192 bytes，50,234 三角面，2K，35 骨骼，4 口型、7 動作；可直接從 Git 取得。
- `Miao_MP01_Mobile_Rig_V7.blend`：可編輯 Blender 工程，內嵌貼圖。
- `GLB_重匯驗證.log`：重匯與驗證證據。仍待實際遊戲／語音、近景手指與眼皮眉毛驗證；未正式上線。
- [四視圖、掌心、口型及 Tripo 提示詞](../../images/meow_palm_SRC007_miao/) 已在同一 Git 分支逐檔核對，全部沿用，不另複製。
- `raw/` 內 6 個依序無損分段為原始 H3.5 4K GLB（197,586,292 bytes、4,852,492 三角面）。因 GitHub 100 MiB 限制不能整檔直接提交；不是 6 個模型，不能用單段載入。只在需要高模時重組，不將重組檔再提交。

## 原始高模重組（Mac／Windows／Linux 均可）
在此目錄執行 Python 3：
```python
from pathlib import Path
import hashlib
parts = sorted(Path("raw").glob("Miao_MP01_H35_Raw_4K.glb.part*"))
assert len(parts) == 6
out = Path("Miao_MP01_H35_Raw_4K.glb")
assert not out.exists()
h = hashlib.sha256()
with out.open("xb") as f:
    for part in parts:
        data = part.read_bytes()
        h.update(data)
        f.write(data)
assert out.stat().st_size == 197586292
assert h.hexdigest() == "ec3b6546a756e8e9dfecabd080f910fa3d5b808670ce74f61260e2c5445dec30"
print("原始 GLB 完整")
```
候選 GLB SHA256：`5055b05ad8ef121faac6069af431e62b402e0d43c34644a5aeacfc1a0ebcba16`。各 Git 檔案校驗見 [SHA256SUMS](SHA256SUMS)。不改程式、未合併 main、不部署、無額外 Tripo 扣點。
