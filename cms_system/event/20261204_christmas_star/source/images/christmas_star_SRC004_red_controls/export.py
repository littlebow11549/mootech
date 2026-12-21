"""Export matching compact red-velvet utility controls from the retained sheet."""
from pathlib import Path
from PIL import Image

SOURCE=Path(__file__).resolve().parent
ROOT=SOURCE.parents[2]
sheet=Image.open(SOURCE/'red-controls.png').convert('RGBA')
cell=sheet.width//2
for i,name in enumerate(['sound-on','sound-off','arrow-frame']):
    art=sheet.crop((i%2*cell,i//2*cell,i%2*cell+cell,i//2*cell+cell))
    box=art.getchannel('A').point(lambda a:255 if a>16 else 0).getbbox()
    assert box
    art=art.crop(box);art.thumbnail((124,124),Image.Resampling.LANCZOS)
    out=Image.new('RGBA',(128,128));out.alpha_composite(art,((128-art.width)//2,(128-art.height)//2))
    out.save(ROOT/f'assets/images/ui/christmas_star_IMG{53+i:03d}_{name}.webp',lossless=True,method=6)
