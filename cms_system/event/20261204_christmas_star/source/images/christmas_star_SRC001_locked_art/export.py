"""Export only the retained static stage, props and UI artwork."""
from pathlib import Path
import json
from PIL import Image, ImageOps

SOURCE = Path(__file__).resolve().parent
ROOT = SOURCE.parents[2]
DURATIONS = [83, 83, 84] * 8
def export_ui():
    image = Image.open(SOURCE / 'ui.png').convert('RGBA')
    specs = [((25, 45, 1510, 400), 'IMG002_btn-primary', (400, 110)),
             ((30, 495, 1500, 685), 'IMG023_period-badge', (480, 64)),
             ((30, 775, 1510, 940), 'IMG028_ticker-bar', (690, 64))]
    for crop, name, size in specs:
        art = image.crop(crop)
        # Fit the physical silhouette, retain a small padding; never stretch a bevel.
        mask = art.getchannel('A').point(lambda a: 255 if a > 200 else 0)
        bbox = mask.getbbox()
        assert bbox
        art = art.crop((max(0, bbox[0]-3), max(0, bbox[1]-3), min(art.width, bbox[2]+3), min(art.height, bbox[3]+3)))
        art.thumbnail((size[0]-4, size[1]-4), Image.Resampling.LANCZOS)
        out = Image.new('RGBA', size)
        out.alpha_composite(art, ((size[0]-art.width)//2, (size[1]-art.height)//2))
        out.save(ROOT / f'assets/images/ui/christmas_star_{name}.webp', lossless=True, method=6)

def export_static():
    props = Image.open(SOURCE / 'props.png').convert('RGBA')
    specs = [((0, 0, 515, 580), 'scene/IMG039_tree', (680, 800)),
             ((530, 20, 1020, 555), 'ui/IMG016_loading-emblem', (480, 480))]
    for crop, name, size in specs:
        art = props.crop(crop)
        art = art.crop(art.getchannel('A').point(lambda a: 255 if a > 210 else 0).getbbox())
        scale = min((size[0]-16)/art.width, (size[1]-16)/art.height)
        art = art.resize((round(art.width*scale), round(art.height*scale)), Image.Resampling.LANCZOS)
        out = Image.new('RGBA', size)
        out.alpha_composite(art, ((size[0]-art.width)//2, (size[1]-art.height)//2))
        folder, filename = name.split('/')
        out.save(ROOT / f'assets/images/{folder}/christmas_star_{filename}.webp', lossless=True, method=6)
    art = props.crop((530, 20, 1020, 555))
    art = art.crop(art.getchannel('A').point(lambda a: 255 if a > 16 else 0).getbbox())
    art.thumbnail((184, 184), Image.Resampling.LANCZOS)
    out = Image.new('RGBA', (192, 192))
    out.alpha_composite(art, ((192-art.width)//2, (192-art.height)//2))
    out.save(ROOT / 'assets/images/icons/christmas_star_IMG040_gift.webp', lossless=True)
    Image.open(SOURCE / 'stage.png').resize((750, 1000), Image.Resampling.LANCZOS).save(
        ROOT / 'assets/images/scene/christmas_star_IMG026_stage-bg.webp', quality=90)
    titles = Image.open(SOURCE / 'titles.png').convert('RGBA')
    for i, (locale, top, bottom) in enumerate([('en', 0, 500), ('ko', 500, 1000), ('th', 1000, 1536)]):
        art = titles.crop((0, top, 1024, bottom))
        art = art.crop(art.getchannel('A').point(lambda a: 255 if a > 16 else 0).getbbox())
        art.thumbnail((682, 232), Image.Resampling.LANCZOS)
        out = Image.new('RGBA', (690, 240))
        out.alpha_composite(art, ((690-art.width)//2, (240-art.height)//2))
        out.save(ROOT / f'assets/images/title/christmas_star_IMG{29+i:03d}_title-{locale}.webp', lossless=True)
    art = ImageOps.fit(Image.open(SOURCE / 'share-hero.png').convert('RGB'), (1200, 630), Image.Resampling.LANCZOS)
    art.save(ROOT / 'assets/images/share/christmas_star_IMG025_share-preview.jpg', quality=90)
    art = Image.open(SOURCE / 'mall-products.png')
    for i, tier in enumerate(['single', 'ten', 'value', 'vip']):
        art.crop((i % 2*768, i // 2*512, i % 2*768+768, i // 2*512+512)).save(
            ROOT / f'assets/images/mall/christmas_star_IMG{35+i:03d}_mall-{tier}.webp', quality=92, method=6)

if __name__ == '__main__':
    export_static()
    export_ui()
    print("Static art only. Current motion and reward panel: ../christmas_star_SRC002_motion_flow/export.py")
